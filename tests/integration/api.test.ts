import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import type { APIContext } from "astro";
import { afterAll, beforeAll, beforeEach, expect, it } from "vitest";
import { SITE_CONFIG } from "../../src/config/site";
import { isAdminAuthenticated } from "../../src/lib/auth/adminAuth";
import { hashPasswordPbkdf2 } from "../../src/lib/auth/crypto";
import { POST as login } from "../../src/pages/api/admin/login";
import { POST as track } from "../../src/pages/api/t";
import { env } from "../support/cloudflare-workers";
import { asD1 } from "../support/d1";

// The published site map, over real HTTP. It lists a page that no content file knows.
const page = "/only-in-the-site-map";
const server = createServer((_request, response) => {
  response.end(`<loc>${SITE_CONFIG.defaultSiteUrl}${page}</loc>`);
});
let base = "";
let db: DatabaseSync;

beforeAll(async () => {
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  const address = server.address();
  base = `http://127.0.0.1:${String(typeof address === "object" ? address?.port : 0)}`;
  env.ADMIN_SESSION_SECRET = "test-session-secret-at-least-32-chars-long";
  env.ADMIN_PASSWORD_HASH = await hashPasswordPbkdf2("right passphrase");
});
afterAll(() => {
  server.close();
});
beforeEach(() => {
  db = new DatabaseSync(":memory:");
  env.DB = asD1(db);
});

function send(route: typeof track, body: object, clientAddress = "192.0.2.1") {
  const url = new URL(base);
  const request = new Request(url, { method: "POST", body: JSON.stringify(body) });
  return route({ request, url, clientAddress } as APIContext);
}
const view = (path: string) => send(track, { path, locale: "fr", deviceType: "desktop" });
const count = (table: string) => db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get()?.n;

it("counts the pages of the site map only, without loading the content", async () => {
  for (const path of [page, "/admin", "/" + "x".repeat(300)])
    expect((await view(path)).status).toBe(204);
  expect(db.prepare("SELECT path FROM analytics_events").all()).toEqual([{ path: page }]);
});

it("keeps one address from using up the daily writes of the database", async () => {
  for (let minute = 0; minute < 3; minute++) {
    for (let i = 0; i < 60; i++) await view(page);
    db.exec("UPDATE rate_limit_hits SET hit_at = hit_at - 60001");
  }
  expect(count("analytics_events")).toBe(120);
});

it("limits a whole IPv6 network, not each of its addresses", async () => {
  const statuses: number[] = [];
  for (let i = 1; i <= 6; i++) {
    const answer = await send(login, { password: "wrong" }, `2001:db8:0:7::${String(i)}`);
    statuses.push(answer.status);
  }
  expect(statuses).toEqual([401, 401, 401, 401, 401, 429]);
  expect((await send(login, { password: "wrong" }, "2001:db8:0:8::1")).status).toBe(401);
});

it("ends every session when the password changes", async () => {
  const answer = await send(login, { password: "right passphrase" });
  expect(answer.status).toBe(200);
  const cookie = answer.headers.get("set-cookie")?.split(";")[0] ?? "";
  const request = new Request(base, { headers: { cookie } });
  expect(await isAdminAuthenticated(request, env, false)).toBe(true);
  const changed = { ...env, ADMIN_PASSWORD_HASH: await hashPasswordPbkdf2("new passphrase") };
  expect(await isAdminAuthenticated(request, changed, false)).toBe(false);
});

it("drops views and refuses to log in when the database is full or missing", async () => {
  await view(page);
  const pages = Number(db.prepare("PRAGMA page_count").get()?.page_count);
  db.exec(`PRAGMA max_page_count = ${String(pages)}`);
  const filler = "INSERT INTO i18n_entries VALUES (?, 'fr', ?, '', '')";
  const fill = (size: number) => {
    for (let i = 0; ; i++) db.prepare(filler).run(`${String(size)}-${String(i)}`, "x".repeat(size));
  };
  for (const size of [2000, 200, 1])
    expect(() => {
      fill(size);
    }).toThrow(/full/);
  expect((await view(page)).status).toBe(204);

  db.close();
  expect((await view(page)).status).toBe(204);
  // The middleware turns this into a plain 500, without a session.
  await expect(send(login, { password: "right passphrase" })).rejects.toThrow();
});
