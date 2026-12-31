interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  project?: string;
  bhk?: string;
  source?: string;
  pageUrl?: string;
  website?: string; // honeypot field
}

interface Env {
  LEAD_WEBHOOK_URL?: string;
  RESEND_API_KEY?: string;
}

const LEAD_RECIPIENT_EMAIL = 'propsmartrealty@gmail.com';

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
      pageUrl: (body.pageUrl ?? 'https://nyatigroup.in/').trim().slice(0, 300),
      country: context.request.headers.get('cf-ipcountry') ?? 'IN',
    };

    const subject = `Nyati Group Pune Lead: ${record.name} (${record.project}${record.bhk ? ` · ${record.bhk}` : ''})`;
    const deliveries: Promise<boolean>[] = [];

    // 1. Primary Email Delivery -> propsmartrealty@gmail.com via FormSubmit AJAX
    deliveries.push(
      fetch(`https://formsubmit.co/ajax/${LEAD_RECIPIENT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: 'https://nyatigroup.in',
          Referer: record.pageUrl,
        },
        signal: AbortSignal.timeout(7000),
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          ...(record.email ? { _replyto: record.email } : {}),
          Lead_ID: record.id,
          Name: record.name,
          Phone: record.phone,
          Email: record.email || 'Not provided',
          Project: record.project,
          Configuration: record.bhk || 'Not specified',
          Message: record.message || 'Priority callback / brochure request',
          Source: record.source,
          Page_URL: record.pageUrl,
          Country: record.country,
          Received_At: record.receivedAt,
        }),
      })
        .then((r) => r.ok)
        .catch(() => false),
    );

    // 2. Optional Resend API Email Delivery -> propsmartrealty@gmail.com
    if (context.env.RESEND_API_KEY) {
      deliveries.push(
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
          },
          signal: AbortSignal.timeout(7000),
          body: JSON.stringify({
            from: 'Nyati Group Pune Leads <onboarding@resend.dev>',
            to: [LEAD_RECIPIENT_EMAIL],
            subject,
            ...(record.email ? { reply_to: record.email } : {}),
            text: [
              `Lead ID: ${record.id}`,
              `Name: ${record.name}`,
              `Phone: ${record.phone}`,
              `Email: ${record.email || 'Not provided'}`,
              `Project: ${record.project}`,
              `Configuration: ${record.bhk || 'Not specified'}`,
              `Message: ${record.message || 'Priority request'}`,
              `Source: ${record.source}`,
              `Page URL: ${record.pageUrl}`,
              `Country: ${record.country}`,
              `Received At: ${record.receivedAt}`,
            ].join('\n'),
          }),
        })
          .then((r) => r.ok)
          .catch(() => false),
      );
    }

    // 3. Optional CRM / Webhook Forwarding
    if (context.env.LEAD_WEBHOOK_URL) {
      deliveries.push(
        fetch(context.env.LEAD_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(7000),
          body: JSON.stringify({ recipient: LEAD_RECIPIENT_EMAIL, ...record }),
        })
          .then((r) => r.ok)
          .catch(() => false),
      );
    }

    const results = await Promise.all(deliveries);
    const delivered = results.some(Boolean);

    return new Response(
      JSON.stringify({
        ok: true,
        id: record.id,
        receivedAt: record.receivedAt,
        recipient: LEAD_RECIPIENT_EMAIL,
        delivered,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      },
    );
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid request payload.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
