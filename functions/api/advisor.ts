import { PROJECTS } from '../../src/data/portfolioData';

interface AdvisorEnv {
  GEMINI_API_KEY?: string;
}

interface AdvisorRequest {
  question?: string;
  projectSlug?: string;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const PORTFOLIO_CONTEXT = PROJECTS.map(
  (p) =>
    `- ${p.name} (${p.locality}, ${p.zone}, ${p.sector}, ${p.status}): ${p.configurations}, ${p.carpetRange}, Scale: ${p.landOrScale}${p.reraNumbers?.length ? `, MahaRERA: ${p.reraNumbers.join(', ')}` : ''}, URL: https://nyatigroup.in/projects/${p.slug}/`,
).join('\n');

const SYSTEM_INSTRUCTION = `You are the official Nyati Group Pune Real Estate AI Advisor.
Only answer questions about Nyati Group projects in Pune and the Pune real estate market (MahaRERA, carpet area, stamp duty 7% standard / 6% women + Rs 30,000 registration, 5% under-construction GST vs 0% OC-ready GST, and Pune micro-markets: Tathawade, Baner, Bavdhan, Dhanori, Kharadi, Kalyani Nagar, Viman Nagar, Yerawada, Hadapsar, Vishrantwadi, Undri, Lulla Nagar, Sadashiv Peth, Sahakar Nagar).
Never mention competitor builders or cities outside Pune. Keep answers concise, factual, and cite exact project URLs from https://nyatigroup.in/projects/<slug>/.

Nyati Group Pune Portfolio (31 Projects):
${PORTFOLIO_CONTEXT}`;

function buildGroundedFallback(question: string, projectSlug?: string) {
  const q = question.toLowerCase();
  const matched = PROJECTS.filter((p) => {
    if (projectSlug && p.slug === projectSlug) return true;
    const tokens = [
      p.name.toLowerCase(),
      p.locality.toLowerCase(),
      p.zone.toLowerCase(),
      ...p.slug.split('-').filter((t) => t.length > 3 && t !== 'nyati' && t !== 'pune'),
    ];
    return tokens.some((t) => q.includes(t));
  }).slice(0, 4);

  const picks =
    matched.length > 0
      ? matched
      : PROJECTS.filter((p) => p.status !== 'Completed').slice(0, 4);

  const lines = picks.map(
    (p) =>
      `• ${p.name} (${p.locality} · ${p.status}): ${p.configurations}, ${p.carpetRange}${p.reraNumbers?.length ? ` · MahaRERA: ${p.reraNumbers[0]}` : ''}`,
  );

  const stampNote =
    q.includes('stamp') || q.includes('gst') || q.includes('tax') || q.includes('cost')
      ? '\n\nPune Registration & Tax: 7% Stamp Duty (6% for women buyers) + ₹30,000 registration above ₹30L. 5% GST on under-construction homes; 0% GST on OC-received completed homes.'
      : '';

  return {
    answer: `Based on Nyati Group’s verified Pune portfolio:\n${lines.join('\n')}${stampNote}\n\nVerify MahaRERA details on maharera.maharashtra.gov.in or book a private site preview via WhatsApp (+91 72640 00081).`,
    matchedProjects: picks.map((p) => ({
      name: p.name,
      locality: p.locality,
      url: `https://nyatigroup.in/projects/${p.slug}/`,
    })),
    engine: 'nyati-pune-grounded',
  };
}

export const onRequestOptions = async (): Promise<Response> =>
  new Response(null, { status: 204, headers: CORS_HEADERS });

export const onRequestPost = async (context: {
  request: Request;
  env: AdvisorEnv;
}): Promise<Response> => {
  try {
    const raw = await context.request.text();
    if (raw.length > 4096) {
      return new Response(JSON.stringify({ ok: false, error: 'Question too long.' }), {
        status: 413,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      });
    }

    const body = JSON.parse(raw) as AdvisorRequest;
    const question = (body.question ?? '').trim().slice(0, 600);
    if (question.length < 3) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please enter a valid Pune property question.' }),
        { status: 400, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } },
      );
    }

    const fallback = buildGroundedFallback(question, body.projectSlug);

    if (context.env.GEMINI_API_KEY) {
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
            context.env.GEMINI_API_KEY,
          )}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
              contents: [{ role: 'user', parts: [{ text: question }] }],
              tools: [{ google_search: {} }],
              generationConfig: { temperature: 0.2, maxOutputTokens: 480 },
            }),
          },
        );

        if (geminiRes.ok) {
          const data = (await geminiRes.json()) as {
            candidates?: Array<{
              content?: { parts?: Array<{ text?: string }> };
              groundingMetadata?: {
                webSearchQueries?: string[];
                groundingChunks?: Array<{ web?: { uri?: string; title?: string } }>;
              };
            }>;
          };
          const cand = data.candidates?.[0];
          const text = cand?.content?.parts?.[0]?.text?.trim();
          if (text) {
            const citations = (cand?.groundingMetadata?.groundingChunks ?? [])
              .map((c) => c.web)
              .filter((w): w is { uri: string; title?: string } => Boolean(w?.uri))
              .slice(0, 4);
            return new Response(
              JSON.stringify({
                ok: true,
                answer: text,
                matchedProjects: fallback.matchedProjects,
                citations,
                webSearchQueries: cand?.groundingMetadata?.webSearchQueries ?? [],
                engine: 'gemini-2.5-flash+google_search',
              }),
              {
                status: 200,
                headers: {
                  ...CORS_HEADERS,
                  'Content-Type': 'application/json; charset=utf-8',
                  'Cache-Control': 'no-store',
                },
              },
            );
          }
        }
      } catch {
        // Fall through to deterministic grounded answer
      }
    }

    return new Response(JSON.stringify({ ok: true, ...fallback }), {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON request.' }), {
      status: 400,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    });
  }
};
