import React from 'react';
import { type GuideArticle } from '../data/guidesData';
import { getProjectBySlug } from '../data/portfolioData';
import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react';

interface GuideArticlePageProps {
  article: GuideArticle;
  onNavigate: (path: string) => void;
}

export const GuideArticlePage: React.FC<GuideArticlePageProps> = ({ article, onNavigate }) => {
  const related = article.relatedProjects
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <article className="pt-28 pb-24 bg-white min-h-screen text-[#242424]">
      <div className="max-w-4xl mx-auto px-5 sm:px-10">
        <nav aria-label="Breadcrumb" className="text-xs text-[#585858] mb-6 flex flex-wrap gap-2">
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
          <a
            href="/guides/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/guides/');
            }}
            className="hover:text-[#004b85]"
          >
            Blogs &amp; Guides
          </a>
          <span>/</span>
          <span className="text-[#004b85] font-semibold">{article.category}</span>
        </nav>

        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#886744] mb-3">
            <span className="px-2.5 py-1 bg-[#f3f4f7] border border-[#bd9c77]/40 uppercase">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {article.readTime}
            </span>
            <time dateTime={article.publishedAt}>Updated {article.publishedAt}</time>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-[#004b85] leading-[1.12] mb-4">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-[#585858] leading-relaxed mb-4">{article.excerpt}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6b4f31] bg-[#f7f5f0] px-4 py-2.5 border-l-2 border-[#004b85]">
            <span className="font-semibold text-[#004b85]">
              Editorial Desk: Nyati Pune Research Team
            </span>
            <span>·</span>
            <span>MahaRERA &amp; Carpet-Area Cross-Checked</span>
            <span>·</span>
            <a
              href="/calculators/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/calculators/');
              }}
              className="underline font-semibold text-[#004b85]"
            >
              Calculate EMI &amp; Stamp Duty
            </a>
          </div>
        </header>

        <figure className="mb-10 overflow-hidden border border-[#bd9c77]/30">
          <img
            src={article.heroImage}
            alt={article.title}
            className="w-full h-72 sm:h-96 object-cover"
          />
          <figcaption className="px-4 py-2 bg-[#f3f4f7] text-[11px] font-mono text-[#585858]">
            Nyati Group Pune · {article.category}
          </figcaption>
        </figure>

        <div className="space-y-8 mb-14">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-[#004b85] uppercase tracking-wide">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#3f3f3f] leading-[1.8]">{sec.body}</p>
            </section>
          ))}
        </div>

        {/* FAQs */}
        {article.faqs.length > 0 && (
          <section className="p-7 bg-[#f3f4f7] border-t-2 border-[#004b85] mb-14">
            <h2 className="text-xl font-bold uppercase text-[#004b85] mb-5">
              Key Takeaways &amp; FAQs
            </h2>
            <div className="space-y-4">
              {article.faqs.map((f) => (
                <details key={f.question} open className="bg-white p-5 border-l-2 border-[#bd9c77]">
                  <summary className="font-bold text-[#004b85] text-sm sm:text-base cursor-pointer list-none mb-1.5">
                    {f.question}
                  </summary>
                  <p className="text-xs sm:text-sm text-[#585858] leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Referenced Projects */}
        {related.length > 0 && (
          <section className="border-t border-black/10 pt-10 mb-10">
            <h2 className="text-xl font-bold uppercase text-[#004b85] mb-5">
              Referenced Nyati Group Pune Projects
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {related.map((p) => {
                const href = `/projects/${p.slug}/`;
                return (
                  <a
                    key={p.slug}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(href);
                    }}
                    className="p-5 bg-[#f3f4f7] hover:bg-[#004b85] text-[#242424] hover:text-white border-l-2 border-[#bd9c77] transition-colors group"
                  >
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-[#886744] group-hover:text-[#bd9c77]">
                      {p.locality} · {p.status}
                    </span>
                    <span className="block text-lg font-bold uppercase mt-1">{p.name}</span>
                    <span className="inline-flex items-center gap-1 text-xs mt-2 font-semibold">
                      View Floor Plans &amp; Specs <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        <a
          href="/guides/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/guides/');
          }}
          className="standard-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Pune Guides</span>
        </a>
      </div>
    </article>
  );
};
