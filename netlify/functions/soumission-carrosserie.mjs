import { createHmac, randomBytes } from 'node:crypto';
import { getStore } from '@netlify/blobs';

const photoSlots = ['avant', 'arriere', 'cote', 'ensemble', 'detail'];
const maxPhotoBytes = 2_000_000;
const validityMs = 7 * 24 * 60 * 60 * 1000;

function reply(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' }
  });
}

async function createRequest(request, context, store) {
  const { TWILIO_ACCOUNT_SID: account, TWILIO_AUTH_TOKEN: secret,
    TWILIO_FROM_NUMBER: from, CARROSSERIE_PUBLIC_URL: publicUrl } = process.env;
  if (!account || !secret || !from || !publicUrl) {
    return reply({ error: 'Le service SMS est temporairement indisponible.' }, 503);
  }

  const body = await request.json().catch(() => null);
  const field = (name) => typeof body?.[name] === 'string' ? body[name].trim() : '';
  const prenom = field('prenom');
  const nom = field('nom');
  const vin = field('vin').toUpperCase();
  const digits = field('telephone').replace(/[\s()+.-]/g, '');
  const phone = digits.length === 11 ? digits.slice(1) : digits;

  if (!prenom || prenom.length > 80 || !nom || nom.length > 80 ||
      !/^[A-HJ-NPR-Z0-9]{17}$/.test(vin) ||
      !/^1?[2-9]\d{2}[2-9]\d{6}$/.test(digits) || body?.consent !== 'on') {
    return reply({ error: 'Vérifiez les champs obligatoires et le consentement SMS.' }, 400);
  }
  if (field('website')) return reply({ error: 'Demande invalide.' }, 400);

  const now = Date.now();
  const id = randomBytes(24).toString('base64url');
  const link = new URL('/soumission-carrosserie/photos/', publicUrl);
  link.hash = id;

  for (const [value, interval] of [[context.ip, 60_000], [phone, 600_000]]) {
    const key = createHmac('sha256', secret)
      .update(`${interval}:${value}:${Math.floor(now / interval)}`).digest('hex');
    const lock = await store.set(`limites/${key}`, '', { onlyIfNew: true });
    if (!lock.modified) return reply({ error: 'Attendez quelques minutes avant de réessayer.' }, 429);
  }

  await store.setJSON(`dossiers/${id}/demande.json`, {
    prenom, nom, telephone: `+1${phone}`, vin, createdAt: new Date(now).toISOString(),
    expiresAt: now + validityMs
  });
  const sms = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${account}/Messages.json`, {
    method: 'POST',
    headers: { Authorization: `Basic ${Buffer.from(`${account}:${secret}`).toString('base64')}` },
    body: new URLSearchParams({
      To: `+1${phone}`,
      From: from,
      Body: `Clinique du VR : ouvrez ce lien pour transmettre les photos de votre véhicule. ${link.href}`
    }),
    signal: AbortSignal.timeout(8000)
  }).catch(() => null);
  if (!sms?.ok) {
    return reply({ error: 'L’envoi du texto a échoué. Vérifiez votre numéro et réessayez plus tard.' }, 502);
  }
  return reply({ ok: true }, 201);
}

export default async function handler(request, context) {
  try {
    const store = getStore({ name: 'soumissions-carrosserie', consistency: 'strong' });
    const id = request.headers.get('x-photo-token');
    if (request.method === 'POST' && !id) return await createRequest(request, context, store);
    if (!id || !/^[A-Za-z0-9_-]{32}$/.test(id)) {
      return reply({ error: 'Ce lien est invalide ou expiré.' }, 404);
    }

    const prefix = `dossiers/${id}/`;
    const dossier = await store.get(prefix + 'demande.json', { type: 'json' });
    if (!dossier || dossier.expiresAt <= Date.now()) {
      return reply({ error: 'Ce lien est invalide ou expiré.' }, 404);
    }
    const completed = await store.getMetadata(prefix + 'photos-recues.json');
    if (completed) return reply({ complete: true });

    if (request.method === 'PUT') {
      const slot = new URL(request.url).searchParams.get('photo');
      if (!photoSlots.includes(slot)) return reply({ error: 'Photo inconnue.' }, 400);
      const image = await request.arrayBuffer();
      const bytes = new Uint8Array(image);
      if (bytes.length < 4 || bytes.length > maxPhotoBytes ||
          bytes[0] !== 255 || bytes[1] !== 216 ||
          bytes.at(-2) !== 255 || bytes.at(-1) !== 217) {
        return reply({ error: 'La photo doit être au format JPEG et faire moins de 2 Mo.' }, 400);
      }
      await store.set(prefix + slot + '.jpg', image, { onlyIfNew: true });
      return reply({ ok: true });
    }

    const checks = await Promise.all(photoSlots.map((slot) => store.getMetadata(prefix + slot + '.jpg')));
    const uploaded = photoSlots.filter((_, index) => checks[index]);
    if (request.method === 'GET') return reply({ uploaded });
    if (request.method !== 'POST') return reply({ error: 'Méthode non prise en charge.' }, 405);
    if (uploaded.length !== photoSlots.length) return reply({ error: 'Il manque des photos.' }, 400);
    await store.setJSON(prefix + 'photos-recues.json', { date: new Date().toISOString() }, { onlyIfNew: true });
    return reply({ complete: true });
  } catch {
    return reply({ error: 'Le service est temporairement indisponible. Réessayez dans quelques instants.' }, 503);
  }
}
