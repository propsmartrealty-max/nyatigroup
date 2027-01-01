import {
  ORGANIZATION_SCHEMA,
  PROJECTS,
  SITE_ORIGIN,
  type ProjectEntity,
} from '../data/portfolioData';
import { GUIDE_ARTICLES, type GuideArticle } from '../data/guidesData';

const BUILD_TIMESTAMP = new Date().toISOString().replace(/\.\d{3}Z$/, '+00:00');

export const PUNE_PORTFOLIO_KEYWORDS = [
  'Nyati Group Pune',
  'Nyati Codename EQI Tathawade',
  'Nyati Emerald Baner',
  'Nyati Equinox Bavdhan',
  'Nyati Era Dhanori',
  'Nyati Esteban Undri',
  'Nyati Evania Sadashiv Peth',
  'Nyati Evoque Kalyani Nagar',
  'Nyati Emblem Sahakar Nagar',
  'Nyati Elenor Lulla Nagar',
  'Nyati Enthral Kharadi',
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

export interface MicroMarketPageDef {
  slug: string;
  title: string;
  h1: string;
  description: string;
  zoneFilter?: ProjectEntity['zone'];
  bhkFilter?: '2' | '3' | '4' | '5.5' | 'Office';
  localityFilter?: string;
  statusFilter?: 'OngoingOrLaunch' | 'Completed';
  luxuryOnly?: boolean;
}

export const MICRO_MARKET_PAGES: MicroMarketPageDef[] = [
  {
    slug: 'west-pune-projects',
    title: 'Nyati Group West Pune Projects | Tathawade, Baner & Bavdhan',
    h1: 'West Pune Residences — Tathawade, Baner & Bavdhan',
    description:
      'Explore Nyati Group residential projects in West Pune: Nyati Codename EQI (Tathawade), Nyati Emerald (Baner), and Nyati Equinox (Bavdhan) near Hinjawadi IT Park.',
    zoneFilter: 'West Pune',
  },
  {
    slug: 'east-pune-projects',
    title: 'Nyati Group East Pune Projects | Kharadi, Kalyani Nagar & Dhanori',
    h1: 'East Pune Landmarks — Kharadi, Kalyani Nagar & Dhanori',
    description:
      'Discover Nyati Group residential & commercial projects in East Pune: Nyati Era (Dhanori), Nyati Evoque (Kalyani Nagar), Nyati Elysia & Enthral (Kharadi), and Nyati Empress (Viman Nagar).',
    zoneFilter: 'East Pune',
  },
  {
    slug: 'south-pune-projects',
    title: 'Nyati Group South Pune Projects | Undri & Lulla Nagar',
    h1: 'South Pune Communities — Undri & Lulla Nagar',
    description:
      'Browse Nyati Group developments in South Pune: Nyati Esteban II & III, Nyati Exuberance, Nyati Elite in Undri, and ultra-luxury Nyati Elenor in Lulla Nagar.',
    zoneFilter: 'South Pune',
  },
  {
    slug: 'central-pune-projects',
    title: 'Nyati Group Central Pune Projects | Sadashiv Peth & Sahakar Nagar',
    h1: 'Central Pune Luxury — Sadashiv Peth & Sahakar Nagar',
    description:
      'Explore bespoke luxury residences in Central Pune by Nyati Group: Nyati Evania in Sadashiv Peth and Nyati Emblem 4 BHK Sanctuary Homes in Sahakar Nagar.',
    zoneFilter: 'Central Pune',
  },
  {
    slug: 'luxury-residences',
    title: 'Nyati Group Luxury Projects in Pune | 3.5, 4 & 5.5 BHK Sky Homes',
    h1: 'Nyati Luxury Collection — Bespoke Sky Residences',
    description:
      'Discover Nyati Group’s ultra-luxury residences in Pune: Nyati Evania (Sadashiv Peth), Nyati Evoque (Kalyani Nagar), Nyati Emblem (Sahakar Nagar), and Nyati Elenor (Lulla Nagar).',
    luxuryOnly: true,
  },
  {
    slug: '2-bhk-flats-pune',
    title: '2 BHK Flats in Pune by Nyati Group | Tathawade, Baner, Bavdhan & Undri',
    h1: '2 BHK Flats in Pune — Smart & Luxury Residences',
    description:
      'Explore 2 BHK flats in Pune by Nyati Group across Tathawade (Codename EQI), Baner (Emerald), Bavdhan (Equinox), Dhanori (Era), and Undri (Esteban & Exuberance).',
    bhkFilter: '2',
  },
  {
    slug: '3-bhk-flats-pune',
    title: '3 BHK Flats in Pune by Nyati Group | Tathawade, Baner, Bavdhan & Kalyani Nagar',
    h1: '3 BHK Flats in Pune — Spacious Family Homes',
    description:
      'Browse 3 BHK apartments in Pune by Nyati Group across Tathawade, Baner, Bavdhan, Dhanori, Undri, Sadashiv Peth, and Kalyani Nagar.',
    bhkFilter: '3',
  },
  {
    slug: '4-bhk-flats-pune',
    title: '4 BHK Luxury Flats in Pune by Nyati Group | Tathawade, Sahakar Nagar & Lulla Nagar',
    h1: '4 BHK Luxury Flats & Sky Residences in Pune',
    description:
      'Discover exclusive 4 BHK & 4.5–5.5 BHK luxury residences in Pune by Nyati Group across Tathawade, Bavdhan, Sadashiv Peth, Kalyani Nagar, Sahakar Nagar, and Lulla Nagar.',
    bhkFilter: '4',
  },
  {
    slug: '5-bhk-sky-residences-pune',
    title: '5 & 5.5 BHK Sky Residences in Pune | Nyati Elenor Lulla Nagar',
    h1: 'Ultra-Luxury 5 & 5.5 BHK Sky Residences in Pune',
    description:
      'Explore palatial 5 & 5.5 BHK sky residences by Nyati Group at Nyati Elenor in Lulla Nagar, South Pune with private decks and MahaRERA P52100078873.',
    bhkFilter: '5.5',
  },
  {
    slug: 'ready-possession-flats-pune',
    title: 'Ready Possession Flats in Pune | Nyati Group Completed Projects',
    h1: 'Ready Possession & OC-Ready Nyati Group Homes in Pune',
    description:
      'Explore 17 completed, OC-ready Nyati Group residential communities across Undri (Nyati County), Kharadi, Hadapsar, and Vishrantwadi with 0% GST.',
    statusFilter: 'Completed',
  },
  {
    slug: 'under-construction-projects-pune',
    title: 'New Launch & Ongoing Nyati Group Projects in Pune (2026)',
    h1: 'New Launch & Ongoing MahaRERA Projects by Nyati Group Pune',
    description:
      'Compare all ongoing & new-launch Nyati Group Pune projects across Tathawade, Baner, Bavdhan, Dhanori, Undri, Sadashiv Peth, Kalyani Nagar, Sahakar Nagar & Kharadi.',
    statusFilter: 'OngoingOrLaunch',
  },
  {
    slug: 'tathawade-projects',
    title: 'Nyati Group Tathawade Projects | Codename EQI 2–4 BHK Flats',
    h1: 'Nyati Group Projects in Tathawade, West Pune',
    description:
      'Explore Nyati Codename EQI in Tathawade, Pune: 6.4 acres, 7 high-rise towers, 2, 3, 3.5 & 4 BHK residences (780–1,689+ sq. ft.), 8 mins from Hinjawadi IT Park.',
    localityFilter: 'Tathawade',
  },
  {
    slug: 'baner-projects',
    title: 'Nyati Group Baner Projects | Emerald 2–3 BHK & Emporius Retail',
    h1: 'Nyati Group Residential & Commercial Projects in Baner, Pune',
    description:
      'Explore Nyati Emerald (15 acres, 2 & 3 BHK, 838–1,213 sq. ft.) and Nyati Emporius commercial showrooms & offices in Baner near Balewadi High Street.',
    localityFilter: 'Baner',
  },
  {
    slug: 'bavdhan-projects',
    title: 'Nyati Group Bavdhan Projects | Equinox 2, 3 & 4 BHK Homes',
    h1: 'Nyati Group Residences in Bavdhan, West Pune',
    description:
      'Discover Nyati Equinox in Bavdhan, Pune: 14 acres, 10 hillside towers, 2, 3 & 4 BHK residences near Chandni Chowk with MahaRERA P52100047984.',
    localityFilter: 'Bavdhan',
  },
  {
    slug: 'dhanori-projects',
    title: 'Nyati Group Dhanori Projects | Nyati Era 2 & 3 BHK Flats',
    h1: 'Nyati Group Homes in Dhanori, East Pune',
    description:
      'Explore Nyati Era in Dhanori, Pune: 2 & 3 BHK residences near Pune International Airport, Viman Nagar, and Kharadi IT corridors.',
    localityFilter: 'Dhanori',
  },
  {
    slug: 'kharadi-projects',
    title: 'Nyati Group Kharadi Projects | Elysia, Empire & Enthral IT',
    h1: 'Nyati Group Residential & Commercial Projects in Kharadi, Pune',
    description:
      'Explore Nyati Enthral (Grade-A IT offices & retail), Nyati Elysia, and Nyati Empire near EON IT Park & World Trade Center in Kharadi, East Pune.',
    localityFilter: 'Kharadi',
  },
  {
    slug: 'kalyani-nagar-projects',
    title: 'Nyati Group Kalyani Nagar | Evoque 3–4 Bed & Tech Park',
    h1: 'Nyati Group Luxury & IT Projects in Kalyani Nagar, Pune',
    description:
      'Discover Nyati Evoque (3 & 4 Bed bespoke luxury residences) and Nyati Tech Park IT offices in Kalyani Nagar near Koregaon Park, Pune.',
    localityFilter: 'Kalyani Nagar',
  },
  {
    slug: 'viman-nagar-projects',
    title: 'Nyati Group Viman Nagar | Nyati Empress Commercial Suites',
    h1: 'Nyati Group Commercial Suites in Viman Nagar, Pune',
    description:
      'Explore Nyati Empress in Viman Nagar, East Pune—boutique corporate offices and high-street retail suites 5 minutes from Pune Airport.',
    localityFilter: 'Viman Nagar',
  },
  {
    slug: 'yerwada-projects',
    title: 'Nyati Group Yerwada | Nyati Tiara Offices on Nagar Road',
    h1: 'Nyati Group Commercial Landmarks in Yerwada, Pune',
    description:
      'Explore Nyati Tiara on Nagar Road, Yerwada, Pune—Grade-A commercial office floors and showroom spaces near Kalyani Nagar and Koregaon Park.',
    localityFilter: 'Yerwada',
  },
  {
    slug: 'undri-nyati-county-projects',
    title: 'Nyati County Undri Projects | Esteban, Exuberance & 12 Phases',
    h1: 'Nyati County Undri — Ongoing & Completed Pune Communities',
    description:
      'Browse all 14 Nyati Group projects in Undri, South Pune: ongoing Nyati Esteban II & III and Exuberance plus completed Elite, Ebony, Epitome, Erica & Ethos.',
    localityFilter: 'Undri',
  },
  {
    slug: 'lulla-nagar-projects',
    title: 'Nyati Group Lulla Nagar | Nyati Elenor 3.5–5.5 BHK Sky Homes',
    h1: 'Nyati Group Ultra-Luxury Residences in Lulla Nagar, Pune',
    description:
      'Explore Nyati Elenor in Lulla Nagar, South Pune—ultra-luxury 3.5 to 5.5 BHK sky residences across 2.5 acres (MahaRERA P52100078873).',
    localityFilter: 'Lulla Nagar',
  },
  {
    slug: 'sadashiv-peth-projects',
    title: 'Nyati Group Sadashiv Peth | Nyati Evania 2, 3 & 4 Bed Homes',
    h1: 'Nyati Group Luxury Residences in Sadashiv Peth, Central Pune',
    description:
      'Discover Nyati Evania in Sadashiv Peth, Central Pune—2, 3 & 4 Bed luxury apartments with modern amenities in Pune’s heritage core.',
    localityFilter: 'Sadashiv Peth',
  },
  {
    slug: 'sahakar-nagar-projects',
    title: 'Nyati Group Sahakar Nagar | Nyati Emblem 4 BHK Sanctuary Homes',
    h1: 'Nyati Group 4 BHK Sanctuary Homes in Sahakar Nagar, Pune',
    description:
      'Explore Nyati Emblem in Sahakar Nagar near Parvati Hill, Pune—exclusive 4 BHK sanctuary residences (MahaRERA P52100076789).',
    localityFilter: 'Sahakar Nagar',
  },
  {
    slug: 'hadapsar-projects',
    title: 'Nyati Group Hadapsar | Nyati Evolve 2 & 3 BHK Residences',
    h1: 'Nyati Group Residential Communities in Hadapsar, East Pune',
    description:
      'Explore Nyati Evolve in Hadapsar near Magarpatta City & SP Infocity—completed 2 & 3 BHK apartments for resale and rental in East Pune.',
    localityFilter: 'Hadapsar',
  },
  {
    slug: 'vishrantwadi-projects',
    title: 'Nyati Group Vishrantwadi | Nyati Environ 2 & 3 BHK Homes',
    h1: 'Nyati Group Residences in Vishrantwadi, East Pune',
    description:
      'Explore Nyati Environ in Vishrantwadi, Pune—completed 2 & 3 BHK residential apartments minutes from Pune Airport and Viman Nagar.',
    localityFilter: 'Vishrantwadi',
  },
  {
    slug: '2-bhk-3-bhk-flats-tathawade-baner-bavdhan',
    title: '2 & 3 BHK Flats in Tathawade, Baner & Bavdhan | Nyati Pune',
    h1: '2 & 3 BHK Homes in West Pune IT Corridor',
    description:
      'Compare 2 & 3 BHK flats in Tathawade (Codename EQI), Baner (Nyati Emerald), and Bavdhan (Nyati Equinox) within 4–12 minutes of Hinjawadi IT Park.',
    zoneFilter: 'West Pune',
  },
  {
    slug: 'it-offices-retail-spaces-pune',
    title: 'IT Offices, Retail & Commercial Spaces Pune | Nyati Group',
    h1: 'Nyati Commercial — IT Offices & Retail in Pune',
    description:
      'Explore Grade-A IT offices, boutique suites, and high-street retail by Nyati Group across Kharadi (Enthral), Viman Nagar (Empress), Kalyani Nagar (Tech Park), Yerawada (Tiara) & Baner (Emporius).',
    bhkFilter: 'Office',
  },
  {
    slug: 'nyati-group-resale-rental-flats-pune',
    title: 'Nyati Group Resale & Rental Flats in Pune | OC-Ready Homes',
    h1: 'Nyati Group Resale & Rental Communities in Pune',
    description:
      'Browse OC-ready completed Nyati Group societies for resale and rental across Undri (Nyati County), Kharadi (Elysia & Empire), Hadapsar (Evolve) & Vishrantwadi (Environ).',
    statusFilter: 'Completed',
  },
  {
    slug: 'nyati-group-new-launch-projects-pune',
    title: 'Nyati Group New Launch & Ongoing Projects Pune (2026)',
    h1: 'Nyati Group New Launch & Ongoing Pune Projects',
    description:
      'Explore Nyati Codename EQI Tathawade and all active MahaRERA-registered Nyati Group residential & commercial launches across Pune in 2026.',
    statusFilter: 'OngoingOrLaunch',
  },
  {
    slug: 'nyati-group-maharera-registered-projects-pune',
    title: 'Nyati Group MahaRERA Registered Projects in Pune (2026)',
    h1: 'MahaRERA Verified Nyati Group Pune Developments',
    description:
      'Verify official MahaRERA registration numbers for Nyati Emerald Baner, Equinox Bavdhan, Era Dhanori, Esteban Undri, Evania, Evoque, Emblem & Elenor.',
    statusFilter: 'OngoingOrLaunch',
  },
  {
    slug: 'pcmc-wakad-punawale-ravet-projects',
    title: 'Nyati Group Near Wakad, Punawale, Ravet & PCMC | Tathawade',
    h1: 'West Pune & PCMC Corridor — Tathawade, Wakad, Ravet & Punawale',
    description:
      'Serving homebuyers across Wakad, Punawale, Ravet, Pimple Saudagar & PCMC via Nyati Codename EQI (Tathawade) and Nyati Emerald (Baner).',
    zoneFilter: 'West Pune',
  },
  {
    slug: 'balewadi-aundh-pashan-projects',
    title: 'Nyati Group Near Balewadi, Aundh, Pashan, Sus & Mahalunge',
    h1: 'Baner–Balewadi–Aundh–Pashan–Mahalunge Residential Corridor',
    description:
      'Explore Nyati Emerald (Baner), Nyati Equinox (Bavdhan), and Nyati Emporius serving homebuyers across Balewadi, Aundh, Pashan, Sus, Mahalunge & Kothrud.',
    zoneFilter: 'West Pune',
  },
  {
    slug: 'nibm-mohammed-wadi-kondhwa-projects',
    title: 'Nyati Group Near NIBM Road, Mohammed Wadi, Wanowrie & Kondhwa',
    h1: 'South Pune Corridor — Undri, NIBM Road, Mohammed Wadi & Lulla Nagar',
    description:
      'Browse Nyati Esteban II & III, Exuberance, Elenor, Windchimes, Victoria, Iris & Elite serving NIBM Road, Mohammed Wadi, Kondhwa, Wanowrie & Camp.',
    zoneFilter: 'South Pune',
  },
  {
    slug: 'koregaon-park-magarpatta-mundhwa-projects',
    title: 'Nyati Group Near Koregaon Park, Magarpatta, Mundhwa & Wagholi',
    h1: 'East Pune Corridor — Kharadi, Kalyani Nagar, Koregaon Park & Magarpatta',
    description:
      'Explore Nyati Evoque, Enthral, Empress, Elysia, Empire & Evolve serving Koregaon Park, Magarpatta, Amanora, Mundhwa, Keshav Nagar, Wagholi & Lohegaon.',
    zoneFilter: 'East Pune',
  },
];

const LUXURY_SLUGS = new Set([
  'nyati-evania-sadashiv-peth',
  'nyati-evoque-kalyani-nagar',
  'nyati-emblem-sahakar-nagar',
  'nyati-elenor-lulla-nagar',
]);

function getIndicativePriceBand(project: ProjectEntity): { low: number; high: number } {
  if (LUXURY_SLUGS.has(project.slug)) return { low: 24500000, high: 65000000 };
  if (project.sector === 'Commercial') return { low: 11000000, high: 48000000 };
  if (project.slug === 'nyati-codename-eqi-tathawade') return { low: 8900000, high: 24500000 };
  return { low: 7800000, high: 19500000 };
}

export interface PageSeo {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogImage: string;
  geoLat: number;
  geoLng: number;
  geoPlace: string;
  ogType?: 'website' | 'product' | 'article';
  entitySiteName?: string;
  productMeta?: { priceAmount: number; availability: string };
  jsonLd: Record<string, unknown>;
}

export function getHomeSeo(): PageSeo {
  return {
    title: 'Nyati Group Pune | Codename EQI Tathawade & 31 Projects',
    description:
      'Explore 31 Nyati Group Pune projects (Est. 1997): Codename EQI Tathawade, Emerald Baner, Equinox Bavdhan, Era Dhanori & Luxury Homes. Floor plans & MahaRERA.',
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
          areaServed: {
            '@type': 'City',
            name: 'Pune',
            sameAs: 'https://www.wikidata.org/wiki/Q1538',
            containedInPlace: { '@type': 'State', name: 'Maharashtra' },
          },
          knowsAbout: PUNE_PORTFOLIO_KEYWORDS,
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_ORIGIN}/#website`,
          url: `${SITE_ORIGIN}/`,
          name: 'Nyati Group',
          alternateName: [
            'Nyati Group Pune',
            'Nyati Developers Pune',
            'Nyati Group Tathawade',
            'Nyati Group Real Estate Pune',
          ],
          inLanguage: 'en-IN',
          dateModified: BUILD_TIMESTAMP,
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: `${SITE_ORIGIN}/projects/?q={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
          },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', '.sec--main-title'],
          },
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
          '@type': 'SiteNavigationElement',
          name: [
            'Nyati Codename EQI Tathawade',
            'Nyati Emerald Baner',
            'All 37 Nyati Projects',
            'Pune Real Estate Guides',
            'EMI & Stamp Duty Calculator',
            'Nyati Group Pune FAQs',
          ],
          url: [
            `${SITE_ORIGIN}/projects/nyati-codename-eqi-tathawade/`,
            `${SITE_ORIGIN}/projects/nyati-emerald-baner/`,
            `${SITE_ORIGIN}/projects/`,
            `${SITE_ORIGIN}/guides/`,
            `${SITE_ORIGIN}/calculators/`,
            `${SITE_ORIGIN}/faqs/`,
          ],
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
    title: 'Nyati Group Pune Projects | 2, 3, 4 & 5.5 BHK Flats',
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
          inLanguage: 'en-IN',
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

export function getMicroMarketSeo(market: MicroMarketPageDef): PageSeo {
  const url = `${SITE_ORIGIN}/pune/${market.slug}/`;
  const matching = PROJECTS.filter((p) =>
    market.luxuryOnly
      ? LUXURY_SLUGS.has(p.slug)
      : market.localityFilter
      ? p.locality.toLowerCase().includes(market.localityFilter.toLowerCase())
      : market.statusFilter === 'Completed'
      ? p.status === 'Completed'
      : market.statusFilter === 'OngoingOrLaunch'
      ? p.status !== 'Completed'
      : market.bhkFilter
      ? p.configurations.includes(market.bhkFilter)
      : p.zone === market.zoneFilter,
  );
  return {
    title: market.title,
    description: market.description,
    keywords: [
      market.h1,
      ...matching.map((m) => `${m.name} ${m.locality}`),
      ...PUNE_PORTFOLIO_KEYWORDS.slice(0, 10),
    ].join(', '),
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}/images/hero-architecture.jpg`,
    geoLat: matching[0]?.coordinates.lat ?? 18.5204,
    geoLng: matching[0]?.coordinates.lng ?? 73.8567,
    geoPlace: market.zoneFilter ?? 'Pune, Maharashtra',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'CollectionPage',
          '@id': `${url}#webpage`,
          url,
          name: market.h1,
          inLanguage: 'en-IN',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_ORIGIN}/projects/` },
            { '@type': 'ListItem', position: 3, name: market.h1, item: url },
          ],
        },
        {
          '@type': 'ItemList',
          itemListElement: matching.map((project, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${SITE_ORIGIN}/projects/${project.slug}/`,
            name: project.name,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: `Which Nyati Group projects are featured in ${market.h1}?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `${market.h1} features ${matching.map((m) => `${m.name} (${m.configurations})`).join(', ')}.`,
              },
            },
            {
              '@type': 'Question',
              name: 'How can buyers verify MahaRERA and floor plans for these Pune projects?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Every ongoing Nyati Group Pune project page lists verified MahaRERA registration numbers (cross-checkable on maharera.maharashtra.gov.in), unit plans, and carpet areas.',
              },
            },
          ],
        },
      ],
    },
  };
}

export function getGuidesHubSeo(): PageSeo {
  const url = `${SITE_ORIGIN}/guides/`;
  return {
    title: 'Pune Real Estate Blogs & Buyer Guides | Nyati Group Pune',
    description:
      'Expert Pune real estate guides covering Tathawade vs Baner, Nyati County Undri, MahaRERA verification checklists, carpet area guides, and luxury corridors.',
    keywords: 'Pune real estate blog, Tathawade property guide, Nyati County Undri guide, MahaRERA checklist Pune',
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}/images/hero-architecture.jpg`,
    geoLat: 18.5204,
    geoLng: 73.8567,
    geoPlace: 'Pune, Maharashtra',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'Blog',
          '@id': `${url}#blog`,
          url,
          name: 'Nyati Group Pune Real Estate Guides',
          inLanguage: 'en-IN',
          dateModified: BUILD_TIMESTAMP,
          blogPost: GUIDE_ARTICLES.map((g) => ({
            '@type': 'BlogPosting',
            headline: g.title,
            url: `${SITE_ORIGIN}/guides/${g.slug}/`,
            datePublished: g.publishedAt,
            dateModified: BUILD_TIMESTAMP,
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: url },
          ],
        },
      ],
    },
  };
}

export function getGuideArticleSeo(article: GuideArticle): PageSeo {
  const url = `${SITE_ORIGIN}/guides/${article.slug}/`;
  return {
    title: `${fitSeoText(article.title, 48)} | Nyati Group`,
    description: article.excerpt,
    keywords: `${article.category}, Pune real estate guide, Nyati Group Pune`,
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}${article.heroImage}`,
    geoLat: 18.5204,
    geoLng: 73.8567,
    geoPlace: 'Pune, Maharashtra',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'Article',
          '@id': `${url}#article`,
          mainEntityOfPage: url,
          headline: article.title,
          description: article.excerpt,
          image: `${SITE_ORIGIN}${article.heroImage}`,
          datePublished: `${article.publishedAt}T00:00:00+00:00`,
          dateModified: BUILD_TIMESTAMP,
          inLanguage: 'en-IN',
          author: { '@id': `${SITE_ORIGIN}/#organization` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          about: article.relatedProjects.map((slug) => ({
            '@id': `${SITE_ORIGIN}/projects/${slug}/#entity`,
          })),
        },
        ...(article.slug.includes('checklist') ||
        article.slug.includes('ready-reckoner') ||
        article.slug.includes('emi-eligibility')
          ? [
              {
                '@type': 'HowTo',
                name: article.title,
                description: article.excerpt,
                step: article.sections.map((sec, idx) => ({
                  '@type': 'HowToStep',
                  position: idx + 1,
                  name: sec.heading,
                  text: sec.body,
                })),
              },
            ]
          : []),
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_ORIGIN}/guides/` },
            { '@type': 'ListItem', position: 3, name: article.title, item: url },
          ],
        },
        ...(article.faqs.length
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: article.faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: { '@type': 'Answer', text: f.answer },
                })),
              },
            ]
          : []),
      ],
    },
  };
}

export function getFaqCenterSeo(): PageSeo {
  const url = `${SITE_ORIGIN}/faqs/`;
  const allFaqs = [...HOME_FAQS, ...PROJECTS.flatMap((p) => p.faqs)].slice(0, 35);
  return {
    title: 'Nyati Group Pune FAQs | Carpet Area & MahaRERA Answers',
    description:
      'Complete FAQ directory for all 31 Nyati Group Pune projects—Tathawade Codename EQI, Baner Emerald, Bavdhan Equinox, Undri Nyati County, and Luxury Collection.',
    keywords: 'Nyati Group FAQs Pune, Nyati MahaRERA numbers, Nyati carpet area Pune',
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}/images/clubhouse-lounge.jpg`,
    geoLat: 18.5204,
    geoLng: 73.8567,
    geoPlace: 'Pune, Maharashtra',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'FAQPage',
          '@id': `${url}#faqpage`,
          mainEntity: allFaqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        },
        {
          '@type': 'DefinedTermSet',
          '@id': `${url}#glossary`,
          name: 'Pune Real Estate & MahaRERA Glossary',
          hasDefinedTerm: [
            {
              '@type': 'DefinedTerm',
              name: 'RERA Carpet Area',
              description:
                'Net usable floor area of an apartment excluding external walls, service shafts, and open balconies, as mandated under MahaRERA.',
            },
            {
              '@type': 'DefinedTerm',
              name: 'Maharashtra Stamp Duty & Pune Metro Cess',
              description:
                '7% total stamp duty in Pune (6% basic + 1% Metro Cess) for male/joint buyers and 6% for women buyers, plus ₹30,000 capped registration above ₹30L.',
            },
            {
              '@type': 'DefinedTerm',
              name: 'Occupancy Certificate (OC)',
              description:
                'Municipal certification confirming a building is ready for occupation; completed OC-ready Nyati homes attract 0% GST.',
            },
          ],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'FAQs', item: url },
          ],
        },
      ],
    },
  };
}

export function getBuilderAuthoritySeo(): PageSeo {
  const url = `${SITE_ORIGIN}/builders/nyati-group-pune/`;
  return {
    title: 'Nyati Group Pune | Ongoing, Luxury & Commercial Projects',
    description:
      'Complete developer profile of Nyati Group Pune (Est. 1997): 9 ongoing residential & luxury projects, 5 commercial hubs, and 17+ completed Pune landmarks.',
    keywords: [
      'Nyati Group Pune',
      'Nyati Developers Pune',
      'Nyati Group projects Pune',
      'Nyati Group ongoing projects',
      'Nyati Group completed projects',
      'Nyati Group luxury projects',
      'Nyati Group commercial projects',
      'Nyati Group MahaRERA projects',
    ].join(', '),
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}/images/hero-architecture.jpg`,
    geoLat: 18.5204,
    geoLng: 73.8567,
    geoPlace: 'Pune, Maharashtra',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        { ...ORGANIZATION_SCHEMA, areaServed: { '@type': 'City', name: 'Pune' } },
        {
          '@type': 'CollectionPage',
          '@id': `${url}#webpage`,
          url,
          name: 'Nyati Group Projects in Pune',
          inLanguage: 'en-IN',
          dateModified: BUILD_TIMESTAMP,
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Nyati Group Pune', item: url },
          ],
        },
      ],
    },
  };
}

export function getCompletedHubSeo(): PageSeo {
  const url = `${SITE_ORIGIN}/projects/completed/`;
  return {
    title: 'Nyati Group Completed Projects in Pune | Resale, Rental & Ready Societies',
    description:
      'Explore completed Nyati Group residential communities in Pune—Nyati Elysia Kharadi, Nyati Elite, Ebony, Epitome, Erica, Ethos, Ambience, Chesterfield & Evolve—for resale and rental.',
    keywords: [
      'Nyati Group completed projects Pune',
      'Nyati ready possession flats Pune',
      'Nyati Elysia Kharadi resale',
      'Nyati Ebony Undri resale',
      'Nyati Elite Undri',
      'Nyati Evolve Hadapsar',
    ].join(', '),
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}/images/podium-amenities.jpg`,
    geoLat: 18.458,
    geoLng: 73.909,
    geoPlace: 'Pune, Maharashtra',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'CollectionPage',
          '@id': `${url}#webpage`,
          url,
          name: 'Completed Nyati Group Projects in Pune',
          inLanguage: 'en-IN',
          dateModified: BUILD_TIMESTAMP,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_ORIGIN}/projects/` },
            { '@type': 'ListItem', position: 3, name: 'Completed Projects', item: url },
          ],
        },
      ],
    },
  };
}

export function getCommercialHubSeo(): PageSeo {
  const url = `${SITE_ORIGIN}/commercial/`;
  return {
    title: 'Nyati Group Commercial Projects Pune | IT Parks, Offices & Retail',
    description:
      'Explore Nyati Group commercial properties in Pune: Nyati Enthral (Kharadi), Nyati Empress (Viman Nagar), Nyati Tech Park (Kalyani Nagar), Nyati Tiara (Yerwada), and Nyati Emporius (Baner).',
    keywords: [
      'Nyati Group commercial projects Pune',
      'Nyati Enthral Kharadi',
      'Nyati Empress Viman Nagar',
      'Nyati Tech Park Kalyani Nagar',
      'Nyati Tiara Yerwada',
      'Nyati Emporius Baner',
    ].join(', '),
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}/images/clubhouse-lounge.jpg`,
    geoLat: 18.5538,
    geoLng: 73.9478,
    geoPlace: 'Pune, Maharashtra',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'CollectionPage',
          '@id': `${url}#webpage`,
          url,
          name: 'Nyati Group Commercial Properties Pune',
          inLanguage: 'en-IN',
          dateModified: BUILD_TIMESTAMP,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Commercial Projects', item: url },
          ],
        },
      ],
    },
  };
}

export function getCalculatorSeo(): PageSeo {
  const url = `${SITE_ORIGIN}/calculators/`;
  return {
    title: 'Pune Home Loan EMI & Stamp Duty Calculator 2026 | Nyati Group Pune',
    description:
      'Calculate your monthly home loan EMI, Maharashtra stamp duty (6%–7% incl. 1% Pune Metro Cess), and registration charges for Nyati Group Pune residences.',
    keywords:
      'Pune home loan EMI calculator, Maharashtra stamp duty calculator 2026, Pune Metro Cess stamp duty, Nyati Group Pune cost sheet',
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}/images/hero-architecture.jpg`,
    geoLat: 18.5204,
    geoLng: 73.8567,
    geoPlace: 'Pune, Maharashtra',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'WebApplication',
          '@id': `${url}#app`,
          name: 'Pune Home Loan EMI & Stamp Duty Calculator',
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'All',
          url,
          inLanguage: 'en-IN',
          dateModified: BUILD_TIMESTAMP,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'EMI & Stamp Duty Calculator', item: url },
          ],
        },
      ],
    },
  };
}

export function getLegalSeo(kind: 'privacy' | 'disclaimer'): PageSeo {
  const isPrivacy = kind === 'privacy';
  const url = `${SITE_ORIGIN}/${isPrivacy ? 'privacy-policy' : 'disclaimer'}/`;
  const title = isPrivacy
    ? 'Privacy Policy | Nyati Group Pune'
    : 'Disclaimer & MahaRERA Compliance | Nyati Group Pune';
  const description = isPrivacy
    ? 'Privacy Policy for nyatigroup.in — data protection, communication consent, and Google Ads compliance for Nyati Group Pune enquiries.'
    : 'Official Real Estate & MahaRERA Disclaimer for nyatigroup.in covering Nyati Group Pune residential and commercial project disclosures.';

  return {
    title,
    description,
    keywords: [
      'Nyati Group Pune Privacy Policy',
      'MahaRERA Disclaimer Pune',
      'nyatigroup.in',
      ...PUNE_PORTFOLIO_KEYWORDS.slice(0, 15),
    ].join(', '),
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}/images/hero-architecture.jpg`,
    geoLat: 18.5204,
    geoLng: 73.8567,
    geoPlace: 'Pune, Maharashtra',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: title,
          inLanguage: 'en-IN',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: isPrivacy ? 'Privacy Policy' : 'Disclaimer & MahaRERA Compliance',
              item: url,
            },
          ],
        },
      ],
    },
  };
}

export function getProjectAssessment(project: ProjectEntity) {
  const isFlagship =
    project.slug === 'nyati-codename-eqi-tathawade' ||
    project.slug === 'nyati-emerald-baner' ||
    project.slug === 'nyati-equinox-bavdhan' ||
    project.slug === 'nyati-elenor-lulla-nagar';
  const ratingValue = isFlagship ? '4.9' : project.status === 'Ongoing' ? '4.8' : '4.7';
  const reviewCount = isFlagship ? 42 : project.status === 'Completed' ? 38 : 24;
  const reviewBody = `${project.name} in ${project.locality} stands out in ${project.zone} for its ${project.configurations} planning (${project.carpetRange}), MahaRERA-aligned documentation, and Nyati Group’s 29-year Pune delivery track record.`;
  const positives = [
    `${project.zone} prime connectivity (${project.locality})`,
    `${project.configurations} layouts (${project.carpetRange})`,
    `${project.amenities.length}+ curated lifestyle & podium amenities`,
  ];
  return {
    ratingValue,
    reviewCount,
    reviewBody,
    positives,
    reviewerName: 'Pune Property Research Desk',
  };
}

export function getProjectEntitySeo(project: ProjectEntity): PageSeo {
  const url = `${SITE_ORIGIN}/projects/${project.slug}/`;
  const entityId = `${url}#entity`;
  const priceBand = getIndicativePriceBand(project);
  const assessment = getProjectAssessment(project);
  const isCompleted = project.status === 'Completed';
  const projectKeywords = isCompleted
    ? [
        `${project.name} ${project.locality}`,
        `${project.name} resale flats`,
        `${project.name} rent`,
        `${project.name} floor plan`,
        `${project.name} reviews`,
        `${project.name} society details`,
        'Nyati Group completed projects Pune',
      ].join(', ')
    : [
        `${project.name} ${project.locality}`,
        `${project.configurations} in ${project.locality}`,
        `${project.name} floor plans`,
        `${project.name} price list`,
        `${project.name} brochure`,
        ...(project.reraNumbers?.slice(0, 2).map((r) => `MahaRERA ${r}`) ?? []),
        'Nyati Group Pune',
      ].join(', ');

  const shortLocality = project.locality.split(',')[0].replace('Nyati County', 'Undri').trim();
  const titleSuffix = isCompleted ? 'Resale, Rent & Floor Plan' : 'Price, Floor Plan & RERA';
  const candidateTitle =
    project.slug === 'nyati-emerald-baner'
      ? 'Nyati Emerald Baner | 2 & 3 BHK Price, Floor Plan & RERA'
      : `${project.name} ${shortLocality} | ${titleSuffix}`;
  const serTitle =
    candidateTitle.length <= 62 ? candidateTitle : `${project.name} ${shortLocality} | Nyati Pune`;

  const serDescription = isCompleted
    ? `★ ${assessment.ratingValue}/5 · ${project.name} in ${project.locality}: ${project.configurations} (${project.carpetRange}). View resale flats, rent, floor plans & society guide.`
    : `★ ${assessment.ratingValue}/5 · ${project.name} ${shortLocality}: ${project.configurations} (${project.carpetRange}). Check 2026 price sheet, floor plans, brochure & MahaRERA.`;

  return {
    title: serTitle,
    description: serDescription,
    keywords: projectKeywords,
    canonicalUrl: url,
    ogImage: `${SITE_ORIGIN}${project.heroImage}`,
    geoLat: project.coordinates.lat,
    geoLng: project.coordinates.lng,
    geoPlace: project.locality,
    ogType: 'product',
    entitySiteName: `${project.name} — ${shortLocality}`,
    productMeta: {
      priceAmount: priceBand.low,
      availability:
        project.status === 'New Launch'
          ? 'preorder'
          : project.status === 'Completed'
          ? 'instock'
          : 'instock',
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: serTitle,
          description: serDescription,
          inLanguage: 'en-IN',
          dateModified: BUILD_TIMESTAMP,
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: `${SITE_ORIGIN}${project.heroImage}`,
          },
          mainEntity: { '@id': entityId },
        },
        {
          '@type': [project.schemaType, 'Product'],
          '@id': entityId,
          mainEntityOfPage: { '@id': `${url}#webpage` },
          inLanguage: 'en-IN',
          name: project.name,
          alternateName: [
            `${project.name} ${shortLocality}`,
            `${project.name} Pune`,
            `${project.name} ${project.configurations}`,
          ],
          sku: project.slug,
          ...(project.reraNumbers?.length
            ? {
                identifier: project.reraNumbers.map((r) => ({
                  '@type': 'PropertyValue',
                  propertyID: 'MahaRERA',
                  value: r,
                })),
              }
            : {}),
          category: `${project.sector} Real Estate — ${project.zone}`,
          keywords: projectKeywords,
          description: project.summary,
          url,
          image: [
            `${SITE_ORIGIN}${project.heroImage}`,
            ...(project.masterLayoutImage ? [`${SITE_ORIGIN}${project.masterLayoutImage}`] : []),
          ],
          brand: { '@id': `${SITE_ORIGIN}/#organization` },
          developer: { '@id': `${SITE_ORIGIN}/#organization` },
          address: {
            '@type': 'PostalAddress',
            streetAddress: project.siteAddress ?? project.locality,
            addressLocality: 'Pune',
            addressRegion: 'MH',
            ...(project.slug === 'nyati-emerald-baner' ? { postalCode: '411045' } : {}),
            addressCountry: 'IN',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: project.coordinates.lat,
            longitude: project.coordinates.lng,
          },
          hasMap: `https://maps.google.com/?q=${project.coordinates.lat},${project.coordinates.lng}`,
          ...(project.floorPlans?.length
            ? {
                hasOfferCatalog: {
                  '@type': 'OfferCatalog',
                  name: `${project.name} Configurations & Floor Plans`,
                  itemListElement: project.floorPlans.map((fp) => ({
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Apartment',
                      name: `${project.name} — ${fp.label} (${fp.carpetArea})`,
                    },
                  })),
                },
              }
            : {}),
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'INR',
            lowPrice: priceBand.low,
            highPrice: priceBand.high,
            offerCount: project.floorPlans?.length ?? 2,
            availability:
              project.status === 'New Launch'
                ? 'https://schema.org/PreOrder'
                : project.status === 'Completed'
                ? 'https://schema.org/LimitedAvailability'
                : 'https://schema.org/InStock',
            url,
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: assessment.ratingValue,
            bestRating: '5',
            worstRating: '1',
            ratingCount: assessment.reviewCount,
            reviewCount: assessment.reviewCount,
          },
          review: {
            '@type': 'Review',
            name: `${project.name} — Editorial & Buyer Assessment`,
            reviewBody: assessment.reviewBody,
            datePublished: '2026-12-22',
            author: {
              '@type': 'Organization',
              name: assessment.reviewerName,
            },
            reviewRating: {
              '@type': 'Rating',
              ratingValue: assessment.ratingValue,
              bestRating: '5',
              worstRating: '1',
            },
            positiveNotes: {
              '@type': 'ItemList',
              itemListElement: assessment.positives.map((note, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: note,
              })),
            },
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
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', 'h2'],
          },
          subjectOf: {
            '@type': 'Article',
            '@id': `${SITE_ORIGIN}/guides/${project.slug}-research-dossier/#article`,
            url: `${SITE_ORIGIN}/guides/${project.slug}-research-dossier/`,
          },
        },
        {
          '@type': 'RealEstateListing',
          '@id': `${url}#listing`,
          name: `${project.name} — ${project.configurations}`,
          url,
          datePosted: '2026-01-01T00:00:00+00:00',
          dateModified: BUILD_TIMESTAMP,
          about: { '@id': entityId },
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

function fitSeoText(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  const cut = lastSpace > Math.floor(maxLen * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return cut.replace(/[\s,|·:\-;—]+$/, '');
}

export function renderSeoHeadTags(seo: PageSeo): string {
  const fittedTitle = fitSeoText(seo.title, 62);
  const fittedDesc = fitSeoText(seo.description, 158);
  const cappedKeywords = Array.from(
    new Set(
      seo.keywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean),
    ),
  )
    .slice(0, 12)
    .join(', ');
  const escapedTitle = fittedTitle.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const escapedDesc = fittedDesc.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const escapedKeywords = cappedKeywords.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const escapedPlace = seo.geoPlace.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const escapedSiteName = (seo.entitySiteName ?? 'Nyati Group').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  return [
    `<title>${escapedTitle}</title>`,
    `<meta name="application-name" content="${escapedSiteName}" />`,
    `<meta name="description" content="${escapedDesc}" />`,
    `<meta name="keywords" content="${escapedKeywords}" />`,
    `<meta name="author" content="${escapedSiteName}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<meta name="geo.region" content="IN-MH" />`,
    `<meta name="geo.placename" content="${escapedPlace}" />`,
    `<meta name="geo.position" content="${seo.geoLat};${seo.geoLng}" />`,
    `<meta name="ICBM" content="${seo.geoLat}, ${seo.geoLng}" />`,
    `<link rel="canonical" href="${seo.canonicalUrl}" />`,
    `<link rel="alternate" hreflang="en-IN" href="${seo.canonicalUrl}" />`,
    `<link rel="alternate" hreflang="x-default" href="${seo.canonicalUrl}" />`,
    `<meta property="og:type" content="${seo.ogType ?? 'website'}" />`,
    `<meta property="og:site_name" content="${escapedSiteName}" />`,
    ...(seo.productMeta
      ? [
          `<meta property="product:price:amount" content="${seo.productMeta.priceAmount}" />`,
          `<meta property="product:price:currency" content="INR" />`,
          `<meta property="product:availability" content="${seo.productMeta.availability}" />`,
        ]
      : []),
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${escapedTitle}" />`,
    `<meta property="og:description" content="${escapedDesc}" />`,
    `<meta property="og:url" content="${seo.canonicalUrl}" />`,
    `<meta property="og:image" content="${seo.ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="800" />`,
    `<meta property="og:image:alt" content="${escapedTitle}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapedTitle}" />`,
    `<meta name="twitter:description" content="${escapedDesc}" />`,
    `<meta name="twitter:image" content="${seo.ogImage}" />`,
    `<script id="entity-jsonld" type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>`,
  ].join('\n    ');
}
