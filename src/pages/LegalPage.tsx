import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

interface LegalPageProps {
  kind: 'privacy' | 'disclaimer';
  onNavigate: (path: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ kind, onNavigate }) => {
  const isPrivacy = kind === 'privacy';

  return (
    <article className="pt-28 pb-24 bg-white min-h-screen text-[#242424]">
      <div className="max-w-4xl mx-auto px-5 sm:px-10">
        <nav aria-label="Breadcrumb" className="text-xs text-[#585858] mb-6 flex gap-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#004b85]"
          >
            Home
          </a>
          <span>/</span>
          <span className="text-[#004b85] font-semibold">
            {isPrivacy ? 'Privacy Policy' : 'Disclaimer & MahaRERA Notice'}
          </span>
        </nav>

        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#886744] mb-3">
          <ShieldCheck className="w-4 h-4 text-[#004b85]" />
          <span>Google Compliance &amp; Statutory Disclosures</span>
        </div>

        <h1 className="sec--main-title text-3xl sm:text-5xl text-[#004b85] mb-8">
          {isPrivacy ? 'PRIVACY POLICY' : 'REAL ESTATE & MAHARERA DISCLAIMER'}
        </h1>

        {isPrivacy ? (
          <div className="space-y-6 text-sm sm:text-base text-[#3f3f3f] leading-relaxed">
            <p>
              This Privacy Policy explains how <strong>nyatigroup.in</strong> collects, uses, and
              protects personal information submitted through enquiry forms, brochure requests, and
              private viewing schedules.
            </p>
            <section className="p-6 bg-[#f3f4f7] border-l-2 border-[#bd9c77] space-y-2">
              <h2 className="text-lg font-bold uppercase text-[#004b85]">
                1. Information Collected &amp; Purpose
              </h2>
              <p className="text-sm">
                When you submit an enquiry, we collect your name, phone number, email address, and
                preferred Pune project or unit configuration solely to share requested floor plans,
                cost sheets, MahaRERA documents, and site-visit schedules.
              </p>
            </section>
            <section className="p-6 bg-[#f3f4f7] border-l-2 border-[#bd9c77] space-y-2">
              <h2 className="text-lg font-bold uppercase text-[#004b85]">
                2. Zero Third-Party Data Selling
              </h2>
              <p className="text-sm">
                We do not sell, rent, or trade your personal contact information to unauthorized
                third-party brokers or marketing lists. All communications follow applicable DNC/NDNC
                and Google Ads privacy standards.
              </p>
            </section>
            <section className="p-6 bg-[#f3f4f7] border-l-2 border-[#bd9c77] space-y-2">
              <h2 className="text-lg font-bold uppercase text-[#004b85]">
                3. Data Deletion &amp; Contact
              </h2>
              <p className="text-sm">
                You may request deletion or opt out of future project updates at any time via our
                official WhatsApp desk (+91 726 400 0081).
              </p>
            </section>
          </div>
        ) : (
          <div className="space-y-6 text-sm sm:text-base text-[#3f3f3f] leading-relaxed">
            <p>
              This website (<strong>https://nyatigroup.in</strong>) is an informational digital
              showcase for Nyati Group residential and commercial projects across Pune, Maharashtra.
            </p>
            <section className="p-6 bg-[#f3f4f7] border-l-2 border-[#bd9c77] space-y-2">
              <h2 className="text-lg font-bold uppercase text-[#004b85]">
                1. Artistic Impressions &amp; Indicative Specifications
              </h2>
              <p className="text-sm">
                Architectural renders, elevation visuals, sky podium illustrations, indicative floor
                plans, and carpet areas are artistic impressions for preview purposes and remain
                subject to the registered Agreement for Sale.
              </p>
            </section>
            <section className="p-6 bg-[#f3f4f7] border-l-2 border-[#bd9c77] space-y-2">
              <h2 className="text-lg font-bold uppercase text-[#004b85]">
                2. MahaRERA Statutory Verification
              </h2>
              <p className="text-sm">
                Prospective buyers are advised to verify official project registration certificates,
                sanctioned plans, and possession timelines on the official Maharashtra RERA portal at{' '}
                <a
                  href="https://maharera.maharashtra.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-[#004b85] font-semibold"
                >
                  maharera.maharashtra.gov.in
                </a>
                .
              </p>
            </section>
          </div>
        )}

        <div className="mt-10">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="standard-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
        </div>
      </div>
    </article>
  );
};
