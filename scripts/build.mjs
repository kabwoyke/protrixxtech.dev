// Generates the static site into dist/: HTML pages, sitemap.xml, robots.txt,
// and copies JavaScript and assets. CSS is compiled separately by Tailwind
// (see "build:css" in package.json).
import { rm, mkdir, writeFile, readFile, readdir, cp } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/data/site.mjs';
import { renderPage } from '../src/lib/layout.mjs';
import pages from '../src/pages/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

// CSS and JS are cached by browsers and the service worker, so their URLs carry a
// hash of the sources. Otherwise new HTML can run with old scripts and styles.
const hash = createHash('sha256');
for (const dir of ['src/css', 'src/js', 'src/lib', 'src/pages', 'src/data']) {
  const entries = await readdir(path.join(root, dir), { recursive: true, withFileTypes: true });
  const files = entries.filter((e) => e.isFile()).map((e) => path.join(e.parentPath ?? e.path, e.name));
  for (const file of files.sort()) hash.update(await readFile(file));
}
const version = hash.digest('hex').slice(0, 8);
const stamp = (text) => text.replace(/(\/css\/styles\.css|\/js\/main\.js|\.\/[\w-]+\.js)(?=['"])/g, `$1?v=${version}`);

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const page of pages) {
  const file = page.outFile ?? path.join(page.path, 'index.html');
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, stamp(renderPage(page)));
}

const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !p.noindex);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable
  .map(
    (p) => `  <url>
    <loc>${site.url}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p.priority ?? '0.7'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);

await writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
);

await cp(path.join(root, 'src/js'), path.join(dist, 'js'), { recursive: true });
for (const name of await readdir(path.join(dist, 'js'))) {
  const file = path.join(dist, 'js', name);
  await writeFile(file, stamp(await readFile(file, 'utf8')));
}
await cp(path.join(root, 'src/assets'), path.join(dist, 'assets'), { recursive: true });
await cp(path.join(root, 'src/static'), dist, { recursive: true });
await mkdir(path.join(dist, 'assets/fonts'), { recursive: true });
await cp(
  path.join(root, 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'),
  path.join(dist, 'assets/fonts/inter-latin-wght-normal.woff2'),
);

const sw = path.join(dist, 'sw.js');
await writeFile(sw, stamp(await readFile(sw, 'utf8')));

console.log(`Built ${pages.length} pages and ${indexable.length} sitemap URLs into dist/`);
