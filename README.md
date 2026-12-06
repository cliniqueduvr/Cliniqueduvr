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

La page `/soumission-carrosserie/` utilise Netlify Forms. Le prénom, le nom et
le téléphone cellulaire sont obligatoires. Le NIV est facultatif.

Dans Netlify, sous **Forms > Submission notifications**, vérifiez que la
notification par courriel couvre le formulaire `soumission-carrosserie`.
Si les notifications existantes ciblent d’autres formulaires, ajoutez-en une
pour celui-ci vers la boîte de réception autorisée. Après le déploiement,
envoyez une demande d’essai sans NIV et vérifiez sa réception.

Les anciens liens photos restent utilisables jusqu’à leur expiration.
