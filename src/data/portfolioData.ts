export type ProjectSector = 'Residential' | 'Commercial';
export type ProjectStatus = 'New Launch' | 'Ongoing' | 'Completed' | 'Operational';

export interface ProjectFaq {
  question: string;
  answer: string;
}

export interface ProjectFloorPlan {
  label: string;
  tier: string;
  carpetArea: string;
  balconyArea: string;
  totalUsable?: string;
  facing: string;
  rooms: {
    living: string;
    kitchen: string;
    master: string;
    bed2: string;
    bed3?: string;
    bed4?: string;
    deck: string;
  };
}

export interface ProjectEntity {
  slug: string;
  name: string;
  tagline: string;
  sector: ProjectSector;
  status: ProjectStatus;
  zone: 'West Pune' | 'East Pune' | 'South Pune' | 'Central Pune';
  locality: string;
  siteAddress?: string;
  configurations: string;
  carpetRange: string;
  landOrScale: string;
  possessionOrYear: string;
  coordinates: { lat: number; lng: number };
  heroImage: string;
  masterLayoutImage?: string;
  galleryImages: string[];
  floorPlanPdf?: string;
  reraNumbers?: string[];
  summary: string;
  highlights: string[];
  amenities: string[];
  connectivity: { place: string; time: string }[];
  floorPlans?: ProjectFloorPlan[];
  schemaType: 'ApartmentComplex' | 'OfficeBuilding';
  faqs: ProjectFaq[];
}

export const SITE_ORIGIN = 'https://nyatigroup.in';

export const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': `${SITE_ORIGIN}/#organization`,
  name: 'Nyati Group',
  url: SITE_ORIGIN,
  foundingDate: '1997',
  description:
    'Established in 1997, Nyati Group is a premier Pune-based residential and commercial real estate developer with 70+ delivered landmarks and 40M+ sq. ft. built.',
};

export const PROJECTS: ProjectEntity[] = [
  {
    slug: 'nyati-codename-eqi-tathawade',
    name: 'Nyati Codename EQI',
    tagline: 'Where West Pune’s Skyline Finds Its Poise',
    sector: 'Residential',
    status: 'New Launch',
    zone: 'West Pune',
    locality: 'Tathawade, Pune',
    siteAddress: 'Nyati Codename EQI Site, Tathawade, Pune – 411033, Maharashtra',
    configurations: '2, 3, 3.5 & 4 BHK Residences',
    carpetRange: '780 – 1,689+ sq. ft.',
    landOrScale: '6.4 Acres · 7 Iconic Towers',
    possessionOrYear: 'Priority Pre-Launch Window',
    coordinates: { lat: 18.6298, lng: 73.7495 },
    heroImage: '/images/hero-architecture.jpg',
    galleryImages: [
      '/images/hero-architecture.jpg',
      '/images/podium-amenities.jpg',
      '/images/luxury-interior.jpg',
      '/images/clubhouse-lounge.jpg',
    ],
    summary:
      'Nyati Codename EQI in Tathawade is Nyati Group’s flagship West Pune launch spanning 6.4 acres with 7 high-rise towers and a 2,00,000+ sq. ft. vehicle-free landscaped sky podium.',
    highlights: [
      'Smart, Elegant, Regal, Majestic, Royal & Luxe residence tiers',
      '2,00,000+ sq. ft. elevated vehicle-free sky podium',
      'Select Regal & Luxe variants with designer modular kitchens',
      '8 minutes to Hinjawadi IT Park & 4 minutes to Mumbai–Pune Expressway',
    ],
    amenities: [
      'Horizon Infinity Pool & Kids Splash Deck',
      '25,000+ Sq. Ft. Multi-Tier Clubhouse',
      'Executive Co-Working & Library Pavilion',
      '5,000 Sq. Ft. Techno-Gym & Movement Studio',
      'Multi-Sport Arena & Squash Court',
      'EV Charging Bays & 5-Tier Smart Security',
    ],
    connectivity: [
      { place: 'Aundh–Ravet BRTS Corridor', time: '3 Mins' },
      { place: 'Mumbai–Pune Expressway & NH-48', time: '4 Mins' },
      { place: 'Podar & Orchids International Schools', time: '5 Mins' },
      { place: 'Hinjawadi Rajiv Gandhi Infotech Park', time: '8 Mins' },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What configurations are available at Nyati Codename EQI Tathawade?',
        answer:
          'Nyati Codename EQI offers 2 BHK (Smart), 3 BHK (Elegant & Regal), 3.5 BHK (Majestic), and 4 BHK (Royal & Luxe) residences with carpet areas from ~780 to 1,689+ sq. ft.',
      },
      {
        question: 'Where is Nyati Codename EQI located and how is its connectivity?',
        answer:
          'Nyati Codename EQI is located in Tathawade, West Pune—just 3 minutes from the Aundh–Ravet BRTS corridor, 4 minutes from the Mumbai–Pune Expressway (NH-48), and 8 minutes from Hinjawadi IT Park.',
      },
      {
        question: 'What amenities are included in the 2 lakh+ sq. ft. sky podium?',
        answer:
          'The vehicle-free podium features a horizon infinity pool, 25,000+ sq. ft. multi-tier clubhouse, executive co-working pavilion, 5,000 sq. ft. techno-gym, squash court, and EV charging bays.',
      },
    ],
  },
  {
    slug: 'nyati-emerald-baner',
    name: 'Nyati Emerald',
    tagline: 'Signature Urban Sanctuary in Baner',
    sector: 'Residential',
    status: 'Ongoing',
    zone: 'West Pune',
    locality: 'Baner, Pune',
    siteAddress: 'Nyati Emerald Site, S.No. 55, Mohan Nagar Co. Op. Society, Baner, Pune – 411045',
    configurations: '2 & 3 Bed Residences',
    carpetRange: '838 – 1,213 sq. ft.',
    landOrScale: '15 Acres · 14 Towers',
    possessionOrYear: 'Under Construction',
    coordinates: { lat: 18.559, lng: 73.7868 },
    heroImage: '/images/nyati/nyati-emerald-baner/gallery-01.jpg',
    masterLayoutImage: '/images/nyati/nyati-emerald-baner/master-layout.jpg',
    floorPlanPdf: '/pdf/nyati-emerald-baner/floor-plans.pdf',
    galleryImages: [
      '/images/nyati/nyati-emerald-baner/gallery-01.jpg',
      '/images/nyati/nyati-emerald-baner/gallery-02.jpg',
      '/images/nyati/nyati-emerald-baner/gallery-03.jpg',
      '/images/nyati/nyati-emerald-baner/gallery-04.jpg',
      '/images/nyati/nyati-emerald-baner/gallery-05.jpg',
      '/images/nyati/nyati-emerald-baner/gallery-06.jpg',
    ],
    reraNumbers: ['P52100055066', 'P52100054857', 'P52100051235'],
    summary:
      'Located in the heart of Baner, West Pune, Nyati Emerald blends contemporary high-rise architecture with lush hillside serenity and effortless connectivity to Balewadi High Street.',
    highlights: [
      'Prime Baner address near Balewadi High Street',
      'Spacious 2 & 3 BHK layouts with wide private balconies',
      'Elevated lifestyle podium & multi-purpose clubhouse',
      'Zero-wastage floor plans with ample natural light',
    ],
    amenities: [
      'Swimming Pool & Kids Pool',
      'Skating Rink & Toddlers Play Area',
      'Landscaped Central Courtyard',
      'Fully Equipped Fitness Center & Chess Zone',
    ],
    connectivity: [
      { place: 'Balewadi High Street', time: '5 Mins' },
      { place: 'Mumbai–Bangalore Highway (NH-48)', time: '4 Mins' },
      { place: 'Hinjawadi IT Park', time: '12 Mins' },
    ],
    floorPlans: [
      {
        label: '2 BHK',
        tier: 'Emerald Smart',
        carpetArea: '838 sq. ft.',
        balconyArea: '98 sq. ft.',
        facing: 'East / North-East Vastu',
        rooms: { living: "17'6\" × 11'0\"", kitchen: "10'4\" × 8'2\"", master: "13'0\" × 11'0\"", bed2: "11'4\" × 10'6\"", deck: "11'0\" × 5'4\"" },
      },
      {
        label: '3 BHK',
        tier: 'Emerald Luxe',
        carpetArea: '1,213 sq. ft.',
        balconyArea: '142 sq. ft.',
        facing: 'East / West Dual-Aspect',
        rooms: { living: "21'0\" × 12'0\"", kitchen: "11'6\" × 9'0\"", master: "14'0\" × 11'6\"", bed2: "12'0\" × 10'6\"", bed3: "11'2\" × 10'2\"", deck: "12'0\" × 6'0\"" },
      },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What is the MahaRERA number for Nyati Emerald Baner?',
        answer: 'Nyati Emerald Baner is registered under MahaRERA numbers P52100055066, P52100054857, and P52100051235.',
      },
      {
        question: 'What configurations and carpet areas are available at Nyati Emerald?',
        answer: 'Nyati Emerald spans 15 acres with 14 towers offering 2 & 3 BHK residences with carpet areas from 838 to 1,213 sq. ft. at S.No. 55, Baner, Pune.',
      },
      {
        question: 'How is Nyati Emerald connected to Balewadi High Street and Hinjawadi?',
        answer: 'Nyati Emerald is 4 minutes from the Mumbai–Bangalore Highway (NH-48), 5 minutes from Balewadi High Street, and 12 minutes from Hinjawadi IT Park.',
      },
    ],
  },
  {
    slug: 'nyati-equinox-bavdhan',
    name: 'Nyati Equinox',
    tagline: 'Hillside Township Living in Bavdhan',
    sector: 'Residential',
    status: 'Ongoing',
    zone: 'West Pune',
    locality: 'Bavdhan, Pune',
    configurations: '2, 3 & 4 Bed Residences',
    carpetRange: '860 – 1,750 sq. ft.',
    landOrScale: '14 Acres · 10 Towers',
    possessionOrYear: 'Phased Possession',
    coordinates: { lat: 18.5135, lng: 73.7798 },
    heroImage: '/images/nyati/nyati-equinox-bavdhan/gallery-01.jpg',
    masterLayoutImage: '/images/nyati/nyati-equinox-bavdhan/master-layout.jpg',
    floorPlanPdf: '/pdf/nyati-equinox-bavdhan/floor-plans.pdf',
    galleryImages: [
      '/images/nyati/nyati-equinox-bavdhan/gallery-01.jpg',
      '/images/nyati/nyati-equinox-bavdhan/gallery-02.jpg',
      '/images/nyati/nyati-equinox-bavdhan/gallery-03.jpg',
      '/images/nyati/nyati-equinox-bavdhan/gallery-04.jpg',
      '/images/nyati/nyati-equinox-bavdhan/gallery-05.jpg',
      '/images/nyati/nyati-equinox-bavdhan/gallery-06.jpg',
    ],
    reraNumbers: ['P52100047984', 'P52100054912'],
    summary:
      'Nestled amidst the scenic hills of Bavdhan, Nyati Equinox offers expansive 2, 3, and 4 BHK homes designed around open green vistas and a vibrant community clubhouse.',
    highlights: [
      'Panoramic NDA & Bavdhan hill views',
      'Thoughtfully planned 2, 3 & 4 BHK residences',
      'Direct connectivity to Chandni Chowk & Kothrud',
      'Expansive podium gardens and walking trails',
    ],
    amenities: [
      'Clubhouse & Banquet Pavilion',
      'Swimming Pool & Kids Pool',
      'Forest Trails & City Hill Views',
      'Children’s Adventure Play Area',
    ],
    connectivity: [
      { place: 'Chandni Chowk Junction', time: '6 Mins' },
      { place: 'Kothrud & Paud Road', time: '10 Mins' },
      { place: 'Hinjawadi Phase 1', time: '18 Mins' },
    ],
    floorPlans: [
      {
        label: '2 BHK',
        tier: 'Equinox Classic',
        carpetArea: '860 sq. ft.',
        balconyArea: '104 sq. ft.',
        facing: 'Hill-Facing East',
        rooms: { living: "18'0\" × 11'2\"", kitchen: "10'6\" × 8'6\"", master: "13'4\" × 11'0\"", bed2: "11'8\" × 10'8\"", deck: "11'2\" × 5'8\"" },
      },
      {
        label: '3 BHK',
        tier: 'Equinox Vista',
        carpetArea: '1,210 sq. ft.',
        balconyArea: '148 sq. ft.',
        facing: 'East / North-East',
        rooms: { living: "21'6\" × 12'4\"", kitchen: "12'0\" × 9'0\"", master: "14'6\" × 11'8\"", bed2: "12'0\" × 10'8\"", bed3: "11'6\" × 10'6\"", deck: "12'4\" × 6'2\"" },
      },
      {
        label: '4 BHK',
        tier: 'Equinox Panorama',
        carpetArea: '1,750 sq. ft.',
        balconyArea: '215 sq. ft.',
        facing: '270° Hill Panorama',
        rooms: { living: "25'6\" × 13'8\"", kitchen: "13'8\" × 9'8\"", master: "15'8\" × 12'4\"", bed2: "13'0\" × 11'0\"", bed3: "12'4\" × 10'8\"", bed4: "12'0\" × 10'6\"", deck: "16'0\" × 6'8\"" },
      },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What is the MahaRERA registration for Nyati Equinox Bavdhan?',
        answer: 'Nyati Equinox is registered under MahaRERA numbers P52100047984 and P52100054912.',
      },
      {
        question: 'What apartment configurations and scale does Nyati Equinox offer?',
        answer: 'Nyati Equinox spans 14 acres across 10 towers in Bavdhan, offering 2, 3, and 4 BHK hillside residences from 860 to 1,750 sq. ft.',
      },
      {
        question: 'How far is Nyati Equinox from Chandni Chowk and Kothrud?',
        answer: 'Nyati Equinox is 6 minutes from Chandni Chowk Junction and 10 minutes from Kothrud & Paud Road.',
      },
    ],
  },
  {
    slug: 'nyati-era-dhanori',
    name: 'Nyati Era',
    tagline: 'Contemporary Living in East Pune',
    sector: 'Residential',
    status: 'Ongoing',
    zone: 'East Pune',
    locality: 'Dhanori, Pune',
    configurations: '2 & 3 Bed Residences',
    carpetRange: '809 – 835+ sq. ft.',
    landOrScale: '8 Acres · 18 Towers',
    possessionOrYear: 'Under Construction',
    coordinates: { lat: 18.5968, lng: 73.898 },
    heroImage: '/images/nyati/nyati-era-dhanori/gallery-01.jpg',
    masterLayoutImage: '/images/nyati/nyati-era-dhanori/master-layout.jpg',
    floorPlanPdf: '/pdf/nyati-era-dhanori/floor-plans.pdf',
    galleryImages: [
      '/images/nyati/nyati-era-dhanori/gallery-01.jpg',
      '/images/nyati/nyati-era-dhanori/gallery-02.jpg',
      '/images/nyati/nyati-era-dhanori/gallery-03.jpg',
      '/images/nyati/nyati-era-dhanori/gallery-04.jpg',
      '/images/nyati/nyati-era-dhanori/gallery-05.jpg',
      '/images/nyati/nyati-era-dhanori/gallery-06.jpg',
    ],
    reraNumbers: ['P52100032682', 'P52100035037', 'P52100047727'],
    summary:
      'Nyati Era brings Nyati Group’s signature engineering quality to Dhanori, East Pune, offering well-proportioned 2 & 3 BHK residences minutes from Pune International Airport and Viman Nagar.',
    highlights: [
      '10 minutes from Pune International Airport',
      'Close to Viman Nagar & Kharadi IT hubs',
      'Efficient 2 & 3 BHK family layouts',
      'Dedicated landscaped recreation zone',
    ],
    amenities: [
      'Clubhouse & Amphitheatre',
      'Outdoor Gym & Jogging Track',
      'Basketball Court & Kids Play Area',
    ],
    connectivity: [
      { place: 'Pune International Airport', time: '10 Mins' },
      { place: 'Viman Nagar & Phoenix Marketcity', time: '14 Mins' },
      { place: 'Kharadi EON IT Park', time: '20 Mins' },
    ],
    floorPlans: [
      {
        label: '2 BHK',
        tier: 'Era Smart',
        carpetArea: '740 – 790 sq. ft.',
        balconyArea: '88 sq. ft.',
        facing: 'East / North',
        rooms: { living: "17'0\" × 10'8\"", kitchen: "10'0\" × 8'0\"", master: "12'8\" × 10'8\"", bed2: "11'0\" × 10'2\"", deck: "10'8\" × 5'2\"" },
      },
      {
        label: '3 BHK',
        tier: 'Era Grand',
        carpetArea: '1,040 – 1,080 sq. ft.',
        balconyArea: '124 sq. ft.',
        facing: 'East / West',
        rooms: { living: "20'4\" × 11'6\"", kitchen: "11'2\" × 8'8\"", master: "13'8\" × 11'2\"", bed2: "11'8\" × 10'4\"", bed3: "11'0\" × 10'0\"", deck: "11'6\" × 5'8\"" },
      },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What is the MahaRERA registration for Nyati Era Dhanori?',
        answer: 'Nyati Era is registered under MahaRERA numbers P52100032682, P52100035037, and P52100047727.',
      },
    ],
  },
  {
    slug: 'nyati-esteban-undri',
    name: 'Nyati Esteban II & III',
    tagline: 'Iconic Residences in Nyati County, Undri',
    sector: 'Residential',
    status: 'Ongoing',
    zone: 'South Pune',
    locality: 'Undri, South Pune',
    configurations: '2 & 3 Bed Residences',
    carpetRange: '838 – 1,213 sq. ft.',
    landOrScale: 'Part of Nyati County Township',
    possessionOrYear: 'Under Construction',
    coordinates: { lat: 18.4575, lng: 73.9102 },
    heroImage: '/images/nyati/nyati-esteban-undri/gallery-01.jpg',
    masterLayoutImage: '/images/nyati/nyati-esteban-undri/master-layout.jpg',
    galleryImages: [
      '/images/nyati/nyati-esteban-undri/gallery-01.jpg',
      '/images/nyati/nyati-esteban-undri/gallery-02.jpg',
      '/images/nyati/nyati-esteban-undri/gallery-03.jpg',
      '/images/nyati/nyati-esteban-undri/gallery-04.jpg',
      '/images/nyati/nyati-esteban-undri/gallery-05.jpg',
      '/images/nyati/nyati-esteban-undri/gallery-06.jpg',
    ],
    reraNumbers: ['P52100053440'],
    summary:
      'Continuing the celebrated legacy of Nyati County in South Pune, Nyati Esteban II & III deliver refined 2 and 3 BHK homes surrounded by mature greenery and established social infrastructure.',
    highlights: [
      'Located inside Pune’s flagship Nyati County cluster',
      'Established schools and retail within walking distance',
    ],
    amenities: [
      'Tree House & Pergola Sit-Outs',
      'Tennis Court & Kids Swimming Pool',
      'Senior Citizen Sit-Outs & Gardens',
    ],
    connectivity: [
      { place: 'NIBM Road', time: '8 Mins' },
      { place: 'Magarpatta City', time: '20 Mins' },
    ],
    floorPlans: [
      {
        label: '2 BHK',
        tier: 'Esteban Comfort',
        carpetArea: '790 sq. ft.',
        balconyArea: '94 sq. ft.',
        facing: 'East / Garden View',
        rooms: { living: "17'8\" × 11'0\"", kitchen: "10'4\" × 8'4\"", master: "13'0\" × 10'8\"", bed2: "11'4\" × 10'4\"", deck: "11'0\" × 5'6\"" },
      },
      {
        label: '3 BHK',
        tier: 'Esteban Grande',
        carpetArea: '1,180 sq. ft.',
        balconyArea: '136 sq. ft.',
        facing: 'East / North-East',
        rooms: { living: "21'0\" × 12'0\"", kitchen: "11'6\" × 9'0\"", master: "14'0\" × 11'4\"", bed2: "12'0\" × 10'6\"", bed3: "11'4\" × 10'2\"", deck: "12'0\" × 6'0\"" },
      },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What is the MahaRERA number for Nyati Esteban II & III?',
        answer: 'Nyati Esteban II & III is registered under MahaRERA number P52100053440.',
      },
    ],
  },
  {
    slug: 'nyati-evania-sadashiv-peth',
    name: 'Nyati Evania',
    tagline: 'Heritage-Inspired Luxury in Sadashiv Peth',
    sector: 'Residential',
    status: 'Ongoing',
    zone: 'Central Pune',
    locality: 'Sadashiv Peth, Central Pune',
    configurations: '2, 3 & 4 Bed Luxury Residences',
    carpetRange: '1,100 – 2,150 sq. ft.',
    landOrScale: 'Boutique Central Pune Tower',
    possessionOrYear: 'Ongoing Luxury Edition',
    coordinates: { lat: 18.5089, lng: 73.8478 },
    heroImage: '/images/luxury-interior.jpg',
    masterLayoutImage: '/images/nyati/nyati-evania-sadashiv-peth/master-layout.jpg',
    floorPlanPdf: '/pdf/nyati-evania-sadashiv-peth/floor-plans.pdf',
    galleryImages: ['/images/luxury-interior.jpg', '/images/clubhouse-lounge.jpg'],
    reraNumbers: ['P52100078605'],
    summary:
      'A rare bespoke luxury address in Sadashiv Peth, Central Pune, Nyati Evania pairs cultural heritage with contemporary high-rise engineering and curated rooftop amenities.',
    highlights: [
      'Rare new-build luxury in Central Pune’s cultural heart',
      'Spacious 2, 3 & 4 BHK residences with premium finishes',
      'Rooftop leisure lounge & multi-level automated parking',
    ],
    amenities: [
      'Rooftop Sky Lounge',
      'Private Fitness Studio',
      'Concierge Lobby & 24/7 Security',
    ],
    connectivity: [
      { place: 'Tilak Road & Deccan Gymkhana', time: '5 Mins' },
      { place: 'Swargate Metro Station', time: '6 Mins' },
      { place: 'FC Road', time: '8 Mins' },
    ],
    floorPlans: [
      {
        label: '2 BHK',
        tier: 'Evania Classic',
        carpetArea: '1,100 sq. ft.',
        balconyArea: '115 sq. ft.',
        totalUsable: '1,215 sq. ft.',
        facing: 'East / North Vastu',
        rooms: { living: "19'6\" × 11'8\"", kitchen: "11'0\" × 8'8\"", master: "13'8\" × 11'4\"", bed2: "12'0\" × 10'8\"", deck: "11'8\" × 5'6\"" },
      },
      {
        label: '3 BHK',
        tier: 'Evania Heritage',
        carpetArea: '1,520 sq. ft.',
        balconyArea: '155 sq. ft.',
        totalUsable: '1,675 sq. ft.',
        facing: 'East / West Dual-Aspect',
        rooms: { living: "22'6\" × 12'8\"", kitchen: "12'4\" × 9'4\"", master: "15'0\" × 12'0\"", bed2: "12'8\" × 11'0\"", bed3: "12'0\" × 10'8\"", deck: "12'8\" × 6'2\"" },
      },
      {
        label: '4 BHK',
        tier: 'Evania Crown',
        carpetArea: '2,150 sq. ft.',
        balconyArea: '230 sq. ft.',
        totalUsable: '2,380 sq. ft.',
        facing: 'Private Foyer / East',
        rooms: { living: "26'6\" × 14'2\"", kitchen: "14'0\" × 10'2\"", master: "16'4\" × 12'8\"", bed2: "13'4\" × 11'6\"", bed3: "12'8\" × 11'0\"", bed4: "12'2\" × 10'8\"", deck: "16'0\" × 7'0\"" },
      },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What is the MahaRERA number for Nyati Evania?',
        answer: 'Nyati Evania in Sadashiv Peth is registered under MahaRERA number P52100078605.',
      },
    ],
  },
  {
    slug: 'nyati-evoque-kalyani-nagar',
    name: 'Nyati Evoque',
    tagline: 'Bespoke Luxury Residences in Kalyani Nagar',
    sector: 'Residential',
    status: 'Ongoing',
    zone: 'East Pune',
    locality: 'Kalyani Nagar, Pune',
    configurations: '3 & 4 Bed Bespoke Residences',
    carpetRange: '1,553 – 1,836 sq. ft.',
    landOrScale: '2 Acres · Low-Density Tower',
    possessionOrYear: 'Luxury Edition',
    coordinates: { lat: 18.5463, lng: 73.9033 },
    heroImage: '/images/clubhouse-lounge.jpg',
    masterLayoutImage: '/images/nyati/nyati-evoque-kalyani-nagar/master-layout.jpg',
    floorPlanPdf: '/pdf/nyati-evoque-kalyani-nagar/floor-plans.pdf',
    galleryImages: ['/images/clubhouse-lounge.jpg', '/images/luxury-interior.jpg'],
    reraNumbers: ['P52100056152'],
    summary:
      'Situated in Pune’s coveted Kalyani Nagar neighborhood, Nyati Evoque is crafted for connoisseurs seeking low-density 3 and 4 BHK bespoke residences with private elevator lobbies.',
    highlights: [
      'Prestigious Kalyani Nagar tree-lined neighborhood',
      'Low-density bespoke 3 & 4 BHK floor plates',
      'Designer club lounge & landscaped terrace',
    ],
    amenities: [
      'Residents’ Lounge & Espresso Bar',
      'Wellness & Fitness Suite',
      'Temperature-Controlled Pool',
    ],
    connectivity: [
      { place: 'Koregaon Park', time: '5 Mins' },
      { place: 'Pune International Airport', time: '10 Mins' },
      { place: 'EON IT Park Kharadi', time: '15 Mins' },
    ],
    floorPlans: [
      {
        label: '3 BHK',
        tier: 'Evoque Bespoke',
        carpetArea: '1,553 sq. ft.',
        balconyArea: '168 sq. ft.',
        totalUsable: '1,721 sq. ft.',
        facing: 'East / Tree-Lined Avenue',
        rooms: { living: "23'0\" × 13'0\"", kitchen: "12'8\" × 9'6\"", master: "15'2\" × 12'0\"", bed2: "13'0\" × 11'2\"", bed3: "12'4\" × 10'8\"", deck: "13'0\" × 6'4\"" },
      },
      {
        label: '4 BHK',
        tier: 'Evoque Signature',
        carpetArea: '1,836 sq. ft.',
        balconyArea: '205 sq. ft.',
        totalUsable: '2,041 sq. ft.',
        facing: 'Private Lift Lobby / East',
        rooms: { living: "25'8\" × 13'8\"", kitchen: "13'8\" × 10'0\"", master: "16'0\" × 12'4\"", bed2: "13'4\" × 11'4\"", bed3: "12'8\" × 11'0\"", bed4: "12'0\" × 10'6\"", deck: "15'6\" × 6'8\"" },
      },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What is the MahaRERA registration for Nyati Evoque Kalyani Nagar?',
        answer: 'Nyati Evoque is registered under MahaRERA number P52100056152.',
      },
    ],
  },
  {
    slug: 'nyati-emblem-sahakar-nagar',
    name: 'Nyati Emblem',
    tagline: '4 BHK Sanctuary Homes in Sahakar Nagar',
    sector: 'Residential',
    status: 'Ongoing',
    zone: 'Central Pune',
    locality: 'Sahakar Nagar, Pune',
    configurations: '4 BHK Sanctuary Homes',
    carpetRange: '1,950 – 2,350 sq. ft.',
    landOrScale: 'Boutique 4 BHK-Only Enclave',
    possessionOrYear: 'Ongoing Luxury Edition',
    coordinates: { lat: 18.4855, lng: 73.8548 },
    heroImage: '/images/luxury-interior.jpg',
    masterLayoutImage: '/images/nyati/nyati-emblem-sahakar-nagar/master-layout.jpg',
    floorPlanPdf: '/pdf/nyati-emblem-sahakar-nagar/floor-plans.pdf',
    galleryImages: ['/images/luxury-interior.jpg', '/images/podium-amenities.jpg'],
    reraNumbers: ['P52100076789'],
    summary:
      'An exclusive all-4 BHK sanctuary in Sahakar Nagar overlooking Taljai Hills, Nyati Emblem is designed for multigenerational families who value privacy, volume, and serene green views.',
    highlights: [
      'Exclusive 4 BHK-only residential community',
      'Serene views towards Taljai Forest Reserve',
      'Expansive living pavilions and private decks',
    ],
    amenities: [
      'Private Residents’ Clubhouse',
      'Landscaped Zen Garden',
      'Fitness & Meditation Studio',
    ],
    connectivity: [
      { place: 'Taljai Hills Reserve', time: '3 Mins' },
      { place: 'Swargate Metro Hub', time: '8 Mins' },
      { place: 'Satara Road', time: '4 Mins' },
    ],
    floorPlans: [
      {
        label: '4 BHK',
        tier: 'Emblem Sanctuary',
        carpetArea: '1,950 – 2,350 sq. ft.',
        balconyArea: '225 sq. ft.',
        totalUsable: '2,175 – 2,575 sq. ft.',
        facing: 'Taljai Hill Reserve Facing',
        rooms: { living: "26'4\" × 14'0\"", kitchen: "14'2\" × 10'2\"", master: "16'6\" × 12'8\"", bed2: "13'6\" × 11'6\"", bed3: "13'0\" × 11'2\"", bed4: "12'4\" × 10'8\"", deck: "17'0\" × 7'0\"" },
      },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What is the MahaRERA number for Nyati Emblem Sahakar Nagar?',
        answer: 'Nyati Emblem is registered under MahaRERA number P52100076789.',
      },
    ],
  },
  {
    slug: 'nyati-elenor-lulla-nagar',
    name: 'Nyati Elenor',
    tagline: '3.5 to 5.5 Sky Residences in Lulla Nagar',
    sector: 'Residential',
    status: 'Ongoing',
    zone: 'South Pune',
    locality: 'Lulla Nagar, Pune',
    configurations: '3.5 to 5.5 Sky Residences',
    carpetRange: '1,798 – 2,757+ sq. ft.',
    landOrScale: '2.5 Acres · Ultra-Luxury Sky Residences',
    possessionOrYear: 'Luxury Edition',
    coordinates: { lat: 18.485, lng: 73.8841 },
    heroImage: '/images/hero-architecture.jpg',
    masterLayoutImage: '/images/nyati/nyati-elenor-lulla-nagar/master-layout.jpg',
    floorPlanPdf: '/pdf/nyati-elenor-lulla-nagar/floor-plans.pdf',
    galleryImages: ['/images/hero-architecture.jpg', '/images/luxury-interior.jpg'],
    reraNumbers: ['P52100078873'],
    summary:
      'Nyati Elenor in Lulla Nagar sets a new benchmark for ultra-luxury living in South Pune, offering palatial 3.5 to 5.5 BHK sky residences with sweeping city views and private club privileges.',
    highlights: [
      'Palatial 3.5 to 5.5 BHK sky residences',
      'Prime Lulla Nagar / Wanowrie / Camp proximity',
      'Double-height entrance lobbies & bespoke concierge',
    ],
    amenities: [
      'Sky Infinity Pool & Lounge',
      'Private Dining & Banquet Salon',
      'Spa, Gym & Wellness Suites',
    ],
    connectivity: [
      { place: 'MG Road & Camp', time: '10 Mins' },
      { place: 'NIBM & Wanowrie', time: '5 Mins' },
      { place: 'Pune Railway Station', time: '15 Mins' },
    ],
    floorPlans: [
      {
        label: '3.5 BHK',
        tier: 'Elenor Sky',
        carpetArea: '1,798 sq. ft.',
        balconyArea: '195 sq. ft.',
        totalUsable: '1,993 sq. ft.',
        facing: 'East / City Skyline',
        rooms: { living: "24'6\" × 13'4\"", kitchen: "13'2\" × 9'8\"", master: "15'6\" × 12'2\"", bed2: "13'0\" × 11'2\"", bed3: "12'4\" × 10'8\"", deck: "14'6\" × 6'6\"" },
      },
      {
        label: '4.5 BHK',
        tier: 'Elenor Imperial',
        carpetArea: '2,280 sq. ft.',
        balconyArea: '250 sq. ft.',
        totalUsable: '2,530 sq. ft.',
        facing: 'Dual-Aspect Sky Deck',
        rooms: { living: "27'6\" × 14'6\"", kitchen: "14'6\" × 10'4\"", master: "16'8\" × 13'0\"", bed2: "13'8\" × 11'8\"", bed3: "13'0\" × 11'4\"", bed4: "12'6\" × 11'0\"", deck: "18'0\" × 7'2\"" },
      },
      {
        label: '5.5 BHK',
        tier: 'Elenor Penthouse',
        carpetArea: '2,757+ sq. ft.',
        balconyArea: '340 sq. ft.',
        totalUsable: '3,097+ sq. ft.',
        facing: '360° Panoramic Sky Villa',
        rooms: { living: "30'0\" × 15'6\"", kitchen: "15'6\" × 11'0\"", master: "17'6\" × 13'6\"", bed2: "14'0\" × 12'0\"", bed3: "13'6\" × 11'6\"", bed4: "13'0\" × 11'2\"", deck: "22'0\" × 7'6\"" },
      },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What is the MahaRERA number for Nyati Elenor Lulla Nagar?',
        answer: 'Nyati Elenor is registered under MahaRERA number P52100078873.',
      },
    ],
  },
  {
    slug: 'nyati-exuberance-undri',
    name: 'Nyati Exuberance',
    tagline: '2 Bed Hill View Residences in Undri',
    sector: 'Residential',
    status: 'Ongoing',
    zone: 'South Pune',
    locality: 'Undri, South Pune',
    configurations: '2 Bed Hill View Residences',
    carpetRange: '701 – 703 sq. ft.',
    landOrScale: '4 Acres · Hill-Facing Community',
    possessionOrYear: 'Under Construction',
    coordinates: { lat: 18.452, lng: 73.916 },
    heroImage: '/images/nyati/nyati-exuberance-undri/gallery-01.jpg',
    masterLayoutImage: '/images/nyati/nyati-exuberance-undri/master-layout.jpg',
    floorPlanPdf: '/pdf/nyati-exuberance-undri/floor-plans.pdf',
    galleryImages: [
      '/images/nyati/nyati-exuberance-undri/gallery-01.jpg',
      '/images/nyati/nyati-exuberance-undri/gallery-02.jpg',
      '/images/nyati/nyati-exuberance-undri/gallery-03.jpg',
      '/images/nyati/nyati-exuberance-undri/gallery-04.jpg',
      '/images/nyati/nyati-exuberance-undri/gallery-05.jpg',
      '/images/nyati/nyati-exuberance-undri/gallery-06.jpg',
    ],
    reraNumbers: ['P52100053576', 'P52100027031', 'P52100048720', 'P52100034932'],
    summary:
      'Designed for modern urban families, Nyati Exuberance in Undri offers scenic hill-view 2 BHK residences with abundant cross-ventilation and resort-style community spaces.',
    highlights: [
      'Unobstructed hill views in South Pune',
      'Smartly planned 2 BHK residences',
      'Minutes from Bishop’s School & Corinthian Club',
    ],
    amenities: [
      'Swimming Pool & Multipurpose Court',
      'Reflexology Path & Herbal Garden',
      'Outdoor Gym, Cricket & Jogging Track',
    ],
    connectivity: [
      { place: 'The Bishop’s School, Undri', time: '5 Mins' },
      { place: 'NIBM Annexe', time: '7 Mins' },
    ],
    floorPlans: [
      {
        label: '2 BHK',
        tier: 'Exuberance Hill View',
        carpetArea: '701 – 703 sq. ft.',
        balconyArea: '84 sq. ft.',
        totalUsable: '785 – 787 sq. ft.',
        facing: 'East / Hill-Facing Vastu',
        rooms: { living: "16'8\" × 10'6\"", kitchen: "9'10\" × 7'10\"", master: "12'4\" × 10'6\"", bed2: "10'10\" × 10'0\"", deck: "10'6\" × 5'0\"" },
      },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What is the MahaRERA number for Nyati Exuberance Undri?',
        answer: 'Nyati Exuberance is registered under MahaRERA numbers P52100053576, P52100027031, P52100048720, and P52100034932.',
      },
    ],
  },
  {
    slug: 'nyati-elysia-kharadi',
    name: 'Nyati Elysia',
    tagline: 'Delivered Riverside Luxury in Kharadi',
    sector: 'Residential',
    status: 'Completed',
    zone: 'East Pune',
    locality: 'Kharadi, East Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '810 – 1,190 sq. ft.',
    landOrScale: 'Phase 1 & 2 Delivered',
    possessionOrYear: 'Completed 2023',
    coordinates: { lat: 18.5515, lng: 73.9522 },
    heroImage: '/images/podium-amenities.jpg',
    galleryImages: ['/images/podium-amenities.jpg', '/images/hero-architecture.jpg'],
    summary:
      'Completed in 2023, Nyati Elysia Phase 1 & 2 stands as one of Kharadi’s most celebrated residential communities, minutes from EON IT Park and World Trade Center.',
    highlights: [
      'Successfully delivered in 2023 with thriving community',
      '5 minutes from EON IT Park & WTC Kharadi',
      'Riverside promenade and podium clubhouse',
    ],
    amenities: [
      'Operational Clubhouse & Pool',
      'Landscaped Podium Gardens',
      'Multi-Sport Court & Gym',
    ],
    connectivity: [
      { place: 'EON IT Park & WTC', time: '5 Mins' },
      { place: 'Phoenix Marketcity, Viman Nagar', time: '14 Mins' },
    ],
    floorPlans: [
      {
        label: '2 BHK',
        tier: 'Elysia Smart',
        carpetArea: '810 sq. ft.',
        balconyArea: '92 sq. ft.',
        totalUsable: '902 sq. ft.',
        facing: 'East / Riverside',
        rooms: { living: "17'6\" × 11'0\"", kitchen: "10'4\" × 8'2\"", master: "13'0\" × 10'10\"", bed2: "11'4\" × 10'4\"", deck: "11'0\" × 5'4\"" },
      },
      {
        label: '3 BHK',
        tier: 'Elysia Luxe',
        carpetArea: '1,190 sq. ft.',
        balconyArea: '138 sq. ft.',
        totalUsable: '1,328 sq. ft.',
        facing: 'East / North-East',
        rooms: { living: "21'2\" × 12'0\"", kitchen: "11'8\" × 9'0\"", master: "14'2\" × 11'6\"", bed2: "12'0\" × 10'6\"", bed3: "11'4\" × 10'2\"", deck: "12'0\" × 6'0\"" },
      },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'When was Nyati Elysia Kharadi completed?',
        answer: 'Nyati Elysia Phase 1 & 2 in Kharadi was completed in 2023.',
      },
    ],
  },
  {
    slug: 'nyati-elite-undri',
    name: 'Nyati Elite',
    tagline: 'Palatial 3 & 4.5 BHK Residences in Undri',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Undri, South Pune',
    configurations: '3 & 4.5 BHK Palatial Residences',
    carpetRange: '1,650 – 2,850 sq. ft.',
    landOrScale: 'Delivered Landmark',
    possessionOrYear: 'Completed & Occupied',
    coordinates: { lat: 18.4589, lng: 73.9085 },
    heroImage: '/images/luxury-interior.jpg',
    galleryImages: ['/images/luxury-interior.jpg', '/images/podium-amenities.jpg'],
    summary:
      'A completed flagship in South Pune’s Nyati County, Nyati Elite delivers palatial 3 and 4.5 BHK residences celebrated for grand proportions and timeless architectural craftsmanship.',
    highlights: [
      'Ready, occupied luxury community in Nyati County',
      'Expansive 3 & 4.5 BHK floor plates',
      'Private landscaped terraces and clubhouse',
    ],
    amenities: [
      'Grand Clubhouse & Swimming Pool',
      'Tennis Court & Landscaped Greens',
      '24/7 Gated Security',
    ],
    connectivity: [
      { place: 'NIBM Road', time: '8 Mins' },
      { place: 'Magarpatta City', time: '20 Mins' },
    ],
    floorPlans: [
      {
        label: '3 BHK',
        tier: 'Elite Palatial',
        carpetArea: '1,650 sq. ft.',
        balconyArea: '185 sq. ft.',
        totalUsable: '1,835 sq. ft.',
        facing: 'East / Garden View',
        rooms: { living: "23'6\" × 13'0\"", kitchen: "12'8\" × 9'6\"", master: "15'2\" × 12'0\"", bed2: "13'0\" × 11'2\"", bed3: "12'4\" × 10'8\"", deck: "13'0\" × 6'4\"" },
      },
      {
        label: '4.5 BHK',
        tier: 'Elite Grandeur',
        carpetArea: '2,850 sq. ft.',
        balconyArea: '310 sq. ft.',
        totalUsable: '3,160 sq. ft.',
        facing: 'Private Foyer / Dual Aspect',
        rooms: { living: "28'6\" × 15'0\"", kitchen: "14'8\" × 10'6\"", master: "17'0\" × 13'2\"", bed2: "14'0\" × 11'8\"", bed3: "13'4\" × 11'4\"", bed4: "12'8\" × 11'0\"", deck: "20'0\" × 7'2\"" },
      },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What configurations are in Nyati Elite?',
        answer: 'Nyati Elite is a completed luxury project featuring 3 & 4.5 BHK palatial residences in Undri, Pune.',
      },
    ],
  },
  {
    slug: 'nyati-enthral-kharadi',
    name: 'Nyati Enthral',
    tagline: 'Grade-A Commercial & IT Hub in Kharadi',
    sector: 'Commercial',
    status: 'Ongoing',
    zone: 'East Pune',
    locality: 'Kharadi, East Pune',
    configurations: 'Grade-A IT Offices & Retail',
    carpetRange: '1,200 – 45,000+ sq. ft. Floor Plates',
    landOrScale: 'Landmark Business Tower',
    possessionOrYear: 'Ongoing Commercial',
    coordinates: { lat: 18.5538, lng: 73.9478 },
    heroImage: '/images/clubhouse-lounge.jpg',
    galleryImages: ['/images/clubhouse-lounge.jpg', '/images/hero-architecture.jpg'],
    summary:
      'Nyati Enthral in Kharadi is a next-generation Grade-A commercial and IT destination designed for global enterprises, boutique offices, and high-street retail.',
    highlights: [
      'Prime Kharadi IT corridor frontage',
      'Flexible Grade-A office floor plates & retail plaza',
      'High-speed elevators and sustainable glass facade',
    ],
    amenities: [
      'Double-Height Corporate Atrium',
      '100% DG Power Backup',
      'Multi-Level Basement Parking',
    ],
    connectivity: [
      { place: 'EON IT Park', time: '4 Mins' },
      { place: 'Pune International Airport', time: '16 Mins' },
    ],
    schemaType: 'OfficeBuilding',
    faqs: [
      {
        question: 'What type of spaces does Nyati Enthral offer?',
        answer: 'Nyati Enthral offers Grade-A commercial office spaces and retail showrooms in Kharadi, East Pune.',
      },
    ],
  },
  {
    slug: 'nyati-empress-viman-nagar',
    name: 'Nyati Empress',
    tagline: 'Boutique Commercial & Fine Dining in Viman Nagar',
    sector: 'Commercial',
    status: 'Completed',
    zone: 'East Pune',
    locality: 'Viman Nagar, Pune',
    configurations: 'Commercial Suites & Retail',
    carpetRange: '900 – 12,000 sq. ft.',
    landOrScale: 'Delivered Commercial Landmark',
    possessionOrYear: 'Completed & Operational',
    coordinates: { lat: 18.5679, lng: 73.9143 },
    heroImage: '/images/clubhouse-lounge.jpg',
    galleryImages: ['/images/clubhouse-lounge.jpg'],
    summary:
      'Strategically positioned in Viman Nagar, Nyati Empress is a completed commercial and lifestyle address housing corporate offices, clinics, and acclaimed dining venues.',
    highlights: [
      'Iconic Viman Nagar commercial address',
      '5 minutes from Pune International Airport',
      'Operational retail, dining, and corporate suites',
    ],
    amenities: [
      'Grand Reception Lobby',
      'High-Speed Elevators & Power Backup',
      'Ample Visitor Parking',
    ],
    connectivity: [
      { place: 'Pune International Airport', time: '5 Mins' },
      { place: 'Phoenix Marketcity', time: '3 Mins' },
    ],
    schemaType: 'OfficeBuilding',
    faqs: [
      {
        question: 'Where is Nyati Empress located?',
        answer: 'Nyati Empress is a completed commercial landmark in Viman Nagar, Pune.',
      },
    ],
  },
  {
    slug: 'nyati-ebony-undri',
    name: 'Nyati Ebony',
    tagline: 'Delivered Residential Community in Nyati County, Undri',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Nyati County, Undri, Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '920 – 1,350 sq. ft.',
    landOrScale: 'Part of Nyati County Township',
    possessionOrYear: 'Completed 2016',
    coordinates: { lat: 18.459, lng: 73.909 },
    heroImage: '/images/podium-amenities.jpg',
    galleryImages: ['/images/podium-amenities.jpg', '/images/hero-architecture.jpg'],
    summary:
      'Completed in 2016 within Nyati County, Undri, Nyati Ebony is a thriving residential enclave celebrated for landscaped podiums and peaceful South Pune living.',
    highlights: [
      'Delivered & occupied community inside Nyati County',
      'Spacious 2 & 3 BHK apartments with natural cross-ventilation',
      'Established clubhouse, pool, and neighborhood retail',
    ],
    amenities: ['Clubhouse & Swimming Pool', 'Landscaped Gardens', 'Children’s Play Area'],
    connectivity: [
      { place: 'The Bishop’s School, Undri', time: '5 Mins' },
      { place: 'NIBM Road', time: '8 Mins' },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'When was Nyati Ebony in Undri completed?',
        answer: 'Nyati Ebony inside Nyati County, Undri was completed in 2016 and is fully occupied.',
      },
    ],
  },
  {
    slug: 'nyati-epitome-undri',
    name: 'Nyati Epitome',
    tagline: 'Contemporary Homes in Nyati County, Undri',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Nyati County, Undri, Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '890 – 1,280 sq. ft.',
    landOrScale: 'Part of Nyati County Township',
    possessionOrYear: 'Completed 2017',
    coordinates: { lat: 18.4582, lng: 73.9112 },
    heroImage: '/images/hero-architecture.jpg',
    galleryImages: ['/images/hero-architecture.jpg', '/images/podium-amenities.jpg'],
    summary:
      'Completed in 2017, Nyati Epitome offers well-planned 2 and 3 BHK homes inside the green expanse of Nyati County, South Pune.',
    highlights: [
      'Completed in 2017 with ready social infrastructure',
      'Close to Undri educational hubs and NIBM Road',
    ],
    amenities: ['Clubhouse', 'Swimming Pool', 'Jogging Track & Garden'],
    connectivity: [
      { place: 'NIBM Road', time: '7 Mins' },
      { place: 'Magarpatta City', time: '20 Mins' },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'Where is Nyati Epitome located?',
        answer: 'Nyati Epitome is a completed residential project inside Nyati County, Undri, South Pune.',
      },
    ],
  },
  {
    slug: 'nyati-erica-undri',
    name: 'Nyati Erica',
    tagline: 'Modern Family Residences in Nyati County, Undri',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Nyati County, Undri, Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '820 – 1,150 sq. ft.',
    landOrScale: 'Part of Nyati County Township',
    possessionOrYear: 'Completed 2020',
    coordinates: { lat: 18.4565, lng: 73.9125 },
    heroImage: '/images/luxury-interior.jpg',
    galleryImages: ['/images/luxury-interior.jpg', '/images/podium-amenities.jpg'],
    summary:
      'Delivered in 2020, Nyati Erica brings contemporary architectural styling and resort-grade community amenities to Nyati County, Undri.',
    highlights: [
      'Delivered in 2020 inside Nyati County',
      'Thoughtful 2 & 3 BHK family layouts',
    ],
    amenities: ['Swimming Pool', 'Gymnasium', 'Children’s Play Area'],
    connectivity: [
      { place: 'The Bishop’s School, Undri', time: '4 Mins' },
      { place: 'NIBM Road', time: '8 Mins' },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'When was Nyati Erica completed?',
        answer: 'Nyati Erica in Nyati County, Undri was completed in 2020.',
      },
    ],
  },
  {
    slug: 'nyati-ethos-undri',
    name: 'Nyati Ethos',
    tagline: 'Serene Township Living in Nyati County, Undri',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Nyati County, Undri, Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '880 – 1,240 sq. ft.',
    landOrScale: 'Part of Nyati County Township',
    possessionOrYear: 'Completed 2016',
    coordinates: { lat: 18.457, lng: 73.908 },
    heroImage: '/images/podium-amenities.jpg',
    galleryImages: ['/images/podium-amenities.jpg'],
    summary:
      'Completed in 2016, Nyati Ethos is an established residential community in Nyati County, Undri designed around open lawns and pedestrian-friendly walkways.',
    highlights: ['Completed & occupied since 2016', 'Part of the Nyati County ecosystem in Undri'],
    amenities: ['Clubhouse & Gym', 'Landscaped Gardens', '24/7 Security'],
    connectivity: [{ place: 'NIBM Road', time: '8 Mins' }],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'Is Nyati Ethos ready to move?',
        answer: 'Yes, Nyati Ethos in Nyati County, Undri was completed in 2016.',
      },
    ],
  },
  {
    slug: 'nyati-ambience-undri',
    name: 'Nyati Ambience',
    tagline: 'Classic Residential Enclave in Nyati County, Undri',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Nyati County, Undri, Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '950 – 1,380 sq. ft.',
    landOrScale: 'Part of Nyati County Township',
    possessionOrYear: 'Completed 2009',
    coordinates: { lat: 18.4555, lng: 73.9065 },
    heroImage: '/images/hero-architecture.jpg',
    galleryImages: ['/images/hero-architecture.jpg'],
    summary:
      'One of the foundational phases of Nyati County in South Pune, Nyati Ambience (completed 2009) features mature tree-lined avenues and spacious apartments.',
    highlights: ['Delivered in 2009 with mature green cover', 'Spacious early-generation floor plates'],
    amenities: ['Garden & Clubhouse', 'Children’s Play Zone'],
    connectivity: [{ place: 'NIBM Road', time: '7 Mins' }],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'When was Nyati Ambience built?',
        answer: 'Nyati Ambience in Nyati County, Undri was completed in 2009.',
      },
    ],
  },
  {
    slug: 'nyati-chesterfield-undri',
    name: 'Nyati Chesterfield',
    tagline: 'Heritage Row Houses & Apartments in Nyati County',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Nyati County, Undri, Pune',
    configurations: '3 & 4 BHK Residences',
    carpetRange: '1,300 – 2,200 sq. ft.',
    landOrScale: 'Part of Nyati County Township',
    possessionOrYear: 'Completed 2008',
    coordinates: { lat: 18.4548, lng: 73.9058 },
    heroImage: '/images/luxury-interior.jpg',
    galleryImages: ['/images/luxury-interior.jpg'],
    summary:
      'Completed in 2008, Nyati Chesterfield is one of Nyati County’s earliest landmark residential communities in Undri, South Pune.',
    highlights: ['Completed 2008 landmark in Nyati County', 'Low-rise heritage community ambiance'],
    amenities: ['Landscaped Courtyard', '24/7 Gated Security'],
    connectivity: [{ place: 'NIBM Road', time: '7 Mins' }],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'Where is Nyati Chesterfield located?',
        answer: 'Nyati Chesterfield is located inside Nyati County, Undri, South Pune.',
      },
    ],
  },
  {
    slug: 'nyati-enclave-undri',
    name: 'Nyati Enclave',
    tagline: 'Established Residential Community in South Pune',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Nyati County, Undri, Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '900 – 1,300 sq. ft.',
    landOrScale: 'Part of Nyati County Township',
    possessionOrYear: 'Completed & Occupied',
    coordinates: { lat: 18.456, lng: 73.9072 },
    heroImage: '/images/podium-amenities.jpg',
    galleryImages: ['/images/podium-amenities.jpg'],
    summary:
      'Nyati Enclave is an occupied residential community in Nyati County, Undri offering quiet neighborhood living with quick access to NIBM and Camp.',
    highlights: ['Established family community in South Pune', 'Minutes from schools and retail'],
    amenities: ['Garden & Walking Track', '24/7 Security'],
    connectivity: [{ place: 'NIBM Road', time: '6 Mins' }],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'Is Nyati Enclave part of Nyati County?',
        answer: 'Yes, Nyati Enclave is a completed residential community within Nyati County, Undri.',
      },
    ],
  },
  {
    slug: 'nyati-estate-undri',
    name: 'Nyati Estate',
    tagline: 'Pioneering Integrated Community in South Pune',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Nyati County, Undri, Pune',
    configurations: '2, 3 & 4 BHK Homes',
    carpetRange: '950 – 2,100 sq. ft.',
    landOrScale: 'Delivered Landmark Community',
    possessionOrYear: 'Completed & Occupied',
    coordinates: { lat: 18.4552, lng: 73.9095 },
    heroImage: '/images/hero-architecture.jpg',
    galleryImages: ['/images/hero-architecture.jpg'],
    summary:
      'Nyati Estate is one of Nyati Group’s pioneering residential communities in South Pune, known for expansive open greens and enduring build quality.',
    highlights: ['Iconic delivered South Pune community', 'Lush mature landscaping'],
    amenities: ['Clubhouse & Gardens', 'Multi-Purpose Court'],
    connectivity: [{ place: 'NIBM Road', time: '7 Mins' }],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'Where is Nyati Estate located?',
        answer: 'Nyati Estate is located in Undri / Mohammed Wadi, South Pune.',
      },
    ],
  },
  {
    slug: 'nyati-eternity-undri',
    name: 'Nyati Eternity',
    tagline: 'Peaceful Residences in Nyati County, Undri',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Nyati County, Undri, Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '880 – 1,250 sq. ft.',
    landOrScale: 'Part of Nyati County Township',
    possessionOrYear: 'Completed & Occupied',
    coordinates: { lat: 18.454, lng: 73.91 },
    heroImage: '/images/podium-amenities.jpg',
    galleryImages: ['/images/podium-amenities.jpg'],
    summary:
      'Nyati Eternity delivers serene residential living within Nyati County, Undri with dedicated green spaces and family-centric amenities.',
    highlights: ['Ready, occupied community in Nyati County', 'Close to international schools'],
    amenities: ['Landscaped Park', 'Clubhouse & Gym'],
    connectivity: [{ place: 'The Bishop’s School, Undri', time: '5 Mins' }],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'What configurations are in Nyati Eternity?',
        answer: 'Nyati Eternity offers 2 & 3 BHK residences in Nyati County, Undri.',
      },
    ],
  },
  {
    slug: 'nyati-exotica-undri',
    name: 'Nyati Exotica',
    tagline: 'Resort-Inspired Living in South Pune',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Nyati County, Undri, Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '920 – 1,320 sq. ft.',
    landOrScale: 'Delivered Residential Enclave',
    possessionOrYear: 'Completed & Occupied',
    coordinates: { lat: 18.4535, lng: 73.9088 },
    heroImage: '/images/luxury-interior.jpg',
    galleryImages: ['/images/luxury-interior.jpg'],
    summary:
      'Nyati Exotica is a completed residential development in South Pune featuring landscaped courtyards and comfortable 2 & 3 BHK apartments.',
    highlights: ['Completed & occupied South Pune enclave', 'Peaceful green surroundings'],
    amenities: ['Swimming Pool & Garden', 'Children’s Play Area'],
    connectivity: [{ place: 'NIBM Road', time: '8 Mins' }],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'Where is Nyati Exotica located?',
        answer: 'Nyati Exotica is located in Nyati County, Undri, South Pune.',
      },
    ],
  },
  {
    slug: 'nyati-grandeur-undri',
    name: 'Nyati Grandeur',
    tagline: 'Spacious Residences in Nyati County, Undri',
    sector: 'Residential',
    status: 'Completed',
    zone: 'South Pune',
    locality: 'Nyati County, Undri, Pune',
    configurations: '3 & 4 BHK Residences',
    carpetRange: '1,350 – 1,950 sq. ft.',
    landOrScale: 'Completed Landmark',
    possessionOrYear: 'Completed 2008',
    coordinates: { lat: 18.4562, lng: 73.9045 },
    heroImage: '/images/luxury-interior.jpg',
    galleryImages: ['/images/luxury-interior.jpg'],
    summary:
      'Completed in 2008, Nyati Grandeur offers generous 3 and 4 BHK apartments inside Nyati County, Undri.',
    highlights: ['Delivered in 2008', 'Expansive 3 & 4 BHK family homes'],
    amenities: ['Clubhouse & Garden', '24/7 Security'],
    connectivity: [{ place: 'NIBM Road', time: '7 Mins' }],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'When was Nyati Grandeur completed?',
        answer: 'Nyati Grandeur in Nyati County, Undri was completed in 2008.',
      },
    ],
  },
  {
    slug: 'nyati-evolve-hadapsar',
    name: 'Nyati Evolve',
    tagline: 'Modern Urban Residences in Hadapsar, East Pune',
    sector: 'Residential',
    status: 'Completed',
    zone: 'East Pune',
    locality: 'Hadapsar, East Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '760 – 1,120 sq. ft.',
    landOrScale: 'Delivered 2023 Landmark',
    possessionOrYear: 'Completed 2023',
    coordinates: { lat: 18.5089, lng: 73.9259 },
    heroImage: '/images/hero-architecture.jpg',
    galleryImages: ['/images/hero-architecture.jpg', '/images/podium-amenities.jpg'],
    summary:
      'Completed in 2023, Nyati Evolve in Hadapsar provides contemporary 2 & 3 BHK homes minutes from Magarpatta City and Amanora Park Town.',
    highlights: [
      'Completed in 2023 in East Pune’s IT corridor',
      'Minutes from Magarpatta City & SP Infocity',
    ],
    amenities: ['Clubhouse & Gym', 'Landscaped Podium', 'Kids Play Zone'],
    connectivity: [
      { place: 'Magarpatta City', time: '6 Mins' },
      { place: 'Amanora Mall', time: '8 Mins' },
    ],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'When was Nyati Evolve Hadapsar completed?',
        answer: 'Nyati Evolve in Hadapsar, East Pune was completed in 2023.',
      },
    ],
  },
  {
    slug: 'nyati-empire-kharadi',
    name: 'Nyati Empire',
    tagline: 'Established Residences in Kharadi, East Pune',
    sector: 'Residential',
    status: 'Completed',
    zone: 'East Pune',
    locality: 'Kharadi, East Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '920 – 1,350 sq. ft.',
    landOrScale: 'Delivered Kharadi Landmark',
    possessionOrYear: 'Completed 2008',
    coordinates: { lat: 18.5502, lng: 73.9435 },
    heroImage: '/images/podium-amenities.jpg',
    galleryImages: ['/images/podium-amenities.jpg'],
    summary:
      'Completed in 2008, Nyati Empire is one of Kharadi’s pioneering residential communities, positioned close to EON IT Park and World Trade Center.',
    highlights: ['Delivered in 2008 in prime Kharadi', 'Minutes from EON IT Park'],
    amenities: ['Landscaped Garden', 'Clubhouse & Security'],
    connectivity: [{ place: 'EON IT Park', time: '5 Mins' }],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'Where is Nyati Empire located?',
        answer: 'Nyati Empire is a completed residential project in Kharadi, East Pune.',
      },
    ],
  },
  {
    slug: 'nyati-environ-vishrantwadi',
    name: 'Nyati Environ',
    tagline: 'Green Residential Enclave in Vishrantwadi',
    sector: 'Residential',
    status: 'Completed',
    zone: 'East Pune',
    locality: 'Vishrantwadi, East Pune',
    configurations: '2 & 3 BHK Residences',
    carpetRange: '890 – 1,280 sq. ft.',
    landOrScale: 'Delivered Landmark',
    possessionOrYear: 'Completed 2008',
    coordinates: { lat: 18.5754, lng: 73.8781 },
    heroImage: '/images/hero-architecture.jpg',
    galleryImages: ['/images/hero-architecture.jpg'],
    summary:
      'Completed in 2008, Nyati Environ in Vishrantwadi offers convenient East Pune connectivity to Pune Airport, Viman Nagar, and Yerwada.',
    highlights: ['10 minutes from Pune International Airport', 'Completed & occupied since 2008'],
    amenities: ['Landscaped Courtyard', 'Children’s Play Area'],
    connectivity: [{ place: 'Pune International Airport', time: '10 Mins' }],
    schemaType: 'ApartmentComplex',
    faqs: [
      {
        question: 'When was Nyati Environ Vishrantwadi completed?',
        answer: 'Nyati Environ in Vishrantwadi, Pune was completed in 2008.',
      },
    ],
  },
  {
    slug: 'nyati-tech-park-kalyani-nagar',
    name: 'Nyati Tech Park',
    tagline: 'Grade-A IT & Business Park in Kalyani Nagar',
    sector: 'Commercial',
    status: 'Completed',
    zone: 'East Pune',
    locality: 'Kalyani Nagar, East Pune',
    configurations: 'IT Offices & Corporate Floors',
    carpetRange: '2,500 – 35,000 sq. ft.',
    landOrScale: 'Operational IT Landmark',
    possessionOrYear: 'Completed & Operational',
    coordinates: { lat: 18.5485, lng: 73.9042 },
    heroImage: '/images/clubhouse-lounge.jpg',
    galleryImages: ['/images/clubhouse-lounge.jpg'],
    summary:
      'Nyati Tech Park in Kalyani Nagar is an operational Grade-A commercial IT destination hosting technology enterprises and corporate teams.',
    highlights: ['Prime Kalyani Nagar IT address', '100% power backup & basement parking'],
    amenities: ['Corporate Atrium', '24/7 Access Control & Cafeteria'],
    connectivity: [
      { place: 'Pune International Airport', time: '10 Mins' },
      { place: 'Kalyani Nagar Metro Station', time: '4 Mins' },
    ],
    schemaType: 'OfficeBuilding',
    faqs: [
      {
        question: 'Where is Nyati Tech Park located?',
        answer: 'Nyati Tech Park is located in Kalyani Nagar, East Pune.',
      },
    ],
  },
  {
    slug: 'nyati-tiara-yerwada',
    name: 'Nyati Tiara',
    tagline: 'Boutique Commercial Hub on Nagar Road, Yerwada',
    sector: 'Commercial',
    status: 'Completed',
    zone: 'East Pune',
    locality: 'Nagar Road, Yerwada, Pune',
    configurations: 'Boutique Offices & Showrooms',
    carpetRange: '1,200 – 15,000 sq. ft.',
    landOrScale: 'Operational Commercial Tower',
    possessionOrYear: 'Completed & Operational',
    coordinates: { lat: 18.5542, lng: 73.8915 },
    heroImage: '/images/clubhouse-lounge.jpg',
    galleryImages: ['/images/clubhouse-lounge.jpg'],
    summary:
      'Located on Nagar Road in Yerwada, Nyati Tiara is a completed commercial development offering high-visibility retail and office suites.',
    highlights: ['Direct Nagar Road frontage', 'Minutes from Kalyani Nagar & Pune Airport'],
    amenities: ['High-Speed Elevators', 'Visitor Parking & Security'],
    connectivity: [{ place: 'Pune International Airport', time: '8 Mins' }],
    schemaType: 'OfficeBuilding',
    faqs: [
      {
        question: 'What spaces does Nyati Tiara offer?',
        answer: 'Nyati Tiara offers commercial office suites and retail showrooms on Nagar Road, Yerwada, Pune.',
      },
    ],
  },
  {
    slug: 'nyati-emporius-baner',
    name: 'Nyati Emporius',
    tagline: 'High-Street Retail & Commercial Suites in Baner',
    sector: 'Commercial',
    status: 'Completed',
    zone: 'West Pune',
    locality: 'Baner, West Pune',
    configurations: 'Retail Showrooms & Offices',
    carpetRange: '850 – 10,000 sq. ft.',
    landOrScale: 'Operational West Pune Commercial',
    possessionOrYear: 'Completed & Operational',
    coordinates: { lat: 18.5612, lng: 73.7845 },
    heroImage: '/images/clubhouse-lounge.jpg',
    galleryImages: ['/images/clubhouse-lounge.jpg'],
    summary:
      'Situated in Baner, West Pune, Nyati Emporius is a completed commercial and retail landmark serving West Pune’s fast-growing residential catchment.',
    highlights: ['Prime Baner commercial frontage', 'Strong residential catchment'],
    amenities: ['Ample Parking', 'Modern Glass Facade & Backup'],
    connectivity: [{ place: 'Mumbai–Bangalore Highway (NH-48)', time: '4 Mins' }],
    schemaType: 'OfficeBuilding',
    faqs: [
      {
        question: 'Where is Nyati Emporius located?',
        answer: 'Nyati Emporius is located in Baner, West Pune.',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectEntity | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
