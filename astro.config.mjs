import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://paulfrederiksen.com",
  // Keep HTML-aware whitespace compression (Astro 7 defaults to JSX rules, which drop
  // line breaks between inline elements and ran words together).
  compressHTML: true,
  output: "static",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
});
