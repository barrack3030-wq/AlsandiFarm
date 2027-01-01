/**
 * Membuat satu file HTML untuk tiap halaman setelah `vite build`, agar GitHub Pages
 * mengirim status 200 (bukan 404) beserta judul, deskripsi, dan canonical yang benar.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { articleSeo, categorySeo, pageSeo, productSeo } from '../src/config/seo';
import { articles } from '../src/data/articles';
import { categories } from '../src/data/categories';
import { products } from '../src/data/products';

const SITE = 'https://alsandifarm.com';
const template = readFileSync('dist/index.html', 'utf8');

type Page = { path: string; title: string; description: string; noindex?: boolean };

const pages: Page[] = [
  ...Object.values(pageSeo),
  ...products.map((p) => ({ path: `/produk/${p.slug}`, ...productSeo(p) })),
  ...categories.map((c) => ({ path: `/kategori/${c.slug}`, ...categorySeo(c) })),
  ...articles.map((a) => ({ path: `/artikel/${a.slug}`, ...articleSeo(a) })),
];

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function render({ path, title, description, noindex }: Page): string {
  const url = `${SITE}${path}`;
  const replace = (html: string, pattern: RegExp, value: string) => {
    if (!pattern.test(html)) throw new Error(`Tag tidak ditemukan: ${pattern}`);
    return html.replace(pattern, (_m, start, end) => `${start}${value}${end}`);
  };
  let html = template;
  html = replace(html, /(<title>)[^<]*(<\/title>)/, escape(title));
  html = replace(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = replace(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  for (const key of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    html = replace(html, new RegExp(`(<meta\\s+${key}\\s+content=")[^"]*(")`), escape(description));
  }
  for (const key of ['property="og:title"', 'name="twitter:title"']) {
    html = replace(html, new RegExp(`(<meta\\s+${key}\\s+content=")[^"]*(")`), escape(title));
  }
  if (noindex) html = html.replace('</head>', '  <meta name="robots" content="noindex, follow" />\n  </head>');
  return html;
}

const write = (file: string, html: string) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

for (const page of pages) {
  const html = render(page);
  if (page.path === '/') {
    write('dist/index.html', html);
    continue;
  }
  write(join('dist', `${page.path}.html`), html);
  // Halaman yang punya sub-halaman juga butuh index.html di dalam foldernya.
  if (pages.some((other) => other.path.startsWith(`${page.path}/`))) {
    write(join('dist', page.path, 'index.html'), html);
  }
}
console.log(`prerender: ${pages.length} halaman`);

// Tambahkan halaman yang belum ada di sitemap statis (misalnya dari CMS).
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const missing = pages.filter((p) => !p.noindex && p.path !== '/' && !sitemap.includes(`${SITE}${p.path}<`));
writeFileSync(
  'dist/sitemap.xml',
  sitemap.replace('</urlset>', `${missing.map((p) => `  <url><loc>${escape(SITE + p.path)}</loc></url>\n`).join('')}</urlset>`)
);
