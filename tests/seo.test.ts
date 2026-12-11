import { describe, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { DISALLOWED_PATHS, PUBLIC_SEO_ROUTES, SITE_URL, getPageSeo, sitemapPaths } from "../src/lib/seo";

const PRIVATE = ["/dashboard", "/profile", "/onboarding", "/questionnaire/hit-6", "/phase-one", "/phase-two", "/phase-three", "/phase-four", "/admin", "/sign-in", "/register"];

describe("Public page search details", () => {
  test("every title is under 60 characters and unique", () => {
    const titles = PUBLIC_SEO_ROUTES.map((r) => r.title);
    for (const t of titles) expect(t.length).toBeLessThan(60);
    expect(new Set(titles).size).toBe(titles.length);
  });
  test("every description is 140–160 characters and unique", () => {
    const descriptions = PUBLIC_SEO_ROUTES.map((r) => r.description);
    for (const d of descriptions) {
      expect(d.length).toBeGreaterThanOrEqual(140);
      expect(d.length).toBeLessThanOrEqual(160);
    }
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });
  test("no template default wording remains", () => {
    const html = readFileSync("index.html", "utf8");
    const all = html + JSON.stringify(PUBLIC_SEO_ROUTES);
    expect(all).not.toMatch(/Lovable App|Lovable Generated Project|headache-harmony-hub/);
  });
  test("public pages point search engines at their own absolute address", () => {
    expect(getPageSeo("/apply").canonical).toBe(`${SITE_URL}/apply`);
    expect(getPageSeo("/about/").canonical).toBe(`${SITE_URL}/about`);
    expect(getPageSeo("/").image).toBe(`${SITE_URL}/og-image.png`);
  });
  test("private, sign-in and unknown pages are kept out of search", () => {
    for (const p of [...PRIVATE, "/no-such-page"]) {
      const seo = getPageSeo(p);
      expect(seo.index).toBe(false);
      expect(seo.canonical).toBeUndefined();
    }
  });
});

describe("Generated sitemap and robots rules", () => {
  execFileSync("node", ["scripts/generate-sitemap.mjs"]);
  const sitemap = readFileSync("public/sitemap.xml", "utf8");
  const robots = readFileSync("public/robots.txt", "utf8");
  const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

  test("sitemap lists exactly the indexable public pages on the production domain", () => {
    expect(locs).toEqual(sitemapPaths().map((p) => `${SITE_URL}${p}`));
    expect(locs).toContain(`${SITE_URL}/`);
    expect(locs).toContain(`${SITE_URL}/apply`);
  });
  test("sitemap excludes private, sign-in and noindex pages", () => {
    for (const p of [...PRIVATE, "/not-diagnosed", "/pricing"]) {
      expect(locs.some((l) => l.startsWith(`${SITE_URL}${p}`))).toBe(false);
    }
  });
  test("robots.txt blocks private areas, allows public pages and names the sitemap", () => {
    for (const p of ["/dashboard", "/admin", "/sign-in", "/register", "/questionnaire", "/phase-two", "/profile"]) {
      expect(robots).toContain(`Disallow: ${p}\n`);
    }
    for (const p of sitemapPaths()) expect(DISALLOWED_PATHS).not.toContain(p);
    expect(robots).toContain("Allow: /\n");
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});
