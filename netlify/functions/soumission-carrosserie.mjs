import { getStore } from '@netlify/blobs';

const photoSlots = ['avant', 'arriere', 'cote', 'ensemble', 'detail'];
const maxPhotoBytes = 2_000_000;

function reply(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' }
  });
}

export default async function handler(request) {
  try {
    const store = getStore({ name: 'soumissions-carrosserie', consistency: 'strong' });
    const id = request.headers.get('x-photo-token');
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
