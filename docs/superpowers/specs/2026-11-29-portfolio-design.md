# Portfolio de stage — Conception

Date : 2026-11-29 · Statut : à valider par Bastien (corrections du 29/11 intégrées)

## Intention

Bastien, élève ingénieur à l'EPF (spécialisation Numérique), cherche un stage de fin d'études de 6 mois à partir de fin janvier 2027, en France ou en Angleterre. Il vise des postes de chef de projet, de chef de projet IT ou d'assistant producer, et aussi de développeur web ou applicatif. Le jeu vidéo fait partie des secteurs visés, sans être le seul : banque, conseil et tech comptent aussi.

Le portfolio s'adresse aux recruteurs et aux managers de ces entreprises. Il doit :
1. faire comprendre en moins d'une minute que Bastien est **un chef de projet avec une vraie base technique** ;
2. pousser le visiteur à **télécharger le CV ou à le contacter** (email, LinkedIn).

Le site met en avant la façon dont Bastien mène ses projets et ce qu'il en a appris, pas le code ni le visuel.

## Objectifs, non-objectifs, anti-objectifs

- **Objectifs :** un message clair dès le premier écran ; CV et contact accessibles partout ; une page par projet, avec une adresse propre à glisser dans une candidature ; un site en français et en anglais ; des mises à jour faciles faites par Bastien lui-même.
- **Non-objectifs :** blog, formulaire de contact, animations élaborées, mise en avant du code, CMS.
- **Anti-objectifs (échec même si le site fonctionne) :** un site qui ressemble au portfolio d'un développeur (dépôts et captures d'écran au premier plan) ; un site qui impressionne visuellement mais noie le message ; un vocabulaire propre à un seul secteur (par exemple un site trop « jeu vidéo ») qui ferait fuir un recruteur de banque ou de conseil ; un contenu qui exagère les rôles ou les compétences.

## Contraintes

- Bilingue FR / EN, avec un sélecteur de langue sur chaque page. Les deux versions doivent avoir le même contenu.
- Le texte doit rester lisible par un recruteur pressé, quel que soit son secteur.
- Hébergement gratuit, site statique.
- Lisible sur mobile : beaucoup de recruteurs ouvrent les liens LinkedIn sur leur téléphone.
- Un lien collé dans LinkedIn ou dans un mail doit afficher un aperçu correct (titre, description, image) pour chaque page et chaque langue.

## Approches envisagées

| Approche | Compromis | Décision |
|---|---|---|
| **Astro** (générateur de site statique, contenu en Markdown) | Un seul modèle de page projet, i18n native, pages HTML légères, bons aperçus de lien. Outil nouveau pour Bastien, mais facile à prendre en main. | **Retenue** par Bastien |
| Angular (techno de Bastien) | Le site prouve la maîtrise d'Angular, mais c'est un framework d'application pour un site de texte : il faut configurer le pré-rendu pour les aperçus et faire un build par langue. Le recruteur ne regardera pas le framework. | Écartée |
| HTML/CSS à la main | Rien à installer, mais seize pages à maintenir à la main, et le français et l'anglais finiraient par diverger. | Écartée |

Les constructeurs de sites (Wix, Notion) ont aussi été écartés : ils gèrent mal le bilingue, et un site codé est un petit signal en plus pour ce profil.

## Ce qui a été décidé

### Structure du site

```
/fr/                      Accueil (FR)
/fr/projets/<slug>/       Une page par projet (7)
/en/                      Accueil (EN)
/en/projects/<slug>/      (7)
/                         redirige vers /fr/ ou /en/ (voir « Laissé au builder »)
```

### Page d'accueil (dans l'ordre)

1. **En-tête :** le nom, la navigation (Projets · Expériences · Contact) et le sélecteur FR | EN.
2. **Premier écran (maquette « A1 », validée) :**
   - un surtitre : « STAGE DE FIN D'ÉTUDES · 6 MOIS · DÈS FIN JANVIER 2027 » ;
   - le titre : « Chef de projet, avec une vraie base technique. » ;
   - une phrase : « Élève ingénieur EPF, spécialisation Numérique. J'organise les équipes, je mène les sprints, je livre, et je parle le langage des développeurs. » ;
   - les boutons **Télécharger mon CV** (principal), **Me contacter** et **LinkedIn** ;
   - une bande de trois rôles :
     - **Chef de projet** : d'une équipe de 4 sur un jeu Unity, en sprints de 2 semaines ;
     - **Développeur** : d'applications web et logicielles, en équipe Agile, du besoin au déploiement ;
     - **Product owner** : de mes propres outils, de l'idée à un produit qui tourne tout seul.
3. **Projets phares**, en grandes cartes et dans cet ordre : Tower defense · SkinomiX AI · EPF Core · Outil de veille. Chaque carte affiche le titre, le rôle, une ligne de contexte et un lien vers la page du projet.
4. **Autres projets**, en petites cartes : Ventilation modulaire · DevOpsApp · DailyNews. Chaque carte affiche le titre, une ligne, les technos et un lien vers la page.
5. **Expériences**, en liste courte et sans page dédiée : Bleu-Blanc-Zèbre, Team communication EPF, Eurovia.
6. **Contact :** email, LinkedIn et CV, en français et en anglais.

La maquette de référence est `.superpowers/brainstorm/957-1795952094/content/premier-ecran-v3.html`. Seuls la disposition et le texte sont validés, pas les couleurs.

### Page projet (modèle commun aux 7 projets)

```
[CV] [Contact] [FR|EN]                     ← toujours visibles en haut
Titre · cadre (EPF / perso / partenariat) · année · équipe · durée · technos
Le projet            (toujours)
Mon rôle             (si renseigné)
Les difficultés      (si renseigné)
Mes décisions        (si renseigné)
Ce que j'ai appris   (toujours)
Voir sur GitHub      (si lien) — lien discret, pas un bouton principal
← Tous les projets    Projet suivant →
```

Les sections vides n'apparaissent pas. Les projets phares sont longs, les autres courts, et c'est voulu.

### Contenu

- Le texte de référence est dans `2026-11-29-portfolio-contenu-source.md`.
- **SkinomiX :** Bastien y est **surtout développeur**. Le texte met en avant le travail avec un vrai client vu côté développeur, pas la gestion de projet. Sa carte sur l'accueil affiche « Développeur · projet client ». La section « Mon rôle » de sa page apparaîtra quand Bastien aura fourni une ligne sur ce qu'il y développe. Ce n'est pas bloquant pour la mise en ligne.
- **Projets en cours (choix de Claude) :** une métadonnée `enCours` remplace l'intitulé « Ce que j'ai appris » par « Ce que j'apprends ». Le paragraphe « Comment nous travaillons » de SkinomiX est intégré à la section « Le projet ». Le modèle de page reste ainsi le même pour les sept projets.
- **DailyNews :** les outils et les API sont « à compléter » par Bastien. Ce n'est pas bloquant : on peut publier sans.
- **GitHub :** les liens sont présents mais discrets. L'accent est mis sur ce qui a été appris.
- **Version anglaise :** traduite par le builder, puis relue par Bastien avant la mise en ligne.

### Coordonnées et hébergement

- **Nom :** Bastien Conrad.
- **Email :** bastien.conrad@epfedu.fr. Le bouton « Me contacter » est un simple lien `mailto:`.
- **LinkedIn :** https://www.linkedin.com/in/bastien-conrad-b5a148318
- **GitHub :** https://github.com/Shinigamy12
- **Hébergement :** GitHub Pages, en site de projet. Le dépôt s'appelle `Portfolio_Bastien_Conrad`, et le site est servi sous `https://shinigamy12.github.io/Portfolio_Bastien_Conrad/` (`base` d'Astro). La racine `https://shinigamy12.github.io/` ne sert rien. Il n'y a pas de domaine personnalisé. La publication passe par le workflow GitHub Actions officiel d'Astro : un push sur `main` met le site en ligne.
- **Redirection de `/` :** côté client uniquement, puisque GitHub Pages ne permet pas de redirection serveur.

### CV (nouveau livrable)

Bastien n'a ni CV en anglais ni CV français assez général : celui qui existe (`docs/cv-bastien-conrad-chef-de-projet-digital.pdf`) cible uniquement « assistant chef de projet digital ». Ce fichier sert **de source d'informations seulement, pas de modèle de style**. Bastien a confié la forme du nouveau CV à Claude.

- **Deux CV en LaTeX, un en français et un en anglais**, compilés en PDF avec `latexmk`. MiKTeX est installé sur la machine. Les sources sont dans `cv/` (`cv-fr.tex`, `cv-en.tex`, plus un fichier de style partagé). Les PDF sont copiés dans `public/cv/` pour que le site les serve. La version française du site renvoie vers le CV français, la version anglaise vers le CV anglais.
- **Positionnement :** général, cohérent avec le site. Le titre reprend « Chef de projet, avec une vraie base technique », suivi de « Stage de fin d'études de 6 mois dès le 25 janvier 2027 · gestion de projet / développement ». Il ne mentionne plus « assistant chef de projet digital ».
- **Forme (choix de Claude) :**
  - une seule page sur **deux colonnes**, comme l'a demandé Bastien, qui trouve ce format plus agréable à lire. La colonne latérale regroupe la photo (sur le CV FR), les coordonnées, les compétences, les langues et les centres d'intérêt. La colonne principale contient le profil, les projets, les expériences et la formation. Les colonnes doivent être produites par du vrai texte, pas par des images ni des boîtes flottantes, pour que les logiciels de tri des candidatures (ATS) puissent extraire le contenu dans un ordre lisible. Le builder vérifie l'extraction du PDF ;
  - une mise en page sobre, avec le même bleu d'accent que le site ;
  - l'en-tête (nom et titre) occupe toute la largeur. Colonne principale : Profil (3 lignes), Projets (les 4 projets phares, avec des puces orientées rôle, décisions et résultat), Expériences, Formation. Colonne latérale : coordonnées (email, LinkedIn, GitHub, portfolio, Paris · permis B), Savoir-faire en gestion de projet, Technique, Outils, Langues, Centres d'intérêt.
- **Contenu :** il croise le CV existant et le texte du portfolio, sans rien ajouter que Bastien n'ait écrit. Les informations récupérées du CV existant sont les suivantes : TOEIC 875/990 (B2) ; le cycle ingénieur à l'EPF Cachan de 2022 à 2027 ; le permis B ; la rédaction du GDD et du TDD sur le Tower defense, plus une réunion d'avancement chaque semaine ; sur EPF Core, la présentation au client, les tests utilisateurs et la présentation à un public non technique ; sur SkinomiX, la relation directe avec l'entreprise ; Figma, Canva et Excel ; les centres d'intérêt (jeux vidéo : conception et production ; musculation).
- **Photo :** présente sur le CV français, recadrée en cercle ; absente sur le CV anglais, parce qu'au Royaume-Uni une photo sur un CV est mal vue. Le fichier est `cv/photo.jpg`.
- **Pas de téléphone**, ni sur les CV ni sur le site, puisque les PDF sont publics (décision de Bastien).
- **Nom de l'entreprise :** « SkinomiX AI » partout (confirmé par Bastien).
- **Email :** l'adresse EPF reste pour l'instant. Bastien la changera à la fin de sa scolarité, sur le site et dans les deux CV. Elle doit donc être définie à un seul endroit côté site, et à un seul endroit dans le style LaTeX partagé.

## Choix faits par Claude (Bastien peut les corriger)

- **Les quatre projets phares et leur ordre :** le Tower defense est le seul projet où Bastien était officiellement chef de projet, et SkinomiX est le seul projet avec un vrai client.
- **Le style visuel :** sobre et professionnel, fond clair, une seule couleur d'accent (le bleu des maquettes, `#2f6fdb`), une police système ou une police sans empattement simple. Pas d'effets.
- **Le format des contenus :** un fichier Markdown par projet et par langue, avec les métadonnées (titre, rôle, année, équipe, durée, technos, lien GitHub, phare ou non, ordre) en frontmatter.

## Laissé au builder

- La structure du projet Astro et le choix des composants.
- La cible de la redirection de `/` : vers `/fr/`, ou selon la langue du navigateur.
- Les slugs anglais des pages projet.
- L'image d'aperçu des liens (une image générique sobre suffit).
- La typographie et l'espacement précis, dans l'esprit du style décrit plus haut.
