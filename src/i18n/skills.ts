import type { Lang } from "./ui";

// Mêmes compétences que dans les CV (cv/cv-fr.tex, cv/cv-en.tex) : les modifier aux deux endroits.
export const skills: Record<Lang, { title: string; items: string[] }[]> = {
  fr: [
    {
      title: "Gestion de projet",
      items: ["Planification de sprints", "Agile / Scrum", "Suivi des tâches (Jira)", "Priorisation", "Coordination d'équipe", "Relation client", "Présentation à un public non technique"],
    },
    {
      title: "Technique",
      items: ["Java", "Spring Boot", "Angular", "JavaScript / TypeScript", "PostgreSQL", "Python", "Unity, C# (notions)", "Docker", "GitHub Actions", "Ansible"],
    },
    { title: "Outils", items: ["Jira", "Git / GitHub", "Figma", "Canva", "Excel"] },
    { title: "Langues", items: ["Anglais — B2 (TOEIC 875/990)"] },
    { title: "Savoir-être", items: ["Aisance relationnelle", "Travail en équipe", "Esprit logique", "Créativité"] },
  ],
  en: [
    {
      title: "Project management",
      items: ["Sprint planning", "Agile / Scrum", "Task tracking (Jira)", "Prioritisation", "Team coordination", "Client relations", "Presenting to a non-technical audience"],
    },
    {
      title: "Technical",
      items: ["Java", "Spring Boot", "Angular", "JavaScript / TypeScript", "PostgreSQL", "Python", "Unity, C# (basics)", "Docker", "GitHub Actions", "Ansible"],
    },
    { title: "Tools", items: ["Jira", "Git / GitHub", "Figma", "Canva", "Excel"] },
    { title: "Languages", items: ["English — B2 (TOEIC 875/990)"] },
    { title: "Soft skills", items: ["Interpersonal skills", "Teamwork", "Logical thinking", "Creativity"] },
  ],
};
