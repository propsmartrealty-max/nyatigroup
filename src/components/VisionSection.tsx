import React from 'react';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';

export const VisionSection: React.FC = () => {
  return (
    <section id="vision" className="relative py-24 sm:py-32 bg-[#0B0D11] arch-grid-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-6 space-y-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#C8A46B]" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C8A46B]">
                01 · The Architectural Manifesto
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-[#F5F1EA]">
              Elevated Living, <br />
              <span className="italic text-[#E2C592]">Engineered</span> for Generations.
            </h2>

            <p className="text-[#C9C2B6] text-base sm:text-lg leading-relaxed font-light">
              Conceived for West Pune’s discerning leaders, <strong className="text-[#F5F1EA] font-normal">Nyati Codename EQI</strong> balances
              monumental verticality with human-scale serenity. Every tower is oriented for optimal
              natural daylight, cross-ventilation, and unobstructed views over the landscaped central
              podium.
            </p>

            <div className="grid sm:grid-cols-2 gap-5 pt-2">
              <div className="p-5 border border-white/10 bg-[#131720]/70 rounded-sm">
                <Award className="w-5 h-5 text-[#C8A46B] mb-3" />
                <h3 className="font-serif text-xl text-[#F5F1EA] mb-1.5">Bespoke Materiality</h3>
                <p className="text-xs sm:text-sm text-[#C9C2B6]/85 leading-relaxed">
                  Italian-inspired vitrified slabs, fluted timber accents, branded sanitaryware, and
                  double-glazed acoustic windows.
                </p>
              </div>
              <div className="p-5 border border-white/10 bg-[#131720]/70 rounded-sm">
                <ShieldCheck className="w-5 h-5 text-[#C8A46B] mb-3" />
                <h3 className="font-serif text-xl text-[#F5F1EA] mb-1.5">In-House EPC Precision</h3>
                <p className="text-xs sm:text-sm text-[#C9C2B6]/85 leading-relaxed">
                  Constructed with Nyati’s own engineering &amp; EPC division, guaranteeing structural
                  integrity and timely delivery.
                </p>
              </div>
            </div>

            <ul className="space-y-2.5 pt-1 text-sm text-[#C9C2B6]">
              {[
                '100% vehicle-free elevated podium for pedestrian & family safety',
                'Select Regal & Luxe residences appointed with modular kitchens',
                'Vastu-aligned orientations with expansive private sunset decks',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A46B] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Architectural Interior Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-sm overflow-hidden border border-[#C8A46B]/25 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
              <img
                src="/images/luxury-interior.jpg"
                alt="Nyati Codename EQI luxury 4 BHK living room and sunset deck"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 right-5 left-5 sm:left-auto text-left sm:text-right">
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#E2C592]">
                  Signature 4 BHK Luxe Residence
                </span>
                <span className="font-serif text-xl text-[#F5F1EA]">
                  Double-Wide Sunset Deck &amp; Italian Marble Finish
                </span>
              </div>
            </div>

            {/* Floating Spec Card */}
            <div className="hidden sm:block absolute -bottom-6 -left-6 bg-[#131720] border border-[#C8A46B]/35 px-6 py-4 rounded-sm shadow-2xl">
              <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8A46B]">
                Carpet Area Spectrum
              </span>
              <span className="font-serif text-2xl text-[#F5F1EA]">780 – 1,689+ Sq. Ft.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
