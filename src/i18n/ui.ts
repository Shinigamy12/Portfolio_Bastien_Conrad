import { url } from "../config";
export type Lang = "fr" | "en";
export const LANGS: Lang[] = ["fr", "en"];

const ui = {
  fr: {
    home: "Accueil",
    siteTitle: "Bastien Conrad — Chef de projet, base technique",
    siteDescription:
      "Élève ingénieur EPF, spécialisation Numérique. Chef de projet avec une vraie base technique, en recherche d'un stage de fin d'études de 6 mois dès fin janvier 2027.",
    navProfile: "Profil",
    navProjects: "Projets",
    navExperiences: "Expériences",
    kicker: "STAGE DE FIN D'ÉTUDES · 6 MOIS · DÈS FIN JANVIER 2027",
    heroTitle: "Chef de projet, avec une vraie base technique.",
    heroText:
      "Élève ingénieur EPF, spécialisation Numérique. J'organise les équipes, je mène les sprints, je livre, et je parle le langage des développeurs.",
    downloadCv: "Télécharger mon CV",
    contactMe: "Me contacter",
    role1: "Chef de projet",
    role1Text: "d'une équipe de 4 sur un jeu Unity, en sprints de 2 semaines",
    role2: "Développeur",
    role2Text: "d'applications web et logicielles, en équipe Agile, du besoin au déploiement",
    role3: "Product owner",
    role3Text: "de mes propres outils, de l'idée à un produit qui tourne tout seul",
    profile: "Profil",
    skills: "Compétences",
    education: "Formation",
    navEducation: "Formation",
    eduTitle: "Master ingénieur généraliste",
    eduSchool: "EPF École d'Ingénieurs, Cachan, majeure Systèmes Numériques et Intelligents",
    eduWhen: "2022–2027",
    eduText: "Architecture logicielle, sécurité applicative, DevOps et CI/CD, cloud, virtualisation et réseaux.",
    navSkills: "Compétences",
    profileText:
      "Élève ingénieur en 5ᵉ année à l'EPF (spécialisation Numérique), je souhaite m'orienter vers la gestion de projet et la production de produits numériques. Chef de projet d'une équipe de 4 sur un jeu Unity/C#, je planifie et anime les sprints et j'assure le suivi des tâches dans Jira. Côté technique, je développe des applications web en Java, Spring Boot et Angular au sein d'équipes Agile. Je recherche un stage de fin d'études de 6 mois à partir du 25 janvier 2027, pour mettre ce profil technique et organisé au service d'une équipe.",
    featuredProjects: "Projets phares",
    otherProjects: "Autres projets",
    experiences: "Expériences",
    themeToggle: "Basculer entre thème sombre et clair",
    cvFr: "CV en français",
    cvEn: "CV en anglais",
    ongoing: "En cours",
    viewOnGithub: "Voir le projet sur GitHub",
    allProjects: "← Tous les projets",
  },
  en: {
    home: "Home",
    siteTitle: "Bastien Conrad — Project manager, technical background",
    siteDescription:
      "EPF engineering student, Digital specialisation. A project manager with a real technical background, looking for a 6-month end-of-studies internship starting late January 2027.",
    navProfile: "Profile",
    navProjects: "Projects",
    navExperiences: "Experience",
    kicker: "END-OF-STUDIES INTERNSHIP · 6 MONTHS · FROM LATE JANUARY 2027",
    heroTitle: "Project manager, with a real technical background.",
    heroText:
      "EPF engineering student, Digital specialisation. I organise teams, run sprints, deliver, and speak the developers' language.",
    downloadCv: "Download my CV",
    contactMe: "Contact me",
    role1: "Project manager",
    role1Text: "of a team of 4 on a Unity game, in 2-week sprints",
    role2: "Developer",
    role2Text: "of web and software applications, in an Agile team, from the need to deployment",
    role3: "Product owner",
    role3Text: "of my own tools, from the idea to a product that runs by itself",
    profile: "Profile",
    skills: "Skills",
    education: "Education",
    navEducation: "Education",
    eduTitle: "General engineering master's degree",
    eduSchool: "EPF Engineering School, Cachan, major in Digital and Intelligent Systems",
    eduWhen: "2022–2027",
    eduText: "Software architecture, application security, DevOps and CI/CD, cloud, virtualisation and networks.",
    navSkills: "Skills",
    profileText:
      "I am a 5th-year engineering student at EPF (Digital specialisation) and want to move into project management and the production of digital products. As project manager of a team of 4 on a Unity/C# game, I plan and run the sprints and track tasks in Jira. On the technical side, I develop web applications in Java, Spring Boot and Angular within Agile teams. I am looking for a 6-month end-of-studies internship from 25 January 2027, to bring this technical and organised profile to a team.",
    featuredProjects: "Featured projects",
    otherProjects: "Other projects",
    experiences: "Experience",
    themeToggle: "Switch between dark and light theme",
    cvFr: "CV in French",
    cvEn: "CV in English",
    ongoing: "Ongoing",
    viewOnGithub: "View on GitHub",
    allProjects: "← All projects",
  },
} as const;

export type UiKey = keyof (typeof ui)["fr"];

export const t = (lang: Lang, key: UiKey): string => ui[lang][key];

export const projectsBase = (lang: Lang): string =>
  url(lang === "fr" ? "/fr/projets" : "/en/projects");
