import React from 'react';
import { ArrowDownRight, Compass, Download, Sparkles } from 'lucide-react';
import { PROJECT_META } from '../data/projectData';

interface HeroSectionProps {
  onOpenConcierge: (intent?: string) => void;
}

const HERO_STATS = [
  { label: 'Land Parcel', value: '6.4 Acres' },
  { label: 'Skyline', value: '7 Iconic Towers' },
  { label: 'Elevated Greens', value: '2 Lakh+ Sq. Ft. Podium' },
  { label: 'Residences', value: '2, 3, 3.5 & 4 BHK' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenConcierge }) => {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden pt-28 pb-10 sm:pb-14"
    >
      {/* Background Twilight Architecture */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-architecture.jpg"
          alt="Nyati Codename EQI Tathawade seven luxury residential towers at twilight"
          className="w-full h-full object-cover object-center animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-[#0B0D11]/55 to-[#0B0D11]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D11]/90 via-[#0B0D11]/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8">
        <div className="max-w-3xl animate-fade-in-up">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full border border-[#C8A46B]/35 bg-[#0B0D11]/70 backdrop-blur-md mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A46B]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E2C592]">
              {PROJECT_META.status}
            </span>
          </div>

          {/* Display Title */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-medium leading-[1.02] tracking-[-0.015em] text-[#F5F1EA] mb-6">
            Where West Pune’s <br />
            <span className="italic font-normal text-[#E2C592]">Skyline</span> Finds Its Poise.
          </h1>

          <p className="text-base sm:text-lg text-[#C9C2B6] max-w-2xl leading-relaxed font-light mb-9">
            Introducing <strong className="text-[#F5F1EA] font-medium">Nyati Codename EQI</strong> in
            Tathawade — seven sculptural high-rise towers anchored by a 2 lakh+ sq. ft. vehicle-free
            sky podium, crafted by Pune’s most trusted 29-year architectural legacy.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-14">
            <button
              onClick={() => onOpenConcierge('Download Priority Brochure & Cost Sheet')}
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#C8A46B] hover:bg-[#E2C592] text-[#0B0D11] text-xs uppercase tracking-[0.18em] font-semibold rounded-sm transition-all duration-300 shadow-[0_10px_30px_rgba(200,164,107,0.25)] cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Request Priority Dossier</span>
            </button>

            <a
              href="#residences"
              className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#F5F1EA]/25 hover:border-[#C8A46B] bg-[#0B0D11]/55 backdrop-blur-md text-[#F5F1EA] hover:text-[#E2C592] text-xs uppercase tracking-[0.18em] font-medium rounded-sm transition-all duration-300"
            >
              <span>Explore Floor Plans</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Architectural Spec Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-[#C8A46B]/20 border border-[#C8A46B]/20 rounded-sm overflow-hidden backdrop-blur-md">
          {HERO_STATS.map((item) => (
            <div key={item.label} className="bg-[#0B0D11]/85 px-5 py-4 sm:py-5">
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9C2B6]/70 mb-1">
                {item.label}
              </span>
              <span className="block font-serif text-xl sm:text-2xl text-[#F5F1EA] font-medium">
                {item.value}
              </span>
            </div>
          ))}
          <div className="col-span-2 lg:col-span-1 bg-[#131720]/90 px-5 py-4 sm:py-5 flex items-center justify-between">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A46B] mb-1">
                Site Coordinates
              </span>
              <span className="block font-mono text-xs text-[#F5F1EA]">{PROJECT_META.coordinates}</span>
            </div>
            <Compass className="w-5 h-5 text-[#C8A46B]/70 shrink-0" />
          </div>
        </div>
      </div>
    </section>
  );
};
