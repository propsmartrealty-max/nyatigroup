import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(rootDir, 'dist-server');

const SITE_ORIGIN = 'https://nyatigroup.pages.dev';

async function prerender() {
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const serverEntryUrl = pathToFileURL(path.join(serverDir, 'entry-server.js')).href;
  const { renderRoute, getAllStaticRoutes } = await import(serverEntryUrl);

  const routes = getAllStaticRoutes();
  const today = new Date().toISOString().split('T')[0];

  for (const route of routes) {
    const { appHtml, headTags } = renderRoute(route);

    let html = template.replace(
      /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/,
      headTags,
    );
    html = html.replace('<!--APP_HTML-->', appHtml);

    const outDir =
      route === '/'
        ? distDir
        : path.join(distDir, route.replace(/^\/|\/$/g, ''));

    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }

  // Generate sitemap.xml for all crawlable project entities
  const sitemapUrls = routes
    .map((route) => {
      const priority =
        route === '/'
          ? '1.0'
          : route === '/projects/'
          ? '0.9'
          : route.includes('nyati-codename-eqi-tathawade')
          ? '0.95'
          : '0.85';
      return `  <url>
    <loc>${SITE_ORIGIN}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  const robotsTxt = `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  // Clean temporary SSR bundle
  fs.rmSync(serverDir, { recursive: true, force: true });

  console.log(`Pre-rendered ${routes.length} crawlable entity pages + sitemap.xml + robots.txt`);
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
