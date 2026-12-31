# Clinique du VR · Audit et modifications 2027

31 décembre 2026 · Version locale préparée pour validation, sans mise en ligne. Mandat de référence — Audi.pdf, sept pages. Base Git 03b6563. Aucun budget, objectif publicitaire ou compte modifié.

## Décision avant publication

1. Confirmer l’inspection visuelle gratuite sans rendez-vous en atelier, reprise des deux accueils et de la page française. Les montants anglais contradictoires et l’offre mobile associée ont été retirés. Aucun nouveau tarif.
2. Confirmer les heures de début (8 h 30 actuellement, 9 h évoqué dans le mandat). Les dates du mandat remplacent l’hypothèse du 25 janvier. Réouverture le 4 janvier, fermeture du 17 au 20 janvier inclus, avis masqué le 21 janvier à Gatineau. Vérifier aussi les réseaux et la fiche Google avant toute campagne. L’avis temporaire dépend de JavaScript.
3. Valider la réception sur un déploiement de test Netlify autorisé avant publication. Demander l’accord du propriétaire pour déployer. Ne rediriger les annonces vers les nouvelles routes qu’après contrôle public.

## Registre des interventions

| Priorité et fichiers | Preuve ou risque initial | Intervention proposée et état local | Contrôle ou décision restante |
|---|---|---|---|
| P0 · data/service-pages-en.json et ServicePageTemplate | Inspection anglaise à 49,99 $ et mobile à 149,99 $ face à la gratuité annoncée | Offre harmonisée en atelier dans le contenu et la FAQ | Validation commerciale requise |
| P0 · pages/contact et en/contact, lib/quote.ts | Numéro absent pour un rappel ou un texto | Validation conditionnelle et longueur facultative du véhicule ajoutées | Trois choix testés en deux langues avec et sans numéro. Contrôle navigateur uniquement |
| P0 · public/netlify-forms.html | Quatre champs absents sur chaque modèle Contact | Modèles synchronisés avec les champs publics et modèle technique exclu par meta robots | Parité des noms testée, courriel réel à vérifier |
| P0 · Layout, ServicePageTemplate, ressources | Bouton masqué et arrivée sur la carrosserie automobile | Défilement adapté, bouton en tête des services, choix modifiable selon la provenance, lien PPF distinct | Cinq centres de boutons accessibles à 375 × 812. Quatorze présélections contrôlées |
| P0 · Header | Deux services associés à Gatineau ouvraient tous deux Entretien | Correspondances explicites par page | Vérifier la navigation sur téléphone physique |
| P0 · Header et confirmations merci | Délai fixe de 24 h pendant les congés | Avis daté et réponse pendant les heures d’ouverture | Horaire à confirmer |
| P0 · Layout et formulaires | Campagne avec esperluette perdue et terme absent | Paramètres autorisés élargis. Conservation limitée à 30 minutes après consentement. Balises existantes conservées | Cinq succès simulés, refus, retrait et rechargement contrôlés. Vérifier les décomptes réels |
| P0 · soumission-carrosserie | Dommages absents et lien photo individuel non vérifiable | Description facultative et accès au formulaire détaillé avec photos | Confirmer la création du dossier et le processus externe d’envoi du lien |
| P1 · home-page et index FR/EN | Offre VR difficile à distinguer de l’auto | VR, roulottes et vans en premier. Capacité et équipement repris du mandat. Exclusivité Intact retirée en attendant confirmation | Valider ces faits. Aucun témoignage ou résultat ajouté |
| P1 · services, Header | Peinture et esthétique sans destinations EN équivalentes | Deux pages anglaises, carrosserie VR intégrée à peinture, polissage hivernal intégré au service existant. Navigation réordonnée | Les guides et réalisations sans traduction précise gardent un repli. Le menu conserve son organisation générale |
| P2 · sitemap.xml.ts, llms.txt | Soumission manquante et domaine redirigé | Plan de 66 URL et domaine canonique. Aucune URL existante supprimée | Comparer avec Search Console après validation |
| P2 · Layout, ContactMap, Footer et privacy | Polices et carte tierces avant interaction | Polices et icônes locales, carte chargée sur demande, itinéraire et avis Google, politique actualisée | Aucune requête tierce avant clic dans les parcours de refus testés. Carte initialisée avec tuiles interceptées. Vérifier le rendu réel |
| P2 · Layout, Header et pages | Contraste signalé sur 66 pages, Échap inactif | Couleurs modifiées, liens soulignés, région carte nommée, fermeture au clavier | Résultats axe ci-dessous. Compléter manuellement au lecteur d’écran |
| P2 · astro.config.mjs et Layout | CSS d’icônes et décalages visuels | Sélecteurs de glyphes inutilisés écartés, polices préchargées et dimensions explicites | Surveiller les icônes construites dynamiquement à l’avenir et les reculs mobiles |
| P3 · CaseStudyPageTemplate, realisations | Emplacements fictifs et nombre de photos inexact | Présentation des trois photos existantes et retrait des blocs vides | Ajouter les vraies photos après travaux lorsqu’elles sont disponibles et autorisées |

## Tests et limites

Compilation Astro réussie. Sur 69 pages au contenu distinct et six anciennes routes, 3 669 occurrences de liens internes dans les pages de contenu et aucune cible ni ancre brisée. Les six redirections existantes sont conservées. Les 66 pages du plan ont une canonique propre et des titres et descriptions uniques. Aucun défaut de réciprocité détecté entre les hreflang présents. JSON-LD analysable. Attributs alt, largeur et hauteur présents sur les images HTML examinées. La page technique Netlify est contrôlée séparément. En production avant modifications, HTTPS, domaine www et réponse 404 avaient été vérifiés.

Chromium local sur 69 pages à 320, 375 et 1 440 pixels. Aucun débordement horizontal, aucune erreur JavaScript relevée. Aucune violation signalée par axe-core sur ordinateur après refus avec les règles WCAG 2.0 et 2.1 A et AA sélectionnées. Ce test ne certifie pas WCAG 2.2 AA. Vérifier clavier, zoom, lecteurs d’écran, iOS et Android.

Les formulaires des accueils et contacts FR/EN et celui de carrosserie ont été testés avec POST intercepté puis réponse 303 simulée. Aucun courriel de client généré. Les événements de clic sont distincts du Lead. Le suivi existant dépend toujours du marqueur d’envoi en session et de la page merci sous 120 secondes. Ce mécanisme ne garantit ni la livraison ni la qualification d’un prospect. Aucun changement aux conversions principales.

Sur environnement autorisé, soumettre les cinq parcours avec coordonnées de test, une pièce jointe non sensible et des UTM fictifs. Comparer le contenu reçu dans Netlify et le courriel. Vérifier qu’une erreur réseau, un rejet ou une pièce trop lourde ne produit aucun Lead et que le succès en produit un seul. Contrôler le champ antispam, les limites du prestataire, la validation côté serveur, l’expiration des liens de téléversement et le retrait du consentement. Le circuit photo séparé attend cinq JPEG de moins de 2 Mo selon le code. Les règles de réception Netlify, la sécurité complète des fichiers et les obligations de confidentialité au Québec restent à faire valider. Aucun audit de sécurité ou avis juridique.

## Lighthouse 12.8.2

Serveur Python local, chargement sans compression, Chromium, un passage par profil et par adresse, avant et après. Les passages après ont utilisé deux navigateurs en parallèle. Les scores sont indicatifs. Les mesures avant utilisent les anciennes dépendances externes dont le chargement local peut varier. Les nouvelles pages n’ont pas de référence. Chaque cellule donne le score de performance, le LCP en ms et le CLS. Aucun INP terrain mesuré. Les objectifs mobiles de 90 et 2 500 ms restent à travailler, notamment sur la peinture. Refaire les mesures sur le CDN avant de conclure. L’accueil et le PPF régressent sur mobile malgré la baisse du CLS.

| Page | Mobile avant | Mobile après | Ordinateur avant | Ordinateur après |
|---|---|---|---|---|
| / | 93 / 2700 / 0.023 | 89 / 3755 / 0.000 | 99 / 908 / 0.021 | 99 / 745 / 0.000 |
| /services/reparation/ | 68 / 4010 / 0.401 | 84 / 3759 / 0.000 | 88 / 913 / 0.209 | 99 / 750 / 0.000 |
| /services/peinture-vr/ | 79 / 4609 / 0.113 | 81 / 4361 / 0.000 | 98 / 1016 / 0.037 | 99 / 867 / 0.000 |
| /services/esthetique-polissage-cirage/ | 71 / 4004 / 0.259 | 82 / 3909 / 0.000 | 90 / 909 / 0.192 | 99 / 790 / 0.000 |
| /services/reparation-fibre-verre-gelcoat/ | 81 / 4085 / 0.134 | 84 / 3760 / 0.000 | 87 / 910 / 0.225 | 99 / 747 / 0.000 |
| /services/installation-panneaux-solaires/ | 78 / 4154 / 0.172 | 90 / 3605 / 0.000 | 99 / 911 / 0.025 | 99 / 749 / 0.000 |
| /ressources/pellicule-pare-pierre-ppf/ | 96 / 2600 / 0.019 | 85 / 3683 / 0.000 | 99 / 907 / 0.022 | 100 / 728 / 0.000 |
| /en/services/repair/ | 77 / 2451 / 0.436 | 84 / 3770 / 0.000 | 90 / 914 / 0.192 | 99 / 747 / 0.000 |
| /services/carrosserie/ | 80 / 4154 / 0.146 | 84 / 3759 / 0.000 | 98 / 914 / 0.041 | 99 / 747 / 0.000 |
| /en/services/rv-bodywork-painting/ | — | 84 / 3757 / 0.000 | — | 99 / 746 / 0.000 |
| /en/services/rv-polishing/ | — | 84 / 3758 / 0.000 | — | 99 / 749 / 0.000 |

## Google Ads en lecture seule

Windsor.ai, du 1er au 31 décembre 2026. Dix lignes retournées. L’état indiqué est celui de l’annonce, sans présumer de la diffusion de sa campagne. Toutes les destinations ci-dessous sont des pages directes observées en HTTP 200 avant travaux et conservées en local. Les annonces de carrosserie auto restent distinctes de la peinture VR. Ottawa Painting ne figure pas dans cet extrait. Sa destination actuelle reste à confirmer. Pour la peinture VR en anglais, privilégier /en/services/rv-bodywork-painting/ une fois en ligne.

| Campagne | Groupe | Destination | Annonce |
|---|---|---|---|
| Clinique du VR (FR) | Réparation | /services/reparation/ | ENABLED |
| Réparation fibre de verre | Groupe d'annonces 1 | /services/reparation-fibre-verre-gelcoat/ | ENABLED |
| Clinique du VR (FR) | Entretien | /services/entretien/ | ENABLED |
| Carosserie | Groupe d'annonces 1 | /services/carrosserie/ | ENABLED |
| Esthétiuqe / PPF et polissage | Nano céramique / Gatineau | /ressources/nano-ceramique/ | PAUSED |
| Esthétiuqe / PPF et polissage | Correction de peinture | /services/esthetique-polissage-cirage/ | ENABLED |
| Esthétiuqe / PPF et polissage | PPF | /ressources/pellicule-pare-pierre-ppf/ | ENABLED |
| Esthétiuqe / PPF et polissage | Esthétique | /services/esthetique-polissage-cirage/ | ENABLED |
| Panneau solaire VR / Search / FR | Splaire | /services/installation-panneaux-solaires/ | ENABLED |
| Clinique du VR (FR) | Fuite d’eau | /services/inspection/ | ENABLED |

## Search Console en production avant mise en ligne

Propriété de domaine cliniqueduvr.ca. Le plan publié a été téléchargé le 31 décembre avec zéro erreur et zéro avertissement. L’inspection du jour confirme sept URL indexées sur treize. Les six autres justifient un suivi après publication. Une URL non indexée peut être accessible à un visiteur. Le rapport de visibilité du 1er au 28 décembre a renvoyé 50 lignes par URL. Ces données historiques ne valident pas les nouvelles pages.

| URL inspectée | État indiqué par Google |
|---|---|
| / | Submitted and indexed |
| /contact/ | Submitted and indexed |
| /ressources/nano-ceramique/ | Discovered - currently not indexed |
| /ressources/pellicule-pare-pierre-ppf/ | URL is unknown to Google |
| /services/carrosserie/ | URL is unknown to Google |
| /services/entretien/ | Submitted and indexed |
| /services/esthetique-polissage-cirage/ | URL is unknown to Google |
| /services/inspection/ | Submitted and indexed |
| /services/installation-panneaux-solaires/ | Submitted and indexed |
| /services/peinture-vr/ | Discovered - currently not indexed |
| /services/reparation-fibre-verre-gelcoat/ | Submitted and indexed |
| /services/reparation/ | Submitted and indexed |
| /soumission-carrosserie/ | URL is unknown to Google |

## Inventaire local

Les destinations de redirection reprennent les réponses publiques observées. Aucun renvoi ajouté.

| Chemin | Statut local | Titre ou destination |
|---|---|---|
| / | Plan XML | Clinique du VR / Atelier de réparation de VR et de carrosserie à Gatineau |
| /about/ | Plan XML | À propos de Clinique du VR / Atelier VR à Gatineau |
| /choisir-service/ | Plan XML | Quel service choisir pour votre VR à Gatineau / Clinique du VR |
| /contact/ | Plan XML | Contact / Clinique du VR à Gatineau |
| /en/ | Plan XML | Clinique du VR / RV Repair & Body Shop in Gatineau |
| /en/about/ | Plan XML | About Clinique du VR / RV Workshop in Gatineau |
| /en/areas/rv-inspection-outaouais/ | Redirection | /en/services/inspection/ |
| /en/areas/rv-maintenance-gatineau/ | Plan XML | RV Maintenance in Gatineau / Clinique du VR |
| /en/areas/rv-repair-ottawa/ | Plan XML | RV Repair in Ottawa / Clinique du VR |
| /en/areas/rv-water-leak-gatineau/ | Plan XML | RV Water Leak in Gatineau / Clinique du VR |
| /en/areas/trailer-water-intrusion-laurentides/ | Redirection | /en/resources/rv-water-intrusion/ |
| /en/choose-service/ | Plan XML | Which RV service should you choose in Gatineau / Clinique du VR |
| /en/contact/ | Plan XML | Contact / Clinique du VR in Gatineau |
| /en/faq/ | Plan XML | RV FAQ in Gatineau / Inspection, maintenance and repair / Clinique du VR |
| /en/privacy/ | Plan XML | Privacy Policy / Clinique du VR |
| /en/realisations/ | Plan XML | RV projects / Before and after in Gatineau |
| /en/resources/rv-solar-panel-installation/ | Plan XML | RV solar panel installation / What to plan before you start / Clinique du VR |
| /en/resources/rv-water-intrusion/ | Plan XML | RV water intrusion / How to recognize it and what to do / Clinique du VR |
| /en/resources/twice-yearly-rv-maintenance/ | Plan XML | Twice-yearly RV maintenance / What to do in spring and fall / Clinique du VR |
| /en/resources/van-life-conversion/ | Plan XML | Van Life Conversion in Gatineau / Transit, ProMaster and Sprinter |
| /en/resources/victron-bluetti-propane-free-rv/ | Plan XML | Victron and Bluetti for a propane-free RV / Clinique du VR |
| /en/service-areas/ | Plan XML | RV service areas in Gatineau and Ottawa / Clinique du VR |
| /en/services/ | Plan XML | Gatineau Services / RV Repair and Bodywork |
| /en/services/auto-truck-bodywork/ | Plan XML | Car, truck and heavy-duty truck bodywork in Gatineau / Clinique du VR |
| /en/services/buying-selling/ | Plan XML | RV buying and selling in Gatineau / Inspection before a transaction |
| /en/services/fiberglass-gelcoat-repair/ | Plan XML | Fiberglass and Gelcoat Repair / RVs and Travel Trailers in Gatineau |
| /en/services/inspection/ | Plan XML | RV Water Leak Inspection in Gatineau / Seals, Roof and Moisture |
| /en/services/maintenance/ | Plan XML | RV Maintenance in Gatineau / Diagnostics, HVAC, Electrical and Seals |
| /en/services/repair/ | Plan XML | RV Repair in Gatineau / Diagnostics, Heating, AC, Electrical and Water Leaks |
| /en/services/rv-bodywork-painting/ | Plan XML | RV bodywork and painting in Gatineau / Clinique du VR |
| /en/services/rv-modification-custom-builds/ | Plan XML | RV Modification in Gatineau / Solar, Lithium and Custom Builds |
| /en/services/rv-polishing/ | Plan XML | RV polishing and protection in Gatineau / Clinique du VR |
| /en/services/solar-panel-installation/ | Plan XML | RV Solar Installation in Gatineau / Lithium Batteries, Victron and Bluetti |
| /en/services/van-life-conversion/ | Redirection | /en/resources/van-life-conversion/ |
| /en/site-map/ | Plan XML | Site map / Clinique du VR |
| /en/store/ | Plan XML | RV Parts and Accessories Store in Gatineau / Clinique du VR |
| /en/thank-you/ | noindex | Thank you / Clinique du VR |
| /faq/ | Plan XML | FAQ VR à Gatineau / Inspection, entretien, réparation / Clinique du VR |
| /magasin/ | Plan XML | Magasin de pièces et accessoires pour VR à Gatineau / Clinique du VR |
| /merci/ | noindex | Merci / Clinique du VR |
| /plan-du-site/ | Plan XML | Plan du site / Clinique du VR |
| /privacy/ | Plan XML | Politique de confidentialité / Clinique du VR |
| /realisations/ | Plan XML | Réalisations VR / Avant-après à Gatineau |
| /realisations/changement-membrane-vr-gatineau/ | Plan XML | Cas réel: changement de membrane de toiture sur un VR à Gatineau / Clinique du VR |
| /realisations/infiltration-toiture-vr-gatineau/ | Plan XML | Cas réel: inspection de VR à Gatineau / Défauts observés et infiltration d'eau / Clinique du VR |
| /realisations/reparation-interieure-vr-apres-infiltration-ottawa/ | Plan XML | Cas réel: réparation intérieure de VR après infiltration à Ottawa / Clinique du VR |
| /realisations/reprise-scellants-vr-gatineau/ | Plan XML | Cas réel: reprise de scellants extérieurs de VR à Gatineau / Clinique du VR |
| /ressources/entretien-vr-deux-fois-par-an/ | Plan XML | Entretien de VR 2 fois par an / Quoi faire au printemps et à l'automne / Clinique du VR |
| /ressources/infiltration-eau-vr/ | Plan XML | Infiltration d'eau de VR / Comment la reconnaître et quoi faire / Clinique du VR |
| /ressources/installation-panneau-solaire-vr/ | Plan XML | Installation de panneau solaire pour VR / Ce qu'il faut prévoir avant de commencer / Clinique du VR |
| /ressources/nano-ceramique/ | Plan XML | Traitement nano céramique / Clinique du VR Gatineau |
| /ressources/pellicule-pare-pierre-ppf/ | Plan XML | PPF transparent et de couleur / Clinique du VR Gatineau |
| /ressources/polissage-correction-peinture/ | Plan XML | Polissage et correction de peinture / Clinique du VR Gatineau |
| /ressources/van-life/ | Plan XML | Conversion Van Life à Gatineau / Transit, ProMaster et Sprinter |
| /ressources/victron-bluetti-autonomie-sans-propane/ | Plan XML | Victron et Bluetti pour un VR autonome sans propane / Clinique du VR |
| /services/ | Plan XML | Services à Gatineau / Réparation de VR et carrosserie |
| /services/carrosserie/ | Plan XML | Carrosserie auto, camion et camion lourd à Gatineau / Clinique du VR |
| /services/entretien/ | Plan XML | Entretien de VR à Gatineau / Diagnostic, chauffage, climatisation et étanchéité |
| /services/esthetique-polissage-cirage/ | Plan XML | Polissage VR et restauration du gelcoat à Gatineau |
| /services/inspection/ | Plan XML | Inspection de fuite d'eau de VR à Gatineau / Joints, toiture et humidité |
| /services/installation-panneaux-solaires/ | Plan XML | Installation solaire VR à Gatineau / Batteries lithium, Victron et Bluetti |
| /services/modification-amenagement/ | Plan XML | Modification de VR à Gatineau / Solaire, lithium et aménagement |
| /services/peinture-vr/ | Plan XML | Peinture complète de VR, roulottes et camions lourds à Gatineau / Clinique du VR |
| /services/reparation-fibre-verre-gelcoat/ | Plan XML | Réparation fibre de verre et gelcoat / VR et roulottes à Gatineau |
| /services/reparation/ | Plan XML | Réparation de VR à Gatineau / Diagnostic, chauffage, climatisation et électricité |
| /services/van-life/ | Redirection | /ressources/van-life/ |
| /services/vente-achat/ | Plan XML | Vente et achat de VR à Gatineau / Inspection avant transaction |
| /soumission-carrosserie/ | Plan XML | Soumission de carrosserie auto et camion / Clinique du VR |
| /soumission-carrosserie/photos/ | noindex | Photos de carrosserie / Clinique du VR |
| /zones-desservies/ | Plan XML | Zones desservies pour les VR à Gatineau et Ottawa / Clinique du VR |
| /zones/entretien-vr-gatineau/ | Plan XML | Entretien de VR à Gatineau / Clinique du VR |
| /zones/fuite-eau-vr-gatineau/ | Plan XML | Fuite d’eau de VR à Gatineau / Clinique du VR |
| /zones/infiltration-eau-roulotte-laurentides/ | Redirection | /ressources/infiltration-eau-vr/ |
| /zones/inspection-vr-outaouais/ | Redirection | /services/inspection/ |
| /zones/reparation-vr-ottawa/ | Plan XML | Réparation de VR à Ottawa / Clinique du VR |

## Livraison et retour arrière

Modifications enregistrées localement dans l’ordre ci-dessous. Aucun push. L’état local préexistant de .astro/settings.json est exclu des commits.

- 3471f75 Fiabiliser les demandes bilingues, les destinations et les avis de disponibilité
- d309653 Prioriser les VR et relier les parcours peinture et polissage FR et EN
- c45e412 Optimiser les ressources locales, les contrastes, la carte et l’indexation
- dd29e13 Afficher les photos disponibles et préciser les demandes de carrosserie

Pour annuler le code sur une branche de correction propre, conserver une copie des modifications locales puis exécuter les commandes suivantes. Le rapport reste disponible. Contrôler les formulaires et les anciennes URL avant toute republication autorisée.

```sh
git revert --no-commit dd29e13 c45e412 d309653 3471f75
npm ci
npm run build
git commit -m "Annuler les corrections du site 2027"
```

### Fichiers modifiés hors rapport

- astro.config.mjs
- package-lock.json
- package.json
- public/llms.txt
- public/netlify-forms.html
- src/components/CaseStudyPageTemplate.astro
- src/components/ContactMap.astro
- src/components/Footer.astro
- src/components/Header.astro
- src/components/ServicePageTemplate.astro
- src/data/case-studies-fr.ts
- src/data/contact-page-en.json
- src/data/contact-page.json
- src/data/home-page-en.json
- src/data/home-page.json
- src/data/service-pages-en.json
- src/data/service-pages.json
- src/layouts/Layout.astro
- src/lib/quote.ts
- src/pages/about.astro
- src/pages/contact.astro
- src/pages/en/about.astro
- src/pages/en/contact.astro
- src/pages/en/index.astro
- src/pages/en/privacy.astro
- src/pages/en/thank-you.astro
- src/pages/index.astro
- src/pages/merci.astro
- src/pages/privacy.astro
- src/pages/realisations.astro
- src/pages/ressources/[esthetique].astro
- src/pages/services/peinture-vr.astro
- src/pages/sitemap.xml.ts
- src/pages/soumission-carrosserie/index.astro
