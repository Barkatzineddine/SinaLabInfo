# SinaLabInfo : site vitrine du laboratoire SinaLab

Site public du laboratoire, en React. Il présente le laboratoire et ses services, affiche les actualités publiées par l'administrateur et propose les formulaires de réservation, d'avis et de candidature.
Les données et les formulaires sont traités par le back-office [SinaLab](https://github.com/Barkatzineddine/SinaLab), qui doit tourner en parallèle.

## Démarrage

Prérequis : Node.js 22 ou plus récent.

```bash
npm install
cp .env.example .env   # VITE_API_URL = adresse du back-office SinaLab
npm run dev            # http://localhost:5173
```

Côté back-office, `FRONT_URL` doit correspondre à l'adresse de ce site (par défaut `http://localhost:5173`).

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Version de production dans `dist/` |
| `npm run preview` | Aperçu local de la version de production |

## Mise à jour 2026

- Passage de Create React App (abandonné) à Vite.
- React 19, React Router 7, Swiper 14 et dépendances à jour.
- Adresse du back-office configurable (`VITE_API_URL`) au lieu de `localhost:8000` écrit en dur.
