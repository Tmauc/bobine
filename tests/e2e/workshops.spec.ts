import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const route of [
  "/ateliers",
  "/ateliers/corriger-un-plan-log",
  "/ateliers/monter-sa-premiere-scene",
]) {
  test(`${route} has 0 WCAG 2.2 AA violations and no horizontal overflow`, async ({ page }) => {
    await page.goto(route, { waitUntil: "load" });
    await expect(page.locator("main h1")).toHaveCount(1);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflow).toBe(false);
    const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(violations).toEqual([]);
  });
}

test("remembers ticked steps and forgets them on request", async ({ page }) => {
  await page.goto("/ateliers/monter-sa-premiere-scene");
  const first = page.getByRole("checkbox", { name: /^Fait : Créer le projet/ });
  await first.check();
  await page.reload();
  await expect(first).toBeChecked();
  await expect(page.locator("#route-count")).toHaveText("1 sur 6 étapes faites");
  await page.getByRole("button", { name: "Effacer ma progression" }).click();
  await expect(first).not.toBeChecked();
});

test("is reachable from the home page, its route and its chapter", async ({ page }) => {
  for (const [from, slug] of [
    ["/", "corriger-un-plan-log"],
    ["/parcours/image-de-cinema", "corriger-un-plan-log"],
    ["/etalonnage/raccorder-les-plans", "raccorder-trois-plans"],
  ] as const) {
    await page.goto(from);
    await expect(page.locator(`main a[href="/ateliers/${slug}"]`).first()).toBeVisible();
  }
});

test("serves the reference LUT, the Markdown twin and the API", async ({ request }) => {
  const cube = await (await request.get("/ateliers/logc3-vers-rec709.cube")).text();
  expect(cube.startsWith("LUT_3D_SIZE 33\n")).toBe(true);
  expect(cube.trim().split("\n")).toHaveLength(3 + 33 ** 3);
  const markdown = await (await request.get("/ateliers/corriger-un-plan-log.md")).text();
  expect(markdown).toContain("## Les étapes");
  const api = (await (await request.get("/api/v1/workshops.json")).json()) as { count: number };
  expect(api.count).toBe(8);
});
