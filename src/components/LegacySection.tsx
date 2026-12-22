import React from 'react';
import { LEGACY_METRICS } from '../data/projectData';
import { Award } from 'lucide-react';

const SIGNATURE_LANDMARKS = [
  { name: 'Nyati County', location: 'Undri, Pune', type: 'Integrated Township' },
  { name: 'Nyati Elysia', location: 'Kharadi, Pune', type: 'Luxury Residences' },
  { name: 'Nyati Emerald', location: 'Baner, Pune', type: 'High-Rise Living' },
  { name: 'The Corinthians Resort', location: 'South Pune', type: 'Hospitality & Club' },
];

export const LegacySection: React.FC = () => {
  return (
    <section id="legacy" className="py-24 sm:py-32 bg-[#0F131A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-[#C8A46B]" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C8A46B]">
              05 · The Nyati Group Pedigree
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F5F1EA] leading-[1.08] mb-5">
            Nearly Three Decades of <span className="italic text-[#E2C592]">Unbroken</span> Trust
          </h2>
          <p className="text-[#C9C2B6] text-base sm:text-lg font-light leading-relaxed">
            Founded in 1997 by Dr. Nitin Nyati, Nyati Group has shaped Pune’s skyline across
            residential townships, Grade-A IT parks, luxury hospitality, and EPC infrastructure —
            honored as <strong className="text-[#F5F1EA] font-normal">ET Legacy Brand in Real Estate Pune</strong>.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {LEGACY_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="p-6 sm:p-7 bg-[#131720] border border-[#C8A46B]/20 rounded-sm"
            >
              <span className="block font-serif text-4xl sm:text-5xl text-[#E2C592] font-medium mb-2">
                {metric.value}
              </span>
              <span className="block text-sm font-medium text-[#F5F1EA] mb-1">{metric.label}</span>
              <span className="block text-xs text-[#C9C2B6]/75 leading-relaxed">{metric.sub}</span>
            </div>
          ))}
        </div>

        {/* Delivered Landmarks Strip */}
        <div className="bg-[#0B0D11] border border-white/10 rounded-sm p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-5">
            <Award className="w-4 h-4 text-[#C8A46B]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C8A46B]">
              Signature Delivered Portfolio
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SIGNATURE_LANDMARKS.map((landmark) => (
              <div key={landmark.name} className="border-l-2 border-[#C8A46B]/50 pl-4 py-1">
                <span className="block font-serif text-xl text-[#F5F1EA]">{landmark.name}</span>
                <span className="block font-mono text-[11px] text-[#C9C2B6]/70">
                  {landmark.location} · {landmark.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
