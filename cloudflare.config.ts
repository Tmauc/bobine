import { bindings, defineConfig, triggers } from "cf/config";
import { SITE_CONFIG } from "./src/config/site.ts";
import manifest from "./package.json" with { type: "json" };

// EU-jurisdiction production database.
const D1_DATABASE_ID = "9c742f13-e618-46f8-9377-5457111c43bc";

export default defineConfig(() => ({
  worker: {
    // Keep in sync with SITE_CONFIG.id (checked by tests/unit/rebrand.test.ts).
    name: manifest.name,
    compatibilityDate: "2025-09-01",
    compatibilityFlags: ["nodejs_compat"],
    domains: [new URL(SITE_CONFIG.defaultSiteUrl).hostname],
    workersDev: false,
    previewUrls: false,
    // Request logs would keep visitor addresses, which /confidentialite says we do not store.
    observability: { enabled: true, logs: { invocationLogs: false } },
    entrypoint: "./src/worker.ts",
    triggers: [triggers.scheduled({ schedule: "0 * * * *" })],
    env: {
      DB: bindings.d1({ name: manifest.name + "-db", id: D1_DATABASE_ID }),
      ADMIN_SESSION_VERSION: bindings.text("1"),
      // Values live outside this file: `.dev.vars` (or `.env` and the process environment
      // when there is no `.dev.vars`) in development, `cf workers secrets update` in production.
      ADMIN_PASSWORD_HASH: bindings.secret(),
      ADMIN_SESSION_SECRET: bindings.secret(),
      RATE_LIMIT_SECRET: bindings.secret(),
    },
  },
}));
