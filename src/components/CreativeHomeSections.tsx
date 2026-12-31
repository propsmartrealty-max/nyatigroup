import React, { useState } from 'react';
import { PROJECTS, type ProjectEntity } from '../data/portfolioData';
import { HOME_FAQS } from '../seo/entitySchema';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface HomeSectionProps {
  onNavigate: (path: string) => void;
  onOpenConcierge: (intent?: string, bhk?: string) => void;
}

const HERO_SPOTLIGHTS = [
  PROJECTS.find((p) => p.slug === 'nyati-codename-eqi-tathawade')!,
  PROJECTS.find((p) => p.slug === 'nyati-emerald-baner')!,
  PROJECTS.find((p) => p.slug === 'nyati-equinox-bavdhan')!,
  PROJECTS.find((p) => p.slug === 'nyati-elenor-lulla-nagar')!,
].filter(Boolean);

/* 1. KINETIC ARCHITECTURAL SPLIT-STAGE HERO */
export const CreativeHeroSection: React.FC<HomeSectionProps> = ({
  onNavigate,
  onOpenConcierge,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = HERO_SPOTLIGHTS[activeIdx] ?? HERO_SPOTLIGHTS[0];

  return (
    <section className="relative min-h-[700px] lg:min-h-[820px] pt-20 bg-[#071b33] text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 min-h-[640px] lg:min-h-[740px]">
        {/* Left 7 cols: Kinetic Architectural Stage */}
        <div className="lg:col-span-7 relative min-h-[420px] lg:min-h-full overflow-hidden">
          <img
            key={current.slug}
            src={current.heroImage}
            alt={`${current.name} — ${current.locality}`}
            className="absolute inset-0 w-full h-full object-cover animate-slow-zoom transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071b33] via-[#071b33]/30 to-[#071b33]/40" />

          {/* Floating Architectural Coordinate Pill */}
          <div className="absolute top-6 left-6 z-10 inline-flex items-center gap-2.5 px-3.5 py-2 bg-[#071b33]/85 backdrop-blur-md border border-[#bd9c77]/45 text-[11px] font-mono">
            <Compass className="w-3.5 h-3.5 text-[#bd9c77]" />
            <span>
              {current.coordinates.lat.toFixed(4)}° N, {current.coordinates.lng.toFixed(4)}° E
            </span>
          </div>

          {/* Bottom Stage Switcher Bar */}
          <div className="absolute bottom-6 left-5 right-5 z-10 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {HERO_SPOTLIGHTS.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`p-3 text-left border backdrop-blur-md transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#bd9c77] text-[#071b33] border-[#bd9c77]'
                      : 'bg-[#071b33]/80 text-white border-white/20 hover:border-[#bd9c77]'
                  }`}
                >
                  <span className="block font-mono text-[9px] uppercase tracking-widest opacity-80">
                    0{idx + 1} · {item.locality.split(',')[0]}
                  </span>
                  <span className="block text-xs font-bold uppercase truncate mt-0.5">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 5 cols: Editorial Architectural Brief */}
        <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-between bg-[#071b33] border-l border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#004b85] border border-[#bd9c77]/40 text-[10px] font-mono uppercase tracking-[0.2em] text-[#f5e3c6] mb-6">
              <Sparkles className="w-3 h-3" />
              <span>
                {current.status} · {current.zone}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl text-white leading-[1.08] mb-3">
              {current.name}
            </h1>
            <p className="text-sm uppercase tracking-[0.16em] text-[#bd9c77] font-semibold mb-5">
              {current.locality} · {current.configurations}
            </p>
            <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed mb-8">
              {current.summary}
            </p>

            {/* Architectural Spec Grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              <div className="p-4 bg-white/5 border border-white/10">
                <span className="block font-mono text-[10px] uppercase text-[#bd9c77]">
                  Carpet / Scale
                </span>
                <span className="block text-base font-bold text-white mt-1">
                  {current.carpetRange}
                </span>
              </div>
              <div className="p-4 bg-white/5 border border-white/10">
                <span className="block font-mono text-[10px] uppercase text-[#bd9c77]">
                  Master Footprint
                </span>
                <span className="block text-base font-bold text-white mt-1">
                  {current.landOrScale}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <a
                href={`/projects/${current.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/projects/${current.slug}/`);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#bd9c77] hover:bg-[#d89875] text-[#071b33] text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                <span>Explore Plans &amp; Master Layout</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenConcierge(`${current.name} — Priority Dossier`)}
                className="px-5 py-4 border border-white/25 hover:border-[#bd9c77] text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors cursor-pointer"
              >
                Enquire
              </button>
            </div>

            {current.reraNumbers && current.reraNumbers.length > 0 && (
              <div className="flex items-center gap-2 text-[11px] font-mono text-white/85">
                <ShieldCheck className="w-3.5 h-3.5 text-[#bd9c77] shrink-0" />
                <span className="truncate">MahaRERA: {current.reraNumbers.join(' · ')}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* 2. PUNE SKYLINE BENTO GRID (INTERACTIVE ZONE FILTER) */
const ZONES: Array<'All' | ProjectEntity['zone']> = [
  'All',
  'West Pune',
  'East Pune',
  'South Pune',
  'Central Pune',
];

export const PuneSkylineBento: React.FC<HomeSectionProps> = ({ onNavigate }) => {
  const [zone, setZone] = useState<'All' | ProjectEntity['zone']>('All');

  const filtered =
    zone === 'All'
      ? PROJECTS.slice(0, 7)
      : PROJECTS.filter((p) => p.zone === zone).slice(0, 6);

  return (
    <section id="skyline-bento" className="py-20 sm:py-28 alabaster-grid">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="block font-mono text-xs uppercase tracking-[0.22em] text-[#6b4f31] mb-2">
              Curated Pune Portfolio · {PROJECTS.length} Dedicated Entities
            </span>
            <h2 className="sec--main-title text-3xl sm:text-5xl text-[#004b85]">
              THE PUNE SKYLINE INDEX
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {ZONES.map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZone(z)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] border transition-all cursor-pointer ${
                  zone === z
                    ? 'bg-[#004b85] text-white border-[#004b85]'
                    : 'bg-white text-[#161b22] border-[#bd9c77]/40 hover:border-[#004b85]'
                }`}
              >
                {z}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid md:grid-cols-12 gap-5">
          {filtered.map((project, idx) => {
            const href = `/projects/${project.slug}/`;
            const isHeroTile = idx === 0;
            return (
              <a
                key={project.slug}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(href);
                }}
                className={`group relative overflow-hidden bg-[#131313] border border-[#bd9c77]/25 transition-all duration-500 hover:shadow-2xl ${
                  isHeroTile
                    ? 'md:col-span-8 min-h-[380px] sm:min-h-[430px]'
                    : 'md:col-span-4 min-h-[320px]'
                }`}
              >
                <img
                  src={project.heroImage}
                  alt={`${project.name} in ${project.locality}`}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/35" />

                <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#071b33]/85 border border-[#bd9c77]/40 text-[10px] font-mono uppercase tracking-widest text-[#bd9c77]">
                      <MapPin className="w-3 h-3" />
                      {project.locality}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/80 bg-black/50 px-2.5 py-1">
                      {project.status}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-[#d89875] mb-1">
                      {project.configurations} · {project.carpetRange}
                    </span>
                    <h3
                      className={`font-serif uppercase tracking-wide group-hover:text-[#bd9c77] transition-colors ${
                        isHeroTile ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-2xl'
                      }`}
                    >
                      {project.name}
                    </h3>
                    {isHeroTile && (
                      <p className="text-xs sm:text-sm text-white/80 max-w-xl mt-2 line-clamp-2">
                        {project.summary}
                      </p>
                    )}
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#bd9c77]">
                      <span>View Floor Plans &amp; Master Layout</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="/projects/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects/');
            }}
            className="standard-btn"
          >
            <span>Browse All {PROJECTS.length} Pune Project Entities</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

/* 3. INTERACTIVE 29-YEAR ARCHITECTURAL TIMELINE & VERTICALS */
const PILLARS = [
  {
    code: '01',
    title: 'Residential Townships',
    metric: '70+ Landmarks',
    desc: 'From the pioneering Nyati County in Undri to Nyati Codename EQI in Tathawade, Emerald in Baner, and Equinox in Bavdhan.',
    href: '/projects/nyati-codename-eqi-tathawade/',
    image: '/images/podium-amenities.jpg',
  },
  {
    code: '02',
    title: 'Luxury Sky Collection',
    metric: '3.5 to 5.5 BHK',
    desc: 'Low-density bespoke sanctuaries—Nyati Evania, Evoque, Emblem, and Elenor—crafted with private elevator lobbies.',
    href: '/projects/nyati-elenor-lulla-nagar/',
    image: '/images/luxury-interior.jpg',
  },
  {
    code: '03',
    title: 'Grade-A IT & Commercial',
    metric: '1M+ Sq. Ft. Business',
    desc: 'Iconic corporate destinations including Nyati Empress (Viman Nagar), Nyati Tech Park (Kalyani Nagar), and Nyati Enthral (Kharadi).',
    href: '/projects/nyati-enthral-kharadi/',
    image: '/images/clubhouse-lounge.jpg',
  },
  {
    code: '04',
    title: 'Integrated Pune Townships',
    metric: 'Nyati County, Undri',
    desc: 'Self-sustained residential ecosystems in South Pune—Esteban II & III, Exuberance, Elite, and Ebony.',
    href: '/projects/nyati-esteban-undri/',
    image: '/images/hero-architecture.jpg',
  },
];

export const ArchitecturalPillarsSection: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const [active, setActive] = useState(0);
  const current = PILLARS[active];

  return (
    <section id="pillars" className="py-20 sm:py-28 bg-[#131313] text-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Interactive Selector */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="block font-mono text-xs uppercase tracking-[0.22em] text-[#d89875] mb-2">
                Est. 1997 · 40+ Million Sq. Ft. Built
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-white uppercase leading-[1.08]">
                Four Pillars of <span className="text-[#d89875]">Architectural</span> Precision
              </h2>
            </div>

            <div className="space-y-3">
              {PILLARS.map((p, idx) => {
                const isSelected = idx === active;
                return (
                  <button
                    key={p.code}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={`w-full p-5 text-left border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#1f1f1f] border-[#d89875]'
                        : 'bg-[#171717] border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm text-[#d89875] font-bold">{p.code}</span>
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold uppercase text-white">
                          {p.title}
                        </h3>
                        <p className="text-xs text-white/85 mt-0.5 line-clamp-1">{p.desc}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#bd9c77] shrink-0">{p.metric}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Morphed Visual Card */}
          <div className="lg:col-span-6">
            <div className="relative h-[440px] sm:h-[500px] overflow-hidden border border-[#d89875]/35">
              <img
                key={current.code}
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d89875]">
                  {current.code} · {current.metric}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1 mb-2">
                  {current.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed mb-5">{current.desc}</p>
                <a
                  href={current.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(current.href);
                  }}
                  className="luxury-btn gap-2"
                >
                  <span>Explore {current.title}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* 4. SCULPTURAL MANIFESTO, CORE VALUES & ADVISORY DESK */
const VALUES = [
  { num: '01', title: 'High Quality Construction', desc: 'In-house engineering and rigorous structural quality assurance.' },
  { num: '02', title: 'In Sync with Nature', desc: 'Vehicle-free landscaped podiums and solar-ready design.' },
  { num: '03', title: 'Absolute Transparency', desc: 'MahaRERA-verified documentation and clear carpet specs.' },
  { num: '04', title: 'Well Established Community', desc: '15,000+ families across Pune’s prime micro-markets.' },
  { num: '05', title: 'Professional Service', desc: 'Dedicated lifecycle relationship care since 1997.' },
];

export const ManifestoAndEnquirySection: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          message,
          website,
          source: 'home-advisory-desk',
          pageUrl: typeof window !== 'undefined' ? window.location.href : 'https://nyatigroup.in/',
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? 'Please enter a valid name and 10-digit phone number.');
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg('Network error. Please retry or message us on WhatsApp (+91 72640 00081).');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enquire-now" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 space-y-20">
        {/* Five Pillars of Trust */}
        <div className="bg-[#f7f5f0] p-8 sm:p-12 border-t-2 border-[#bd9c77]">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#6b4f31] mb-4">
            <Award className="w-4 h-4 text-[#004b85]" />
            <span>Our Core Ethos</span>
          </div>
          <h2 className="sec--main-title text-3xl sm:text-4xl text-[#004b85] mb-8">
            FIVE PILLARS OF TRUST
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {VALUES.map((v) => (
              <div key={v.num} className="bg-white p-5 border-l-2 border-[#bd9c77]">
                <span className="font-mono text-xs text-[#bd9c77] font-bold">{v.num}</span>
                <h3 className="text-sm font-bold uppercase text-[#004b85] mt-1">{v.title}</h3>
                <p className="text-xs text-[#585858] mt-1 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pune Real Estate Intelligence & Buyer FAQs (Mirrors Home FAQPage Schema) */}
        <div className="bg-[#f3f4f7] p-8 sm:p-12 border-t-2 border-[#004b85] space-y-10">
          <div>
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-[#6b4f31] mb-2">
              Pune Real Estate Ecosystem · Micro-Market Guide
            </span>
            <h2 className="sec--main-title text-2xl sm:text-3xl text-[#004b85] mb-6">
              NYATI GROUP PUNE — RESIDENTIAL &amp; COMMERCIAL LANDMARKS
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-xs sm:text-sm text-[#3f3f3f] leading-relaxed">
              <div className="bg-white p-6 border-t-2 border-[#bd9c77]">
                <h3 className="text-sm font-bold uppercase text-[#004b85] mb-2">
                  West Pune · Tathawade, Baner &amp; Bavdhan
                </h3>
                <p>
                  Flagship new launch <strong>Nyati Codename EQI in Tathawade</strong> offers 2, 3,
                  3.5 &amp; 4 BHK flats minutes from Hinjawadi IT Park and NH-48. Explore{' '}
                  <strong>Nyati Emerald in Baner</strong> (2 &amp; 3 BHK flats near Balewadi High
                  Street) and <strong>Nyati Equinox in Bavdhan</strong> (2, 3 &amp; 4 BHK hillside
                  residences).
                </p>
              </div>
              <div className="bg-white p-6 border-t-2 border-[#bd9c77]">
                <h3 className="text-sm font-bold uppercase text-[#004b85] mb-2">
                  East Pune · Kharadi, Kalyani Nagar &amp; Dhanori
                </h3>
                <p>
                  Discover <strong>Nyati Era in Dhanori</strong> (2 &amp; 3 BHK flats near Pune
                  Airport), delivered <strong>Nyati Elysia in Kharadi</strong> near EON IT Park,
                  bespoke <strong>Nyati Evoque in Kalyani Nagar</strong> (3 &amp; 4 BHK), plus
                  Grade-A commercial hubs <strong>Nyati Enthral</strong> and{' '}
                  <strong>Nyati Empress</strong>.
                </p>
              </div>
              <div className="bg-white p-6 border-t-2 border-[#bd9c77]">
                <h3 className="text-sm font-bold uppercase text-[#004b85] mb-2">
                  South &amp; Central Pune · Undri, Lulla Nagar &amp; Sadashiv Peth
                </h3>
                <p>
                  Explore <strong>Nyati Esteban II &amp; III</strong>,{' '}
                  <strong>Nyati Exuberance</strong>, and <strong>Nyati Elite</strong> in Nyati
                  County, Undri, alongside ultra-luxury <strong>Nyati Elenor in Lulla Nagar</strong>{' '}
                  (3.5 to 5.5 BHK sky residences), <strong>Nyati Evania in Sadashiv Peth</strong>,
                  and <strong>Nyati Emblem in Sahakar Nagar</strong>.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="sec--main-title text-xl sm:text-2xl text-[#004b85] mb-4">
              NYATI GROUP PUNE — ONGOING &amp; FLAGSHIP PROJECT MATRIX (2026)
            </h3>
            <p className="text-xs sm:text-sm text-[#585858] mb-5">
              Compare Nyati Group’s active residential, luxury, and commercial developments across
              West, East, South, and Central Pune by configuration, scale, and MahaRERA status.
            </p>
            <div className="overflow-x-auto bg-white border border-[#bd9c77]/35 mb-12">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#004b85] text-white uppercase tracking-wider text-[11px]">
                    <th className="py-3.5 px-4 font-semibold">Project</th>
                    <th className="py-3.5 px-4 font-semibold">Micro-Market</th>
                    <th className="py-3.5 px-4 font-semibold">Configurations</th>
                    <th className="py-3.5 px-4 font-semibold">Carpet / Scale</th>
                    <th className="py-3.5 px-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 text-[#242424]">
                  {PROJECTS.filter((p) => p.status !== 'Completed').map((p) => (
                    <tr key={p.slug} className="hover:bg-[#f7f5f0] transition-colors">
                      <td className="py-3 px-4 font-bold text-[#004b85]">
                        <a
                          href={`/projects/${p.slug}/`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/projects/${p.slug}/`);
                          }}
                          className="hover:underline"
                        >
                          {p.name}
                        </a>
                      </td>
                      <td className="py-3 px-4">{p.locality}</td>
                      <td className="py-3 px-4">{p.configurations}</td>
                      <td className="py-3 px-4 font-mono text-xs">{p.carpetRange}</td>
                      <td className="py-3 px-4">{p.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mb-12">
              <div className="bg-white p-5 border-t-2 border-[#004b85]">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#6b4f31] mb-1">
                  Maharashtra Stamp Duty (Pune)
                </span>
                <p className="text-xs sm:text-sm text-[#242424] leading-relaxed">
                  <strong>7%</strong> standard (6% stamp duty + 1% metro cess) or <strong>6%</strong>{' '}
                  for women buyers, plus ₹30,000 flat registration above ₹30L.
                </p>
              </div>
              <div className="bg-white p-5 border-t-2 border-[#004b85]">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#6b4f31] mb-1">
                  GST &amp; OC Classification
                </span>
                <p className="text-xs sm:text-sm text-[#242424] leading-relaxed">
                  Under-construction non-affordable homes attract <strong>5% GST</strong>; OC-received
                  completed resale residences attract <strong>0% GST</strong>.
                </p>
              </div>
              <div className="bg-white p-5 border-t-2 border-[#004b85]">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#6b4f31] mb-1">
                  MahaRERA Verification
                </span>
                <p className="text-xs sm:text-sm text-[#242424] leading-relaxed">
                  All ongoing Nyati Group Pune phases carry verifiable MahaRERA registrations at{' '}
                  <strong>maharera.maharashtra.gov.in</strong>.
                </p>
              </div>
            </div>

            <h3 className="sec--main-title text-xl sm:text-2xl text-[#004b85] mb-6">
              FREQUENTLY ASKED QUESTIONS — NYATI GROUP PUNE
            </h3>
            <div className="grid md:grid-cols-2 gap-5">
              {HOME_FAQS.map((faq) => (
                <div key={faq.question} className="bg-white p-6 border-l-2 border-[#bd9c77]">
                  <h4 className="text-sm sm:text-base font-bold text-[#004b85] mb-2">
                    {faq.question}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#585858] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Architectural Concierge Form */}
        <div className="bg-[#071b33] text-white p-8 sm:p-14 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#bd9c77]">
              <Building2 className="w-4 h-4" />
              <span>Private Advisory Desk</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">
              Schedule a Private Viewing or Request Floor Plans
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Connect directly with Nyati Group’s relationship directors for Nyati Codename EQI
              (Tathawade) or any of our 31 Pune developments.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#bd9c77] pt-2">
              <Layers className="w-4 h-4" />
              <span>Direct Developer Desk · Zero Third-Party Spam</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            {!submitted ? (
              <form onSubmit={handleEnquiry} className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name*"
                  className="px-4 py-3.5 bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/55 outline-none focus:border-[#bd9c77]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 Phone Number*"
                  className="px-4 py-3.5 bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/55 outline-none focus:border-[#bd9c77]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address*"
                  className="sm:col-span-2 px-4 py-3.5 bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/55 outline-none focus:border-[#bd9c77]"
                />
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Preferred project & configuration (e.g., Tathawade 3 BHK, Baner Emerald)..."
                  className="sm:col-span-2 px-4 py-3.5 bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/55 outline-none focus:border-[#bd9c77]"
                />
                {errorMsg && (
                  <p className="sm:col-span-2 text-xs text-red-200 bg-red-950/60 border border-red-400/40 px-3 py-2">
                    {errorMsg}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="sm:col-span-2 py-4 bg-[#bd9c77] hover:bg-[#d89875] disabled:opacity-60 text-[#071b33] text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Request Priority Dossier'}
                </button>
              </form>
            ) : (
              <div className="p-8 bg-white/10 border border-[#bd9c77] text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#bd9c77] mx-auto" />
                <h3 className="text-xl font-bold uppercase">Request Registered</h3>
                <p className="text-sm text-white/80">
                  Our Nyati Group relationship director will contact you shortly.
                </p>
                <a
                  href={`mailto:propsmartrealty@gmail.com?subject=${encodeURIComponent(
                    `Nyati Pune Enquiry: ${name}`,
                  )}&body=${encodeURIComponent(
                    `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nMessage: ${message}`,
                  )}`}
                  className="inline-block px-4 py-2 bg-[#bd9c77] text-[#071b33] text-[11px] font-bold uppercase tracking-wider hover:bg-white transition-colors"
                >
                  Send Direct Copy to propsmartrealty@gmail.com
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
