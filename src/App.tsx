import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import {
  CreativeHeroSection,
  PuneSkylineBento,
  ArchitecturalPillarsSection,
  ManifestoAndEnquirySection,
} from './components/CreativeHomeSections';
import { Footer } from './components/Footer';
import { ConciergeModal } from './components/ConciergeModal';
import { PortfolioHubPage } from './pages/PortfolioHubPage';
import { ProjectEntityPage } from './pages/ProjectEntityPage';
import { LegalPage } from './pages/LegalPage';
import { GuidesHubPage } from './pages/GuidesHubPage';
import { GuideArticlePage } from './pages/GuideArticlePage';
import { FaqCenterPage } from './pages/FaqCenterPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { getProjectBySlug } from './data/portfolioData';
import { getGuideBySlug, type GuideArticle } from './data/guidesData';
import {
  getBuilderAuthoritySeo,
  getCalculatorSeo,
  getCommercialHubSeo,
  getCompletedHubSeo,
  getFaqCenterSeo,
  getGuideArticleSeo,
  getGuidesHubSeo,
  getHomeSeo,
  getLegalSeo,
  getMicroMarketSeo,
  getPortfolioHubSeo,
  getProjectEntitySeo,
  MICRO_MARKET_PAGES,
  type MicroMarketPageDef,
  type PageSeo,
} from './seo/entitySchema';

interface AppProps {
  initialPath?: string;
}

const LUXURY_SLUGS = new Set([
  'nyati-evania-sadashiv-peth',
  'nyati-evoque-kalyani-nagar',
  'nyati-emblem-sahakar-nagar',
  'nyati-elenor-lulla-nagar',
]);

function normalizePath(raw: string): string {
  let clean = raw.split('?')[0].split('#')[0].replace(/\/{2,}/g, '/').toLowerCase();
  if (clean.endsWith('/index.html')) {
    clean = clean.slice(0, -10) || '/';
  }
  if (clean === '' || clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function resolveRoute(pathname: string): {
  kind:
    | 'home'
    | 'hub'
    | 'builder'
    | 'completed'
    | 'commercial'
    | 'calculators'
    | 'market'
    | 'project'
    | 'guides'
    | 'guide'
    | 'faqs'
    | 'privacy'
    | 'disclaimer';
  seo: PageSeo;
  slug?: string;
  market?: MicroMarketPageDef;
  article?: GuideArticle;
} {
  const path = normalizePath(pathname);
  if (path === '/calculators/') {
    return { kind: 'calculators', seo: getCalculatorSeo() };
  }
  if (path === '/builders/nyati-group-pune/') {
    return { kind: 'builder', seo: getBuilderAuthoritySeo() };
  }
  if (path === '/projects/completed/') {
    return { kind: 'completed', seo: getCompletedHubSeo() };
  }
  if (path === '/commercial/') {
    return { kind: 'commercial', seo: getCommercialHubSeo() };
  }
  if (path === '/privacy-policy/') {
    return { kind: 'privacy', seo: getLegalSeo('privacy') };
  }
  if (path === '/disclaimer/') {
    return { kind: 'disclaimer', seo: getLegalSeo('disclaimer') };
  }
  if (path === '/faqs/') {
    return { kind: 'faqs', seo: getFaqCenterSeo() };
  }
  if (path === '/guides/') {
    return { kind: 'guides', seo: getGuidesHubSeo() };
  }
  if (path.startsWith('/guides/')) {
    const slug = path.replace(/^\/guides\//, '').replace(/\/$/, '');
    const article = getGuideBySlug(slug);
    if (article) {
      return { kind: 'guide', article, seo: getGuideArticleSeo(article) };
    }
  }
  if (path === '/projects/') {
    return { kind: 'hub', seo: getPortfolioHubSeo() };
  }
  if (path.startsWith('/pune/')) {
    const slug = path.replace(/^\/pune\//, '').replace(/\/$/, '');
    const market = MICRO_MARKET_PAGES.find((m) => m.slug === slug);
    if (market) {
      return { kind: 'market', market, seo: getMicroMarketSeo(market) };
    }
  }
  if (path.startsWith('/projects/')) {
    const slug = path.replace(/^\/projects\//, '').replace(/\/$/, '');
    const project = getProjectBySlug(slug);
    if (project) {
      return { kind: 'project', slug, seo: getProjectEntitySeo(project) };
    }
  }
  return { kind: 'home', seo: getHomeSeo() };
}

export function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')),
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState('Priority Brochure & Floor Plans');
  const [modalBhk, setModalBhk] = useState<string>('3 BHK');

  useEffect(() => {
    const onPopState = () => setCurrentPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const route = resolveRoute(currentPath);

  useEffect(() => {
    document.title = route.seo.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', route.seo.description);
    let kwEl = document.querySelector('meta[name="keywords"]');
    if (!kwEl) {
      kwEl = document.createElement('meta');
      kwEl.setAttribute('name', 'keywords');
      document.head.appendChild(kwEl);
    }
    kwEl.setAttribute('content', route.seo.keywords);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', route.seo.canonicalUrl);
    const ldEl = document.getElementById('entity-jsonld');
    if (ldEl) ldEl.textContent = JSON.stringify(route.seo.jsonLd);
  }, [route]);

  const handleNavigate = (targetPath: string) => {
    const next = normalizePath(targetPath);
    if (next !== currentPath) {
      const update = () => {
        window.history.pushState({}, '', next);
        setCurrentPath(next);
      };
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => void;
      };
      if (typeof doc.startViewTransition === 'function') {
        doc.startViewTransition(update);
      } else {
        update();
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConcierge = (intent = 'Priority Brochure & Floor Plans', bhk?: string) => {
    setModalIntent(intent);
    if (bhk) setModalBhk(bhk);
    setModalOpen(true);
  };

  const activeProject = route.slug ? getProjectBySlug(route.slug) : undefined;
  const isLuxuryFooter = Boolean(route.slug && LUXURY_SLUGS.has(route.slug));

  return (
    <div className="min-h-screen bg-white text-[#242424]">
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenConcierge={handleOpenConcierge}
      />

      <main>
        {route.kind === 'privacy' ? (
          <LegalPage kind="privacy" onNavigate={handleNavigate} />
        ) : route.kind === 'disclaimer' ? (
          <LegalPage kind="disclaimer" onNavigate={handleNavigate} />
        ) : route.kind === 'calculators' ? (
          <CalculatorPage onNavigate={handleNavigate} onOpenConcierge={handleOpenConcierge} />
        ) : route.kind === 'faqs' ? (
          <FaqCenterPage onNavigate={handleNavigate} />
        ) : route.kind === 'guides' ? (
          <GuidesHubPage onNavigate={handleNavigate} />
        ) : route.kind === 'guide' && route.article ? (
          <GuideArticlePage article={route.article} onNavigate={handleNavigate} />
        ) : route.kind === 'builder' ? (
          <PortfolioHubPage
            onNavigate={handleNavigate}
            customHeading="NYATI GROUP PUNE — DEVELOPER PORTFOLIO"
            customDescription="Established in 1997, Nyati Group has delivered 70+ residential and commercial landmarks across Pune. Browse all ongoing, luxury, commercial, and completed developments below."
          />
        ) : route.kind === 'completed' ? (
          <PortfolioHubPage
            onNavigate={handleNavigate}
            initialStatus="Completed"
            customHeading="COMPLETED NYATI GROUP PROJECTS IN PUNE"
            customDescription="Ready and occupied residential communities across Undri (Nyati County), Kharadi, Hadapsar, and Vishrantwadi—ideal for resale, rental, and established neighborhood living."
          />
        ) : route.kind === 'commercial' ? (
          <PortfolioHubPage
            onNavigate={handleNavigate}
            initialSector="Commercial"
            customHeading="NYATI GROUP COMMERCIAL & IT PARKS IN PUNE"
            customDescription="Grade-A office spaces, IT parks, and high-street retail destinations across Kharadi, Viman Nagar, Kalyani Nagar, Yerwada, and Baner."
          />
        ) : route.kind === 'hub' ? (
          <PortfolioHubPage onNavigate={handleNavigate} />
        ) : route.kind === 'market' && route.market ? (
          <PortfolioHubPage
            onNavigate={handleNavigate}
            initialZone={route.market.zoneFilter}
            bhkFilter={route.market.bhkFilter}
            localityFilter={route.market.localityFilter}
            statusFilter={route.market.statusFilter}
            customHeading={route.market.h1}
            customDescription={route.market.description}
            luxuryOnly={route.market.luxuryOnly}
          />
        ) : route.kind === 'project' && activeProject ? (
          <ProjectEntityPage
            project={activeProject}
            onNavigate={handleNavigate}
            onOpenConcierge={handleOpenConcierge}
          />
        ) : (
          <>
            <CreativeHeroSection
              onNavigate={handleNavigate}
              onOpenConcierge={handleOpenConcierge}
            />
            <PuneSkylineBento
              onNavigate={handleNavigate}
              onOpenConcierge={handleOpenConcierge}
            />
            <ArchitecturalPillarsSection onNavigate={handleNavigate} />
            <ManifestoAndEnquirySection onNavigate={handleNavigate} />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} isLuxuryTheme={isLuxuryFooter} />
      <ConciergeModal
        isOpen={modalOpen}
        intent={modalIntent}
        defaultBhk={modalBhk}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default App;
