import {
  ORGANIZATION_SCHEMA,
  PROJECTS,
  SITE_ORIGIN,
  type ProjectEntity,
} from '../data/portfolioData';

export const PUNE_PORTFOLIO_KEYWORDS = [
  'Nyati Group Pune',
  'Nyati Group projects Pune',
  'Nyati Codename EQI Tathawade',
  'Nyati Tathawade new launch',
  '2 BHK 3 BHK 4 BHK flats in Tathawade Pune',
  'Nyati Emerald Baner',
  '2 BHK 3 BHK flats in Baner Pune',
  'Nyati Equinox Bavdhan',
  'flats in Bavdhan Pune',
  'Nyati Era Dhanori',
  'flats in Dhanori Pune',
  'Nyati Esteban II and III Undri',
  'Nyati Exuberance Undri',
  'Nyati County Undri South Pune',
  'Nyati Evania Sadashiv Peth Central Pune',
  'Nyati Evoque Kalyani Nagar',
  'Nyati Emblem Sahakar Nagar',
  'Nyati Elenor Lulla Nagar',
  'luxury flats in Pune',
  'Nyati Elysia Kharadi',
  'Nyati Elite Undri',
  'Nyati Enthral Kharadi commercial',
  'Nyati Empress Viman Nagar',
  'Nyati Tech Park Kalyani Nagar',
  'Nyati Tiara Yerwada',
  'Nyati Emporius Baner',
  'Nyati Ebony',
  'Nyati Epitome',
  'Nyati Erica',
  'Nyati Ethos',
  'Nyati Evolve Hadapsar',
  'Nyati Empire Kharadi',
  'Nyati Environ Vishrantwadi',
];

export interface PageSeo {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogImage: string;
  jsonLd: Record<string, unknown>;
}

export function getHomeSeo(): PageSeo {
  return {
    title: 'Nyati Group Pune | Nyati Codename EQI Tathawade & Luxury Real Estate Portfolio',
    description:
      'Official digital flagship of Nyati Group Pune (Est. 1997). Explore Nyati Codename EQI Tathawade, Nyati Emerald Baner, Equinox Bavdhan, Era Dhanori, Esteban Undri, Evania, Evoque, Emblem, Elenor & Enthral.',
    keywords: PUNE_PORTFOLIO_KEYWORDS.join(', '),
    canonicalUrl: `${SITE_ORIGIN}/`,
    ogImage: `${SITE_ORIGIN}/images/hero-architecture.jpg`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          ...ORGANIZATION_SCHEMA,
          areaServed: { '@type': 'City', name: 'Pune' },
          knowsAbout: PUNE_PORTFOLIO_KEYWORDS,
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_ORIGIN}/#website`,
          url: `${SITE_ORIGIN}/`,
          name: 'Nyati Group — Pune Residential & Commercial Real Estate',
          keywords: PUNE_PORTFOLIO_KEYWORDS.join(', '),
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        },
        {
          '@type': 'ItemList',
          name: 'Nyati Group Flagship Projects Portfolio',
          itemListElement: PROJECTS.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: `${project.name} — ${project.locality}`,
            url: `${SITE_ORIGIN}/projects/${project.slug}/`,
          })),
        },
      ],
    },
  };
}

export function getPortfolioHubSeo(): PageSeo {
  return {
    title: 'All Nyati Group Projects in Pune | Residential & Commercial Portfolio',
    description:
      'Browse all Nyati Group projects in Pune — Nyati Codename EQI Tathawade, Nyati Emerald Baner, Equinox Bavdhan, Era Dhanori, Esteban & Exuberance Undri, Evania, Evoque, Emblem, Elenor, Elysia Kharadi & Enthral.',
    keywords: PUNE_PORTFOLIO_KEYWORDS.join(', '),
    canonicalUrl: `${SITE_ORIGIN}/projects/`,
    ogImage: `${SITE_ORIGIN}/images/podium-amenities.jpg`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_ORIGIN}/projects/#webpage`,
          url: `${SITE_ORIGIN}/projects/`,
          name: 'Nyati Group Pune Portfolio',
          keywords: PUNE_PORTFOLIO_KEYWORDS.join(', '),
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_ORIGIN}/projects/` },
          ],
        },
        {
          '@type': 'ItemList',
          itemListElement: PROJECTS.map((project, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${SITE_ORIGIN}/projects/${project.slug}/`,
            name: project.name,
          })),
        },
      ],
    },
  };
}

export function getProjectEntitySeo(project: ProjectEntity): PageSeo {
  const url = `${SITE_ORIGIN}/projects/${project.slug}/`;
  const entityId = `${url}#entity`;
  const projectKeywords = [
    `${project.name} ${project.locality}`,
    `${project.name} Pune`,
    `${project.configurations} in ${project.locality}`,
    `${project.name} floor plans`,
    `${project.name} carpet area`,
    ...(project.reraNumbers?.map((r) => `${project.name} MahaRERA ${r}`) ?? []),
    'Nyati Group Pune',
    'Nyati Group projects Pune',
    project.zone,
    ...PUNE_PORTFOLIO_KEYWORDS.slice(0, 12),
  ].join(', ');

  return {
    title: `${project.name}, ${project.locality} — ${project.configurations} | Nyati Group Pune`,
    description: `${project.name} in ${project.locality} by Nyati Group Pune. ${project.configurations} (${project.carpetRange}). ${project.summary}`,
    keywords: projectKeywords,
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}${project.heroImage}`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': project.schemaType,
          '@id': entityId,
          name: project.name,
          alternateName: `${project.name} ${project.locality}`,
          keywords: projectKeywords,
          description: project.summary,
          url,
          image: `${SITE_ORIGIN}${project.heroImage}`,
          brand: { '@id': `${SITE_ORIGIN}/#organization` },
          developer: { '@id': `${SITE_ORIGIN}/#organization` },
          address: {
            '@type': 'PostalAddress',
            streetAddress: project.siteAddress ?? project.locality,
            addressLocality: 'Pune',
            addressRegion: 'MH',
            addressCountry: 'IN',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: project.coordinates.lat,
            longitude: project.coordinates.lng,
          },
          amenityFeature: project.amenities.map((amenity) => ({
            '@type': 'LocationFeatureSpecification',
            name: amenity,
            value: true,
          })),
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Sector', value: project.sector },
            { '@type': 'PropertyValue', name: 'Status', value: project.status },
            { '@type': 'PropertyValue', name: 'Configurations', value: project.configurations },
            { '@type': 'PropertyValue', name: 'Area / Scale', value: project.carpetRange },
          ],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_ORIGIN}/projects/` },
            { '@type': 'ListItem', position: 3, name: project.name, item: url },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: project.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    },
  };
}

export function renderSeoHeadTags(seo: PageSeo): string {
  const escapedTitle = seo.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const escapedDesc = seo.description.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const escapedKeywords = seo.keywords.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  return [
    `<title>${escapedTitle}</title>`,
    `<meta name="description" content="${escapedDesc}" />`,
    `<meta name="keywords" content="${escapedKeywords}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${seo.canonicalUrl}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Nyati Group" />`,
    `<meta property="og:title" content="${escapedTitle}" />`,
    `<meta property="og:description" content="${escapedDesc}" />`,
    `<meta property="og:url" content="${seo.canonicalUrl}" />`,
    `<meta property="og:image" content="${seo.ogImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapedTitle}" />`,
    `<meta name="twitter:description" content="${escapedDesc}" />`,
    `<meta name="twitter:image" content="${seo.ogImage}" />`,
    `<script id="entity-jsonld" type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>`,
  ].join('\n    ');
}
