import { renderToString } from 'react-dom/server';
import { App, resolveRoute } from './App';
import { PROJECTS } from './data/portfolioData';
import { renderSeoHeadTags } from './seo/entitySchema';

import { MICRO_MARKET_PAGES } from './seo/entitySchema';
import { GUIDE_ARTICLES } from './data/guidesData';

export function renderRoute(pathname: string): { appHtml: string; headTags: string } {
  const { seo } = resolveRoute(pathname);
  const appHtml = renderToString(<App initialPath={pathname} />);
  const headTags = renderSeoHeadTags(seo);
  return { appHtml, headTags };
}

export function getAllStaticRoutes(): string[] {
  return [
    '/',
    '/builders/nyati-group-pune/',
    '/projects/',
    '/projects/completed/',
    '/commercial/',
    '/calculators/',
    '/guides/',
    '/faqs/',
    '/privacy-policy/',
    '/disclaimer/',
    ...MICRO_MARKET_PAGES.map((m) => `/pune/${m.slug}/`),
    ...GUIDE_ARTICLES.map((g) => `/guides/${g.slug}/`),
    ...PROJECTS.map((p) => `/projects/${p.slug}/`),
  ];
}

export function getPortfolioProjects() {
  return PROJECTS;
}

export function getGuideArticles() {
  return GUIDE_ARTICLES;
}
