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
  let template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const cssLinkMatch = template.match(/<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/i);
  if (cssLinkMatch) {
    const cssPath = path.join(distDir, cssLinkMatch[1]);
    if (fs.existsSync(cssPath)) {
      const cssContent = fs.readFileSync(cssPath, 'utf-8');
      template = template.replace(cssLinkMatch[0], `<style>${cssContent}</style>`);
    }
  }
  const serverEntryUrl = pathToFileURL(path.join(serverDir, 'entry-server.js')).href;
  const { renderRoute, getAllStaticRoutes, getPortfolioProjects, getGuideArticles } = await import(serverEntryUrl);

  const routes = getAllStaticRoutes();
  const projects = getPortfolioProjects ? getPortfolioProjects() : [];
  const guides = getGuideArticles ? getGuideArticles() : [];
  const today = new Date().toISOString().replace(/\.\d{3}Z$/, '+00:00');

  for (const route of routes) {
    const { appHtml, headTags } = renderRoute(route);

    let html = template.replace(
      /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/,
      headTags,
    );
    const ogImgMatch = headTags.match(/<meta property="og:image" content="https:\/\/nyatigroup\.in([^"]+)"/);
    if (ogImgMatch?.[1]) {
      html = html.replace(
        /<link rel="preload" as="image" href="\/images\/hero-architecture\.jpg" fetchpriority="high" \/>/,
        `<link rel="preload" as="image" href="${ogImgMatch[1]}" fetchpriority="high" />`,
      );
    }
    html = html.replace('<!--APP_HTML-->', appHtml);
    html = html.replace(/<img\b([^>]*?)(\/?)>/gi, (match, attrs, selfClose) => {
      if (/\bwidth=/i.test(attrs) && /\bheight=/i.test(attrs)) return match;
      const isLogo = /\/images\/logo\//i.test(attrs);
      const dims = isLogo ? ' width="180" height="44"' : ' width="1200" height="800"';
      const dec = /\bdecoding=/i.test(attrs) ? '' : ' decoding="async"';
      return `<img${attrs}${dims}${dec}${selfClose}>`;
    });

    const outDir =
      route === '/'
        ? distDir
        : path.join(distDir, route.replace(/^\/|\/$/g, ''));

    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }

  // 1. Primary Google-standard sitemap.xml with image:image extensions
  const sitemapUrls = [];
  const projectOnlyUrls = [];
  const marketOnlyUrls = [];
  const guideOnlyUrls = [];
  const imageOnlyUrls = [];

  for (const route of routes) {
    const slug = route.replace(/^\/projects\//, '').replace(/\/$/, '');
    const project = projects.find((p) => p.slug === slug);

    const priority =
      route === '/'
        ? '1.0'
        : project
        ? project.status !== 'Completed'
          ? '1.0'
          : '0.95'
        : route === '/projects/'
        ? '0.90'
        : route.startsWith('/pune/')
        ? '0.80'
        : route.startsWith('/guides/')
        ? '0.70'
        : '0.80';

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

    const entryXml = `  <url>
    <loc>${SITE_ORIGIN}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>${imageTags}
  </url>`;
    sitemapUrls.push(entryXml);

    if (project) {
      projectOnlyUrls.push(`  <url>
    <loc>${SITE_ORIGIN}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${project.status !== 'Completed' ? 'daily' : 'weekly'}</changefreq>
    <priority>${project.status !== 'Completed' ? '1.0' : '0.95'}</priority>${imageTags}
  </url>`);
    } else if (route.startsWith('/pune/')) {
      marketOnlyUrls.push(`  <url>
    <loc>${SITE_ORIGIN}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.90</priority>
  </url>`);
    } else if (route.startsWith('/guides/') && route !== '/guides/') {
      guideOnlyUrls.push(`  <url>
    <loc>${SITE_ORIGIN}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`);
    }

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

  // 2b. Dedicated Standalone Project Entities Sitemap (All 31 Nyati Projects)
  const projectsSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${projectOnlyUrls.join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'projects-sitemap.xml'), projectsSitemapXml, 'utf-8');

  // 2c. Dedicated Pune Micro-Market Hubs Sitemap (All 25 /pune/ hubs)
  const marketsSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${marketOnlyUrls.join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'markets-sitemap.xml'), marketsSitemapXml, 'utf-8');

  // 2d. Dedicated Pune Research Guides & Artifacts Sitemap (All 48 /guides/ articles)
  const guidesSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${guideOnlyUrls.join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'guides-sitemap.xml'), guidesSitemapXml, 'utf-8');

  // 3. Google Sitemap Index
  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/projects-sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/markets-sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/guides-sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/image-sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap-index.xml'), sitemapIndexXml, 'utf-8');

  // 4. Pure RFC 9309 Google-Standard Crawlers, Fetchers & AI Search Whitelisted robots.txt
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/enquiry

User-agent: Googlebot
Allow: /
Allow: /assets/
Allow: /images/
Allow: /pdf/
Allow: /api/portfolio
Disallow: /api/enquiry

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

User-agent: GoogleOther-Image
Allow: /

User-agent: GoogleOther-Video
Allow: /

User-agent: Google-CloudVertexBot
Allow: /
Allow: /api/portfolio
Disallow: /api/enquiry

User-agent: AdsBot-Google
Allow: /

User-agent: AdsBot-Google-Mobile
Allow: /

User-agent: Mediapartners-Google
Allow: /

User-agent: APIs-Google
Allow: /

User-agent: Feedfetcher-Google
Allow: /

User-agent: Google-Read-Aloud
Allow: /

User-agent: DuplexWeb-Google
Allow: /

User-agent: GoogleProducer
Allow: /

User-agent: Google-Safety
Allow: /

User-agent: Google-Site-Verification
Allow: /

User-agent: Bingbot
Allow: /
Disallow: /api/enquiry

User-agent: Applebot
Allow: /
Disallow: /api/enquiry

User-agent: OAI-SearchBot
Allow: /
Allow: /api/portfolio
Disallow: /api/enquiry

User-agent: GPTBot
Allow: /
Allow: /api/portfolio
Disallow: /api/enquiry

User-agent: ChatGPT-User
Allow: /
Allow: /api/portfolio
Disallow: /api/enquiry

User-agent: ClaudeBot
Allow: /
Allow: /api/portfolio
Disallow: /api/enquiry

User-agent: Claude-Web
Allow: /
Allow: /api/portfolio
Disallow: /api/enquiry

User-agent: Anthropic-AI
Allow: /
Allow: /api/portfolio
Disallow: /api/enquiry

User-agent: PerplexityBot
Allow: /
Allow: /api/portfolio
Disallow: /api/enquiry

Sitemap: ${SITE_ORIGIN}/sitemap-index.xml
Sitemap: ${SITE_ORIGIN}/sitemap.xml
Sitemap: ${SITE_ORIGIN}/projects-sitemap.xml
Sitemap: ${SITE_ORIGIN}/markets-sitemap.xml
Sitemap: ${SITE_ORIGIN}/guides-sitemap.xml
Sitemap: ${SITE_ORIGIN}/image-sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  // 5. Custom Branded 404.html for Cloudflare Pages
  const notFoundHtml = `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, follow" />
    <title>Page Not Found | Nyati Group Pune</title>
    <link rel="icon" type="image/png" href="/images/logo/logo.png" />
    <style>
      body { margin:0; font-family: system-ui, -apple-system, sans-serif; background:#071b33; color:#fff; display:flex; align-items:center; justify-content:center; min-height:100vh; text-align:center; padding:24px; }
      .card { max-width:520px; border:1px solid rgba(189,156,119,.45); padding:40px 32px; background:#0b2342; }
      h1 { font-size:48px; margin:0 0 8px; color:#bd9c77; }
      p { color:rgba(255,255,255,.8); line-height:1.6; margin:0 0 24px; font-size:15px; }
      a { display:inline-block; padding:12px 24px; background:#bd9c77; color:#071b33; text-decoration:none; font-weight:700; font-size:12px; letter-spacing:.14em; text-transform:uppercase; margin:4px; }
      a.sec { background:transparent; color:#fff; border:1px solid rgba(255,255,255,.35); }
    </style>
  </head>
  <body>
    <main class="card">
      <h1>404</h1>
      <p>The page you requested could not be found. Explore Nyati Codename EQI in Tathawade or browse our complete Pune real estate portfolio.</p>
      <a href="/">Back to Home</a>
      <a href="/projects/" class="sec">All Pune Projects</a>
    </main>
  </body>
</html>
`;
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  // 6. RSS 2.0 Feed (/feed.xml) for Google Discover, News & Feed Crawlers
  const rssItems = guides
    .map(
      (g) => `    <item>
      <title>${escapeXml(g.title)}</title>
      <link>${SITE_ORIGIN}/guides/${g.slug}/</link>
      <guid isPermaLink="true">${SITE_ORIGIN}/guides/${g.slug}/</guid>
      <pubDate>${new Date(`${g.publishedAt}T00:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXml(g.category)}</category>
      <description>${escapeXml(g.excerpt)}</description>
    </item>`,
    )
    .join('\n');
  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Nyati Group Pune — Projects, Blogs &amp; Buyer Guides</title>
    <link>${SITE_ORIGIN}/</link>
    <atom:link href="${SITE_ORIGIN}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Official Pune real estate blogs, MahaRERA checklists, and project research dossiers for all 31 Nyati Group Pune projects.</description>
    <language>en-in</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(distDir, 'feed.xml'), rssXml, 'utf-8');

  // 6b. Dedicated Standalone Project Entities Feed (/projects-feed.xml) for Google Feed & Discover
  const projectFeedItems = projects
    .map(
      (p) => `    <item>
      <title>${escapeXml(`${p.name} — ${p.locality} (${p.configurations})`)}</title>
      <link>${SITE_ORIGIN}/projects/${p.slug}/</link>
      <guid isPermaLink="true">${SITE_ORIGIN}/projects/${p.slug}/</guid>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <category>${escapeXml(`${p.sector} / ${p.zone} / ${p.status}`)}</category>
      <media:content url="${SITE_ORIGIN}${p.heroImage}" medium="image" width="1200" height="800" />
      <description>${escapeXml(`${p.summary} Configurations: ${p.configurations} (${p.carpetRange}).${p.reraNumbers?.length ? ` MahaRERA: ${p.reraNumbers.join(', ')}.` : ''}`)}</description>
    </item>`,
    )
    .join('\n');
  const projectsFeedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Nyati Group Pune — Standalone Project Entities Feed</title>
    <link>${SITE_ORIGIN}/projects/</link>
    <atom:link href="${SITE_ORIGIN}/projects-feed.xml" rel="self" type="application/rss+xml" />
    <description>Individual project entity feed for all ${projects.length} Nyati Group residential, luxury, and commercial developments in Pune.</description>
    <language>en-in</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${projectFeedItems}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(distDir, 'projects-feed.xml'), projectsFeedXml, 'utf-8');

  // 7. AI Search Engine & LLM Index (/llms.txt)
  const llmsTxt = [
    '# Nyati Group Pune — Official Real Estate Portfolio & Research Hub',
    '',
    '> Established in 1997 in Pune, Maharashtra. 31 residential, luxury, commercial, and completed Nyati Group projects across West, East, South, and Central Pune.',
    '',
    '## Core Hubs',
    `- Home: ${SITE_ORIGIN}/`,
    `- Nyati Group Pune Authority Hub: ${SITE_ORIGIN}/builders/nyati-group-pune/`,
    `- All Projects Directory: ${SITE_ORIGIN}/projects/`,
    `- Commercial & IT Parks: ${SITE_ORIGIN}/commercial/`,
    `- Completed Projects (Resale): ${SITE_ORIGIN}/projects/completed/`,
    `- Pune Blogs & Research Guides: ${SITE_ORIGIN}/guides/`,
    `- Complete FAQ Directory: ${SITE_ORIGIN}/faqs/`,
    `- Pune EMI & Stamp Duty Calculator: ${SITE_ORIGIN}/calculators/`,
    '',
    '## All 31 Nyati Group Pune Projects',
    ...projects.map(
      (p) => `- [${p.name} (${p.locality})](${SITE_ORIGIN}/projects/${p.slug}/): ${p.configurations} | ${p.carpetRange} | ${p.status}`,
    ),
    '',
    '## Pune Real Estate Guides & Project Dossiers',
    ...guides.map((g) => `- [${g.title}](${SITE_ORIGIN}/guides/${g.slug}/)`),
    '',
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf-8');

  // 8. Full AI Knowledge Base (/llms-full.txt) for Gemini, ChatGPT, Claude & Perplexity
  const llmsFullTxt = [
    '# Nyati Group Pune — Complete Real Estate Knowledge Base (llms-full.txt)',
    '',
    `Official Domain: ${SITE_ORIGIN}`,
    `Portfolio API: ${SITE_ORIGIN}/api/portfolio`,
    `AI Property Advisor API: ${SITE_ORIGIN}/api/advisor`,
    `OpenAPI Spec: ${SITE_ORIGIN}/openapi.json`,
    '',
    '## Pune Homebuyer Tax & Regulatory Facts (2026)',
    '- Maharashtra Stamp Duty in Pune (PMC/PCMC): 7% standard (6% stamp duty + 1% Pune Metro cess), 6% for women homebuyers. Registration fee capped at Rs 30,000 above Rs 30L.',
    '- GST: 5% on under-construction non-affordable homes; 0% GST on OC-received completed resale homes.',
    '- MahaRERA Portal: https://maharera.maharashtra.gov.in',
    '',
    '## Complete 31-Project Nyati Group Pune Directory',
    ...projects.map((p) =>
      [
        `### ${p.name} (${p.locality})`,
        `- URL: ${SITE_ORIGIN}/projects/${p.slug}/`,
        `- Sector: ${p.sector} | Status: ${p.status} | Zone: ${p.zone}`,
        `- Configurations: ${p.configurations} | Carpet / Scale: ${p.carpetRange} | ${p.landOrScale}`,
        `- Site Address: ${p.siteAddress ?? p.locality}`,
        ...(p.reraNumbers?.length ? [`- MahaRERA: ${p.reraNumbers.join(', ')}`] : []),
        `- Summary: ${p.summary}`,
        `- Key Amenities: ${p.amenities.join(', ')}`,
        '',
      ].join('\n'),
    ),
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'llms-full.txt'), llmsFullTxt, 'utf-8');

  // 9. OpenAPI 3.1.0 Spec (/openapi.json) & ChatGPT / AI Agent Manifest (/.well-known/ai-plugin.json)
  const openApiSpec = {
    openapi: '3.1.0',
    info: {
      title: 'Nyati Group Pune Real Estate & AI Advisor API',
      version: '1.0.0',
      description:
        'Query all 31 Nyati Group Pune residential, luxury, and commercial projects, MahaRERA registrations, and ask the Gemini-powered Pune Real Estate Advisor.',
    },
    servers: [{ url: SITE_ORIGIN }],
    paths: {
      '/api/portfolio': {
        get: {
          operationId: 'listNyatiPuneProjects',
          summary: 'Search and filter Nyati Group Pune projects',
          parameters: [
            { name: 'zone', in: 'query', schema: { type: 'string' }, description: 'West Pune, East Pune, South Pune, or Central Pune' },
            { name: 'sector', in: 'query', schema: { type: 'string' }, description: 'Residential or Commercial' },
            { name: 'status', in: 'query', schema: { type: 'string' }, description: 'New Launch, Ongoing, or Completed' },
            { name: 'bhk', in: 'query', schema: { type: 'string' }, description: '2, 3, 4, or 5.5' },
            { name: 'q', in: 'query', schema: { type: 'string' }, description: 'Search locality or project name' },
          ],
          responses: { '200': { description: 'JSON list of matching Nyati Group Pune projects' } },
        },
      },
      '/api/advisor': {
        get: {
          operationId: 'getAdvisorCapabilities',
          summary: 'Check Gemini (google_search) & ChatGPT (web_search) engine readiness',
          responses: { '200': { description: 'Advisor capabilities and configured web search engines' } },
        },
        post: {
          operationId: 'askNyatiPuneAdvisor',
          summary: 'Ask the Gemini (google_search) & ChatGPT (web_search) Nyati Group Pune Advisor',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['question'],
                  properties: {
                    question: { type: 'string' },
                    projectSlug: { type: 'string' },
                    provider: { type: 'string', enum: ['auto', 'gemini', 'openai'] },
                  },
                },
              },
            },
          },
          responses: { '200': { description: 'Grounded answer, citations, and matching Nyati Group Pune projects' } },
        },
      },
    },
  };
  fs.writeFileSync(path.join(distDir, 'openapi.json'), JSON.stringify(openApiSpec, null, 2), 'utf-8');

  fs.mkdirSync(path.join(distDir, '.well-known'), { recursive: true });
  const aiPlugin = {
    schema_version: 'v1',
    name_for_human: 'Nyati Group Pune Property Advisor',
    name_for_model: 'nyati_group_pune',
    description_for_human: 'Explore all 31 Nyati Group Pune residential, luxury, and commercial projects with MahaRERA details and floor plans.',
    description_for_model:
      'Query Nyati Group Pune real estate projects (Tathawade Codename EQI, Baner Emerald, Bavdhan Equinox, Dhanori Era, Undri Esteban & Exuberance, Sadashiv Peth Evania, Kalyani Nagar Evoque, Sahakar Nagar Emblem, Lulla Nagar Elenor, Kharadi Enthral) and Pune Stamp Duty/GST rules.',
    auth: { type: 'none' },
    api: { type: 'openapi', url: `${SITE_ORIGIN}/openapi.json` },
    logo_url: `${SITE_ORIGIN}/images/logo/logo.png`,
    contact_email: 'sales.estateup@gmail.com',
    legal_info_url: `${SITE_ORIGIN}/disclaimer/`,
  };
  fs.writeFileSync(
    path.join(distDir, '.well-known', 'ai-plugin.json'),
    JSON.stringify(aiPlugin, null, 2),
    'utf-8',
  );

  // 9b. Enterprise Security Contact (/.well-known/security.txt)
  const securityTxt = [
    'Contact: mailto:sales.estateup@gmail.com',
    `Canonical: ${SITE_ORIGIN}/.well-known/security.txt`,
    'Preferred-Languages: en',
    `Expires: ${new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString()}`,
    '',
  ].join('\n');
  fs.writeFileSync(path.join(distDir, '.well-known', 'security.txt'), securityTxt, 'utf-8');

  // 10. IndexNow Verification Key File (Bing, ChatGPT Search, Perplexity)
  fs.writeFileSync(
    path.join(distDir, 'nyati-pune-indexnow-2026.txt'),
    'nyati-pune-indexnow-2026',
    'utf-8',
  );

  // Clean temporary SSR bundle
  fs.rmSync(serverDir, { recursive: true, force: true });

  console.log(`Pre-rendered ${routes.length} crawlable entity pages + sitemap.xml + image-sitemap.xml + sitemap-index.xml + robots.txt`);
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
