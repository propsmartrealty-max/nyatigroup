import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { HOME_FAQS } from '../seo/entitySchema';
import { ArrowUpRight, HelpCircle } from 'lucide-react';

interface FaqCenterPageProps {
  onNavigate: (path: string) => void;
}

export const FaqCenterPage: React.FC<FaqCenterPageProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');

  const allFaqs = [
    ...HOME_FAQS.map((f) => ({ ...f, sourceName: 'Nyati Group Pune', sourceHref: '/' })),
    ...PROJECTS.flatMap((p) =>
      p.faqs.map((f) => ({
        ...f,
        sourceName: `${p.name} (${p.locality})`,
        sourceHref: `/projects/${p.slug}/`,
      })),
    ),
  ];

  const filtered = query.trim()
    ? allFaqs.filter(
        (f) =>
          f.question.toLowerCase().includes(query.toLowerCase()) ||
          f.answer.toLowerCase().includes(query.toLowerCase()) ||
          f.sourceName.toLowerCase().includes(query.toLowerCase()),
      )
    : allFaqs;

  return (
    <div className="pt-28 pb-24 bg-[#f7f5f0] min-h-screen">
      <div className="max-w-5xl mx-auto px-5 sm:px-10">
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
          <span className="text-[#004b85] font-semibold">Buyer FAQs &amp; Knowledge Base</span>
        </nav>

        <div className="mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#886744] mb-2">
            <HelpCircle className="w-4 h-4 text-[#004b85]" />
            <span>Complete Knowledge Center</span>
          </span>
          <h1 className="sec--main-title text-3xl sm:text-5xl text-[#004b85] mb-4">
            NYATI GROUP PUNE — COMPLETE FAQ DIRECTORY
          </h1>
          <p className="text-sm sm:text-base text-[#3f3f3f] leading-relaxed mb-6">
            Search verified answers across all {PROJECTS.length} Nyati Group residential and
            commercial projects in Pune—covering carpet areas, MahaRERA numbers, floor plans, and
            connectivity.
          </p>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter FAQs by project, locality, or MahaRERA (e.g., Tathawade, Baner, Undri, 4 BHK)..."
            className="w-full px-5 py-3.5 bg-white border border-[#bd9c77]/50 text-sm text-[#242424] outline-none focus:border-[#004b85]"
          />
        </div>

        <div className="space-y-4">
          {filtered.map((item) => (
            <details
              key={`${item.sourceHref}-${item.question}`}
              open
              className="bg-white p-6 border-l-2 border-[#bd9c77] shadow-sm"
            >
              <summary className="text-base font-bold text-[#004b85] cursor-pointer list-none mb-2">
                {item.question}
              </summary>
              <p className="text-sm text-[#585858] leading-relaxed mb-3">{item.answer}</p>
              <a
                href={item.sourceHref}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.sourceHref);
                }}
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#886744] hover:text-[#004b85]"
              >
                <span>{item.sourceName}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
};
