import React, { useState } from 'react';
import { GUIDE_ARTICLES, type GuideArticle } from '../data/guidesData';
import { ArrowUpRight, BookOpen, Clock } from 'lucide-react';

interface GuidesHubPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES: Array<'All' | GuideArticle['category']> = [
  'All',
  'Micro-Market Analysis',
  'Buyer Guide',
  'MahaRERA & Legal',
  'Luxury Living',
];

export const GuidesHubPage: React.FC<GuidesHubPageProps> = ({ onNavigate }) => {
  const [cat, setCat] = useState<'All' | GuideArticle['category']>('All');

  const items =
    cat === 'All' ? GUIDE_ARTICLES : GUIDE_ARTICLES.filter((g) => g.category === cat);

  return (
    <div className="pt-28 pb-24 bg-[#f7f5f0] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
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
          <span className="text-[#004b85] font-semibold">Pune Real Estate Blogs &amp; Guides</span>
        </nav>

        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#886744] mb-2">
            <BookOpen className="w-4 h-4 text-[#004b85]" />
            <span>Nyati Group Knowledge Hub</span>
          </span>
          <h1 className="sec--main-title text-4xl sm:text-5xl text-[#004b85] mb-4">
            PUNE REAL ESTATE BLOGS &amp; BUYER GUIDES
          </h1>
          <p className="text-sm sm:text-base text-[#3f3f3f] leading-relaxed">
            In-depth micro-market intelligence, MahaRERA verification checklists, carpet area
            guides, and township deep-dives across West, East, South, and Central Pune.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pb-8 mb-10 border-b border-black/10">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                cat === c
                  ? 'bg-[#004b85] text-white border-[#004b85]'
                  : 'bg-white text-[#242424] border-[#bd9c77]/40 hover:border-[#004b85]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((article) => {
            const href = `/guides/${article.slug}/`;
            return (
              <article
                key={article.slug}
                className="bg-white border-t-2 border-[#bd9c77] shadow-sm hover:shadow-xl transition-shadow flex flex-col justify-between"
              >
                <a
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(href);
                  }}
                  className="block group"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={article.heroImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#071b33]/90 text-[#bd9c77] text-[10px] font-mono uppercase tracking-wider">
                      {article.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-[11px] font-mono text-[#585858] mb-2">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#004b85]" /> {article.readTime}
                      </span>
                      <time dateTime={article.publishedAt}>{article.publishedAt}</time>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-[#004b85] group-hover:text-[#886744] transition-colors mb-2 leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#585858] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </a>

                <div className="px-6 py-4 bg-[#f3f4f7] flex items-center justify-between text-xs">
                  <span className="font-mono text-[#585858]">
                    {article.relatedProjects.length} Featured Projects
                  </span>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(href);
                    }}
                    className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[#004b85]"
                  >
                    Read Guide <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
