// Writes public/sitemap.xml and public/robots.txt from the shared page list
// (src/lib/seoRoutes.json). Runs before dev and build so both always match the app.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(resolve(root, "src/lib/seoRoutes.json"), "utf8"));
const { siteUrl, publicRoutes, disallow } = config;

const blocked = (path) => disallow.some((p) => path === p || path.startsWith(`${p}/`));
const paths = publicRoutes.filter((r) => r.index && !blocked(r.path)).map((r) => r.path);

// No <lastmod>: there is no reliable per-page change date, and a build date would mislead crawlers.
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map((p) => `  <url>\n    <loc>${siteUrl}${p}</loc>\n  </url>`),
  "</urlset>",
  "",
].join("\n");

const robots = [
  "User-agent: *",
  "Allow: /",
  ...disallow.map((p) => `Disallow: ${p}`),
  "",
  `Sitemap: ${siteUrl}/sitemap.xml`,
  "",
].join("\n");

writeFileSync(resolve(root, "public/sitemap.xml"), sitemap);
writeFileSync(resolve(root, "public/robots.txt"), robots);
console.log(`SEO files written: ${paths.length} sitemap URLs, ${disallow.length} blocked paths.`);
