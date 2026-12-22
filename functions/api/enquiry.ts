interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  project?: string;
  bhk?: string;
  source?: string;
}

interface Env {
  LEAD_WEBHOOK_URL?: string;
}

export const onRequestPost = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  try {
    const body = (await context.request.json()) as EnquiryPayload;
    const name = (body.name ?? '').trim();
    const phone = (body.phone ?? '').trim();

    if (!name || !phone) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Name and phone number are required.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const record = {
      id: crypto.randomUUID(),
      receivedAt: new Date().toISOString(),
      name,
      phone,
      email: (body.email ?? '').trim(),
      project: (body.project ?? 'Nyati Group Pune').trim(),
      bhk: (body.bhk ?? '').trim(),
      message: (body.message ?? '').trim(),
      source: body.source ?? 'website',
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
