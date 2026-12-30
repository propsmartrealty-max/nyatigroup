import React, { useEffect, useState } from 'react';
import { PROJECTS, type ProjectEntity, type ProjectSector } from '../data/portfolioData';
import { MICRO_MARKET_PAGES } from '../seo/entitySchema';
import { ArrowUpRight, MapPin } from 'lucide-react';

interface PortfolioHubPageProps {
  onNavigate: (path: string) => void;
  initialZone?: ProjectEntity['zone'];
  initialSector?: ProjectSector;
  initialStatus?: ProjectEntity['status'];
  bhkFilter?: '2' | '3' | '4' | '5.5' | 'Office';
  localityFilter?: string;
  statusFilter?: 'OngoingOrLaunch' | 'Completed';
  customHeading?: string;
  customDescription?: string;
  luxuryOnly?: boolean;
}

const SECTORS: Array<'All' | ProjectSector> = ['All', 'Residential', 'Commercial'];
const ZONES: Array<'All' | ProjectEntity['zone']> = [
  'All',
  'West Pune',
  'East Pune',
  'South Pune',
  'Central Pune',
];

const LUXURY_SLUGS = new Set([
  'nyati-evania-sadashiv-peth',
  'nyati-evoque-kalyani-nagar',
  'nyati-emblem-sahakar-nagar',
  'nyati-elenor-lulla-nagar',
]);

export const PortfolioHubPage: React.FC<PortfolioHubPageProps> = ({
  onNavigate,
  initialZone,
  initialSector,
  initialStatus,
  bhkFilter,
  localityFilter,
  statusFilter,
  customHeading,
  customDescription,
  luxuryOnly,
}) => {
  const [sector, setSector] = useState<'All' | ProjectSector>(initialSector ?? 'All');
  const [zone, setZone] = useState<'All' | ProjectEntity['zone']>(initialZone ?? 'All');
  const [searchQ, setSearchQ] = useState<string>('');

  useEffect(() => {
    setZone(initialZone ?? 'All');
    setSector(initialSector ?? 'All');
    if (typeof window !== 'undefined') {
      const q = new URLSearchParams(window.location.search).get('q') ?? '';
      setSearchQ(q.trim().toLowerCase());
    }
  }, [initialZone, initialSector]);

  const filtered = PROJECTS.filter(
    (p) =>
      (!luxuryOnly || LUXURY_SLUGS.has(p.slug)) &&
      (!initialStatus || p.status === initialStatus) &&
      (!statusFilter ||
        (statusFilter === 'Completed' ? p.status === 'Completed' : p.status !== 'Completed')) &&
      (!localityFilter || p.locality.toLowerCase().includes(localityFilter.toLowerCase())) &&
      (!bhkFilter || p.configurations.includes(bhkFilter)) &&
      (!searchQ ||
        `${p.name} ${p.locality} ${p.zone} ${p.configurations} ${p.summary}`
          .toLowerCase()
          .includes(searchQ)) &&
      (sector === 'All' || p.sector === sector) &&
      (zone === 'All' || p.zone === zone),
  );

  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#585858] mb-6 flex gap-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#004b85]"
          >
            Home
          </a>
          <span>/</span>
          <span className="text-[#004b85] font-semibold">Projects Portfolio</span>
        </nav>

        <div className="max-w-3xl mb-12">
          <span className="block text-xs font-bold uppercase tracking-[0.22em] text-[#bd9c77] mb-2">
            Nyati Group · Complete Entity Directory
          </span>
          <h1 className="sec--main-title text-4xl sm:text-5xl text-[#004b85] mb-4">
            {customHeading ?? 'ALL NYATI GROUP PROJECTS'}
          </h1>
          <p className="text-[#585858] text-sm sm:text-base leading-relaxed">
            {customDescription ??
              'Explore Nyati Group’s complete real estate portfolio across Pune — from our flagship Tathawade new launch to ongoing luxury enclaves, delivered townships, and Grade-A IT parks.'}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-10 border-b border-black/10">
          <div className="flex flex-wrap gap-2">
            {SECTORS.map((s) => (
              <button
                key={s}
                onClick={() => setSector(s)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.12em] font-semibold border transition-all cursor-pointer ${
                  sector === s
                    ? 'bg-[#004b85] text-white border-[#004b85]'
                    : 'bg-[#f3f4f7] text-[#242424] border-[#bd9c77]/40 hover:border-[#004b85]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {ZONES.map((z) => (
              <button
                key={z}
                onClick={() => setZone(z)}
                className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.12em] font-semibold border transition-all cursor-pointer ${
                  zone === z
                    ? 'bg-[#bd9c77] text-[#131313] border-[#bd9c77]'
                    : 'bg-white text-[#585858] border-black/15 hover:border-[#004b85]'
                }`}
              >
                {z}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => {
            const href = `/projects/${project.slug}/`;
            return (
              <article
                key={project.slug}
                className="group bg-[#f3f4f7] border-b-2 border-[#bd9c77] overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-xl"
              >
                <a
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(href);
                  }}
                  className="block"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.heroImage}
                      alt={`${project.name} — ${project.locality}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 text-white text-[11px] font-semibold uppercase tracking-[0.14em]">
                      <MapPin className="w-3.5 h-3.5 text-[#bd9c77]" />
                      <span>{project.locality}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#886744] mb-1">
                      {project.sector} · {project.zone}
                    </span>
                    <h2 className="text-xl font-semibold text-[#004b85] group-hover:text-[#886744] uppercase transition-colors mb-2">
                      {project.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#585858] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </a>

                <div className="px-6 py-4 bg-white border-t border-black/5 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#242424]">{project.configurations}</span>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(href);
                    }}
                    className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[#004b85] hover:text-[#886744]"
                  >
                    Explore <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Crawlable Pune Micro-Market & Locality Directory */}
        <section className="mt-16 pt-10 border-t border-black/10">
          <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#6b4f31] mb-2">
            Explore Nyati Group Across Every Pune Micro-Market
          </span>
          <h2 className="text-xl sm:text-2xl font-bold uppercase text-[#004b85] mb-5">
            Pune Locality, BHK &amp; Possession Hubs
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {MICRO_MARKET_PAGES.map((m) => {
              const href = `/pune/${m.slug}/`;
              return (
                <a
                  key={m.slug}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(href);
                  }}
                  className="px-3.5 py-2 text-xs font-semibold bg-[#f3f4f7] text-[#004b85] border border-[#bd9c77]/35 hover:bg-[#004b85] hover:text-white transition-colors"
                >
                  {m.h1.split('—')[0].trim()}
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
