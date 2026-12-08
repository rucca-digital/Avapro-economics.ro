// Injects pre-rendered Romanian HTML, <head> tags and JSON-LD into every page in dist/,
// and writes llms.txt + sitemap.xml. Runs after both `vite build` passes (see package.json).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
// Styles go straight into the HTML (no render-blocking request), and the two
// text fonts are fetched right away instead of after the CSS is parsed.
const fonts = fs
  .readdirSync(path.join(dist, "assets"))
  .filter((f) => /^geist-latin(-ext)?-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`)
  .join("\n    ");
const inlineCss = (html) =>
  html.replace(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/g, (_, href) => `<style>${fs.readFileSync(path.join(dist, href), "utf8")}</style>`);
const entry = fs.readdirSync(ssrDir).find((f) => /^prerender\.(m?js)$/.test(f));
const mod = await import(pathToFileURL(path.join(ssrDir, entry)).href);

for (const file of Object.keys(mod.PAGES)) {
  const target = path.join(dist, file);
  let html = fs.readFileSync(target, "utf8");
  const before = html;
  html = html.replace(/<html lang="[a-z]+">/, '<html lang="ro">');
  html = html.replace(/<title>[\s\S]*?<\/title>\s*<meta\s+name="description"\s+content="[^"]*"\s*\/>/, mod.head(file));
  html = inlineCss(html).replace("</head>", `  ${fonts}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${mod.render(file)}</div>`);
  if (html === before || !html.includes('application/ld+json') || html.includes('<div id="root"></div>')) {
    throw new Error(`prerender: could not inject into ${file}`);
  }
  fs.writeFileSync(target, html);
  console.log(`prerendered ${file} (${Math.round(html.length / 1024)} kB)`);
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, "llms.txt"), mod.llmsTxt());
fs.writeFileSync(path.join(dist, "sitemap.xml"), mod.sitemap(today));
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log("wrote llms.txt, sitemap.xml");
