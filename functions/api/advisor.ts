import { PROJECTS } from '../../src/data/portfolioData';

interface AdvisorEnv {
  GEMINI_API_KEY?: string;
  OPENAI_API_KEY?: string;
}

interface AdvisorRequest {
  question?: string;
  projectSlug?: string;
  provider?: 'auto' | 'gemini' | 'openai';
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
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
    citations: [
      ...picks.slice(0, 3).map((p) => ({
        uri: `https://nyatigroup.in/projects/${p.slug}/`,
        title: `${p.name} — ${p.locality}`,
      })),
      {
        uri: 'https://maharera.maharashtra.gov.in',
        title: 'MahaRERA Official Portal',
      },
    ],
    webSearchQueries: [question],
    engine: 'nyati-pune-grounded',
  };
}

export const onRequestOptions = async (): Promise<Response> =>
  new Response(null, { status: 204, headers: CORS_HEADERS });

export const onRequestGet = async (context: { env: AdvisorEnv }): Promise<Response> =>
  new Response(
    JSON.stringify({
      ok: true,
      service: 'Nyati Group Pune AI & Web Search Grounded Advisor',
      engines: [
        {
          provider: 'gemini',
          model: 'gemini-2.5-flash',
          tool: 'google_search',
          configured: Boolean(context.env.GEMINI_API_KEY),
        },
        {
          provider: 'openai',
          model: 'gpt-4.1-mini',
          tool: 'web_search',
          configured: Boolean(context.env.OPENAI_API_KEY),
        },
      ],
      portfolioProjects: PROJECTS.length,
      market: 'Pune, Maharashtra, India',
    }),
    {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      },
    },
  );

async function queryGeminiWebSearch(apiKey: string, question: string) {
  const geminiRes = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      apiKey,
    )}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents: [{ role: 'user', parts: [{ text: question }] }],
        tools: [{ google_search: {} }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 520 },
      }),
    },
  );
  if (!geminiRes.ok) return null;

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
  const text = (cand?.content?.parts ?? [])
    .map((p) => p.text ?? '')
    .join('\n')
    .trim();
  if (!text) return null;

  const seenUris = new Set<string>();
  const citations = (cand?.groundingMetadata?.groundingChunks ?? [])
    .map((c) => c.web)
    .filter((w): w is { uri: string; title?: string } => {
      if (!w?.uri || !w.uri.startsWith('https://') || seenUris.has(w.uri)) return false;
      seenUris.add(w.uri);
      return true;
    })
    .slice(0, 5);

  return {
    answer: text,
    citations,
    webSearchQueries: cand?.groundingMetadata?.webSearchQueries ?? [question],
    engine: 'gemini-2.5-flash+google_search',
  };
}

async function queryOpenAiWebSearch(apiKey: string, question: string) {
  const openaiRes = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    signal: AbortSignal.timeout(9000),
    body: JSON.stringify({
      model: 'gpt-4.1-mini',
      instructions: SYSTEM_INSTRUCTION,
      input: question,
      tools: [{ type: 'web_search', user_location: { type: 'approximate', country: 'IN', city: 'Pune', region: 'Maharashtra' } }],
      max_output_tokens: 520,
    }),
  });
  if (!openaiRes.ok) return null;

  const data = (await openaiRes.json()) as {
    output_text?: string;
    output?: Array<{
      type?: string;
      content?: Array<{
        type?: string;
        text?: string;
        annotations?: Array<{ type?: string; url?: string; title?: string }>;
      }>;
    }>;
  };

  const parts: string[] = [];
  const seenUris = new Set<string>();
  const citations: Array<{ uri: string; title?: string }> = [];

  for (const item of data.output ?? []) {
    for (const c of item.content ?? []) {
      if (c.text) parts.push(c.text);
      for (const ann of c.annotations ?? []) {
        if (ann.type === 'url_citation' && ann.url?.startsWith('https://') && !seenUris.has(ann.url)) {
          seenUris.add(ann.url);
          citations.push({ uri: ann.url, title: ann.title });
        }
      }
    }
  }

  const text = (data.output_text ?? parts.join('\n')).trim();
  if (!text) return null;

  return {
    answer: text,
    citations: citations.slice(0, 5),
    webSearchQueries: [question],
    engine: 'openai-gpt-4.1-mini+web_search',
  };
}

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
    const provider = body.provider ?? 'auto';
    const order: Array<'gemini' | 'openai'> =
      provider === 'openai'
        ? ['openai', 'gemini']
        : provider === 'gemini'
        ? ['gemini', 'openai']
        : ['gemini', 'openai'];

    for (const p of order) {
      try {
        const result =
          p === 'gemini' && context.env.GEMINI_API_KEY
            ? await queryGeminiWebSearch(context.env.GEMINI_API_KEY, question)
            : p === 'openai' && context.env.OPENAI_API_KEY
            ? await queryOpenAiWebSearch(context.env.OPENAI_API_KEY, question)
            : null;
        if (result) {
          return new Response(
            JSON.stringify({
              ok: true,
              answer: result.answer,
              matchedProjects: fallback.matchedProjects,
              citations: result.citations.length > 0 ? result.citations : fallback.citations,
              webSearchQueries: result.webSearchQueries,
              engine: result.engine,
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
      } catch {
        // Fall through to next provider or deterministic grounded answer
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
