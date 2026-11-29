import type { Lang } from "./ui";

export const experiences: Record<Lang, { title: string; when?: string; text: string }[]> = {
  fr: [
    {
      title: "Stage associatif — Bleu-Blanc-Zèbre",
      when: "Juin 2024 · 1 mois",
      text: "Projet numérique de mise en relation entre bénévoles et communes. J'ai conçu la structure du site et celle de la base de données. J'y ai appris à partir d'un besoin réel, avec deux types d'utilisateurs aux attentes différentes, et à modéliser les données avant d'écrire le code.",
    },
    {
      title: "Team communication de l'EPF",
      text: "J'ai présenté l'école aux journées portes ouvertes et sur des forums lycéens. Cette expérience m'a appris à prendre la parole en public et à adapter mon discours à des interlocuteurs variés.",
    },
    {
      title: "Stage d'exécution — Eurovia",
      when: "Juin 2023 · Travaux publics, Nanterre",
      text: "Une première expérience de terrain sur un chantier, qui m'a fait découvrir le travail des équipes d'exécution.",
    },
  ],
  en: [
    {
      title: "Volunteer-sector internship — Bleu-Blanc-Zèbre",
      when: "June 2024 · 1 month",
      text: "A digital project connecting volunteers with municipalities. I designed the structure of the website and of the database. I learned to start from a real need, with two types of users who have different expectations, and to model the data before writing code.",
    },
    {
      title: "EPF communication team",
      text: "I presented the school at open days and at high-school fairs. This experience taught me to speak in public and to adapt what I say to a wide range of audiences.",
    },
    {
      title: "Operations internship — Eurovia",
      when: "June 2023 · Public works, Nanterre",
      text: "A first hands-on experience on a construction site, which introduced me to the work of the operations crews.",
    },
  ],
};
