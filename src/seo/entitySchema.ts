import {
  ORGANIZATION_SCHEMA,
  PROJECTS,
  SITE_ORIGIN,
  type ProjectEntity,
} from '../data/portfolioData';

export const PUNE_PORTFOLIO_KEYWORDS = [
  'Nyati Group Pune',
  'Nyati Group projects Pune',
  'Nyati Builder Pune',
  'Nyati real estate Pune',
  'Nyati Codename EQI Tathawade',
  'Nyati Tathawade new launch',
  '2 BHK 3 BHK 4 BHK flats in Tathawade Pune',
  'flats near Hinjawadi IT Park',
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
  'MahaRERA registered projects Pune',
];

export const HOME_FAQS = [
  {
    question: 'What is Nyati Group’s flagship new launch in Tathawade, Pune?',
    answer:
      'Nyati Codename EQI in Tathawade is Nyati Group’s flagship West Pune launch spanning 6.4 acres across 7 high-rise towers with a 2,00,000+ sq. ft. landscaped sky podium and 2, 3, 3.5 & 4 BHK residences (780 to 1,689+ sq. ft. carpet area), located 8 minutes from Hinjawadi IT Park.',
  },
  {
    question: 'Which ongoing residential projects does Nyati Group offer across Pune?',
    answer:
      'Nyati Group offers ongoing 2, 3 & 4 BHK residences across West, East, South, and Central Pune—including Nyati Codename EQI (Tathawade), Nyati Emerald (Baner), Nyati Equinox (Bavdhan), Nyati Era (Dhanori), Nyati Esteban II & III (Undri), and Nyati Exuberance (Undri).',
  },
  {
    question: 'What are Nyati Group’s Luxury Collection projects in Pune?',
    answer:
      'Nyati Group’s Luxury Collection features low-density bespoke residences including Nyati Evania (Sadashiv Peth), Nyati Evoque (Kalyani Nagar), Nyati Emblem (Sahakar Nagar), and Nyati Elenor (Lulla Nagar, 3.5 to 5.5 BHK sky residences).',
  },
  {
    question: 'Are Nyati Group Pune projects MahaRERA registered?',
    answer:
      'Yes. Ongoing and luxury developments carry official MahaRERA registrations—including Nyati Emerald (P52100055066, P52100054857, P52100051235), Nyati Equinox (P52100047984, P52100054912), Nyati Era (P52100032682, P52100035037, P52100047727), Nyati Esteban II & III (P52100053440), Nyati Evania (P52100078605), Nyati Evoque (P52100056152), Nyati Emblem (P52100076789), and Nyati Elenor (P52100078873).',
  },
];

export interface PageSeo {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogImage: string;
  geoLat: number;
  geoLng: number;
  geoPlace: string;
  jsonLd: Record<string, unknown>;
}

export function getHomeSeo(): PageSeo {
  return {
    title: 'Nyati Group Pune | Codename EQI Tathawade & Pune Projects',
    description:
      'Explore Nyati Group Pune (Est. 1997): Nyati Codename EQI Tathawade, Nyati Emerald Baner, Equinox Bavdhan, Era Dhanori, Esteban Undri, Evania, Evoque, Emblem, Elenor & Enthral.',
    keywords: PUNE_PORTFOLIO_KEYWORDS.join(', '),
    canonicalUrl: `${SITE_ORIGIN}/`,
    ogImage: `${SITE_ORIGIN}/images/hero-architecture.jpg`,
    geoLat: 18.6298,
    geoLng: 73.7495,
    geoPlace: 'Pune, Maharashtra',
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
          name: 'Nyati Group',
          alternateName: ['Nyati Group Pune', 'Nyati Group Tathawade'],
          inLanguage: 'en-IN',
          keywords: PUNE_PORTFOLIO_KEYWORDS.join(', '),
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        },
        {
          '@type': 'ItemList',
          name: 'Nyati Group Flagship Projects Portfolio in Pune',
          itemListElement: PROJECTS.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: `${project.name} — ${project.locality}`,
            url: `${SITE_ORIGIN}/projects/${project.slug}/`,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: HOME_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ],
    },
  };
}

export function getPortfolioHubSeo(): PageSeo {
  return {
    title: 'Nyati Group Pune Projects | 2, 3, 4 & 5.5 BHK Flats & Offices',
    description:
      'Browse all 14 Nyati Group real estate projects in Pune — Nyati Codename EQI Tathawade, Nyati Emerald Baner, Equinox Bavdhan, Era Dhanori, Esteban & Exuberance Undri, Evania, Evoque, Emblem, Elenor, Elysia Kharadi & Enthral.',
    keywords: PUNE_PORTFOLIO_KEYWORDS.join(', '),
    canonicalUrl: `${SITE_ORIGIN}/projects/`,
    ogImage: `${SITE_ORIGIN}/images/podium-amenities.jpg`,
    geoLat: 18.5204,
    geoLng: 73.8567,
    geoPlace: 'Pune, Maharashtra',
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
    `${project.name} master layout`,
    `${project.name} carpet area`,
    `${project.name} price`,
    ...(project.reraNumbers?.map((r) => `${project.name} MahaRERA ${r}`) ?? []),
    'Nyati Group Pune',
    'Nyati Group projects Pune',
    project.zone,
    ...PUNE_PORTFOLIO_KEYWORDS.slice(0, 14),
  ].join(', ');

  return {
    title: `${project.name}, ${project.locality} | Nyati Group Pune`,
    description: `${project.name} in ${project.locality} by Nyati Group Pune. ${project.configurations} (${project.carpetRange}). ${project.summary}`,
    keywords: projectKeywords,
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}${project.heroImage}`,
    geoLat: project.coordinates.lat,
    geoLng: project.coordinates.lng,
    geoPlace: project.locality,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': project.schemaType,
          '@id': entityId,
          mainEntityOfPage: url,
          inLanguage: 'en-IN',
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
  const escapedPlace = seo.geoPlace.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  return [
    `<title>${escapedTitle}</title>`,
    `<meta name="application-name" content="Nyati Group" />`,
    `<meta name="description" content="${escapedDesc}" />`,
    `<meta name="keywords" content="${escapedKeywords}" />`,
    `<meta name="author" content="Nyati Group Pune" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<meta name="geo.region" content="IN-MH" />`,
    `<meta name="geo.placename" content="${escapedPlace}" />`,
    `<meta name="geo.position" content="${seo.geoLat};${seo.geoLng}" />`,
    `<meta name="ICBM" content="${seo.geoLat}, ${seo.geoLng}" />`,
    `<link rel="canonical" href="${seo.canonicalUrl}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Nyati Group" />`,
    `<meta property="og:locale" content="en_IN" />`,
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
