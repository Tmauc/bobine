import type { Locale } from "../../i18n/types";
import type { AdminI18nRow } from "./i18nHelpers";

export async function saveI18nCellsApi(
  row: AdminI18nRow,
  locales: readonly Locale[],
): Promise<boolean> {
  const entries = locales
    .map((locale) => ({
      key: row.key,
      locale,
      value: row.values[locale]?.value ?? "",
    }))
    .filter((entry) => entry.value.length > 0);
  if (entries.length === 0) return true;
  const res = await fetch("/api/admin/i18n", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ entries }),
  });
  return res.ok;
}

export async function resetI18nCellApi(
  key: string,
  locale: Locale,
): Promise<{ readonly ok: boolean; readonly value?: string }> {
  const res = await fetch("/api/admin/i18n", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key, locale }),
  });
  if (!res.ok) return { ok: false };
  const data = (await res.json()) as { readonly value?: string };
  return { ok: true, value: data.value ?? "" };
}
