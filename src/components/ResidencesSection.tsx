import React, { useState } from 'react';
import { RESIDENCES, type ResidenceConfig } from '../data/projectData';
import { ArrowUpRight, Check, Compass, Layers, Maximize2 } from 'lucide-react';

interface ResidencesSectionProps {
  onOpenConcierge: (intent?: string, bhk?: string) => void;
}

const ArchitecturalBlueprint: React.FC<{ config: ResidenceConfig }> = ({ config }) => {
  return (
    <div className="relative bg-[#004b85] text-white p-5 sm:p-7 overflow-hidden shadow-md">
      <div className="flex items-center justify-between border-b border-white/20 pb-3 mb-5">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#bd9c77]">
            Schematic Architectural Plan
          </span>
          <h4 className="text-xl font-semibold uppercase tracking-wide text-white mt-0.5">
            {config.bhk} · {config.tier} Series
          </h4>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-white/85">
          <Compass className="w-4 h-4 text-[#bd9c77]" />
          <span>NORTH ↑</span>
        </div>
      </div>

      <svg
        viewBox="0 0 520 340"
        className="w-full h-auto"
        role="img"
        aria-label={`Architectural schematic for ${config.bhk} ${config.tier}`}
      >
        <defs>
          <pattern id="bpGridLight" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="520" height="340" fill="url(#bpGridLight)" />

        <rect
          x="24"
          y="24"
          width="472"
          height="292"
          fill="rgba(0,40,102,0.55)"
          stroke="#bd9c77"
          strokeWidth="2"
        />

        <rect
          x="32"
          y="32"
          width="210"
          height="175"
          fill="rgba(255,255,255,0.06)"
          stroke="#ffffff"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <text x="137" y="108" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="Montserrat">
          LIVING &amp; DINING
        </text>
        <text x="137" y="126" textAnchor="middle" fill="#bd9c77" fontSize="10" fontFamily="JetBrains Mono">
          {config.rooms.living}
        </text>

        <rect
          x="32"
          y="213"
          width="210"
          height="95"
          fill="rgba(189,156,119,0.18)"
          stroke="#bd9c77"
          strokeDasharray="4 3"
          strokeWidth="1"
        />
        <text x="137" y="256" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="Montserrat">
          PRIVATE SUNSET DECK
        </text>
        <text x="137" y="274" textAnchor="middle" fill="#bd9c77" fontSize="10" fontFamily="JetBrains Mono">
          {config.rooms.deck}
        </text>

        <rect
          x="248"
          y="32"
          width="115"
          height="110"
          fill="rgba(255,255,255,0.04)"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <text x="305" y="82" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="Montserrat">
          KITCHEN &amp; DRY
        </text>
        <text x="305" y="98" textAnchor="middle" fill="#e5e7eb" fontSize="9.5" fontFamily="JetBrains Mono">
          {config.rooms.kitchen}
        </text>

        <rect
          x="369"
          y="32"
          width="119"
          height="140"
          fill="rgba(255,255,255,0.06)"
          stroke="#bd9c77"
          strokeWidth="1"
        />
        <text x="428" y="96" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="Montserrat">
          MASTER SUITE
        </text>
        <text x="428" y="112" textAnchor="middle" fill="#bd9c77" fontSize="9.5" fontFamily="JetBrains Mono">
          {config.rooms.master}
        </text>

        <rect
          x="248"
          y="148"
          width="115"
          height="160"
          fill="rgba(255,255,255,0.04)"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <text x="305" y="222" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="Montserrat">
          BEDROOM 02
        </text>
        <text x="305" y="238" textAnchor="middle" fill="#e5e7eb" fontSize="9.5" fontFamily="JetBrains Mono">
          {config.rooms.bed2}
        </text>

        <rect
          x="369"
          y="178"
          width="119"
          height="130"
          fill="rgba(255,255,255,0.04)"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <text x="428" y="232" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="Montserrat">
          {config.rooms.bed4
            ? 'BED 03 & BED 04 WING'
            : config.rooms.bed3
            ? config.bhk === '3.5 BHK'
              ? 'BED 03 + STUDY'
              : 'BEDROOM 03'
            : 'FOYER & BATH SUITE'}
        </text>
        <text x="428" y="249" textAnchor="middle" fill="#e5e7eb" fontSize="9.5" fontFamily="JetBrains Mono">
          {config.rooms.bed3 ?? 'EN-SUITE'}
        </text>
      </svg>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-white/75">
        <span>*Indicative architectural schematic. Official RERA floor plans issued in dossier.</span>
        <span className="text-[#bd9c77]">{config.towers}</span>
      </div>
    </div>
  );
};

export const ResidencesSection: React.FC<ResidencesSectionProps> = ({ onOpenConcierge }) => {
  const [selectedId, setSelectedId] = useState<string>(RESIDENCES[1].id);
  const active = RESIDENCES.find((r) => r.id === selectedId) ?? RESIDENCES[0];

  return (
    <section id="residences" className="py-20 sm:py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#bd9c77] mb-2">
              Configurations &amp; Floor Plans
            </span>
            <h2 className="sec--main-title text-3xl sm:text-[2.6rem] text-[#004b85]">
              CURATED RESIDENCES
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {RESIDENCES.map((res) => (
              <button
                key={res.id}
                onClick={() => setSelectedId(res.id)}
                className={`px-5 py-3 border text-left transition-all cursor-pointer ${
                  res.id === active.id
                    ? 'bg-[#004b85] text-white border-[#004b85]'
                    : 'bg-[#f3f4f7] text-[#242424] border-[#bd9c77]/40 hover:border-[#004b85]'
                }`}
              >
                <span className="block text-base font-bold leading-none">{res.bhk}</span>
                <span
                  className={`block text-[10px] uppercase tracking-[0.14em] mt-1 ${
                    res.id === active.id ? 'text-[#bd9c77]' : 'text-[#585858]'
                  }`}
                >
                  {res.tier}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-[#f3f4f7] border-t-2 border-[#bd9c77] p-7 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#bd9c77]">
                  {active.tier} Collection
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#004b85] uppercase mt-1">
                  {active.bhk} Residence
                </h3>
              </div>
              <span className="px-3 py-1 bg-white border border-[#bd9c77] text-[#004b85] font-mono text-[11px]">
                {active.towers}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 bg-white border border-black/5">
                <span className="flex items-center gap-1 font-mono text-[10px] uppercase text-[#585858]">
                  <Maximize2 className="w-3 h-3 text-[#004b85]" /> Carpet
                </span>
                <span className="block text-base font-bold text-[#004b85] mt-1">
                  {active.carpetArea}
                </span>
              </div>
              <div className="p-3.5 bg-white border border-black/5">
                <span className="flex items-center gap-1 font-mono text-[10px] uppercase text-[#585858]">
                  <Layers className="w-3 h-3 text-[#004b85]" /> Deck
                </span>
                <span className="block text-base font-bold text-[#004b85] mt-1">
                  {active.balconyArea}
                </span>
              </div>
              <div className="p-3.5 bg-white border border-black/5">
                <span className="block font-mono text-[10px] uppercase text-[#585858]">Usable</span>
                <span className="block text-base font-bold text-[#886744] mt-1">
                  {active.totalUsable}
                </span>
              </div>
            </div>

            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#585858] mb-1">
                Orientation &amp; Vastu
              </span>
              <p className="text-sm font-medium text-[#242424]">{active.facing}</p>
            </div>

            <ul className="space-y-2.5 pt-1">
              {active.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#3f3f3f]">
                  <Check className="w-4 h-4 text-[#004b85] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#585858]">
                  Investment
                </span>
                <span className="text-base font-semibold text-[#004b85]">{active.priceLabel}</span>
              </div>
              <button
                onClick={() =>
                  onOpenConcierge(`${active.bhk} (${active.tier}) Cost Sheet & Plan`, active.bhk)
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#004b85] hover:bg-[#bd9c77] text-white hover:text-[#131313] text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
              >
                <span>Get Cost Sheet</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ArchitecturalBlueprint config={active} />
          </div>
        </div>
      </div>
    </section>
  );
};
