const ALLOWED_ORIGIN = 'https://4a368b93.ninonepixglobal.pages.dev';

function corsHeaders(origin) {
  const allowed = origin === ALLOWED_ORIGIN ? origin : 'null';
  return {
    'Access-Control-Allow-Origin': allowed,
    'Content-Type': 'application/json',
  };
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const origin = request.headers.get('Origin') || '';
  const headers = corsHeaders(origin);

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid request body' }), {
      status: 400, headers,
    });
  }

  const { name, email, company, intent, message } = body;

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ ok: false, error: 'Missing required fields' }), {
      status: 400, headers,
    });
  }

  if (typeof name !== 'string' || name.length > 120) {
    return new Response(JSON.stringify({ ok: false, error: 'Name too long (max 120 characters)' }), {
      status: 400, headers,
    });
  }

  if (typeof email !== 'string' || email.length > 254) {
    return new Response(JSON.stringify({ ok: false, error: 'Email too long' }), {
      status: 400, headers,
    });
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid email address' }), {
      status: 400, headers,
    });
  }

  if (typeof message !== 'string' || message.length > 5000) {
    return new Response(JSON.stringify({ ok: false, error: 'Message too long (max 5000 characters)' }), {
      status: 400, headers,
    });
  }

  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ ok: false, error: 'Mail service not configured' }), {
      status: 500, headers,
    });
  }

  const emailBody = {
    from: 'NinonepixGlobal Website <onboarding@resend.dev>',
    to: ['hello@91pixels.com'],
    reply_to: email,
    subject: `New contact from ${name} — NinonepixGlobal`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:32px;color:#111">
        <div style="border-bottom:2px solid #0B3C5D;padding-bottom:16px;margin-bottom:24px">
          <strong style="color:#0B3C5D;font-size:18px">NinonepixGlobal — New Contact</strong>
        </div>
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:8px 0;color:#687280;width:120px">Name</td><td style="padding:8px 0;font-weight:600">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px 0;color:#687280">Email</td><td style="padding:8px 0"><a href="mailto:${escapeHtml(email)}" style="color:#0B3C5D">${escapeHtml(email)}</a></td></tr>
          ${company ? `<tr><td style="padding:8px 0;color:#687280">Company</td><td style="padding:8px 0">${escapeHtml(company)}</td></tr>` : ''}
          ${intent ? `<tr><td style="padding:8px 0;color:#687280">Intent</td><td style="padding:8px 0">${escapeHtml(intent)}</td></tr>` : ''}
        </table>
        <div style="margin-top:24px;padding:20px;background:#F3F4F6;border-radius:8px">
          <div style="color:#687280;font-size:12px;margin-bottom:8px;text-transform:uppercase;letter-spacing:.08em">Message</div>
          <div style="line-height:1.65;white-space:pre-wrap">${escapeHtml(message)}</div>
        </div>
        <div style="margin-top:32px;padding-top:16px;border-top:1px solid #E5E7EB;font-size:12px;color:#9AA3AE">
          Sent via ninonepixglobal.com contact form
        </div>
      </div>
    `,
  };

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(emailBody),
  });

  if (!res.ok) {
    try {
      const errData = await res.json();
      console.error('Resend error:', errData);
    } catch {
      console.error('Resend error: non-JSON response, status', res.status);
    }
    return new Response(JSON.stringify({ ok: false, error: 'Failed to send message' }), {
      status: 502, headers,
    });
  }

  return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
}

export async function onRequestOptions(context) {
  const origin = context.request.headers.get('Origin') || '';
  const allowed = origin === ALLOWED_ORIGIN ? origin : 'null';
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': allowed,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
