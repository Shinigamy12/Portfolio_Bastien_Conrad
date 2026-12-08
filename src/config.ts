import type { Lang } from "./i18n/ui";

export const SITE_URL = "https://shinigamy12.github.io";
// Le site est servi sous ce sous-chemin (dépôt GitHub Portfolio_Bastien_Conrad).
export const BASE = "/Portfolio_Bastien_Conrad";
export const url = (path: string): string => BASE + path;
export const EMAIL = "bastien.conrad@epfedu.fr";
export const LINKEDIN = "https://www.linkedin.com/in/bastien-conrad-b5a148318";
export const GITHUB = "https://github.com/Shinigamy12";

export const cvPath = (lang: Lang): string => url(`/cv/CV_Bastien_Conrad_${lang}.pdf`);
