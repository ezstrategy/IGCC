// End-to-end, mobile and accessibility checks for the IGCC site and admin.
// Needs: the web build on BASE (default http://localhost:3100) and, for the
// API steps, the API on API (default http://localhost:4000) with an admin
// created via `npm run create-admin` in api/ (E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD).
// Run: node tests/e2e.mjs   (set E2E_SKIP_API=1 to check only the public pages)
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { generateSync } from "otplib";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const BASE = process.env.BASE ?? "http://localhost:3100";
const SKIP_API = process.env.E2E_SKIP_API === "1";
const ADMIN = { email: process.env.E2E_ADMIN_EMAIL ?? "e2e@igcc.in", password: process.env.E2E_ADMIN_PASSWORD ?? "e2e-password-12345" };
const PAGES = ["/", "/laboratory", "/verify", "/school", "/business", "/about", "/contact", "/knowledge", "/knowledge/four-cs", "/privacy", "/terms"];
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

let failures = 0;
const check = (ok, name, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
  if (!ok) failures++;
};

const browser = await chromium.launch();

// 1. Every page: loads, no horizontal scroll on phone or desktop, no serious accessibility issues, no console errors.
for (const [w, h, label] of [[390, 844, "phone"], [1440, 900, "desktop"]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const path of PAGES) {
    const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    await page.addScriptTag({ content: axeSource });
    const violations = await page.evaluate(async () => {
      const r = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] });
      return r.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id} x${v.nodes.length}`);
    });
    check(res.status() === 200 && overflow <= 0 && violations.length === 0, `${label} ${path}`, [res.status() !== 200 && `status ${res.status()}`, overflow > 0 && `overflow ${overflow}px`, ...violations].filter(Boolean).join(", "));
  }
  check(errors.length === 0, `${label} no script errors`, errors.join(" | "));
  await page.close();
}

// 2. Old URLs redirect to their merged pages.
{
  const page = await browser.newPage();
  for (const [from, to] of [["/laboratory/diamond-grading", "/laboratory"], ["/school/courses", "/school"], ["/branches", "/contact"], ["/certificate/26CB000001", "/verify?report=26CB000001"]]) {
    await page.goto(BASE + from);
    check((({ pathname, search }) => pathname + search)(new URL(page.url())) === to, `redirect ${from} -> ${to}`, page.url());
  }
  // Mobile menu opens and navigates.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE + "/");
  await page.click("button[aria-controls=mobile-nav]");
  await page.click("#mobile-nav >> text=School");
  await page.waitForURL("**/school");
  check(true, "mobile menu navigates");
  await page.close();
}

if (!SKIP_API) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  // 3. Contact enquiry is stored by the API.
  await page.goto(BASE + "/contact");
  const form = page.locator('form[aria-label="General enquiry"]');
  await form.locator('input[name="name"]').fill("E2E Visitor");
  await form.locator('input[name="phone"]').fill("+91 90000 00000");
  await form.locator('select[name="branch"]').selectOption("Kozhikode");
  await form.locator('input[name="consent"]').check();
  await form.locator('button[type="submit"]').click();
  await page.getByText("Your enquiry has been sent").waitFor({ timeout: 8000 }).then(() => check(true, "enquiry sent to API"), () => check(false, "enquiry sent to API"));

  // 4. Verification never invents a result: with no certificate source the page says it is unavailable.
  await page.goto(BASE + "/verify");
  await page.fill('main input[name="report"]', "IG-TEST-1");
  await page.click('main button[type="submit"]');
  const verifyText = await page.locator("main [aria-live]").innerText({ timeout: 8000 });
  check(/unavailable|not connected/i.test(verifyText) && !/is in IGCC/i.test(verifyText), "verify shows no invented result", verifyText.slice(0, 80));

  // 5. Admin: sign in, set up 2FA, see the enquiry, close it, edit a course.
  await page.goto(BASE + "/admin");
  await page.fill("#email", ADMIN.email);
  await page.fill("#password", ADMIN.password);
  await page.click('button[type="submit"]');
  await page.getByRole("button", { name: "Start" }).click();
  const secret = (await page.locator(".font-mono").innerText()).trim();
  await page.fill("#totp", generateSync({ secret }));
  await page.getByRole("button", { name: "Turn on 2FA" }).click();
  await page.getByText("E2E Visitor").first().waitFor({ timeout: 8000 }).then(() => check(true, "admin sees new enquiry"), () => check(false, "admin sees new enquiry"));
  await page.locator('select[aria-label="Status"]').first().selectOption("CLOSED");
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: "Courses and batches" }).click();
  const fee = page.locator('input[name="fee"]').first();
  await fee.fill("Fee set by e2e test");
  await page.getByRole("button", { name: "Save course" }).first().click();
  await page.getByText(/^Saved /).waitFor({ timeout: 5000 }).then(() => check(true, "admin saves a course"), () => check(false, "admin saves a course"));
  const api = process.env.API ?? "http://localhost:4000";
  const courses = await (await fetch(`${api}/courses`)).json();
  check(courses.some((c) => c.fee === "Fee set by e2e test"), "public course list shows the saved fee");
  await page.close();
}

await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
