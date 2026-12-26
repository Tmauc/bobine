---
name: astro-cloudflare-d1-edge
description: Architect Astro SSR apps on Cloudflare Workers with D1 in production and zero-config node:sqlite locally and in tests, using typed cf/config bindings, strict SSR/static header alignment, and fail-closed production DB resolution. Use when building or reviewing an Astro + Cloudflare Workers + D1 application.
tags:
  - astro
  - cloudflare-workers
  - cloudflare-d1
  - sqlite
  - ssr
  - edge
---

# Astro + Cloudflare Workers + D1 Edge Architecture

Build Astro (`output: "server"`) applications that run identically on Cloudflare D1 in production and native `node:sqlite` on a developer laptop or test runner — with zero local Cloudflare credentials required.

## 1. Typed Cloudflare config (`cloudflare.config.ts`)

Keep non-sensitive defaults as `bindings.text()`, omit Workers AI in `development` mode so local dev works offline, and declare secrets explicitly:

```ts
import { bindings, defineConfig } from "cf/config";

const D1_DATABASE_ID = "00000000-0000-0000-0000-000000000000";

export default defineConfig((ctx) => ({
  worker: {
    name: "my-edge-app",
    compatibilityDate: "2025-09-01",
    compatibilityFlags: ["nodejs_compat"],
    observability: { enabled: true },
    env: {
      ...(ctx.mode === "development" ? {} : { AI: bindings.ai() }),
      DB: bindings.d1({ name: "my-edge-app-db", id: D1_DATABASE_ID }),
      ADMIN_SESSION_VERSION: bindings.text("1"),
      ADMIN_PASSWORD_HASH: bindings.secret(),
      ADMIN_SESSION_SECRET: bindings.secret(),
      RATE_LIMIT_SECRET: bindings.secret(),
    },
  },
}));
```

Remember: the Cloudflare Vite plugin parses `.dev.vars` without `$` variable expansion, which safely preserves PBKDF2 password hashes containing `$`.

## 2. Fail-closed runtime DB resolution

```ts
export async function resolveSqlDriver(env?: RuntimeDbEnv): Promise<SqlDriver> {
  if (env?.DB) {
    const driver = makeD1Driver(env.DB);
    if (!import.meta.env.PROD) {
      await Effect.runPromise(ensureLocalSchema(driver));
    }
    return driver;
  }
  if (import.meta.env.PROD) {
    throw new Error("Missing Cloudflare D1 binding: DB");
  }
  localFallbackPromise ??= (async () => {
    const { createNodeSqliteDriver } = await import("./nodeSqliteDriver");
    const { driver, close } = await createNodeSqliteDriver(`.data/${SITE_CONFIG.id}.sqlite`);
    try {
      await Effect.runPromise(ensureLocalSchema(driver));
      return driver;
    } catch (err) {
      close();
      localFallbackPromise = null;
      throw err;
    }
  })();
  return localFallbackPromise;
}
```

Key design choices:

- **Fail closed in production**: if `env.DB` is missing when `import.meta.env.PROD` is true, throw immediately rather than silently falling back to ephemeral storage.
- **Dynamic import `node:sqlite`**: keep Node-only built-ins out of the Cloudflare Workers bundle (load with `/* @vite-ignore */`).
- **One schema source of truth**: read `db/migrations/0001_init.sql?raw` for local/test auto-init, and apply versioned SQL migrations (`cf d1 migrations apply` / `wrangler d1 migrations apply`) in production.
- **Cache the local singleton promise** and reset it on failure so transient init errors do not poison subsequent requests.

## 3. Single identity & header alignment

- Centralize app identity (`id`, `name`, `defaultSiteUrl`, `authorName`, `cookiePrefix`, `hstsIncludeSubdomains`) in `src/config/site.ts`.
- Apply security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `COOP`, `CORP`, `Permissions-Policy`) in `src/middleware.ts` for dynamic SSR routes and mirror the same policy in `public/_headers` for static assets.
- Use a tighter API CSP (`default-src 'none'; frame-ancestors 'none'`) plus `Cache-Control: no-store, private` and `X-Robots-Tag: noindex, nofollow, noarchive` on `/api/*` and `/admin/*`.

## Checklist

- `import.meta.env.PROD` throws when `env.DB` is absent.
- `node:sqlite` is dynamically imported only outside production D1.
- Production schema changes use versioned migrations in `db/migrations/`.
- `src/middleware.ts` and `public/_headers` share identical security policies.
- `.dev.vars` is gitignored and never contains live production secrets.
