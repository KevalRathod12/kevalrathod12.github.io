import { defineConfig } from "astro/config";
export default defineConfig({
  site: process.env.SITE_URL || "https://kevalrathod12.github.io",
  base: process.env.BASE_PATH || "/",
  build: { inlineStylesheets: "always" },
  devToolbar: { enabled: false },
});
