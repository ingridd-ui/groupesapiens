# Groupe Sapiens International — Refonte du site institutionnel

Application web institutionnelle développée avec **Next.js (App Router)**, **TypeScript strict**, **React** et **Tailwind CSS**, intégrant les contenus authentiques reconstitués depuis les archives historiques de `groupesapiens.com` (2012–2022).

## Démarrage local

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Scripts disponibles

- `npm run dev` : serveur de développement local
- `npm run typecheck` : vérification TypeScript stricte (`tsc --noEmit`)
- `npm run lint` : analyse statique ESLint / Next.js
- `npm run build` : compilation de production
- `npm run start` : démarrage du build de production

## Structure du projet

- `src/app/` : routes App Router (`/`, `/le-groupe`, `/domaines-intervention`, `/projets-et-realisations`, `/publications-et-ressources`, `/archives`, `/contact`, `/api/contact`, `sitemap.ts`, `robots.ts`)
- `src/content/` : données éditoriales structurées et typées (`site.ts`, `expertise.ts`, `standards.ts`, `projects.ts`)
- `src/components/` : composants d'interface réutilisables (`layout/`, `sections/`, `ui/`)
- `public/logos/` et `public/documents/` : logo authentique et 7 guides PDF de standards internationaux
- `migration/` : archive structurée de la reconstitution Wayback Machine (inventaires CSV, HTML/textes originaux, médias, `rapport-migration.md`)

## Gestion éditoriale

Les contenus sont centralisés dans `src/content/` sous forme de fichiers TypeScript typés, faciles à mettre à jour et versionnés dans Git. Si plusieurs éditeurs doivent publier régulièrement des actualités sans passer par Git, l'ajout ultérieur d'un CMS headless léger (ex. Sanity ou Keystatic) avec rôles et prévisualisation est recommandé.

## Plan de mise en production & Procédure de retour arrière (Vercel / DNS)

1. **Prévisualisation** : valider le déploiement Preview dans l'équipe Vercel `ingridd`.
2. **Validation éditoriale** : confirmer les coordonnées de contact actuelles (Ouagadougou), fournir le fichier source vectoriel officiel du logo et valider les mentions clients.
3. **Bascule DNS** : pointer `groupesapiens.com` (`A` / `ALIAS`) et `www.groupesapiens.com` (`CNAME`) vers Vercel uniquement après validation explicite.
4. **Retour arrière** : en cas d'anomalie post-bascule, rétablir l'enregistrement `A` sur `50.87.140.170` ou effectuer un *Instant Rollback* sur le déploiement précédent dans Vercel.
