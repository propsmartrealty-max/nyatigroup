import React from 'react';
import { Building2, Compass, HeartHandshake, Landmark } from 'lucide-react';

const VERTICALS = [
  {
    icon: <Landmark className="w-5 h-5 text-[#C8A46B]" />,
    title: 'Residential Enclaves',
    subtitle: '2 to 5.5 BHK & Integrated Townships',
    detail:
      'From Nyati County in South Pune to Nyati Codename EQI in Tathawade, Emerald in Baner, and Evoque in Kalyani Nagar.',
  },
  {
    icon: <Building2 className="w-5 h-5 text-[#C8A46B]" />,
    title: 'Commercial & IT Parks',
    subtitle: 'Grade-A Workspaces & Retail',
    detail:
      'Iconic business hubs including Nyati Unitree (Yerwada), Nyati Empress (Viman Nagar), Nyati Tech Park, and Nyati Enthral (Kharadi).',
  },
  {
    icon: <Compass className="w-5 h-5 text-[#C8A46B]" />,
    title: 'Nyati EPC Infrastructure',
    subtitle: 'Pan-India Engineering Excellence',
    detail:
      'Executed Udaipur Airport Terminal, Phoenix Market City Lucknow, Symbiosis University campuses, and CEAT industrial facilities.',
  },
  {
    icon: <HeartHandshake className="w-5 h-5 text-[#C8A46B]" />,
    title: 'Hospitality & Wellbeing',
    subtitle: 'The Corinthians Resort & Club',
    detail:
      'Diversified into 5-star hospitality, leisure clubs, and healthcare spaces designed to elevate urban community wellbeing.',
  },
];

export const VerticalsSection: React.FC = () => {
  return (
    <section id="verticals" className="py-24 sm:py-28 bg-[#0B0D11] arch-grid-bg">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-[#C8A46B]" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C8A46B]">
              Diversified Conglomerate · Est. 1997
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F5F1EA] leading-[1.08]">
            Four Pillars of <span className="italic text-[#E2C592]">Nyati Group</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VERTICALS.map((v) => (
            <div
              key={v.title}
              className="p-6 bg-[#131720]/85 border border-white/10 hover:border-[#C8A46B]/45 rounded-sm transition-all"
            >
              <div className="w-10 h-10 rounded-sm bg-[#0B0D11] border border-[#C8A46B]/30 flex items-center justify-center mb-4">
                {v.icon}
              </div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8A46B] mb-1">
                {v.subtitle}
              </span>
              <h3 className="font-serif text-2xl text-[#F5F1EA] mb-2">{v.title}</h3>
              <p className="text-xs sm:text-sm text-[#C9C2B6]/80 leading-relaxed">{v.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
