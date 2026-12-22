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

  // 1. Primary Google-standard sitemap.xml with image:image extensions
  const sitemapUrls = [];
  const imageOnlyUrls = [];

  for (const route of routes) {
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
      <image:caption>${escapeXml('Nyati Codename EQI luxury residential towers in Tathawade, Pune')}</image:caption>
      <image:geo_location>Pune, Maharashtra, India</image:geo_location>
    </image:image>`;
    } else if (project) {
      const imgs = [
        project.heroImage,
        ...(project.masterLayoutImage ? [project.masterLayoutImage] : []),
        ...project.galleryImages,
      ];
      const uniqueImgs = [...new Set(imgs)];
      imageTags = uniqueImgs
        .map(
          (img) => `
    <image:image>
      <image:loc>${SITE_ORIGIN}${img}</image:loc>
      <image:title>${escapeXml(`${project.name} — ${project.locality}`)}</image:title>
      <image:caption>${escapeXml(`${project.name} ${project.configurations} in ${project.locality}`)}</image:caption>
      <image:geo_location>${escapeXml(`${project.locality}, Maharashtra, India`)}</image:geo_location>
    </image:image>`,
        )
        .join('');
    }

    sitemapUrls.push(`  <url>
    <loc>${SITE_ORIGIN}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>${imageTags}
  </url>`);

    if (imageTags) {
      imageOnlyUrls.push(`  <url>
    <loc>${SITE_ORIGIN}${route}</loc>${imageTags}
  </url>`);
    }
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapUrls.join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // 2. Dedicated Google Image Sitemap
  const imageSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${imageOnlyUrls.join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'image-sitemap.xml'), imageSitemapXml, 'utf-8');

  // 3. Google Sitemap Index
  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/image-sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap-index.xml'), sitemapIndexXml, 'utf-8');

  // 4. Full Google Ecosystem & Search Engine Crawler Whitelisted robots.txt
  const robotsTxt = `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Googlebot-Video
Allow: /

User-agent: Googlebot-News
Allow: /

User-agent: Storebot-Google
Allow: /

User-agent: Google-InspectionTool
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: GoogleOther
Allow: /

User-agent: AdsBot-Google
Allow: /

User-agent: AdsBot-Google-Mobile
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
Sitemap: ${SITE_ORIGIN}/image-sitemap.xml
Sitemap: ${SITE_ORIGIN}/sitemap-index.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  // Clean temporary SSR bundle
  fs.rmSync(serverDir, { recursive: true, force: true });

  console.log(`Pre-rendered ${routes.length} crawlable entity pages + sitemap.xml + image-sitemap.xml + sitemap-index.xml + robots.txt`);
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
