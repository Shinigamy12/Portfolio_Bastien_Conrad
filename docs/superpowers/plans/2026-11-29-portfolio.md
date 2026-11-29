# Portfolio de stage — Plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** construire le portfolio bilingue FR/EN de Bastien Conrad en Astro (accueil et 7 pages projet par langue), publié sur GitHub Pages, avec deux CV LaTeX sur deux colonnes (un FR, un EN) téléchargeables depuis le site.

**Architecture :** site Astro statique. Le contenu des projets est stocké en Markdown, dans une collection `projects` (un fichier par projet et par langue). Les libellés d'interface et les expériences sont dans `src/i18n/`, et les coordonnées sont définies une seule fois dans `src/config.ts`. Les CV sont compilés à part dans `cv/` (XeLaTeX via `latexmk`) puis copiés dans `public/cv/`. Les tests utilisent `node:test`, qui lit le HTML généré dans `dist/` et le texte extrait des PDF avec `pdftotext`. Aucune dépendance de test n'est ajoutée.

**Tech Stack :** Astro 5 (dernière version stable au moment de l'installation), Node 24, TypeScript ; MiKTeX (XeLaTeX, `paracol`, `fontawesome5`, `tcolorbox`) ; `pdftotext` (déjà installé dans Git Bash) ; GitHub Actions avec `withastro/action`.

**Spec :** `docs/superpowers/specs/2026-11-29-portfolio-design.md`. Le texte des projets se trouve dans `docs/superpowers/specs/2026-11-29-portfolio-contenu-source.md`.

## Global Constraints

- URL du site : `https://shinigamy12.github.io`, servie à la racine, sans `base`. Dépôt GitHub `Shinigamy12.github.io`.
- Langues : `fr` et `en`, toujours préfixées dans l'URL (`/fr/…`, `/en/…`). Les pages projet sont `/fr/projets/<slug>/` et `/en/projects/<slug>/`, avec le même `<slug>` dans les deux langues.
- Coordonnées, chacune définie à un seul endroit pour le site (`src/config.ts`) et à un seul endroit pour les CV (`cv/cv-style.sty`) :
  - email `bastien.conrad@epfedu.fr` ;
  - LinkedIn `https://www.linkedin.com/in/bastien-conrad-b5a148318` ;
  - GitHub `https://github.com/Shinigamy12`.
- Aucun numéro de téléphone, ni sur le site ni dans les CV.
- Le nom de l'entreprise s'écrit toujours « SkinomiX AI ».
- Style visuel : fond clair, une seule couleur d'accent `#2f6fdb`, police système sans empattement, sans animation.
- Ne rien ajouter au contenu que Bastien n'ait écrit, que ce soit dans les fichiers source, dans son CV existant ou dans le document de conception. La traduction anglaise est fidèle, sans enjolivement.
- Commits : aucune ligne `Co-Authored-By` ni aucune mention de Claude dans les messages (consigne globale de Bastien).
- Ne jamais pousser vers GitHub ni créer de dépôt distant sans l'accord explicite de Bastien.

## Review Focus

1. **Changement de langue sur une page projet :** le sélecteur FR | EN doit mener à la même page projet dans l'autre langue, pas à l'accueil. Testé dans la tâche 4.
2. **Lien CV de la mauvaise langue :** la version EN doit pointer vers `/cv/cv-en.pdf`, jamais vers le CV français, et le fichier doit exister dans `dist/`. Testé dans les tâches 3 et 5.
3. **Projet sans lien GitHub (SkinomiX, ventilation, DailyNews, outil de veille) :** sa page n'affiche ni lien vide ni libellé « Voir sur GitHub ». Testé dans la tâche 4.
4. **Aperçu de lien LinkedIn :** chaque page a un `og:title`, un `og:description` et un `og:url` **absolu** (`https://shinigamy12.github.io/...`). Testé dans les tâches 3 et 4.
5. **Ordre de lecture du CV sur deux colonnes :** le texte extrait du PDF doit garder chaque section d'un seul tenant, ce que vérifie le test sur l'ordre des 4 projets. Il doit aussi tenir sur une page et ne contenir aucun numéro de téléphone. Testé dans la tâche 5.

---

## Structure des fichiers

```
astro.config.mjs            site, i18n
package.json                scripts : dev, build, test, cv
src/config.ts               SITE_URL, EMAIL, LINKEDIN, GITHUB, CV_PATH
src/i18n/ui.ts              libellés FR/EN + fonction t(lang, key)
src/i18n/experiences.ts     les 3 expériences, FR/EN
src/content.config.ts       schéma de la collection projects
src/content/projects/fr/<slug>.md   (7 fichiers)
src/content/projects/en/<slug>.md   (7 fichiers)
src/layouts/Base.astro      <head> (meta et OG), en-tête, pied de page
src/components/ContactButtons.astro
src/components/ProjectCard.astro    (variante "featured" ou "compact")
src/pages/index.astro                     redirection côté client vers /fr/
src/pages/[lang]/index.astro              accueil
src/pages/fr/projets/[slug].astro         page projet FR
src/pages/en/projects/[slug].astro        page projet EN (même composant)
src/components/ProjectPage.astro          corps commun des pages projet
public/cv/cv-fr.pdf, cv-en.pdf            copiés par `npm run cv`
public/og.png                             image d'aperçu générique
cv/cv-style.sty, cv/cv-fr.tex, cv/cv-en.tex, cv/photo.jpg (existe déjà)
tests/site.test.mjs, tests/cv.test.mjs
.github/workflows/deploy.yml
.gitignore                  node_modules, dist, .astro, .superpowers, cv/*.aux etc.
```

Slugs, identiques en FR et en EN : `tower-defense`, `skinomix`, `outil-veille`, `epf-core`, `ventilation`, `devopsapp`, `dailynews`.

---

### Task 1 : Socle Astro, configuration et dépôt git local

**Files :**
- Create : `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `src/config.ts`, `src/i18n/ui.ts`, `src/pages/index.astro`, `src/pages/[lang]/index.astro` (squelette), `tests/site.test.mjs`

**Interfaces :**
- Produces :
  - `src/config.ts` exporte `SITE_URL = "https://shinigamy12.github.io"`, `EMAIL`, `LINKEDIN`, `GITHUB` (valeurs des Global Constraints) et `cvPath(lang: Lang): string`, qui renvoie `/cv/cv-fr.pdf` ou `/cv/cv-en.pdf`.
  - `src/i18n/ui.ts` exporte `type Lang = "fr" | "en"`, `LANGS: Lang[]`, `t(lang: Lang, key: UiKey): string` et `projectsBase(lang: Lang)`, qui renvoie `"/fr/projets"` ou `"/en/projects"`.
  - Script `npm test` = `npm run build && node --test tests/`.

- [ ] **Step 1 : initialiser le dépôt et Astro.** Lancer `git init`, puis `npm create astro@latest . -- --template minimal --typescript strict --no-install --no-git`, puis `npm install`. Écrire `.gitignore` (node_modules, dist, .astro, .superpowers, `cv/*.aux`, `cv/*.log`, `cv/*.fls`, `cv/*.fdb_latexmk`, `cv/*.out`, `cv/*.xdv`, `cv/*.pdf`).
- [ ] **Step 2 : écrire le test en échec** dans `tests/site.test.mjs` :
  - `test("accueils FR et EN générés")` vérifie que `dist/fr/index.html` et `dist/en/index.html` existent ;
  - `test("racine redirige vers /fr/")` vérifie que `dist/index.html` contient `/fr/` dans une balise `meta http-equiv="refresh"` **et** dans un lien visible, pour le cas où JS et meta seraient ignorés.
- [ ] **Step 3 : lancer `npm test`.** Attendu : FAIL, les fichiers n'existent pas.
- [ ] **Step 4 : configurer et implémenter.**
  - `astro.config.mjs` : `site: SITE_URL`, `i18n: { locales: ["fr","en"], defaultLocale: "fr", routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false } }`, `trailingSlash: "always"`.
  - `[lang]/index.astro` : `getStaticPaths` sur `LANGS`, page minimale pour l'instant.
  - `src/pages/index.astro` : redirection meta vers `/fr/`, avec un petit script qui envoie vers `/en/` si `navigator.language` ne commence pas par `fr`.
- [ ] **Step 5 : lancer `npm test`.** Attendu : PASS.
- [ ] **Step 6 : commit** `chore: socle Astro bilingue`.

---

### Task 2 : Collection des projets et contenu FR/EN

**Files :**
- Create : `src/content.config.ts`, les 14 fichiers `src/content/projects/{fr,en}/<slug>.md`, `src/i18n/experiences.ts`
- Modify : `tests/site.test.mjs`

**Interfaces :**
- Consumes : `Lang` (tâche 1).
- Produces :
  - collection `projects` (loader `glob` sur `src/content/projects/**/*.md`). L'id est `"<lang>/<slug>"`. Le schéma zod :
    ```ts
    { title: string, role: string,        // rôle affiché sur la carte, ex. "Chef de projet · équipe de 4"
      summary: string,                    // une ligne pour la carte
      context: string,                    // ex. "Projet EPF", "Projet personnel"
      year: string, team?: string, duration?: string,
      tech: string[], github?: url, featured: boolean, order: number,
      ongoing: boolean (défaut false) }
    ```
  - `experiences.ts` exporte `experiences: Record<Lang, {title: string, when?: string, text: string}[]>`, dans l'ordre Bleu-Blanc-Zèbre, Team communication EPF, Eurovia.
- Le corps Markdown porte les sections sous forme de titres `##`, dans l'ordre fixé par le document de conception (Le projet / Mon rôle / Les difficultés / Mes décisions / Ce que j'ai appris). Une section n'est écrite que si le texte source existe. Pour SkinomiX (`ongoing: true`), le dernier titre est « Ce que j'apprends » (EN : « What I'm learning »), et le paragraphe « Comment nous travaillons » est fondu dans « Le projet ». Les titres EN sont The project / My role / The challenges / My decisions / What I learned.
- Valeurs `featured` et `order` : tower-defense 1, skinomix 2, outil-veille 3, epf-core 4 (`featured: true`) ; ventilation 5, devopsapp 6, dailynews 7 (`featured: false`).
- Valeurs `role` pour les cartes : tower-defense « Chef de projet · équipe de 4 » ; skinomix « Développeur · projet client » ; outil-veille « Product owner · projet personnel » ; epf-core « Développeur · équipe de 5 » ; ventilation « Développeur · projet à 24 » ; devopsapp « TP avec Takima » ; dailynews « Projet personnel ».
- DailyNews : `tech: ["Python"]` seulement, sans mention « à compléter » visible.

- [ ] **Step 1 : écrire le test en échec.**
  - `test("7 pages projet par langue")` : `dist/fr/projets/<slug>/index.html` et `dist/en/projects/<slug>/index.html` existent pour les 7 slugs.
  - `test("SkinomiX orthographié correctement")` : aucun fichier HTML de `dist/` ne contient `Skinomyx`.
  - Le test échouera de toute façon tant que la tâche 4 n'est pas faite. Pour cette tâche, la vérification passe par le build, qui valide le schéma.
- [ ] **Step 2 : écrire le schéma et les 7 fichiers FR** à partir du fichier source (texte repris tel quel, coquilles corrigées). **Puis les 7 fichiers EN**, traduits fidèlement.
- [ ] **Step 3 : lancer `npm run build`.** Attendu : succès, aucune erreur de schéma. Une erreur zod sur un champ signifie qu'un frontmatter est incomplet.
- [ ] **Step 4 : commit** `feat: contenu des projets FR/EN`.

---

### Task 3 : Mise en page commune et page d'accueil

**Files :**
- Create : `src/layouts/Base.astro`, `src/components/ContactButtons.astro`, `src/components/ProjectCard.astro`, `public/og.png` (image sobre de 1200×630 : nom et titre sur fond clair, générée une fois, par exemple avec un SVG converti, ou dessinée à la main)
- Modify : `src/pages/[lang]/index.astro`, `src/i18n/ui.ts`, `tests/site.test.mjs`

**Interfaces :**
- Consumes : `config.ts`, `ui.ts`, la collection `projects`, `experiences`.
- Produces :
  - `Base.astro` reçoit `{ lang: Lang, title: string, description: string, altPath: string }`. `altPath` est l'URL de la même page dans l'autre langue, utilisée par le sélecteur FR | EN et par `<link rel="alternate" hreflang>`. Le composant rend `og:title`, `og:description`, `og:url` (absolu, construit avec `new URL(Astro.url.pathname, SITE_URL)`), `og:image` (absolu, `/og.png`) et `html lang`.
  - `ContactButtons.astro` reçoit `{ lang }` et rend les boutons CV (`cvPath(lang)`, attribut `download`), « Me contacter » (`mailto:EMAIL`) et LinkedIn.
  - `ProjectCard.astro` reçoit `{ project, lang, variant: "featured" | "compact" }`.
- Texte exact de l'accueil (FR ; EN traduit dans `ui.ts`) :
  - surtitre « STAGE DE FIN D'ÉTUDES · 6 MOIS · DÈS FIN JANVIER 2027 » ;
  - titre « Chef de projet, avec une vraie base technique. » ;
  - phrase « Élève ingénieur EPF, spécialisation Numérique. J'organise les équipes, je mène les sprints, je livre, et je parle le langage des développeurs. » ;
  - trois rôles :
    - « Chef de projet » / « d'une équipe de 4 sur un jeu Unity, en sprints de 2 semaines » ;
    - « Développeur » / « d'applications web et logicielles, en équipe Agile, du besoin au déploiement » ;
    - « Product owner » / « de mes propres outils, de l'idée à un produit qui tourne tout seul ».
- Ordre des sections et navigation : voir « Page d'accueil » dans le document de conception. Les ancres des sections sont `id="projets"`, `id="experiences"` et `id="contact"`, identiques dans les deux langues, et la tâche 4 s'en sert. La maquette de référence est `.superpowers/brainstorm/957-1795952094/content/premier-ecran-v3.html`, option A1.

- [ ] **Step 1 : écrire les tests en échec.**
  - `test("accueil FR : message et rôles")` : `dist/fr/index.html` contient « Chef de projet, avec une vraie base technique », « Product owner » et « du besoin au déploiement ».
  - `test("CV de la bonne langue")` : le HTML FR contient `href="/cv/cv-fr.pdf"` et pas `cv-en.pdf` ; l'inverse pour l'EN.
  - `test("contacts")` : les deux accueils contiennent `mailto:bastien.conrad@epfedu.fr` et `linkedin.com/in/bastien-conrad-b5a148318`, et aucun ne correspond à `/0[67]( ?\d{2}){4}/`.
  - `test("aperçus de lien accueil")` : `og:url` vaut `https://shinigamy12.github.io/fr/` (et `/en/` pour l'EN) ; `og:image` commence par `https://shinigamy12.github.io/`.
  - `test("projets phares dans l'ordre")` : dans le HTML FR, l'indice de « Tower defense » est inférieur à celui de « SkinomiX », lui-même inférieur à celui de « Outil de veille », lui-même inférieur à celui de « EPF Core ».
- [ ] **Step 2 : lancer `npm test`.** Attendu : FAIL sur ces tests.
- [ ] **Step 3 : implémenter** les composants et l'accueil. Le CSS va dans un `<style is:global>` de `Base.astro`. La page doit être lisible sur mobile : une seule colonne sous 720 px, et les trois rôles empilés.
- [ ] **Step 4 : lancer `npm test`.** Attendu : PASS. Vérifier aussi à l'œil avec `npm run dev`, à 375 px et 1280 px de large.
- [ ] **Step 5 : commit** `feat: accueil bilingue`.

---

### Task 4 : Pages projet

**Files :**
- Create : `src/components/ProjectPage.astro`, `src/pages/fr/projets/[slug].astro`, `src/pages/en/projects/[slug].astro`
- Modify : `tests/site.test.mjs`

**Interfaces :**
- Consumes : `Base`, `ContactButtons`, la collection `projects`, `projectsBase(lang)`.
- Produces : `ProjectPage.astro` reçoit `{ lang: Lang, slug: string }`. Les deux fichiers de route ne font qu'un `getStaticPaths` filtré sur la langue, puis `<ProjectPage>`.
- Contenu de la page, dans l'ordre :
  - `ContactButtons` en haut ;
  - le titre ;
  - une ligne de métadonnées : `context · year · team · duration`, en sautant les champs vides, avec la mention « En cours » / « Ongoing » si `ongoing` ;
  - les technos ;
  - le corps Markdown ;
  - le lien discret « Voir le projet sur GitHub » / « View on GitHub », seulement si `github` est renseigné ;
  - en bas, « ← Tous les projets » (vers `/<lang>/#projets`) et « Projet suivant → » (le projet d'`order` suivant, en revenant au premier après le dernier).
- `altPath` = `projectsBase(autreLangue)/<slug>/`.

- [ ] **Step 1 : écrire les tests en échec.**
  - `test("sélecteur de langue sur page projet")` : `dist/fr/projets/tower-defense/index.html` contient `href="/en/projects/tower-defense/"`, et réciproquement.
  - `test("GitHub seulement si présent")` : la page `tower-defense` contient `github.com/Shinigamy12/ProjectVideoGame_TowerDefense_EPF_2026-2027` ; la page `skinomix` ne contient ni « Voir le projet sur GitHub » ni `href=""`.
  - `test("SkinomiX en cours")` : la page FR contient « Ce que j'apprends » et « En cours ».
  - `test("aperçus de lien projet")` : `og:url` de la page FR tower-defense vaut `https://shinigamy12.github.io/fr/projets/tower-defense/`.
  - `test("projet suivant boucle")` : la page `dailynews` (order 7) renvoie vers `/fr/projets/tower-defense/`.
  - Les tests de la tâche 2 (7 pages par langue, aucun « Skinomyx ») doivent maintenant passer.
- [ ] **Step 2 : lancer `npm test`.** Attendu : FAIL sur ces tests.
- [ ] **Step 3 : implémenter** `ProjectPage.astro` et les deux routes.
- [ ] **Step 4 : lancer `npm test`.** Attendu : tous les tests du site passent.
- [ ] **Step 5 : commit** `feat: pages projet`.

---

### Task 5 : CV LaTeX FR et EN

**Files :**
- Create : `cv/cv-style.sty`, `cv/cv-fr.tex`, `cv/cv-en.tex`, `scripts/build-cv.mjs`, `tests/cv.test.mjs`
- Modify : `package.json` (script `"cv": "node scripts/build-cv.mjs"`), `public/cv/` (les PDF générés sont commités)

**Interfaces :**
- Produces : `public/cv/cv-fr.pdf`, `public/cv/cv-en.pdf`, qui sont les chemins utilisés par `cvPath()` (tâche 1).
- `cv-style.sty` définit une seule fois `\cvemail`, `\cvlinkedin`, `\cvgithub` et `\cvportfolio` (`shinigamy12.github.io`), plus la couleur d'accent `#2f6fdb` et les macros de section et de projet. Le reste de la mise en forme est libre, dans l'esprit du document de conception.
- Mise en page : XeLaTeX, A4, une page. L'en-tête (nom et titre) occupe toute la largeur. En dessous, `paracol` avec deux colonnes : la colonne principale à gauche (environ 66 %), la latérale à droite (environ 34 %). La colonne principale est placée en premier dans la source pour être lue en premier par les ATS. Le fond de la latérale est coloré clair avec `\backgroundcolor` de paracol, sans boîte flottante. La photo n'apparaît que dans `cv-fr.tex`, en haut de la latérale, recadrée en cercle (`tcolorbox` ou `tikz` clip).
- Contenu exact : ce que liste la section « CV » du document de conception. Le titre FR est « Chef de projet, avec une vraie base technique », et la ligne en dessous « Stage de fin d'études de 6 mois dès le 25 janvier 2027 · gestion de projet / développement ». Les projets, dans l'ordre : Tower defense, SkinomiX AI, Outil de veille, EPF Core, chacun avec 2 à 4 puces tirées du fichier source et du CV existant.
- `build-cv.mjs` lance `latexmk -xelatex -interaction=nonstopmode -cd cv/cv-fr.tex` (puis la même chose pour `en`), copie `cv/cv-*.pdf` dans `public/cv/` et s'arrête avec un code non nul si une compilation échoue.

- [ ] **Step 1 : écrire le test en échec** dans `tests/cv.test.mjs`. Il extrait le texte de chaque PDF avec `pdftotext -enc UTF-8 <pdf> -`, et les pages avec `pdfinfo` si disponible, sinon en comptant `\f` dans la sortie.
  - `test("une page")` : chaque PDF fait exactement 1 page.
  - `test("coordonnées sans téléphone")` : le texte contient `bastien.conrad@epfedu.fr` et `shinigamy12.github.io`, et ne correspond pas à `/0[67]( ?\d{2}){4}/`.
  - `test("ordre de lecture")` : dans le texte extrait, les indices de « Tower defense », « SkinomiX AI », « Outil de veille » (EN : « Job-search ») et « EPF Core » sont strictement croissants, et aucune ligne de la colonne latérale (par exemple « TOEIC ») n'apparaît entre « Tower defense » et « EPF Core ».
  - `test("EN en anglais")` : `cv-en.pdf` contient « Project manager » et pas « Chef de projet ».
- [ ] **Step 2 : lancer `node --test tests/cv.test.mjs`.** Attendu : FAIL, les PDF n'existent pas.
- [ ] **Step 3 : écrire `cv-style.sty`, `cv-fr.tex`, `cv-en.tex` et `build-cv.mjs`.** Lancer `npm run cv`. Si MiKTeX demande à installer un paquet manquant, l'accepter : c'est un paquet LaTeX, pas un logiciel externe.
- [ ] **Step 4 : lancer `node --test tests/cv.test.mjs`.** Attendu : PASS. Si le test d'ordre échoue, revoir l'usage de `paracol` (synchronisation `\switchcolumn`) plutôt que d'assouplir le test.
- [ ] **Step 5 : contrôle visuel.** Ouvrir les deux PDF et vérifier qu'aucun texte ne déborde, que la photo est nette et que les colonnes sont équilibrées. Montrer les PDF à Bastien.
- [ ] **Step 6 : commit** `feat: CV LaTeX FR et EN`.

---

### Task 6 : Publication GitHub Pages et guide de mise à jour

**Files :**
- Create : `.github/workflows/deploy.yml`, `README.md`

- [ ] **Step 1 : écrire le workflow.** Il se déclenche sur `push` vers `main` et sur `workflow_dispatch`. Il utilise `withastro/action` (version majeure courante) puis `actions/deploy-pages`, avec les permissions `pages: write` et `id-token: write`. Les PDF sont déjà commités : le workflow ne compile pas LaTeX.
- [ ] **Step 2 : écrire le `README.md`** en français, en moins de 40 lignes. Il explique comment ajouter ou modifier un projet (créer `fr/<slug>.md` et `en/<slug>.md`), changer l'email (`src/config.ts` et `cv/cv-style.sty`, puis `npm run cv`), et lancer `npm run dev`, `npm test` et `npm run cv`.
- [ ] **Step 3 : lancer `npm test` et `node --test tests/cv.test.mjs`.** Attendu : tout passe.
- [ ] **Step 4 : commit** `chore: déploiement GitHub Pages`.
- [ ] **Step 5 : mise en ligne, à faire par Bastien ou avec son accord explicite.** Créer le dépôt public `Shinigamy12.github.io` sur GitHub, ajouter le remote, puis `git push -u origin main`. Dans Settings → Pages, choisir la source « GitHub Actions ». Vérifier que `https://shinigamy12.github.io/` redirige vers `/fr/` et que les deux CV se téléchargent.
- [ ] **Step 6 : relecture par Bastien** de la traduction anglaise, sur le site en ligne ou avec `npm run dev`.

---

## Hors plan (contenu attendu de Bastien, non bloquant)

- La ligne « Mon rôle » de SkinomiX AI : elle s'ajoute plus tard dans `skinomix.md` (FR et EN).
- Les outils et les API de DailyNews : à ajouter dans `tech` et dans le texte.
