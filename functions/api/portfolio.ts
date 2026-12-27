import { PROJECTS } from '../../src/data/portfolioData';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export const onRequestOptions = async (): Promise<Response> =>
  new Response(null, { status: 204, headers: CORS_HEADERS });

export const onRequestGet = async (context: { request: Request }): Promise<Response> => {
  const url = new URL(context.request.url);
  const zone = (url.searchParams.get('zone') ?? '').trim().toLowerCase();
  const sector = (url.searchParams.get('sector') ?? '').trim().toLowerCase();
  const status = (url.searchParams.get('status') ?? '').trim().toLowerCase();
  const bhk = (url.searchParams.get('bhk') ?? '').trim().toLowerCase();
  const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();

  const filtered = PROJECTS.filter((p) => {
    if (zone && p.zone.toLowerCase() !== zone) return false;
    if (sector && p.sector.toLowerCase() !== sector) return false;
    if (status && p.status.toLowerCase() !== status) return false;
    if (bhk && !p.configurations.toLowerCase().includes(bhk)) return false;
    if (q) {
      const hay = `${p.name} ${p.locality} ${p.zone} ${p.configurations} ${p.summary}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).map((p) => ({
    slug: p.slug,
    name: p.name,
    url: `https://nyatigroup.in/projects/${p.slug}/`,
    sector: p.sector,
    status: p.status,
    zone: p.zone,
    locality: p.locality,
    siteAddress: p.siteAddress ?? p.locality,
    configurations: p.configurations,
    carpetRange: p.carpetRange,
    landOrScale: p.landOrScale,
    reraNumbers: p.reraNumbers ?? [],
    amenities: p.amenities,
    connectivity: p.connectivity,
    coordinates: p.coordinates,
    summary: p.summary,
  }));

  return new Response(
    JSON.stringify({
      developer: 'Nyati Group Pune',
      market: 'Pune, Maharashtra, India',
      totalProjects: filtered.length,
      projects: filtered,
    }),
    {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    },
  );
};
