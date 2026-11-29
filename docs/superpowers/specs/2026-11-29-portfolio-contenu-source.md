# Contenu source du portfolio (texte fourni par Bastien, 2026-11-29)

Texte de référence pour les pages. Les corrections décidées pendant la conception sont listées dans `2026-11-29-portfolio-design.md`, section « Contenu ».

---

## Projets

### Tower defense sous Unity — Chef de projet
Projet EPF · 2026–2027 · Équipe de 4 · Environ 3 mois · Unity, C#, Jira, GitHub

Un tower defense en 3D au rendu cartoon, sur PC. Chaque tour de jeu enchaîne un tirage de cartes, la pose de défenses, puis une vague d'ennemis.

**Mon rôle.** J'étais chef de projet. J'ai réparti les tâches entre les membres de l'équipe, organisé le travail en sprints de deux semaines et suivi l'avancement dans Jira. J'ai aussi développé le système de cartes et de tirage.

**Les difficultés.** Le temps était la principale contrainte : le projet devait avancer en parallèle des autres projets de l'EPF, pour chacun des membres de l'équipe. Il fallait donc planifier en tenant compte de la disponibilité réelle de chacun, pas seulement des tâches à faire.

**Les décisions que j'ai prises.**
- Attribuer chaque tâche à la personne la plus adaptée, en fonction de ses compétences et de sa charge.
- Organiser et prioriser les tâches pour livrer d'abord ce qui rend le jeu jouable.
- Limiter volontairement les idées créatives pour tenir les délais. L'équipe avait plus d'envies que de temps, et c'était à moi de trancher.

**Ce que j'ai appris.** Gérer un projet, c'est surtout gérer du temps disponible. J'ai appris à répartir le travail selon les forces de chacun, à prioriser, et à dire non à de bonnes idées quand elles mettaient le planning en danger. J'ai aussi appris à porter deux casquettes, chef de projet et développeur, et à découvrir un nouveau moteur et un nouveau langage pendant le projet.

[Voir le projet sur GitHub](https://github.com/Shinigamy12/ProjectVideoGame_TowerDefense_EPF_2026-2027)

### EPF Core — Système d'information de l'école
Projet EPF · 2026 · Équipe de 5 · Un semestre · Java, Spring Boot, Angular, PostgreSQL, GitHub

EPF Core est un système d'information destiné à remplacer plusieurs services que l'EPF paie aujourd'hui à des prestataires externes, en les regroupant dans une seule application.

**Mon rôle.** J'ai développé le module des inscriptions hors Parcoursup : le formulaire de candidature, le stockage des documents envoyés par les candidats et l'envoi automatique d'e-mails depuis l'application. Je n'étais pas chef de projet, mais j'ai beaucoup aidé à organiser les sprints de l'équipe.

**Ce que j'ai appris.** J'ai appris à construire un parcours utilisateur complet côté application : un formulaire qui valide les données, un stockage fiable des pièces jointes et des e-mails envoyés au bon moment. J'ai aussi appris à développer un module qui s'intègre dans une application plus grande, partagée avec quatre autres développeurs, en suivant une méthode Agile/Scrum.

[Voir le projet sur GitHub](https://github.com/TristanBrouille/EPF-Core)

### SaaS d'analyse de la peau — Projet avec SkinomiX AI
Projet EPF en partenariat avec une entreprise · 2026–2027 · Équipe de 5 · Un semestre · Java, Spring Boot, Angular, PostgreSQL, Jira, GitHub

Pour l'entreprise SkinomiX AI, nous développons un SaaS grand public autour de leur système d'analyse de la peau, qui recommande des produits de soin adaptés. Le projet aboutira à un POC (preuve de concept) du produit final.

**Comment nous travaillons.** L'équipe échange régulièrement avec l'entreprise pour recueillir ses attentes et lui présenter l'avancement. Ses retours orientent les priorités des sprints suivants.

**Ce que j'apprends.** C'est mon premier projet pour un vrai client. J'apprends à transformer des besoins exprimés par une entreprise en fonctionnalités concrètes, à gérer des attentes qui évoluent, et à cadrer ce qu'un POC doit démontrer dans le temps disponible.

### Système de ventilation modulaire
Projet de fin de 3e année EPF · 2025 · 24 personnes au total, équipe de 3 sur l'application · 1 mois · Python, Raspberry Pi, JSON

Un projet d'école à grande échelle : 24 élèves répartis en équipes ont conçu une soufflerie modulaire. Mon équipe de trois personnes était chargée de l'application qui la pilote.

**Mon rôle.** J'ai développé une partie de l'application de gestion : l'interface qui communique avec une carte Raspberry Pi par liaison série, et la gestion des séquences et des configurations au format JSON.

**Ce que j'ai appris.** J'ai appris à faire dialoguer un logiciel avec du matériel physique, et à rendre un système configurable plutôt que figé dans le code. Surtout, j'ai découvert le travail dans un projet à 24 personnes : notre application dépendait du travail des autres équipes, et il fallait se coordonner avec elles pour que tout fonctionne ensemble à la fin du mois.

### DevOpsApp — Chaîne de livraison automatisée
TP EPF avec Takima · 2026 · Docker, GitHub Actions, Ansible

Mise en place d'une chaîne DevOps complète autour d'une application : conteneurisation avec Docker, intégration continue avec GitHub Actions, puis déploiement automatisé avec Ansible.

**Ce que j'ai appris.** J'ai compris toute la chaîne qui mène du code à une application en production : construire, tester automatiquement, déployer. C'est utile au-delà du développement : savoir ce qui ralentit ou fiabilise une livraison aide aussi à planifier un projet.

[Voir le projet sur GitHub](https://github.com/Shinigamy12/DevOpsApp)

### DailyNews — Vidéo d'actualité générée chaque jour
Projet personnel · 2026 · Python · [à compléter : outils et API utilisés]

DailyNews est un agent en Python qui produit chaque jour une vidéo au format YouTube sur l'actualité du monde, du jeu vidéo et de l'IA. Il collecte les informations, les résume, puis génère la vidéo.

**Ce que j'ai appris.** J'ai appris à intégrer l'IA générative dans un flux entièrement automatisé, et à enchaîner plusieurs étapes (collecte, résumé, production) sans intervention manuelle. C'est aussi un projet que j'ai mené seul, de l'idée au résultat, sans cadre imposé.

### Outil de veille et de candidature — Conception d'un outil personnel
Projet personnel · 2026 · Conçu avec l'aide d'une IA

Pour ma recherche de stage, j'ai conçu un outil de suivi sur mesure. Deux fois par semaine, une veille automatique rassemble les offres qui correspondent à mes critères. Pour chaque offre, l'outil m'aide à adapter mon CV et ma lettre de motivation, puis suit l'état de mes candidatures et mes derniers échanges avec chaque entreprise.

**Mon rôle.** J'ai défini le besoin et les règles : quelles offres garder ou écarter, comment adapter un CV sans exagérer mes compétences, ce que je dois toujours valider moi-même avant un envoi. J'ai ensuite fait évoluer l'outil à l'usage, fonctionnalité par fonctionnalité. Le code a été écrit par une IA, à partir de mes spécifications.

**Ce que j'ai appris.** Ce projet m'a appris à travailler comme un product owner : formuler un besoin précis, fixer des règles claires, tester, puis corriger ce qui ne convient pas. J'ai aussi appris à utiliser l'IA comme un outil de production, en gardant toujours la main sur les décisions.

## Autres expériences

### Stage associatif — Bleu-Blanc-Zèbre
Juin 2024 · 1 mois

Projet numérique de mise en relation entre bénévoles et communes. J'ai conçu la structure du site et celle de la base de données. J'y ai appris à partir d'un besoin réel, avec deux types d'utilisateurs aux attentes différentes, et à modéliser les données avant d'écrire le code.

### Team communication de l'EPF
J'ai présenté l'école aux journées portes ouvertes et sur des forums lycéens. Cette expérience m'a appris à prendre la parole en public et à adapter mon discours à des interlocuteurs variés.

### Stage d'exécution — Eurovia
Juin 2023 · Travaux publics, Nanterre

Une première expérience de terrain sur un chantier, qui m'a fait découvrir le travail des équipes d'exécution.
