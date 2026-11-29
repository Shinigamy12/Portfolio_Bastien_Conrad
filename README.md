# Portfolio de Bastien Conrad

Site bilingue (FR/EN) en Astro, publié sur GitHub Pages : https://shinigamy12.github.io/Portfolio_Bastien_Conrad/

## Commandes

- `npm run dev` : serveur local.
- `npm test` : build puis 19 tests (site et CV).
- `npm run cv` : compile `cv/cv-fr.tex` et `cv/cv-en.tex` (latexmk, MiKTeX requis) et copie les PDF dans `public/cv/`. Les PDF sont commités : la CI ne compile pas LaTeX.

## Ajouter ou modifier un projet

1. Créer `src/content/projects/fr/<slug>.md` et `src/content/projects/en/<slug>.md` (même slug).
2. Renseigner le frontmatter : `title`, `role`, `summary`, `context`, `year`, `tech[]`, `featured`, `order`, `ongoing`, et si besoin `team`, `duration`, `github`.
3. Écrire le texte en Markdown : les titres de section sont dans le corps du fichier.

Les expériences sont dans `src/i18n/experiences.ts`, les libellés de l'interface dans `src/i18n/ui.ts`.

## Changer l'email (ou un lien de contact)

1. Modifier `src/config.ts` (site) et `cv/cv-style.sty` (CV).
2. Lancer `npm run cv`, puis `npm test`.
3. Commiter les PDF mis à jour.

## Publication

Chaque `push` sur `main` déclenche `.github/workflows/deploy.yml`.
Réglage unique : Settings > Pages > Source « GitHub Actions ».
