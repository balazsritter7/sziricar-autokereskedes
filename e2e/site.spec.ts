import { expect, test, type Page } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const viewports = [
  { name: "iphone", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

const pages = [
  { path: "/", name: "home" },
  { path: "/autok", name: "inventory" },
  { path: "/autok/bmw-m5-2019", name: "detail" },
  { path: "/rolunk", name: "about" },
  { path: "/kapcsolat", name: "contact" },
  { path: "/admin", name: "admin" },
  { path: "/adatkezeles", name: "privacy" },
  { path: "/impresszum", name: "impresszum" },
  { path: "/sutik", name: "cookies" },
];

async function settle(page: Page) {
  await page.waitForLoadState("load");
  await page.evaluate(async () => {
    const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));
    const max = document.body.scrollHeight;
    for (let y = 0; y <= max; y += Math.max(window.innerHeight, 400)) {
      window.scrollTo(0, y);
      await sleep(40);
    }
    window.scrollTo(0, 0);
  });
  await page.waitForFunction(() => [...document.images].every((image) => image.complete), undefined, { timeout: 8_000 }).catch(() => undefined);
}

test.describe("public site", () => {
  test.beforeAll(async () => {
    await mkdir("/opt/cursor/artifacts", { recursive: true });
  });

  for (const viewport of viewports) {
    test(`layout ${viewport.name}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.setViewportSize({ width: viewport.width, height: viewport.height });

      for (const entry of pages) {
        await page.goto(entry.path);
        await settle(page);
        await expect(page.locator("h1")).toHaveCount(1);

        const text = await page.locator("body").innerText();
        expect(text.toLowerCase()).not.toContain("lorem");
        expect(text.replaceAll("info@[domain]", "")).not.toContain("[");

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `${entry.path} horizontal overflow`).toBeLessThanOrEqual(1);

        const broken = await page.evaluate(() =>
          [...document.images].filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.currentSrc || image.src),
        );
        expect(broken, `${entry.path} broken images`).toEqual([]);

        const unlabeled = await page.evaluate(() =>
          [...document.querySelectorAll("input, select, textarea")]
            .filter((element) => {
              const field = element as HTMLInputElement;
              if (field.type === "hidden" || field.disabled) return false;
              const style = getComputedStyle(field);
              if (style.display === "none" || style.visibility === "hidden") return false;
              const id = field.id;
              const labelledBy = field.getAttribute("aria-label") || field.getAttribute("aria-labelledby");
              const label = id ? document.querySelector(`label[for="${CSS.escape(id)}"]`) : null;
              return !labelledBy && !label && !field.closest("label");
            })
            .map((element) => (element as HTMLInputElement).name || (element as HTMLInputElement).id || element.outerHTML.slice(0, 80)),
        );
        expect(unlabeled, `${entry.path} unlabelled fields`).toEqual([]);

        const smallTargets = await page.evaluate(() => {
          const nodes = [...document.querySelectorAll("a, button, input, select, textarea")];
          return nodes
            .filter((element) => {
              const style = getComputedStyle(element);
              if (style.display === "none" || style.visibility === "hidden") return false;
              const box = element.getBoundingClientRect();
              if (box.width < 1 || box.height < 1 || box.bottom < 0 || box.right < 0) return false;
              return box.width < 44 || box.height < 44;
            })
            .map((element) => {
              const box = element.getBoundingClientRect();
              return `${element.tagName} ${element.textContent?.trim().slice(0, 40)} ${Math.round(box.width)}x${Math.round(box.height)}`;
            });
        });
        expect(smallTargets, `${entry.path} touch targets`).toEqual([]);

        if (["home", "inventory", "detail", "admin"].includes(entry.name)) {
          const accept = page.getByRole("button", { name: "Elfogadom" });
          if (await accept.isVisible()) await accept.click();
          await page.screenshot({ path: `/opt/cursor/artifacts/${entry.name}-${viewport.name}.png`, fullPage: true });
        }
      }

      expect(errors.filter((error) => !/maps|google|favicon/i.test(error))).toEqual([]);
    });
  }

  test("filters, gallery, menu and demo form", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await settle(page);
    const accept = page.getByRole("button", { name: "Elfogadom" });
    if (await accept.isVisible()) await accept.click();

    await page.goto("/autok");
    await settle(page);
    await expect(page.getByTestId("demo-notice").first()).toContainText("Demó hirdetés – a valós készlet feltöltés alatt");
    await page.locator("#marka").selectOption("BMW");
    await expect(page.getByRole("heading", { name: "BMW M5" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Volvo XC60" })).toHaveCount(0);
    await page.locator("#marka").selectOption("");
    await page.locator("#uzemanyag").selectOption("Hibrid");
    await expect(page.getByRole("heading", { name: "Toyota Corolla" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "BMW M5" })).toHaveCount(0);

    await page.goto("/autok/mercedes-amg-gt-2018");
    await settle(page);
    await expect(page.getByTestId("gallery-count")).toHaveText("1 / 2");
    await page.getByRole("button", { name: "Következő kép" }).first().click();
    await expect(page.getByTestId("gallery-count")).toHaveText("2 / 2");
    await page.getByTestId("gallery-open").click();
    await expect(page.getByTestId("lightbox")).toBeVisible();
    await page.getByRole("button", { name: "Következő kép" }).last().click();
    await expect(page.getByTestId("gallery-index")).toHaveText("1 / 2");
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("lightbox")).toHaveCount(0);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await settle(page);
    await page.getByRole("button", { name: "Menü" }).click();
    await expect(page.getByTestId("mobile-menu")).toBeVisible();
    await page.getByRole("navigation", { name: "Mobilmenü" }).getByRole("link", { name: "Rólunk" }).click();
    await expect(page).toHaveURL(/\/rolunk\/?$/);
    await expect(page.getByRole("button", { name: "Menü" })).toBeVisible();

    await page.goto("/autok");
    await page.getByRole("button", { name: "Keresés és szűrők" }).click();
    await page.locator("#marka").selectOption("Volvo");
    await page.getByRole("button", { name: "Találatok mutatása" }).click();
    await expect(page.getByRole("heading", { name: "Volvo XC60" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "BMW M5" })).toHaveCount(0);

    await page.goto("/kapcsolat");
    await page.locator("#inquiry-name").fill("Teszt Elek");
    await page.locator("#inquiry-email").fill("teszt@example.com");
    await page.locator("#inquiry-message").fill("Ez egy demó üzenet a kapcsolatfelvételhez.");
    await page.getByRole("button", { name: "Üzenet elküldése" }).click();
    await expect(page.getByTestId("form-notice")).toHaveText("Demó – az üzenet nem lett elküldve");

    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "Adminisztráció" })).toBeVisible();
    await expect(page.getByText("Supabase kapcsolat szükséges")).toBeVisible();
  });
});
