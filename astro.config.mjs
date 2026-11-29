import { defineConfig } from "astro/config";
import { SITE_URL, BASE } from "./src/config.ts";

export default defineConfig({
  site: SITE_URL,
  base: BASE,
  trailingSlash: "always",
  i18n: {
    locales: ["fr", "en"],
    defaultLocale: "fr",
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
