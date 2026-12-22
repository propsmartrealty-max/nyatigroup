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
    if (!this.seenHero) {
      this.seenHero = true;
      el.setAttribute('fetchpriority', 'high');
    } else if (!el.getAttribute('loading')) {
      el.setAttribute('loading', 'lazy');
    }
  }
}

export const onRequest = async (context: {
  request: Request;
  next: () => Promise<Response>;
  env: PagesEnv;
}): Promise<Response> => {
  const response = await context.next();
  const contentType = response.headers.get('content-type') ?? '';

  if (!contentType.includes('text/html')) {
    return response;
  }

  const rewritten = new HTMLRewriter()
    .on('html', new HtmlRootHandler())
    .on('a[target="_blank"]', new ExternalLinkHandler())
    .on('img', new ImageOptimizationHandler())
    .transform(response);

  const headers = new Headers(rewritten.headers);
  headers.set('X-HTML5-Edge', 'Cloudflare-HTMLRewriter');
  headers.append('Link', '<https://nyatigroup.in/sitemap.xml>; rel="sitemap"; type="application/xml"');

  return new Response(rewritten.body, {
    status: rewritten.status,
    statusText: rewritten.statusText,
    headers,
  });
};
