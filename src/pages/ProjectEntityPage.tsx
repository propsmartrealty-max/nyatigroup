import React from 'react';
import { PROJECTS, type ProjectEntity } from '../data/portfolioData';
import { GUIDE_ARTICLES } from '../data/guidesData';
import { getProjectAssessment } from '../seo/entitySchema';
import { ResidencesSection } from '../components/ResidencesSection';
import { AmenitiesSection } from '../components/AmenitiesSection';
import { LocationSection } from '../components/LocationSection';
import { ProjectMediaSuite } from '../components/ProjectMediaSuite';
import {
  ArrowUpRight,
  Check,
  Compass,
  MapPin,
  Navigation,
  ShieldCheck,
} from 'lucide-react';

interface ProjectEntityPageProps {
  project: ProjectEntity;
  onNavigate: (path: string) => void;
  onOpenConcierge: (intent?: string, bhk?: string) => void;
}

const LUXURY_SLUGS = new Set([
  'nyati-evania-sadashiv-peth',
  'nyati-evoque-kalyani-nagar',
  'nyati-emblem-sahakar-nagar',
  'nyati-elenor-lulla-nagar',
]);

export const ProjectEntityPage: React.FC<ProjectEntityPageProps> = ({
  project,
  onNavigate,
  onOpenConcierge,
}) => {
  const isTathawadeFlagship = project.slug === 'nyati-codename-eqi-tathawade';
  const isLuxuryEdition = LUXURY_SLUGS.has(project.slug);
  const assessment = getProjectAssessment(project);
  const related = PROJECTS.filter((p) => p.slug !== project.slug && p.sector === project.sector).slice(
    0,
    3,
  );

  return (
    <article className={isLuxuryEdition ? 'bg-[#131313] text-white min-h-screen' : 'bg-white text-[#242424] min-h-screen'}>
      {/* Dedicated Project Hero */}
      <section className="relative pt-28 pb-16 sm:pb-24 overflow-hidden bg-[#131313] text-white">
        <div className="absolute inset-0 z-0">
          <img
            src={project.heroImage}
            alt={`${project.name} in ${project.locality}`}
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/70" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-10">
          {/* Semantic Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-white/75 mb-8 flex flex-wrap items-center gap-2"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-[#bd9c77]"
            >
              Home
            </a>
            <span>/</span>
            <a
              href="/projects/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects/');
              }}
              className="hover:text-[#bd9c77]"
            >
              Projects
            </a>
            <span>/</span>
            <span className="text-[#bd9c77] font-semibold">{project.name}</span>
          </nav>

          <div className="max-w-3xl">
            <span className="block text-xs font-bold uppercase tracking-[0.22em] text-[#d89875] mb-3">
              {project.sector} · {project.status} · {project.zone}
            </span>

            <h1
              className={`text-4xl sm:text-6xl leading-[1.06] mb-3 uppercase ${
                isLuxuryEdition ? 'font-serif text-[#d89875]' : 'font-semibold text-white'
              }`}
            >
              {project.name}
            </h1>
            <p className="text-lg sm:text-xl text-[#f0e8e0] mb-4 font-light">{project.tagline}</p>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-6">
              {project.summary}
            </p>

            {project.reraNumbers && project.reraNumbers.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-7">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#bd9c77] mr-1">
                  <ShieldCheck className="w-4 h-4" /> MahaRERA:
                </span>
                {project.reraNumbers.map((num) => (
                  <span
                    key={num}
                    className="px-2.5 py-1 bg-white/10 border border-[#bd9c77]/40 font-mono text-[11px] text-white"
                  >
                    {num}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onOpenConcierge(`${project.name} — Brochure & Cost Sheet`)}
                className="luxury-btn gap-2"
              >
                <span>Request {project.name} Dossier</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="/projects/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects/');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/40 hover:border-[#bd9c77] text-xs uppercase tracking-[0.16em] text-white transition-colors"
              >
                <span>All Nyati Projects</span>
              </a>
            </div>
          </div>

          {/* Entity Spec Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-white/15 border border-white/15 mt-12">
            <div className="bg-black/75 p-5">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#bd9c77] mb-1">
                Site Address
              </span>
              <address className="not-italic flex items-center gap-1.5 text-sm sm:text-base font-semibold text-white">
                <MapPin className="w-4 h-4 text-[#bd9c77] shrink-0" />
                {project.siteAddress ?? project.locality}
              </address>
            </div>
            <div className="bg-black/75 p-5">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#bd9c77] mb-1">
                Configurations
              </span>
              <span className="block text-sm sm:text-base font-semibold text-white">
                {project.configurations}
              </span>
            </div>
            <div className="bg-black/75 p-5">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#bd9c77] mb-1">
                Area / Scale
              </span>
              <span className="block text-sm sm:text-base font-semibold text-white">
                {project.carpetRange}
              </span>
            </div>
            <div className="bg-black/75 p-5">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#bd9c77] mb-1">
                Timeline
              </span>
              <span className="block text-sm sm:text-base font-semibold text-[#d89875]">
                {project.possessionOrYear}
              </span>
            </div>
            <div className="col-span-2 lg:col-span-1 bg-[#004b85]/90 p-5 flex items-center justify-between">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#bd9c77] mb-1">
                  Geo Coordinates
                </span>
                <span className="font-mono text-xs text-white">
                  {project.coordinates.lat.toFixed(4)}° N, {project.coordinates.lng.toFixed(4)}° E
                </span>
              </div>
              <Compass className="w-5 h-5 text-[#bd9c77]" />
            </div>
          </div>

          {/* Top-Relevance Quick-Jump Bar */}
          <div className="flex flex-wrap gap-2 mt-6">
            {isTathawadeFlagship ? (
              <>
                <a href="#residences" className="px-3.5 py-1.5 bg-white/10 hover:bg-[#bd9c77] text-white hover:text-[#131313] text-[11px] font-semibold uppercase tracking-wider border border-white/20 transition-colors">
                  2, 3, 3.5 &amp; 4 BHK Floor Plans
                </a>
                <a href="#amenities" className="px-3.5 py-1.5 bg-white/10 hover:bg-[#bd9c77] text-white hover:text-[#131313] text-[11px] font-semibold uppercase tracking-wider border border-white/20 transition-colors">
                  2L+ Sq. Ft. Sky Podium
                </a>
                <a href="#location" className="px-3.5 py-1.5 bg-white/10 hover:bg-[#bd9c77] text-white hover:text-[#131313] text-[11px] font-semibold uppercase tracking-wider border border-white/20 transition-colors">
                  Tathawade Connectivity
                </a>
              </>
            ) : (
              <>
                <a href="#media-suite" className="px-3.5 py-1.5 bg-white/10 hover:bg-[#bd9c77] text-white hover:text-[#131313] text-[11px] font-semibold uppercase tracking-wider border border-white/20 transition-colors">
                  Unit Plans &amp; Master Layout
                </a>
                <a href="#project-highlights" className="px-3.5 py-1.5 bg-white/10 hover:bg-[#bd9c77] text-white hover:text-[#131313] text-[11px] font-semibold uppercase tracking-wider border border-white/20 transition-colors">
                  Highlights &amp; Connectivity
                </a>
              </>
            )}
            <a href="#project-faqs" className="px-3.5 py-1.5 bg-white/10 hover:bg-[#bd9c77] text-white hover:text-[#131313] text-[11px] font-semibold uppercase tracking-wider border border-white/20 transition-colors">
              Project FAQs
            </a>
          </div>
        </div>
      </section>

      {/* Flagship Tathawade Interactive Experience OR Standard Project Entity Details */}
      {isTathawadeFlagship ? (
        <>
          <ResidencesSection onOpenConcierge={onOpenConcierge} />
          <AmenitiesSection />
          <LocationSection />
        </>
      ) : (
        <section id="project-highlights" className="py-16 sm:py-24 max-w-[1400px] mx-auto px-5 sm:px-10">
          <div className="grid lg:grid-cols-12 gap-8">
            <div
              className={`lg:col-span-6 p-8 border-t-2 border-[#bd9c77] ${
                isLuxuryEdition ? 'bg-[#1b1b1b]' : 'bg-[#f3f4f7]'
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#bd9c77]">
                Architectural Highlights
              </span>
              <h2
                className={`text-2xl sm:text-3xl font-semibold uppercase mt-1 mb-6 ${
                  isLuxuryEdition ? 'text-[#d89875] font-serif' : 'text-[#004b85]'
                }`}
              >
                Defining Features of {project.name}
              </h2>
              <ul className="space-y-3.5">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className={`flex items-start gap-3 text-sm ${
                      isLuxuryEdition ? 'text-[#f0e8e0]' : 'text-[#3f3f3f]'
                    }`}
                  >
                    <Check
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isLuxuryEdition ? 'text-[#d89875]' : 'text-[#004b85]'
                      }`}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`lg:col-span-6 p-8 border-t-2 border-[#bd9c77] ${
                isLuxuryEdition ? 'bg-[#1b1b1b]' : 'bg-[#f3f4f7]'
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#bd9c77]">
                Lifestyle &amp; Infrastructure
              </span>
              <h2
                className={`text-2xl sm:text-3xl font-semibold uppercase mt-1 mb-6 ${
                  isLuxuryEdition ? 'text-[#d89875] font-serif' : 'text-[#004b85]'
                }`}
              >
                Curated Amenities &amp; Connectivity
              </h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.amenities.map((a) => (
                  <span
                    key={a}
                    className={`px-3 py-1.5 text-xs border ${
                      isLuxuryEdition
                        ? 'bg-[#131313] border-[#d89875]/35 text-[#f0e8e0]'
                        : 'bg-white border-[#bd9c77]/40 text-[#004b85] font-medium'
                    }`}
                  >
                    {a}
                  </span>
                ))}
              </div>
              <div className="space-y-3 pt-4 border-t border-black/10">
                {project.connectivity.map((c) => (
                  <div key={c.place} className="flex items-center justify-between text-sm">
                    <span className={isLuxuryEdition ? 'text-white/85' : 'text-[#3f3f3f]'}>
                      {c.place}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-xs font-bold ${
                        isLuxuryEdition ? 'text-[#d89875]' : 'text-[#004b85]'
                      }`}
                    >
                      <Navigation className="w-3 h-3" /> {c.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Official Master Layout, Gallery & Floor Plans Suite */}
      {!isTathawadeFlagship && (
        <ProjectMediaSuite
          project={project}
          isLuxuryEdition={isLuxuryEdition}
          onOpenConcierge={onOpenConcierge}
        />
      )}

      {/* Entity Micro-Market & SEO Intelligence Guide */}
      <section
        className={`py-14 border-t ${
          isLuxuryEdition ? 'bg-[#141414] border-white/10' : 'bg-white border-black/5'
        }`}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-10 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#bd9c77]">
            {project.zone} Real Estate Guide · {project.locality}
          </span>
          <h2
            className={`text-2xl sm:text-3xl font-semibold uppercase ${
              isLuxuryEdition ? 'text-[#d89875] font-serif' : 'text-[#004b85]'
            }`}
          >
            Why Choose {project.name} in {project.locality}?
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${isLuxuryEdition ? 'text-white/80' : 'text-[#3f3f3f]'}`}>
            Developed by <strong>Nyati Group Pune</strong>, <strong>{project.name}</strong> is a{' '}
            {project.status.toLowerCase()} {project.sector.toLowerCase()} landmark in{' '}
            <strong>{project.locality}</strong> ({project.zone}), offering{' '}
            <strong>{project.configurations}</strong> across <strong>{project.landOrScale}</strong>{' '}
            with unit sizes spanning <strong>{project.carpetRange}</strong>. Strategically connected
            to {project.connectivity.map((c) => `${c.place} (${c.time})`).join(', ')}, the
            development combines architectural precision, Vastu-aligned layouts, and curated
            lifestyle amenities{project.reraNumbers?.length ? ` under MahaRERA registration (${project.reraNumbers.join(', ')})` : ''}.
          </p>
          {project.status === 'Completed' && (
            <p className="text-xs sm:text-sm text-[#585858] bg-[#f3f4f7] p-4 border-l-2 border-[#bd9c77]">
              <strong>Completed &amp; Occupied Community Note:</strong> {project.name} is a
              delivered development ({project.possessionOrYear}). Current availability is
              typically via <strong>resale or rental</strong> inventory rather than new developer
              launches.
            </p>
          )}
        </div>
      </section>

      {/* Entity FAQ Section (Mirrors JSON-LD FAQPage) */}
      <section
        id="project-faqs"
        className={`py-16 border-t ${
          isLuxuryEdition ? 'bg-[#1a1a1a] border-white/10' : 'bg-[#f3f4f7] border-black/5'
        }`}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#bd9c77]">
            Project Intelligence &amp; FAQs
          </span>
          <h2
            className={`text-2xl sm:text-3xl font-semibold uppercase mt-2 mb-8 ${
              isLuxuryEdition ? 'text-[#d89875] font-serif' : 'text-[#004b85]'
            }`}
          >
            Frequently Asked Questions — {project.name}
          </h2>
          <div className="space-y-4">
            {project.faqs.map((faq) => (
              <details
                key={faq.question}
                open
                className={`p-6 border-l-2 border-[#bd9c77] group ${
                  isLuxuryEdition ? 'bg-[#131313]' : 'bg-white shadow-sm'
                }`}
              >
                <summary
                  className={`text-base sm:text-lg font-semibold mb-2 cursor-pointer list-none ${
                    isLuxuryEdition ? 'text-[#d89875]' : 'text-[#004b85]'
                  }`}
                >
                  {faq.question}
                </summary>
                <p className={`text-sm leading-relaxed ${isLuxuryEdition ? 'text-white/80' : 'text-[#585858]'}`}>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related Entities */}
      <section className={`py-16 ${isLuxuryEdition ? 'bg-[#131313]' : 'bg-white'}`}>
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
          <h2
            className={`text-2xl sm:text-3xl font-semibold uppercase mb-8 ${
              isLuxuryEdition ? 'text-[#d89875] font-serif' : 'text-[#004b85]'
            }`}
          >
            More {project.sector} Landmarks by Nyati Group
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((item) => {
              const href = `/projects/${item.slug}/`;
              return (
                <a
                  key={item.slug}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(href);
                  }}
                  className={`p-6 border-b-2 border-[#bd9c77] transition-all group ${
                    isLuxuryEdition
                      ? 'bg-[#1b1b1b] hover:bg-[#222222]'
                      : 'bg-[#f3f4f7] hover:shadow-md'
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#bd9c77]">
                    {item.locality}
                  </span>
                  <h3
                    className={`text-xl font-semibold uppercase mt-1 mb-2 ${
                      isLuxuryEdition
                        ? 'text-white group-hover:text-[#d89875]'
                        : 'text-[#004b85] group-hover:text-[#886744]'
                    }`}
                  >
                    {item.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#886744]">
                    Explore Entity <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              );
            })}
          </div>

          {/* Editorial & Buyer Assessment (Matches Product aggregateRating & review Schema) */}
          <div
            id="editorial-assessment"
            className={`mt-10 p-6 sm:p-8 border-l-4 border-[#bd9c77] ${
              isLuxuryEdition ? 'bg-[#1b1b1b] text-white' : 'bg-[#f3f4f7] text-[#242424]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
              <div>
                <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#6b4f31]">
                  Editorial &amp; Architectural Assessment · {assessment.reviewerName}
                </span>
                <h3
                  className={`text-lg sm:text-xl font-bold uppercase mt-1 ${
                    isLuxuryEdition ? 'text-[#d89875]' : 'text-[#004b85]'
                  }`}
                >
                  {project.name} — {assessment.ratingValue} / 5.0 Rating ({assessment.reviewCount}{' '}
                  Evaluations)
                </h3>
              </div>
              <span className="px-3.5 py-1.5 bg-[#004b85] text-white text-xs font-mono font-bold">
                ★ {assessment.ratingValue} / 5
              </span>
            </div>
            <p className={`text-sm leading-relaxed mb-4 ${isLuxuryEdition ? 'text-white/85' : 'text-[#3f3f3f]'}`}>
              {assessment.reviewBody}
            </p>
            <ul className="grid sm:grid-cols-3 gap-2 text-xs">
              {assessment.positives.map((pos) => (
                <li
                  key={pos}
                  className={`flex items-center gap-2 px-3 py-2 border ${
                    isLuxuryEdition
                      ? 'bg-[#131313] border-white/10 text-white/90'
                      : 'bg-white border-[#bd9c77]/30 text-[#242424]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 text-[#004b85] shrink-0" />
                  <span>{pos}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Dedicated Pune Cost & Research Dossier Deep-Dive */}
          <div
            className={`mt-6 p-6 border ${
              isLuxuryEdition
                ? 'bg-[#1b1b1b] border-white/10 text-white'
                : 'bg-white border-[#bd9c77]/35 text-[#242424]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#6b4f31]">
                  Pune Buyer Cost &amp; Micro-Market Dossier
                </span>
                <p className={`text-xs sm:text-sm mt-1 ${isLuxuryEdition ? 'text-white/80' : 'text-[#585858]'}`}>
                  Maharashtra Stamp Duty: <strong>7%</strong> (<strong>6%</strong> women) + ₹30,000
                  registration · GST:{' '}
                  <strong>{project.status === 'Completed' ? '0% (OC-Ready)' : '5% (Active Phase)'}</strong>
                </p>
              </div>
              <a
                href={`/guides/${project.slug}-research-dossier/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/guides/${project.slug}-research-dossier/`);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#004b85] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#bd9c77] hover:text-[#131313] transition-colors"
              >
                <span>Read Full {project.name} Research Dossier</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Semantic Topic Cluster Links for Google Entity Graph */}
          <div
            className={`mt-10 p-6 border ${
              isLuxuryEdition
                ? 'bg-[#1b1b1b] border-white/10 text-white'
                : 'bg-[#f7f5f0] border-[#bd9c77]/35 text-[#242424]'
            }`}
          >
            <h3
              className={`text-sm font-bold uppercase tracking-wider mb-3 ${
                isLuxuryEdition ? 'text-[#d89875]' : 'text-[#004b85]'
              }`}
            >
              Explore {project.zone} &amp; Pune Research Guides
            </h3>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`/pune/${project.zone.toLowerCase().replace(/\s+/g, '-')}-projects/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/pune/${project.zone.toLowerCase().replace(/\s+/g, '-')}-projects/`);
                }}
                className="px-3.5 py-2 text-xs font-semibold bg-white text-[#004b85] border border-[#bd9c77]/40 hover:bg-[#004b85] hover:text-white transition-colors"
              >
                All {project.zone} Projects
              </a>
              {(['2', '3', '4'] as const)
                .filter((bhk) => project.configurations.includes(bhk))
                .map((bhk) => (
                  <a
                    key={bhk}
                    href={`/pune/${bhk}-bhk-flats-pune/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/pune/${bhk}-bhk-flats-pune/`);
                    }}
                    className="px-3.5 py-2 text-xs font-semibold bg-white text-[#004b85] border border-[#bd9c77]/40 hover:bg-[#004b85] hover:text-white transition-colors"
                  >
                    {bhk} BHK Flats in Pune
                  </a>
                ))}
              {GUIDE_ARTICLES.filter((g) => g.relatedProjects.includes(project.slug))
                .slice(0, 2)
                .map((g) => (
                  <a
                    key={g.slug}
                    href={`/guides/${g.slug}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/guides/${g.slug}/`);
                    }}
                    className="px-3.5 py-2 text-xs font-semibold bg-white text-[#004b85] border border-[#bd9c77]/40 hover:bg-[#004b85] hover:text-white transition-colors"
                  >
                    Guide: {g.title.split(':')[0]}
                  </a>
                ))}
              <a
                href="/calculators/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/calculators/');
                }}
                className="px-3.5 py-2 text-xs font-semibold bg-white text-[#004b85] border border-[#bd9c77]/40 hover:bg-[#004b85] hover:text-white transition-colors"
              >
                EMI &amp; Stamp Duty Calculator
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};
