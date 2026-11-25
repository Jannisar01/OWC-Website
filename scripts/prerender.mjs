// Writes one static HTML file per page from the server build, plus 404.html, sitemap.xml and robots.txt.
// Run after `vite build` and `vite build --ssr` (see the build script in package.json).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const SITE = "https://owc.sanaullahjannisar.com"; // change when the clinic has its own domain
const dist = "dist";
const { render, pages, notFound } = await import(pathToFileURL(join("dist-ssr", "entry-server.js")).href);
const template = readFileSync(join(dist, "index.html"), "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const ngo = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Oral Wellness Clinic",
  url: SITE + "/",
  description: "Runs Green County Smiles, a free in school tooth brushing program for young students in Green County, Wisconsin.",
  areaServed: { "@type": "AdministrativeArea", name: "Green County, Wisconsin" },
};

function page(route, meta) {
  const url = SITE + (route ? `/${route}` : "/");
  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    meta.index ? "" : `<meta name="robots" content="noindex" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/img/og-card.jpg" />`,
    route === "" ? `<script type="application/ld+json">${JSON.stringify(ngo)}</script>` : "",
  ].join("\n    ");
  return template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace(/<meta property="og:(title|description|image)"[^>]*>\s*/g, "")
    .replace("</head>", `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`);
}

function write(file, html) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// /smiles.html is served at /smiles with no redirect; a smiles/index.html folder would 307 to /smiles/.
for (const [route, meta] of Object.entries(pages)) write(join(dist, route ? `${route}.html` : "index.html"), page(route, meta));
write(join(dist, "404.html"), page("404", notFound).replace(/<link rel="canonical"[^>]*>/, ""));

const indexed = Object.entries(pages).filter(([, m]) => m.index).map(([r]) => SITE + (r ? `/${r}` : "/"));
write(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
write(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`prerendered ${Object.keys(pages).length} pages + 404, sitemap with ${indexed.length} urls`);
