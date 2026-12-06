# Clinique du VR

Site Astro pour `cliniqueduvr.ca`.

## Commandes

```bash
npm install
npm run dev
npm run build
```

## Production

- Domaine principal: `https://cliniqueduvr.ca`
- Langues: `fr-CA`, `en-CA`
- Contenu principal: services, zones, ressources, réalisations

### Soumissions de carrosserie

La page `/soumission-carrosserie/` est accessible depuis le formulaire de contact.
Elle recueille les quatre champs obligatoires et le consentement au texto. Le
lien individuel reste valide sept jours. Les photos sont transmises séparément
pour permettre la reprise après une interruption.

Sur le site Netlify, configurez les variables suivantes pour les Functions, puis
redéployez le site avec la commande de build `npm run build`, le répertoire
publié `dist` et les fonctions dans `netlify/functions`.

- `TWILIO_ACCOUNT_SID` et `TWILIO_AUTH_TOKEN` pour le compte SMS.
- `TWILIO_FROM_NUMBER` pour le numéro Twilio autorisé à envoyer des SMS vers le Canada.
- `CARROSSERIE_PUBLIC_URL` pour l’origine HTTPS du site destiné aux clients.

L’équipe peut consulter les dossiers dans Netlify Blobs, dans le store
`soumissions-carrosserie`. Chaque dossier sous `dossiers/` contient
`demande.json` et les photos reçues. Le fichier `photos-recues.json` confirme
que les cinq photos sont disponibles. Limitez l’accès au personnel autorisé.
L’expiration du lien bloque l’accès client. La suppression des dossiers
conservés se gère dans Netlify.
