import React, { useState } from 'react';
import { PROJECTS, type ProjectSector } from '../data/portfolioData';
import { ArrowUpRight, MapPin } from 'lucide-react';

interface PortfolioShowcaseSectionProps {
  onNavigate: (path: string) => void;
}

const SECTORS: Array<'All' | ProjectSector> = ['All', 'Residential', 'Commercial'];

export const PortfolioShowcaseSection: React.FC<PortfolioShowcaseSectionProps> = ({
  onNavigate,
}) => {
  const [sector, setSector] = useState<'All' | ProjectSector>('All');

  const items =
    sector === 'All' ? PROJECTS.slice(0, 6) : PROJECTS.filter((p) => p.sector === sector).slice(0, 6);

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-[#0F131A] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-[#C8A46B]" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C8A46B]">
                Nyati Group Portfolio · 16+ Landmarks
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F5F1EA] leading-[1.08]">
              Dedicated Landmarks Across <span className="italic text-[#E2C592]">Pune</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SECTORS.map((s) => (
              <button
                key={s}
                onClick={() => setSector(s)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] rounded-sm border transition-all cursor-pointer ${
                  sector === s
                    ? 'bg-[#C8A46B] text-[#0B0D11] border-[#C8A46B] font-semibold'
                    : 'bg-[#131720] text-[#C9C2B6] border-white/10 hover:border-[#C8A46B]/50'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Project Entity Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((project) => {
            const href = `/projects/${project.slug}/`;
            return (
              <a
                key={project.slug}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(href);
                }}
                className="group bg-[#131720] border border-white/10 hover:border-[#C8A46B]/50 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={project.heroImage}
                      alt={`${project.name} in ${project.locality}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131720] via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-[#0B0D11]/85 border border-[#C8A46B]/40 text-[#E2C592] font-mono text-[10px] uppercase tracking-[0.16em] rounded-sm">
                        {project.status}
                      </span>
                      <span className="px-2.5 py-1 bg-[#0B0D11]/85 border border-white/15 text-[#F5F1EA] font-mono text-[10px] uppercase tracking-[0.16em] rounded-sm">
                        {project.sector}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#C8A46B] mb-2">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{project.locality}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#F5F1EA] group-hover:text-[#E2C592] transition-colors mb-2">
                      {project.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#C9C2B6]/85 line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#C9C2B6]">{project.configurations}</span>
                  <span className="inline-flex items-center gap-1 text-[#E2C592] group-hover:translate-x-0.5 transition-transform">
                    View Entity <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href="/projects/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects/');
            }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#C8A46B]/45 hover:bg-[#C8A46B] text-[#E2C592] hover:text-[#0B0D11] text-xs uppercase tracking-[0.18em] font-semibold rounded-sm transition-all"
          >
            <span>Explore All {PROJECTS.length} Project Entities</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
