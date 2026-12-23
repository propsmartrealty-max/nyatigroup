import React from 'react';
import { PROJECTS } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (path: string) => void;
  isLuxuryTheme?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, isLuxuryTheme = false }) => {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer
      className={`text-white pt-16 pb-10 transition-colors ${
        isLuxuryTheme ? 'bg-[#272624]' : 'bg-[#004b85]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        {/* Top GET IN TOUCH + White Logo + Project Site Addresses */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <h2 className="sec--main-title text-2xl sm:text-[2.1rem] text-white">
            PROJECT SITE ADDRESSES
          </h2>
          <img
            src="/images/logo/white_logo.png"
            alt="Nyati Group"
            className="h-10 w-auto object-contain self-start sm:self-auto"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8 pb-12 border-b border-[#8d8d8d]/50 text-sm">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5e3c6] mb-3">
              TATHAWADE SITE (NEW LAUNCH)
            </h3>
            <p className="text-white/85 leading-relaxed">
              Nyati Codename EQI Site, Tathawade, West Pune – 411033, Maharashtra.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5e3c6] mb-3">
              BANER SITE (NYATI EMERALD)
            </h3>
            <p className="text-white/85 leading-relaxed">
              Nyati Emerald Site, S.No. 55, Mohan Nagar Co. Op. Society, Baner, Pune – 411045.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5e3c6] mb-3">
              BAVDHAN &amp; UNDRI SITES
            </h3>
            <p className="text-white/85 leading-relaxed">
              Nyati Equinox Site, Bavdhan, Pune &amp; Nyati Esteban II &amp; III Site, Undri, South Pune.
            </p>
          </div>
        </div>

        {/* 2 Lower Columns */}
        <div className="grid sm:grid-cols-2 gap-8 py-12 border-b border-[#8d8d8d]/50 text-xs">

          <div className="space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f5e3c6] mb-3">
              Projects
            </h4>
            <a
              href="/projects/nyati-codename-eqi-tathawade/"
              onClick={(e) => go(e, '/projects/nyati-codename-eqi-tathawade/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              Nyati Codename EQI — Tathawade
            </a>
            <a
              href="/projects/nyati-emerald-baner/"
              onClick={(e) => go(e, '/projects/nyati-emerald-baner/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              Nyati Emerald — Baner
            </a>
            <a
              href="/projects/nyati-equinox-bavdhan/"
              onClick={(e) => go(e, '/projects/nyati-equinox-bavdhan/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              Nyati Equinox — Bavdhan
            </a>
            <a
              href="/projects/nyati-enthral-kharadi/"
              onClick={(e) => go(e, '/projects/nyati-enthral-kharadi/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              Nyati Enthral — Kharadi
            </a>
          </div>

          <div className="space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f5e3c6] mb-3">
              Quick Access
            </h4>
            <a
              href="/builders/nyati-group-pune/"
              onClick={(e) => go(e, '/builders/nyati-group-pune/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              Nyati Group Pune Authority Hub
            </a>
            <a
              href="/projects/completed/"
              onClick={(e) => go(e, '/projects/completed/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              Completed Pune Projects (Resale)
            </a>
            <a
              href="/commercial/"
              onClick={(e) => go(e, '/commercial/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              Commercial &amp; IT Parks Pune
            </a>
            <a
              href="/projects/"
              onClick={(e) => go(e, '/projects/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              All {PROJECTS.length} Project Entities
            </a>
            <a
              href="/pune/west-pune-projects/"
              onClick={(e) => go(e, '/pune/west-pune-projects/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              West Pune (Tathawade · Baner · Bavdhan)
            </a>
            <a
              href="/pune/east-pune-projects/"
              onClick={(e) => go(e, '/pune/east-pune-projects/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              East Pune (Kharadi · Kalyani Nagar)
            </a>
            <a
              href="/pune/south-pune-projects/"
              onClick={(e) => go(e, '/pune/south-pune-projects/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              South Pune (Undri · Lulla Nagar)
            </a>
            <a
              href="/pune/luxury-residences/"
              onClick={(e) => go(e, '/pune/luxury-residences/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              Luxury Collection
            </a>
            <a
              href="/calculators/"
              onClick={(e) => go(e, '/calculators/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              EMI &amp; Stamp Duty Calculator
            </a>
            <a
              href="/pune/2-bhk-flats-pune/"
              onClick={(e) => go(e, '/pune/2-bhk-flats-pune/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              2 BHK · 3 BHK · 4 BHK Flats Pune
            </a>
            <a
              href="/guides/"
              onClick={(e) => go(e, '/guides/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              Pune Real Estate Blogs &amp; Guides
            </a>
            <a
              href="/faqs/"
              onClick={(e) => go(e, '/faqs/')}
              className="block py-1.5 text-white/90 hover:text-white"
            >
              Complete Buyer FAQ Directory
            </a>
            <a href="/sitemap.xml" className="block text-white/80 hover:text-white">
              XML Sitemap
            </a>
          </div>
        </div>

        {/* Pune Micro-Market & Delivered Landmarks Keyword Index */}
        <div className="py-8 border-b border-[#8d8d8d]/40">
          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#f5e3c6] mb-3">
            Nyati Group Pune Footprint · Residential, Commercial &amp; Delivered Landmarks
          </span>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-white/75">
            {PROJECTS.map((p) => (
              <a
                key={p.slug}
                href={`/projects/${p.slug}/`}
                onClick={(e) => go(e, `/projects/${p.slug}/`)}
                className="hover:text-[#bd9c77] transition-colors"
              >
                {p.name} ({p.locality})
              </a>
            ))}
            <span className="text-white/55">· Nyati County Undri</span>
            <span className="text-white/55">
              · Nyati Ebony · Nyati Epitome · Nyati Erica · Nyati Ethos · Nyati Ambience · Nyati Chesterfield
            </span>
            <span className="text-white/55">
              · Nyati Evolve Hadapsar · Nyati Empire Kharadi · Nyati Environ Vishrantwadi · Nyati Enclave · Nyati Estate · Nyati Eternity
            </span>
            <span className="text-white/55">
              · Nyati Exotica · Nyati Garden · Nyati Grandeur · Nyati Iris · Nyati Plateau · Nyati Serenity Enclave · Nyati Victoria · Nyati Windchimes
            </span>
            <span className="text-white/55">· Nyati Tech Park · Nyati Tiara · Nyati Emporius Baner</span>
          </div>
        </div>

        {/* Google Standards & MahaRERA Real Estate Disclaimer */}
        <div className="py-6 border-b border-[#8d8d8d]/35 text-[11px] text-white/70 leading-relaxed space-y-2">
          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#f5e3c6]">
            Disclaimer &amp; Google Compliance Notice
          </span>
          <p>
            <strong>Informational &amp; Marketing Portal:</strong> This website (nyatigroup.in)
            provides general project information, indicative floor plans, master layouts, and
            MahaRERA-registered project details for Nyati Group developments in Pune. Architectural
            visuals, artistic impressions, specifications, and amenities shown are for illustrative
            purposes and remain subject to the official registered Agreement for Sale and statutory
            MahaRERA filings at{' '}
            <a
              href="https://maharera.maharashtra.gov.in"
              target="_blank"
              rel="noreferrer"
              className="underline text-[#f5e3c6] hover:text-white"
            >
              maharera.maharashtra.gov.in
            </a>
            .
          </p>
          <p>
            <strong>Pricing, Privacy &amp; Communication Consent:</strong> Carpet areas, unit
            availability, and pricing are indicative and subject to change without prior notice.
            By submitting an enquiry or contacting us via WhatsApp/phone, you consent to receive
            project updates via call, SMS, WhatsApp, or email. We respect user privacy and never
            sell or share personal contact data with unauthorized third parties.
          </p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/70">
          <span>© 2026 Nyati Group Pune · All Rights Reserved.</span>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/privacy-policy/" onClick={(e) => go(e, '/privacy-policy/')} className="hover:text-white underline">
              Privacy Policy
            </a>
            <a href="/disclaimer/" onClick={(e) => go(e, '/disclaimer/')} className="hover:text-white underline">
              Disclaimer &amp; MahaRERA
            </a>
            <a href="/sitemap.xml" className="hover:text-white underline">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
