import { globSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";
import { SITE_CONFIG } from "./src/config/site.ts";
import { LOCALES } from "./src/i18n/types.ts";

// Astro writes the project directory into the server bundle (admin pages, manifest).
const stripMachinePaths = {
  name: "strip-machine-paths",
  hooks: {
    "astro:build:done": () => {
      for (const file of globSync(".cloudflare/output/v1/workers/*/bundle/**/*.mjs")) {
        const code = readFileSync(file, "utf8");
        writeFileSync(file, code.replaceAll(process.cwd(), "/app"));
      }
    },
  },
};

export default defineConfig({
  site: SITE_CONFIG.defaultSiteUrl,
  output: "server",
  build: { format: "file" },
  adapter: cloudflare({
    imageService: "compile",
    remoteBindings: false,
  }),
  // The template never uses Astro.session. Without this, @astrojs/cloudflare enables a
  // Cloudflare KV session driver and a SESSION KV namespace gets provisioned at deploy.
  session: false,
  redirects: {
    "/agents/fonctions-resolve": "/gratuit-ou-studio",
    "/montage/glossaire": "/glossaire",
    "/etalonnage/glossaire": "/glossaire",
  },
  integrations: [react(), stripMachinePaths],
  devToolbar: {
    enabled: false,
  },
  i18n: {
    defaultLocale: "fr",
    locales: [...LOCALES],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // The CSP refuses inline scripts, and Astro would inline the smallest ones.
      assetsInlineLimit: (file) => (/\.m?js$/.test(file) ? false : undefined),
    },
  },
});
