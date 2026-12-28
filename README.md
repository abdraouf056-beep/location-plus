# Location Plus

Application web de gestion de location de voitures adaptée au marché algérien (Wilayas, tarification en DZD, simulation de devis, gestion de flotte, réservations, impression de contrats et intégration de contact).

## Fonctionnalités principales

- **Interface White & Emerald** : design clair et responsive avec CSS modulaire (`variables.css`, `base.css`, `components.css`).
- **Recherche et filtrage** : recherche instantanée, filtrage par wilaya, catégorie et statut, plus tri par prix.
- **Simulateur de devis** : calcul automatique selon la durée, l'assurance tous risques et la livraison.
- **Gestion de flotte et réservations** : tableau de bord (`pages/admin.html`), détection des conflits de dates, export/import JSON et impression de contrat.
- **Intégration agence** : liens directs vers téléphone, WhatsApp et Google Maps, avec repli automatique des images (`assets/images/`).

## Structure du projet

```text
Location Plus/
├── index.html
├── css/
│   ├── variables.css
│   ├── base.css
│   └── components.css
├── js/
│   ├── data.js
│   ├── pricing.js
│   ├── app.js
│   └── admin.js
├── pages/
│   ├── fleet.html
│   ├── booking.html
│   └── admin.html
└── assets/
    └── images/
