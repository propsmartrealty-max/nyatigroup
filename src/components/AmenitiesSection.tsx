import React, { useState } from 'react';
import { AMENITIES, type AmenityItem } from '../data/projectData';
import { Waves, Building2, Dumbbell, Trees } from 'lucide-react';

const CATEGORIES: Array<'All' | AmenityItem['category']> = [
  'All',
  'Wellness & Water',
  'Social & Clubhouse',
  'Sports & Active',
  'Nature & Serenity',
];

const CATEGORY_ICON: Record<AmenityItem['category'], React.ReactNode> = {
  'Wellness & Water': <Waves className="w-4 h-4 text-[#004b85]" />,
  'Social & Clubhouse': <Building2 className="w-4 h-4 text-[#004b85]" />,
  'Sports & Active': <Dumbbell className="w-4 h-4 text-[#004b85]" />,
  'Nature & Serenity': <Trees className="w-4 h-4 text-[#004b85]" />,
};

export const AmenitiesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | AmenityItem['category']>('All');

  const filtered =
    activeCategory === 'All'
      ? AMENITIES
      : AMENITIES.filter((item) => item.category === activeCategory);

  return (
    <section id="amenities" className="py-20 sm:py-24 bg-[#f3f4f7]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#bd9c77] mb-2">
              2,00,000+ Sq. Ft. Landscaped Podium
            </span>
            <h2 className="sec--main-title text-3xl sm:text-[2.6rem] text-[#004b85]">
              SKY PODIUM &amp; CLUBHOUSE
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.12em] font-semibold border transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#004b85] text-white border-[#004b85]'
                    : 'bg-white text-[#242424] border-[#bd9c77]/40 hover:border-[#004b85]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6 mb-10">
          <div className="md:col-span-7 relative group overflow-hidden">
            <img
              src="/images/podium-amenities.jpg"
              alt="Elevated sky podium with infinity pool"
              className="w-full h-72 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#bd9c77] font-semibold">
                Artist Impression*
              </span>
              <h3 className="text-2xl font-semibold uppercase mt-1">
                Infinity Pool &amp; Botanical Sky Podium
              </h3>
            </div>
          </div>

          <div className="md:col-span-5 relative group overflow-hidden">
            <img
              src="/images/clubhouse-lounge.jpg"
              alt="Double-height clubhouse lobby and co-working lounge"
              className="w-full h-72 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#bd9c77] font-semibold">
                Artist Impression*
              </span>
              <h3 className="text-2xl font-semibold uppercase mt-1">
                Co-Working Pavilion &amp; Clubhouse
              </h3>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="p-6 bg-white border-b-2 border-[#bd9c77] shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 bg-[#f3f4f7] flex items-center justify-center">
                    {CATEGORY_ICON[item.category]}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#004b85] bg-[#f3f4f7] px-2.5 py-1">
                    {item.areaOrSpec}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-[#004b85] mb-2 leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#585858] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
