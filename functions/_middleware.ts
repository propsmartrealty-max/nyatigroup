interface PagesEnv {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

class HtmlRootHandler {
  element(el: Element) {
    el.setAttribute('lang', 'en-IN');
    el.setAttribute('data-html5', 'true');
  }
}

class ExternalLinkHandler {
  element(el: Element) {
    if (el.getAttribute('target') === '_blank') {
      const rel = el.getAttribute('rel') ?? '';
      if (!rel.includes('noopener')) {
        el.setAttribute('rel', `${rel} noopener noreferrer`.trim());
      }
    }
  }
}

class ImageOptimizationHandler {
  private seenHero = false;

  element(el: Element) {
    el.setAttribute('decoding', 'async');
    const src = el.getAttribute('src') ?? '';
    const isLogo = src.includes('/images/logo/');

    if (!this.seenHero && !isLogo) {
      this.seenHero = true;
      el.setAttribute('fetchpriority', 'high');
    } else if (!isLogo && !el.getAttribute('loading')) {
      el.setAttribute('loading', 'lazy');
    }

    if (!el.getAttribute('width') || !el.getAttribute('height')) {
      if (isLogo) {
        el.setAttribute('width', '180');
        el.setAttribute('height', '44');
      } else {
        el.setAttribute('width', '1200');
        el.setAttribute('height', '800');
      }
    }
  }
}

export const onRequest = async (context: {
  request: Request;
  next: () => Promise<Response>;
  env: PagesEnv;
}): Promise<Response> => {
  const url = new URL(context.request.url);
  let redirectNeeded = false;

  if (url.hostname === 'www.nyatigroup.in') {
    url.hostname = 'nyatigroup.in';
    redirectNeeded = true;
  }

  const p = url.pathname;
  const isAssetOrApi =
    p.startsWith('/assets/') ||
    p.startsWith('/images/') ||
    p.startsWith('/pdf/') ||
    p.startsWith('/api/') ||
    p.startsWith('/.well-known/') ||
    /\.(xml|txt|webmanifest|ico|png|jpg|jpeg|webp|svg|pdf|js|css|json)$/i.test(p);

  if (!isAssetOrApi) {
    let cleanPath = p.replace(/\/{2,}/g, '/');
    if (cleanPath.endsWith('/index.html')) {
      cleanPath = cleanPath.slice(0, -10) || '/';
    }
    if (cleanPath !== '/' && !cleanPath.endsWith('/')) {
      cleanPath = `${cleanPath}/`;
    }
    if (cleanPath !== cleanPath.toLowerCase()) {
      cleanPath = cleanPath.toLowerCase();
    }
    if (cleanPath !== p) {
      url.pathname = cleanPath;
      redirectNeeded = true;
    }
  }

  if (redirectNeeded) {
    return Response.redirect(url.toString(), 301);
  }

  const response = await context.next();
  const isPagesDev = url.hostname.endsWith('.pages.dev');
  const isNotFound = response.status === 404;
  const contentType = response.headers.get('content-type') ?? '';

  if (!contentType.includes('text/html')) {
    if (isPagesDev) {
      const headers = new Headers(response.headers);
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }
    return response;
  }

  const rewritten = new HTMLRewriter()
    .on('html', new HtmlRootHandler())
    .on('a[target="_blank"]', new ExternalLinkHandler())
    .on('img', new ImageOptimizationHandler())
    .transform(response);

  const headers = new Headers(rewritten.headers);
  headers.set('X-HTML5-Edge', 'Cloudflare-HTMLRewriter');

  if (isPagesDev || isNotFound) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  } else {
    headers.append('Link', '<https://nyatigroup.in/sitemap.xml>; rel="sitemap"; type="application/xml"');
    headers.append('Link', '<https://nyatigroup.in/projects-feed.xml>; rel="alternate"; type="application/rss+xml"');
    headers.append('Link', '<https://nyatigroup.in/llms.txt>; rel="alternate"; type="text/plain"');
    headers.append('Link', '<https://nyatigroup.in/openapi.json>; rel="service-desc"; type="application/json"');
  }

  return new Response(rewritten.body, {
    status: rewritten.status,
    statusText: rewritten.statusText,
    headers,
  });
};
