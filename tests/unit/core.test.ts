import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";
import { SITE_CONFIG } from "../../src/config/site";
import {
  detectPreferredLocale,
  LOCALE_COOKIE_NAME,
  parseAcceptLanguage,
} from "../../src/i18n/detect";
import { DEFAULT_LOCALE, localizedPath } from "../../src/i18n/registry";
import { hashSourceText, mergeMessageOverrides, t } from "../../src/i18n/translator";
import {
  constantTimeEqual,
  hashPasswordPbkdf2,
  signSessionToken,
  verifyPasswordPbkdf2,
  verifySessionToken,
} from "../../src/lib/auth/crypto";
import {
  applySecurityHeaders,
  PERMISSIONS_POLICY,
  CONTENT_SIGNAL,
  PUBLIC_SECURITY_CSP,
} from "../../src/lib/security/headers";
import {
  hashDailyIdentifier,
  PayloadTooLargeError,
  readJsonWithLimit,
  verifySameOriginMutation,
} from "../../src/lib/security/requestGuard";
import { normalizeSiteOrigin } from "../../src/lib/server/env";

describe("Security primitives", () => {
  it("hashes and verifies PBKDF2-SHA256 passwords", async () => {
    const hash = await hashPasswordPbkdf2("correct-horse-battery-staple");
    expect(hash.startsWith("pbkdf2_sha256$100000$")).toBe(true);
    expect(await verifyPasswordPbkdf2("correct-horse-battery-staple", hash)).toBe(true);
    expect(await verifyPasswordPbkdf2("wrong-passphrase", hash)).toBe(false);
    expect(await verifyPasswordPbkdf2("anything", "malformed-hash")).toBe(false);
    expect(constantTimeEqual(new Uint8Array([1, 2, 3]), new Uint8Array([1, 2, 3]))).toBe(true);
    expect(constantTimeEqual(new Uint8Array([1, 2, 3]), new Uint8Array([1, 2, 4]))).toBe(false);
  });

  it("signs and verifies HMAC-SHA256 admin session tokens with version binding", async () => {
    const secret = "test-session-secret-at-least-32-chars-long";
    const token = await signSessionToken(secret, "1", 3600);
    expect(await verifySessionToken(token, secret, "1")).toBe(true);
    expect(await verifySessionToken(token, secret, "2")).toBe(false);
    expect(await verifySessionToken(token, "wrong-secret", "1")).toBe(false);
    expect(await verifySessionToken(`${token}tampered`, secret, "1")).toBe(false);
  });

  it("enforces exact application/json media type, same-origin CSRF, and 413 byte limits", async () => {
    const goodReq = new Request("https://example.com/api/t", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        Origin: "https://example.com",
        "Sec-Fetch-Site": "same-origin",
      },
      body: JSON.stringify({ ok: true }),
    });
    expect(verifySameOriginMutation(goodReq, "https://example.com").ok).toBe(true);
    expect(await readJsonWithLimit(goodReq, 128)).toEqual({ ok: true });

    const lookalikeType = new Request("https://example.com/api/t", {
      method: "POST",
      headers: { "Content-Type": "application/json-evil" },
      body: "{}",
    });
    expect(verifySameOriginMutation(lookalikeType, "https://example.com").ok).toBe(false);

    const crossSite = new Request("https://example.com/api/t", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://evil.example",
        "Sec-Fetch-Site": "cross-site",
      },
      body: "{}",
    });
    expect(verifySameOriginMutation(crossSite, "https://example.com").ok).toBe(false);

    const oversized = new Request("https://example.com/api/t", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: "x".repeat(500) }),
    });
    await expect(readJsonWithLimit(oversized, 64)).rejects.toBeInstanceOf(PayloadTooLargeError);
  });

  it("keeps static public/_headers aligned with runtime security headers and rotates daily hashes", async () => {
    const staticHeaders = fs.readFileSync(path.resolve("public/_headers"), "utf8");
    expect(staticHeaders).toContain(`Content-Security-Policy: ${PUBLIC_SECURITY_CSP}`);
    expect(staticHeaders).toContain(`Permissions-Policy: ${PERMISSIONS_POLICY}`);
    expect(staticHeaders).toContain(`Content-Signal: ${CONTENT_SIGNAL}`);

    const pubHeaders = new Headers();
    applySecurityHeaders(pubHeaders, { isApi: false, isAdmin: false, isHttps: true });
    expect(pubHeaders.get("Content-Security-Policy")).toBe(PUBLIC_SECURITY_CSP);
    expect(pubHeaders.get("Strict-Transport-Security")).toBe("max-age=63072000");

    // Only the admin workbench needs the inline scripts that hydrate it.
    expect(PUBLIC_SECURITY_CSP).toContain("script-src 'self';");
    const adminHeaders = new Headers();
    applySecurityHeaders(adminHeaders, { isApi: false, isAdmin: true, isHttps: true });
    expect(adminHeaders.get("Content-Security-Policy")).toContain("'self' 'unsafe-inline'; style");

    const apiHeaders = new Headers();
    applySecurityHeaders(apiHeaders, { isApi: true, isAdmin: false, isHttps: false });
    expect(apiHeaders.get("Content-Security-Policy")).toBe(
      "default-src 'none'; frame-ancestors 'none'",
    );
    expect(apiHeaders.get("X-Robots-Tag")).toContain("noindex");

    const day1 = await hashDailyIdentifier("1.2.3.4", "pepper", "2026-12-20");
    const day2 = await hashDailyIdentifier("1.2.3.4", "pepper", "2026-12-21");
    expect(day1).not.toBe(day2);
  });

  it("validates SITE_URL origin with safe fallback order", () => {
    expect(normalizeSiteOrigin("https://site.example/some/path?x=1")).toBe("https://site.example");
    expect(normalizeSiteOrigin(undefined, "https://fallback.example/page")).toBe(
      "https://fallback.example",
    );
    expect(normalizeSiteOrigin("javascript:alert(1)", "https://fallback.example")).toBe(
      "https://fallback.example",
    );
    expect(normalizeSiteOrigin("javascript:alert(1)", "ftp://invalid.example")).toBe(
      SITE_CONFIG.defaultSiteUrl,
    );
    expect(normalizeSiteOrigin("javascript:alert(1)")).toBe(SITE_CONFIG.defaultSiteUrl);
  });
});

describe("i18n", () => {
  it("uses French as the public default without a prefix", () => {
    expect(parseAcceptLanguage("de-DE,fr-FR;q=0.9,en;q=0.5")).toBe("fr");
    expect(
      detectPreferredLocale({
        cookieHeader: `${LOCALE_COOKIE_NAME}=fr`,
        acceptLanguage: "en-US",
        userAgent: "Mozilla/5.0",
      }),
    ).toBe("fr");
    expect(
      detectPreferredLocale({
        cookieHeader: `${LOCALE_COOKIE_NAME}=fr`,
        acceptLanguage: "fr-FR",
        userAgent: "Googlebot/2.1",
      }),
    ).toBe("fr");
    expect(DEFAULT_LOCALE).toBe("fr");
    expect(localizedPath("fr", "confidentialite")).toBe("/confidentialite");
    expect(localizedPath("fr", "/montage/le-rythme")).toBe("/montage/le-rythme");
  });

  it("merges overrides, interpolates params, and hashes source strings deterministically", () => {
    const merged = mergeMessageOverrides("en", new Map([["hero.title", "Custom headline"]]));
    expect(t(merged, "hero.title")).toBe("Custom headline");
    expect(t(merged, "meta.legalTitle", { siteName: "Acme" })).toContain("Acme");
    expect(hashSourceText("hello")).toBe(hashSourceText("hello"));
    expect(hashSourceText("hello")).not.toBe(hashSourceText("world"));
  });
});
