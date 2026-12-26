import type { Locale } from "../../i18n/types";

function detectDeviceType(): "mobile" | "tablet" | "desktop" {
  const w = window.innerWidth;
  if (w < 640) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

export function sendPageViewBeacon(locale: Locale): void {
  if (typeof window === "undefined") return;
  // Global Privacy Control and Do Not Track: nothing is sent.
  if ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true) return;
  if (navigator.doNotTrack === "1") return;
  const payload = JSON.stringify({
    path: window.location.pathname.replace(/\/$/, "") || "/",
    locale,
    referrer: document.referrer ? new URL(document.referrer).origin : undefined,
    deviceType: detectDeviceType(),
  });
  void fetch("/api/t", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => undefined);
}
