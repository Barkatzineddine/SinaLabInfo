# SinaLabInfo : site vitrine du laboratoire SinaLab

Site public du laboratoire, en React. Il présente le laboratoire et ses services (catalogue des analyses, bilans, FAQ), affiche les publications de l'administrateur et propose les formulaires de réservation, d'avis et de candidature.
Les publications et les formulaires sont traités par le back-office [SinaLab](https://github.com/Barkatzineddine/SinaLab), qui doit tourner en parallèle.

> Site de démonstration : projet étudiant. Le laboratoire et ses coordonnées sont fictifs ; n'envoyez pas de données personnelles réelles.

## Démarrage

Prérequis : Node.js 22 ou plus récent.

```bash
npm install
cp .env.example .env.development.local   # VITE_API_URL = adresse du back-office (lu par le serveur de développement uniquement)
npm run dev            # http://localhost:5173
```

Côté back-office, `FRONT_URL` doit correspondre à l'adresse de ce site (par défaut `http://localhost:5173`) : elle sert au CORS, au contrôle d'origine des formulaires publics et aux redirections après envoi.

## Configuration

| Variable | Rôle |
| --- | --- |
| `VITE_API_URL` | Adresse du back-office (ex. `https://back-office.example.com`). **Obligatoire pour `npm run build`** : la compilation de production s'arrête si elle manque, pour ne jamais publier un site qui appellerait `localhost`. En développement, `http://localhost:8000` est utilisé par défaut. |

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Version de production dans `dist/` (exige `VITE_API_URL`) |
| `npm run preview` | Aperçu local de la version de production |

## Déploiement (application monopage)

Le site utilise React Router : l'hébergeur doit renvoyer `index.html` pour toutes les adresses (`/catalogue`, `/publications/…`, ainsi que les redirections du back-office comme `/reservation?envoye=1`).

- **Netlify** : `public/_redirects` (`/* /index.html 200`) est copié dans `dist/` à la compilation.
- **GitHub Pages** et hébergeurs sans règle de réécriture : la compilation copie aussi `dist/index.html` en `dist/404.html` (plugin dans `vite.config.js`).
- **Vercel** : ajouter un `vercel.json` avec `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`.
- **Nginx** : `try_files $uri /index.html;`.

## Organisation du code

| Dossier | Contenu |
| --- | --- |
| `src/content/` | Contenu éditorial : coordonnées et horaires (`siteInfo.js`), analyses, spécialités, bilans, FAQ, conseils, offres d'emploi |
| `src/pages/` | Une page par route |
| `src/components/` | Mise en page (`Layout`, `Nav`, `Footer`), composants réutilisables, sections de l'accueil (`home/`), champs de formulaire (`forms/`) |
| `src/hooks/` | `usePublicForm` (envoi des formulaires publics), `usePublications` |
| `src/lib/` | Appels au back-office, validation, messages d'erreur |
| `src/index.css` | Variables de design (couleurs bordeaux, typographie Poppins, rayons, ombres), base, composants partagés, en-tête et pied de page |
| `src/styles/` | Styles propres à une page, importés par cette page (chargés avec elle) |
| `src/assets/` | Logo et images WebP |

### Routes

`/`, `/catalogue`, `/reservation`, `/faq`, `/publications`, `/publications/:id`, `/recrutement`, `/recrutement/candidature`, `/offres`, `/connaitre`, `/confidentialite`, `/mentions-legales` et une page 404.
Les anciennes adresses redirigent en conservant les paramètres : `/resarvation`, `/publication?id=…`, `/RecrutementForm`, `/Offres`.

### Formulaires publics

Les formulaires sont envoyés par `fetch` avec l'en-tête `Accept: application/json`, sans cookie. Le back-office répond en JSON (`{ ok, message, error, fields }`) et le site affiche le message dans une zone `role="status"` ou `role="alert"`. Sans JavaScript, l'envoi classique du formulaire fonctionne aussi : le back-office redirige vers la page avec `?envoye=1` ou `?erreur=<code>`.

## Mise à jour 2026

- Passage de Create React App (abandonné) à Vite, React 19 et React Router 7.
- Contenu réécrit en français (catalogue de 29 analyses, FAQ, bilans, offres d'emploi), coordonnées fictives et mention « site de démonstration ».
- Mise en page commune, routes renommées avec redirections, titre et description par page, gestion des erreurs.
- Formulaires accessibles avec validation, consentement et messages de confirmation.
- Suppression de Bootstrap (CDN) et des dépendances devenues inutiles (AOS, Framer Motion, Swiper, react-select, react-paginate, react-scroll).
- Nouvelle charte graphique (bordeaux #740606, Poppins), adaptée aux mobiles, tablettes et grands écrans ; focus visible, lien d'évitement, respect de « réduire les animations ».
- Pages chargées à la demande (`React.lazy`) : seul le code de l'accueil est inclus dans le fichier JavaScript initial ; React et le routeur sont dans un fichier séparé, mis en cache entre deux versions du site.
- Images converties en WebP (quelques dizaines de Ko chacune), favicon, icônes d'application et image de partage (Open Graph) générées à partir du logo.
