// End-to-end checks of the built page: node tests/e2e.mjs <url> (needs Playwright, see PLAYWRIGHT_LOADER).
// PLAYWRIGHT_LOADER is a module that exports loadPlaywright() and launchAttempts(); without it the local package is used.
import { pathToFileURL } from "node:url";
const url = process.argv[2];
let chromium, options = [{}];
if (process.env.PLAYWRIGHT_LOADER) {
  const m = await import(pathToFileURL(process.env.PLAYWRIGHT_LOADER).href);
  chromium = m.loadPlaywright().chromium; options = m.launchAttempts();
} else ({ chromium } = await import("playwright"));
let browser;
for (const o of options) { try { browser = await chromium.launch({ headless: true, ...o }); break; } catch { /* next */ } }

let ok = 0, bad = 0;
const check = (name, pass, info = "") => { pass ? ok++ : bad++; if (!pass || info) console.log(`${pass ? "PASS" : "FAIL"}  ${name}${info ? ` [${info}]` : ""}`); };
const open = async (w, h, opts = {}) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, ...opts });
  const p = await ctx.newPage();
  p.errors = [];
  p.on("pageerror", (e) => p.errors.push(e.message));
  // From disk the browser refuses font preloads only; the fonts themselves load from CSS.
  p.on("requestfailed", (r) => { if (!(r.url().startsWith("file:") && r.url().endsWith(".woff2"))) p.errors.push(r.url()); });
  await p.addInitScript(() => { window.cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.cls += e.value; }).observe({ type: "layout-shift", buffered: true }); });
  // A dropped connection is retried; page errors are not.
  for (let i = 1; ; i++) { try { await p.goto(url); break; } catch (e) { if (i === 4 || !/net::|Timeout/.test(e.message)) throw e; p.errors.length = 0; } }
  await p.waitForTimeout(500);
  return p;
};
const names = (p) => p.$$eval("[data-list] > li:not([hidden]) .name", (n) => n.map((x) => x.textContent.replace("VILLA ", "")).sort().join(", "));
const found = (p) => p.textContent("[data-found]");
const scrollAll = async (p) => { const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < H; y += 400) { await p.evaluate((v) => scrollTo({ top: v, behavior: "instant" }), y); await p.waitForTimeout(60); } };

// 1. Control combinations, ux/demo-home.md 7.1
const p = await open(1440, 900);
const combos = [["s", "2", "", 1, "ROSA"], ["m", "2", "", 1, "PROSTIR"], ["m", "5", "", 1, "KLEN"], ["l", "3", "", 3, "GRANDE, MRIYA, NEBOKRAY"], ["s", "", "big", 2, "HARMONIA, OBERIH"], ["l", "5", "", 0, ""]];
const set = async (area, beds, plot) => { for (const [n, v] of [["area", area], ["beds", beds], ["plot", plot]]) await p.check(`input[name=${n}][value="${v}"]`); };
for (const [a, b, c, n, list] of combos) {
  await set(a, b, c);
  const got = await names(p);
  check(`filter ${a}/${b || "all"}/${c || "all"}`, got === list && (await found(p)) === `Знайдено ${n} із 17 проєктів`, `${n}: ${got || "empty"}`);
}
check("empty state has reset and manager", await p.isVisible("[data-empty] button") && await p.isVisible("[data-empty] a"));
await p.click("[data-reset-empty]");
check("reset gives 8 of 17", (await p.$$("[data-list] > li:not([hidden])")).length === 8);
for (const [n, v, e] of [["area", "s", 7], ["area", "m", 7], ["area", "l", 3], ["area", "", 17], ["beds", "2", 2], ["beds", "3", 14], ["beds", "5", 1], ["beds", "", 17], ["plot", "std", 11], ["plot", "big", 6]]) {
  await p.check(`input[name=${n}][value="${v}"]`);
  check(`count ${n}=${v || "all"}`, (await found(p)).includes(`Знайдено ${e} `));
  await p.check(`input[name=${n}][value=""]`);
}
check("more button", (await p.textContent("[data-more]")) === "Показати ще 9");
await p.click("[data-more]");
check("all 17 after more, focus on the ninth", (await p.$$("[data-list] > li:not([hidden])")).length === 17 && await p.evaluate(() => [...document.querySelectorAll("[data-list] > li")].indexOf(document.activeElement) === 8));
await p.waitForTimeout(400);
const rows = await p.$$eval("[data-list] .frame", (f) => { const r = {}; f.forEach((x) => { const b = Math.round(x.getBoundingClientRect().bottom + scrollY); r[b] = (r[b] || 0) + 1; }); return Object.values(r).join(","); });
check("rows on common lines", rows === "4,4,4,3,2", rows);
const scale = await p.$$eval("[data-list] > li", (l) => l.map((x) => x.querySelector(".frame").getBoundingClientRect().width / Math.sqrt(parseInt(x.querySelector(".area").textContent))));
check("one scale for all houses", Math.max(...scale) - Math.min(...scale) < 0.02, `k=${scale[0].toFixed(2)}`);
// Keyboard
await p.focus("input[name=area][value=\"\"]"); await p.keyboard.press("ArrowRight");
check("arrow keys change the filter", (await found(p)).includes("Знайдено 7 "));
// Quick choice on the first screen
await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
await p.click("[data-pick-area=l]"); await p.waitForTimeout(1200);
check("quick choice filters and scrolls", (await found(p)).includes("Знайдено 3 ") && await p.evaluate(() => { const y = document.querySelector("#houses-title").getBoundingClientRect().top; return y > 64 && y < 200; }));
const waText = decodeURIComponent((await p.getAttribute("[data-list] > li:last-child a", "href")).split("text=")[1]);
check("WhatsApp message", waText.startsWith("Добрий день! Цікавить будинок VILLA MRIYA, 406 м²."), waText);

// 2. Links
const links = await p.$$eval("a[href]", (a) => a.map((x) => x.getAttribute("href")));
const allowed = /^(#[a-z]+$|tel:\+380(687020707|667020707|981720707)$|mailto:(office@ozon-ltd\.com|ozon\.cooperation@gmail\.com)$|https:\/\/(wa\.me\/380687020707\?text=|t\.me\/ozon_villag$|m\.me\/ozon\.development$|www\.google\.com\/maps\/dir\/|www\.instagram\.com\/ozon\.development\/$|www\.facebook\.com\/ozon\.development\/$|www\.youtube\.com\/channel\/UCTgeOeOGLqkj1iGgLxT0-qA$))/;
check("only real channels", links.every((l) => allowed.test(l)), `${links.length} links${links.filter((l) => !allowed.test(l)).join(" ")}`);
check("anchors exist", await p.$$eval('a[href^="#"]', (a) => a.every((x) => document.getElementById(x.getAttribute("href").slice(1)))));

// 3. Menu and bottom bar on a phone
const m = await open(390, 844);
await m.click("[data-menu-open]");
check("menu opens", await m.isVisible("#menu"));
await m.keyboard.press("Escape");
check("Esc closes the menu, focus returns", !(await m.isVisible("#menu")) && await m.evaluate(() => document.activeElement.hasAttribute("data-menu-open")));
await m.click("[data-menu-open]"); await m.click('#menu a[href="#doroha"]'); await m.waitForTimeout(1500);
check("menu item closes and scrolls", !(await m.isVisible("#menu")) && await m.evaluate(() => Math.abs(document.querySelector("#road-title").getBoundingClientRect().top - 104) < 60));
check("bottom bar visible mid-page", await m.isVisible("[data-bar]"));
await m.evaluate(() => document.querySelector("#kontakty").scrollIntoView({ behavior: "instant" })); await m.waitForTimeout(500);
check("bottom bar hidden at contacts", !(await m.isVisible("[data-bar]")));
check("6 houses first on a phone", (await m.$$("[data-list] > li:not([hidden])")).length === 6);

// 4. Widths, first screen, CLS, touch size
for (const [w, h] of [[320, 640], [360, 740], [375, 667], [390, 844], [414, 896], [768, 1024], [1024, 768], [1100, 800], [1280, 800], [1440, 900], [1920, 1080]]) {
  const q = await open(w, h);
  const b = await q.locator("#hero .btn").boundingBox();
  const btn = b.x >= 0 && b.x + b.width <= w && b.y + b.height <= h;
  await scrollAll(q); await q.waitForTimeout(300);
  const r = await q.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll("main *, footer *, header *")) {
      const c = e.getBoundingClientRect();
      if (c.width && (c.right > innerWidth + 1 || c.left < -1) && !e.closest(".visually-hidden") && !e.closest(".future-link__note") && !e.closest(".frame") && getComputedStyle(e).visibility !== "hidden") out.push(e.className || e.tagName);
    }
    return { sw: document.documentElement.scrollWidth, out, cls: window.cls, broken: [...document.images].filter((i) => i.complete && !i.naturalWidth).length };
  });
  check(`${w}x${h}`, btn && r.sw <= w && !r.out.length && r.cls < 0.001 && !r.broken && !q.errors.length, `button in view ${btn}, scrollWidth ${r.sw}, CLS ${r.cls.toFixed(4)}, cut ${r.out.slice(0, 4).join("|") || 0}, broken ${r.broken}, errors ${q.errors.length}`);
  await q.context().close();
}

// 5. Reduced motion and no JavaScript
const rm = await open(1440, 900, { reducedMotion: "reduce" });
await rm.evaluate(() => document.querySelector("#khid").scrollIntoView()); await rm.waitForTimeout(200);
check("reduced motion: nothing hidden or running", await rm.evaluate(() => document.getAnimations().length === 0 && ["none", "inset(0px)"].includes(getComputedStyle(document.querySelector(".open")).clipPath)));
const nj = await open(1440, 900, { javaScriptEnabled: false }).catch(() => null);
if (nj) check("no JS: 17 houses, filter hidden", (await nj.locator("[data-list] > li:visible").count()) === 17 && !(await nj.isVisible("[data-filter]")) && (await nj.locator(".open").evaluate((e) => getComputedStyle(e).clipPath).catch(() => "inset(0px)")) !== "inset(0px 100% 0px 0px)");

console.log(`\n${ok} passed, ${bad} failed`);
await browser.close();
process.exit(bad ? 1 : 0);
