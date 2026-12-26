import { bindings, defineConfig } from "cf/config";
import manifest from "./package.json" with { type: "json" };

// Replace with the ID returned by `cf d1 create` for your database.
const D1_DATABASE_ID = "00000000-0000-0000-0000-000000000000";

export default defineConfig(() => ({
  worker: {
    // Keep in sync with SITE_CONFIG.id (checked by tests/unit/rebrand.test.ts).
    name: manifest.name,
    compatibilityDate: "2025-09-01",
    compatibilityFlags: ["nodejs_compat"],
    observability: { enabled: true },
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
