import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const shouldPing = process.argv.includes('--ping');

function walk(dir) {
  let res = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) res = res.concat(walk(p));
    else res.push(p);
  }
  return res;
}

const htmlFiles = walk(distDir).filter(
  (f) => f.endsWith('.html') && !f.includes('google') && !f.endsWith('404.html'),
);

const routes = new Set(
  htmlFiles.map((f) => {
    const rel = `/${path.relative(distDir, f)}`;
    return rel === '/index.html' ? '/' : rel.replace(/\/index\.html$/, '/');
  }),
);

const issues = [];
const titles = new Map();
const descs = new Map();

for (const f of htmlFiles) {
  const rel = `/${path.relative(distDir, f)}`;
  const route = rel === '/index.html' ? '/' : rel.replace(/\/index\.html$/, '/');
  const html = fs.readFileSync(f, 'utf8');

  const title = ((html.match(/<title>([^<]*)<\/title>/i) || [])[1] || '').replace(/&amp;/g, '&');
  if (title.length > 65 || title.length < 20) issues.push(`TITLE(${title.length}): ${route}`);
  if (titles.has(title)) issues.push(`DUP_TITLE: ${route}`);
  titles.set(title, route);

  const desc = (
    (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || ''
  ).replace(/&amp;/g, '&');
  if (desc.length > 160 || desc.length < 70) issues.push(`DESC(${desc.length}): ${route}`);
  if (descs.has(desc)) issues.push(`DUP_DESC: ${route}`);
  descs.set(desc, route);

  const can = (html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || [])[1] || '';
  if (can !== `https://nyatigroup.in${route}`) issues.push(`CANONICAL: ${route}`);

  if ((html.match(/<h1[\s>]/gi) || []).length !== 1) issues.push(`H1_COUNT: ${route}`);

  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    JSON.parse(m[1]);
  }

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\bwidth=/i.test(m[0]) || !/\bheight=/i.test(m[0])) {
      issues.push(`IMG_NO_DIM: ${route}`);
    }
  }

  for (const m of html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)) {
    const a = m[1];
    if (a.startsWith('/images/') || a.startsWith('/pdf/') || a.startsWith('/assets/')) {
      if (!fs.existsSync(path.join(distDir, a))) issues.push(`MISSING_ASSET: ${route} -> ${a}`);
    } else if (!a.startsWith('/api/') && !a.startsWith('/.well-known/') && !/\.(xml|txt|webmanifest|ico|json)$/.test(a)) {
      const norm = a.endsWith('/') ? a : `${a}/`;
      if (!routes.has(a) && !routes.has(norm)) issues.push(`BROKEN_LINK: ${route} -> ${a}`);
    }
  }
}

const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) issues.push('MISSING_ROBOTS_TXT');
else {
  const rb = fs.readFileSync(robotsPath, 'utf8');
  if (/^Host:/im.test(rb)) issues.push('NON_STANDARD_HOST_IN_ROBOTS');
  if (!rb.includes('Google-InspectionTool') || !rb.includes('Feedfetcher-Google') || !rb.includes('Google-Read-Aloud')) {
    issues.push('MISSING_GOOGLE_BOTS_IN_ROBOTS');
  }
}

for (const smFile of [
  'sitemap-index.xml',
  'sitemap.xml',
  'projects-sitemap.xml',
  'markets-sitemap.xml',
  'guides-sitemap.xml',
  'image-sitemap.xml',
]) {
  if (!fs.existsSync(path.join(distDir, smFile))) issues.push(`MISSING_SITEMAP: ${smFile}`);
}

console.log(`Audited ${htmlFiles.length} HTML5 pages. Issues: ${issues.length}`);
if (issues.length > 0) {
  console.error(issues);
  process.exit(1);
}

if (shouldPing) {
  const sm = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: 'nyatigroup.in',
      key: 'nyati-pune-indexnow-2026',
      keyLocation: 'https://nyatigroup.in/nyati-pune-indexnow-2026.txt',
      urlList: urls,
    }),
  });
  console.log(`IndexNow ping status: ${res.status} (${urls.length} URLs)`);
}
