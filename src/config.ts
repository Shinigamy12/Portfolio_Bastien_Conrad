import type { Lang } from "./i18n/ui";

export const SITE_URL = "https://shinigamy12.github.io";
export const EMAIL = "bastien.conrad@epfedu.fr";
export const LINKEDIN = "https://www.linkedin.com/in/bastien-conrad-b5a148318";
export const GITHUB = "https://github.com/Shinigamy12";

export const cvPath = (lang: Lang): string => `/cv/cv-${lang}.pdf`;
