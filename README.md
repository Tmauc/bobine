# Bobine

Guides francophones de montage et d’étalonnage dans DaVinci Resolve. Projet indépendant de Blackmagic Design. Astro 7 pré-rend le contenu public en français à la racine. Cloudflare Workers sert l’administration React 19 et la collecte d’audience. Effect et D1 gèrent les données dynamiques.

## Développement

Utilise la version Node de `.nvmrc` et la version de pnpm indiquée dans `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

Le rendu statique fonctionne sans compte ni secret Cloudflare. Pour ouvrir l’administration locale, renseigne les trois secrets de `.dev.vars.example` dans `.dev.vars`, avec un mot de passe haché par `pnpm run admin:hash`. Ne versionne jamais ces valeurs. En production, la base D1 doit être liée et les migrations de `db/migrations` appliquées.

## Contenu

Consulte [le modèle et les exemples](docs/content-model.md). Les neuf collections de `src/content`, déclarées dans `src/content.config.ts`, sont validées par les schémas Zod de `src/lib/content/schemas.ts`. Un chapitre utilise le Markdown, les autres fiches du JSON. Les chemins relatifs sans extension servent d’identifiants. Le slug français donne l’URL publique.

L’import initial est facultatif. Il accepte le chemin du book et celui de son index de métadonnées. Il crée uniquement les fichiers absents. Une correction se fait dans le dépôt, sans réimport.

```sh
node scripts/import-book.mjs ../book-montage/book ../book-montage/matiere/INDEX.md
```

Seuls les chapitres, le catalogue JSON, le relevé des sources, les schémas SVG originaux et l’index de métadonnées sont lus. Les dates de consultation correspondent au relevé local. Aucune vidéo externe n’est recopiée. Le lecteur YouTube ou TikTok se charge sur demande. Les liens sources restent utilisables sans JavaScript.

Les textes de l’interface sont dans les dictionnaires i18n et les gabarits. L’administration conserve les deux langues et les corrections D1. L’accueil et les pages légales affichent ces corrections en développement. En production, les pages pré-rendues utilisent les fichiers versionnés. Reporte les corrections dans le dictionnaire français avant de reconstruire le site.

## Contrôles

- `pnpm run test:content` vérifie les schémas, URL, références, liens et crédits.
- `pnpm run check:ci` ajoute ESLint, TypeScript, Knip, Prettier et Vitest.
- `pnpm run build` pré-rend le site et lance `pnpm run test:dist`. Le contrôle vise la sortie effective de l’adaptateur Cloudflare, sous `.cloudflare/output/v1`, ou `dist` pour une sortie Astro classique.
- `pnpm run test:e2e` lance Chromium et axe sur trois tailles d’écran. Pour installer le navigateur dans le projet, lance `PLAYWRIGHT_BROWSERS_PATH="$PWD/node_modules/.cache/pw" pnpm exec playwright install chromium --only-shell`. Le script de test détecte ce cache local.
- `pnpm run check:full` enchaîne les contrôles, la construction et les tests de bout en bout.

Les nouvelles rubriques se déclarent dans `src/config/navigation.ts`. Le plan de site et les chemins admis par la mesure d’audience sont produits par `src/lib/content/paths.ts`.

## Identité et publication

Le site est en ligne sur [bobine.mauc.ai](https://bobine.mauc.ai). Le domaine, le nom public, l’éditeur et le contact se changent dans `src/config/site.ts`. Le nom du paquet détermine les noms du Worker et de D1, avec un test de cohérence. L’identifiant D1 est dans `cloudflare.config.ts`.

Si le nom ou l’identité visuelle change, régénère la carte de partage avec `pnpm run og:generate` et relis les mentions légales. Avant chaque publication, lance `pnpm run check:full` et fais valider les nouvelles sources, les droits et les indications de version du logiciel.

## Licence

Le code est sous [licence MIT](LICENSE). La licence ne couvre ni les textes des guides (`src/content`), ni les images et vidéos de Mauc (`public/media`, `public/og`) : tous droits réservés. Les images et sons de tiers gardent leur licence, indiquée dans `src/data/asset-credits.json`, et les polices la leur, dans `public/licenses`.
