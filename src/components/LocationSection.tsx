import React, { useState } from 'react';
import { CONNECTIVITY_NODES, type ConnectivityNode } from '../data/projectData';
import { MapPin, Navigation } from 'lucide-react';

const LOC_CATEGORIES: Array<'All' | ConnectivityNode['category']> = [
  'All',
  'IT & Business',
  'Transit & Highways',
  'Education',
  'Healthcare & Retail',
];

export const LocationSection: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ConnectivityNode['category']>('All');

  const nodes =
    filter === 'All'
      ? CONNECTIVITY_NODES
      : CONNECTIVITY_NODES.filter((n) => n.category === filter);

  return (
    <section id="location" className="py-20 sm:py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative bg-[#004b85] text-white p-8 flex flex-col items-center justify-center aspect-square max-w-md mx-auto overflow-hidden shadow-lg">
              <div className="absolute inset-8 rounded-full border border-white/15" />
              <div className="absolute inset-20 rounded-full border border-[#bd9c77]/50 border-dashed" />
              <div className="absolute inset-32 rounded-full border border-white/25" />

              <div className="relative z-10 text-center">
                <div className="w-12 h-12 rounded-full bg-[#bd9c77] text-[#131313] flex items-center justify-center mx-auto mb-3">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="block text-xl font-bold uppercase tracking-wider">NYATI EQI</span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#bd9c77]">
                  Tathawade, Pune
                </span>
              </div>

              <span className="absolute top-6 left-1/2 -translate-x-1/2 font-mono text-[10px] bg-white text-[#004b85] font-semibold px-2.5 py-1">
                3 MIN · Aundh–Ravet BRTS
              </span>
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] bg-white text-[#004b85] font-semibold px-2.5 py-1">
                8 MIN · Hinjawadi IT Park
              </span>
              <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-[10px] bg-[#bd9c77] text-[#131313] font-semibold px-2 py-1">
                4 MIN · NH-48
              </span>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[10px] bg-[#bd9c77] text-[#131313] font-semibold px-2 py-1">
                10 MIN · Wakad Mall
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#bd9c77] mb-2">
                Strategic West Pune Corridor
              </span>
              <h2 className="sec--main-title text-3xl sm:text-[2.6rem] text-[#004b85]">
                TATHAWADE CONNECTIVITY
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {LOC_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.12em] font-semibold border transition-colors cursor-pointer ${
                    filter === cat
                      ? 'bg-[#004b85] text-white border-[#004b85]'
                      : 'bg-[#f3f4f7] text-[#242424] border-[#bd9c77]/40 hover:border-[#004b85]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {nodes.map((node) => (
                <div key={node.id} className="p-5 bg-[#f3f4f7] border-l-2 border-[#bd9c77]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#886744] font-semibold">
                      {node.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#004b85] font-bold">
                      <Navigation className="w-3 h-3" /> {node.driveTime}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#004b85] mb-1">{node.name}</h3>
                  <p className="text-xs text-[#585858] leading-relaxed">{node.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
