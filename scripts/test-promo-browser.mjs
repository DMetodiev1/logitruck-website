import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const searchPaths = [...(process.env.PATH || "").split(path.delimiter).map((entry) => path.resolve(entry, ".."))];
const playwright = await import(pathToFileURL(require.resolve("playwright", { paths: searchPaths })).href);
const { chromium } = playwright.default || playwright;

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "tmp-screens");
await mkdir(outDir, { recursive: true });

const base = process.env.BASE_URL || "http://localhost:4173";
const results = [];
const check = (name, ok, detail = "") => {
  results.push(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
};

const browser = await chromium.launch({
  headless: true,
  ...(process.platform === "win32" ? { channel: "msedge" } : {}),
});

const newPage = async (width) => {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  await context.addInitScript(() => {
    try { window.localStorage.setItem("logitruck_analytics_consent", "denied"); } catch {}
  });
  return { context, page: await context.newPage() };
};

const noHorizontalScroll = async (page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

// 1. Screenshots of / at 360, 768, 1280, 1920 + horizontal-scroll assertions
for (const width of [360, 768, 1280, 1920]) {
  const { context, page } = await newPage(width);
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1600);
  check(`no horizontal scroll @${width}`, await noHorizontalScroll(page));
  if (width === 1280) {
    const numeric = await page.evaluate(() =>
      [...document.querySelectorAll(".countdown-value")].every((el) => /^\d+$/.test(el.textContent.trim())),
    );
    check("countdown values numeric after 1.5s", numeric,
      await page.evaluate(() => [...document.querySelectorAll(".countdown-value")].map((el) => el.textContent).join("/")));
    const labels = await page.evaluate(() =>
      [...document.querySelectorAll(".countdown-label")].map((el) => el.textContent.trim()).join("/"),
    );
    check("countdown labels use counted forms", /^(Дни|Ден)\/(Часа|Час)\/(Минути|Минута)\/(Секунди|Секунда)$/.test(labels), labels);
    const barDaysText = await page.locator("[data-promo-bar-days]").textContent();
    const tileDays = await page.locator("[data-countdown-days]").textContent();
    const expectedBar = Number(tileDays.trim()) === 0 ? "последен ден" : Number(tileDays.trim()) === 1 ? "остава 1 ден" : `остават ${tileDays.trim()} дни`;
    check("promo bar days match tile (floor)", barDaysText.trim().includes(expectedBar), `"${barDaysText.trim()}" vs tile ${tileDays}`);
  }
  if (width === 360) {
    const barVisible = await page.locator("[data-promo-bar]").isVisible();
    check("promo bar visible @360", barVisible);
    const barHeight = await page.locator(".promo-bar-inner").evaluate((el) => el.offsetHeight);
    check("promo bar compact (<=2 lines) @360", barHeight <= 64, `${barHeight}px`);
    // mobile menu opens with bar visible
    await page.locator("[data-menu-toggle]").click();
    const menuOpen = await page.locator("[data-menu]").evaluate((el) => el.classList.contains("is-open"));
    check("mobile menu opens with promo bar @360", menuOpen);
    await page.locator("[data-menu-toggle]").click();
  }
  await page.screenshot({ path: join(outDir, `home-${width}.png`), fullPage: true });
  await context.close();
}

// 2. Sub-page screenshots /funkcii/cmr/ at 360 and 1280
for (const width of [360, 1280]) {
  const { context, page } = await newPage(width);
  await page.goto(`${base}/funkcii/cmr/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  check(`no horizontal scroll /funkcii/cmr/ @${width}`, await noHorizontalScroll(page));
  check(`promo bar visible on sub-page @${width}`, await page.locator("[data-promo-bar]").isVisible());
  await page.screenshot({ path: join(outDir, `cmr-${width}.png`), fullPage: true });
  await context.close();
}

// 2b. Promo bar compactness at 390 px
{
  const { context, page } = await newPage(390);
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  const barHeight = await page.locator(".promo-bar-inner").evaluate((el) => el.offsetHeight);
  check("promo bar compact (<=2 lines) @390", barHeight <= 64, `${barHeight}px`);
  check("no horizontal scroll @390", await noHorizontalScroll(page));
  await context.close();
}

// 3. Promo bar close persists across reload
{
  const { context, page } = await newPage(1280);
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await page.waitForSelector("[data-promo-bar]:not([hidden])");
  await page.locator("[data-promo-bar-close]").click();
  check("promo bar hides on close", !(await page.locator("[data-promo-bar]").isVisible()));
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  check("promo bar stays hidden after reload", !(await page.locator("[data-promo-bar]").isVisible()));
  await context.close();
}

// 4. Expired state via ?promo_now=
{
  const { context, page } = await newPage(1280);
  await page.goto(`${base}/?promo_now=${encodeURIComponent("2027-01-05T10:00:00+02:00")}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  check("html.is-expired present", await page.evaluate(() => document.documentElement.classList.contains("is-expired")));
  check("#oferta hidden when expired", !(await page.locator("#oferta").isVisible()));
  check("promo bar hidden when expired", !(await page.locator("[data-promo-bar]").isVisible()));
  check("countdown title says expired", (await page.locator(".countdown-title").textContent()).includes("Офертата приключи"));
  check("eyebrow reverts when expired", await page.evaluate(() =>
    document.querySelector(".hero .eyebrow").textContent.includes("Операционната система за транспортния бизнес")));
  check("hero lead reverts when expired", await page.evaluate(() =>
    document.querySelector(".hero-lead").textContent.includes("един работен поток.")));
  check("no horizontal scroll expired @1280", await noHorizontalScroll(page));
  await page.screenshot({ path: join(outDir, "home-expired-1280.png"), fullPage: true });
  await context.close();
}

await browser.close();
console.log(results.join("\n"));
if (results.some((r) => r.startsWith("FAIL"))) process.exit(1);
