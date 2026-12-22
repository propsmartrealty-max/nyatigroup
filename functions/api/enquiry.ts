interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  project?: string;
  bhk?: string;
  source?: string;
  website?: string; // honeypot field
}

interface Env {
  LEAD_WEBHOOK_URL?: string;
}

const ALLOWED_ORIGINS = new Set([
  'https://nyatigroup.in',
  'https://www.nyatigroup.in',
  'https://nyatigroup.pages.dev',
]);

export const onRequestPost = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  const origin = context.request.headers.get('origin') ?? '';
  if (
    origin &&
    !ALLOWED_ORIGINS.has(origin) &&
    !origin.endsWith('.nyatigroup.pages.dev') &&
    !origin.startsWith('http://localhost:')
  ) {
    return new Response(JSON.stringify({ ok: false, error: 'Forbidden origin.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const raw = await context.request.text();
    if (raw.length > 8192) {
      return new Response(JSON.stringify({ ok: false, error: 'Payload too large.' }), {
        status: 413,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const body = JSON.parse(raw) as EnquiryPayload;

    // Silent honeypot trap for automated spam bots
    if (body.website && body.website.trim().length > 0) {
      return new Response(JSON.stringify({ ok: true, id: crypto.randomUUID() }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const name = (body.name ?? '').trim().slice(0, 120);
    const phone = (body.phone ?? '').trim().slice(0, 32);

    if (name.length < 2 || phone.replace(/\D/g, '').length < 8) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Valid name and phone number are required.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const record = {
      id: crypto.randomUUID(),
      receivedAt: new Date().toISOString(),
      name,
      phone,
      email: (body.email ?? '').trim().slice(0, 160),
      project: (body.project ?? 'Nyati Group Pune').trim().slice(0, 160),
      bhk: (body.bhk ?? '').trim().slice(0, 40),
      message: (body.message ?? '').trim().slice(0, 1000),
      source: (body.source ?? 'website').slice(0, 60),
      country: context.request.headers.get('cf-ipcountry') ?? 'IN',
    };

    if (context.env.LEAD_WEBHOOK_URL) {
      await fetch(context.env.LEAD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      }).catch(() => undefined);
    }

    return new Response(JSON.stringify({ ok: true, id: record.id, receivedAt: record.receivedAt }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid request payload.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
