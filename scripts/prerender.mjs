import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(rootDir, 'dist-server');

const SITE_ORIGIN = 'https://nyatigroup.in';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function prerender() {
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const serverEntryUrl = pathToFileURL(path.join(serverDir, 'entry-server.js')).href;
  const { renderRoute, getAllStaticRoutes, getPortfolioProjects } = await import(serverEntryUrl);

  const routes = getAllStaticRoutes();
  const projects = getPortfolioProjects ? getPortfolioProjects() : [];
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

  // Generate Google-standard sitemap.xml with image:image extensions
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

      const slug = route.replace(/^\/projects\//, '').replace(/\/$/, '');
      const project = projects.find((p) => p.slug === slug);

      let imageTags = '';
      if (route === '/') {
        imageTags = `
    <image:image>
      <image:loc>${SITE_ORIGIN}/images/hero-architecture.jpg</image:loc>
      <image:title>${escapeXml('Nyati Group Pune — Nyati Codename EQI Tathawade')}</image:title>
    </image:image>`;
      } else if (project) {
        const imgs = [
          project.heroImage,
          ...(project.masterLayoutImage ? [project.masterLayoutImage] : []),
          ...project.galleryImages.slice(0, 3),
        ];
        const uniqueImgs = [...new Set(imgs)];
        imageTags = uniqueImgs
          .map(
            (img) => `
    <image:image>
      <image:loc>${SITE_ORIGIN}${img}</image:loc>
      <image:title>${escapeXml(`${project.name} — ${project.locality}`)}</image:title>
    </image:image>`,
          )
          .join('');
      }

      return `  <url>
    <loc>${SITE_ORIGIN}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>${imageTags}
  </url>`;
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapUrls}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Google Search & Ads + AI Crawler Whitelisted robots.txt
  const robotsTxt = `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: AdsBot-Google
Allow: /

User-agent: Mediapartners-Google
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Applebot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  // Clean temporary SSR bundle
  fs.rmSync(serverDir, { recursive: true, force: true });

  console.log(`Pre-rendered ${routes.length} crawlable entity pages + Google image sitemap.xml + whitelisted robots.txt`);
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
