export interface ContactEnv {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  CONTACT_NOTIFICATION_EMAIL?: string;
  VERIFIED_SENDER_EMAIL?: string;
}

interface ContactPayload {
  fullName?: string;
  name?: string;
  email?: string;
  serviceType?: string;
  service?: string;
  message?: string;
  _gotcha?: string;
  turnstileToken?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function verifyTurnstile(
  token: string,
  secretKey: string,
  remoteIp: string | null
): Promise<{ ok: boolean; error?: string }> {
  const form = new URLSearchParams();
  form.set('secret', secretKey);
  form.set('response', token);
  if (remoteIp) form.set('remoteip', remoteIp);

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
  });

  if (!res.ok) {
    return { ok: false, error: 'Turnstile verification service unavailable.' };
  }

  const data = (await res.json()) as { success?: boolean; 'error-codes'?: string[] };
  if (!data.success) {
    return {
      ok: false,
      error: 'Security verification failed. Please complete the Cloudflare check and try again.',
    };
  }

  return { ok: true };
}

async function sendResendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to: string;
    subject: string;
    html: string;
    text: string;
  }
): Promise<{ ok: boolean; id?: string; error?: string }> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
  if (!res.ok) {
    return { ok: false, error: data.message || `Resend returned ${res.status}` };
  }

  return { ok: true, id: data.id };
}

function buildAdminEmailHtml(params: {
  cleanName: string;
  cleanEmail: string;
  cleanService: string;
  cleanMessage: string;
  submittedAt: string;
}): string {
  const safeName = escapeHtml(params.cleanName);
  const safeEmail = escapeHtml(params.cleanEmail);
  const safeService = escapeHtml(params.cleanService);
  const safeMessage = escapeHtml(params.cleanMessage).replace(/\n/g, '<br />');
  const safeTime = escapeHtml(params.submittedAt);

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /></head>
<body style="margin:0;padding:24px;background-color:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1E293B;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;">
    <tr>
      <td style="background:#142744;padding:22px 28px;color:#FFFFFF;">
        <div style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#7DD3FC;font-weight:700;">USolve Website Inquiry</div>
        <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;font-weight:700;color:#FFFFFF;">New Project Inquiry from ${safeName}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:26px 28px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;">
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #F1F5F9;width:140px;color:#64748B;font-weight:600;">Client Name</td>
            <td style="padding:10px 0;border-bottom:1px solid #F1F5F9;color:#0F172A;font-weight:600;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #F1F5F9;color:#64748B;font-weight:600;">Client Email</td>
            <td style="padding:10px 0;border-bottom:1px solid #F1F5F9;"><a href="mailto:${safeEmail}" style="color:#245BCC;text-decoration:none;font-weight:600;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #F1F5F9;color:#64748B;font-weight:600;">Service Type</td>
            <td style="padding:10px 0;border-bottom:1px solid #F1F5F9;color:#0F172A;font-weight:600;">${safeService}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #F1F5F9;color:#64748B;font-weight:600;">Submitted At</td>
            <td style="padding:10px 0;border-bottom:1px solid #F1F5F9;color:#475569;">${safeTime}</td>
          </tr>
        </table>
        <div style="margin-top:20px;">
          <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#64748B;font-weight:700;margin-bottom:8px;">Project Details</div>
          <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:16px;font-size:14px;line-height:1.6;color:#1E293B;">${safeMessage}</div>
        </div>
        <p style="margin:20px 0 0;font-size:13px;color:#64748B;">Reply directly to this email to respond to ${safeName}.</p>
      </td>
    </tr>
    <tr>
      <td style="background:#F8FAFC;padding:16px 28px;border-top:1px solid #E2E8F0;font-size:12px;color:#64748B;">
        USolve &bull; Code Meets Creativity &bull; <a href="https://usolve.in" style="color:#245BCC;text-decoration:none;">https://usolve.in</a>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildUserConfirmationHtml(params: {
  cleanName: string;
  cleanEmail: string;
  cleanService: string;
  cleanMessage: string;
  submittedAt: string;
}): string {
  const firstName = escapeHtml(params.cleanName.split(/\s+/)[0] || params.cleanName);
  const safeName = escapeHtml(params.cleanName);
  const safeEmail = escapeHtml(params.cleanEmail);
  const safeService = escapeHtml(params.cleanService);
  const safeMessage = escapeHtml(params.cleanMessage).replace(/\n/g, '<br />');
  const safeTime = escapeHtml(params.submittedAt);

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /></head>
<body style="margin:0;padding:24px;background-color:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1E293B;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;">
    <tr>
      <td style="background:#142744;padding:24px 28px;color:#FFFFFF;">
        <div style="font-size:20px;font-weight:800;letter-spacing:-0.01em;color:#FFFFFF;">USolve</div>
        <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#7DD3FC;margin-top:4px;font-weight:700;">Code Meets Creativity</div>
      </td>
    </tr>
    <tr>
      <td style="padding:28px;">
        <h1 style="margin:0 0 12px;font-size:20px;line-height:1.35;color:#0F172A;">Hello ${firstName},</h1>
        <p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#334155;">
          Thank you for reaching out to <strong>USolve</strong>. We have received your inquiry and our engineering team is reviewing your requirements. We typically respond within <strong>24 business hours</strong>.
        </p>

        <div style="margin:22px 0;padding:18px 20px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#245BCC;margin-bottom:12px;">Your Inquiry Summary</div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:13.5px;">
            <tr>
              <td style="padding:7px 0;color:#64748B;width:130px;vertical-align:top;font-weight:600;">Name</td>
              <td style="padding:7px 0;color:#0F172A;font-weight:600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:7px 0;color:#64748B;vertical-align:top;font-weight:600;">Email</td>
              <td style="padding:7px 0;color:#0F172A;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding:7px 0;color:#64748B;vertical-align:top;font-weight:600;">Service</td>
              <td style="padding:7px 0;color:#0F172A;font-weight:600;">${safeService}</td>
            </tr>
            <tr>
              <td style="padding:7px 0;color:#64748B;vertical-align:top;font-weight:600;">Received</td>
              <td style="padding:7px 0;color:#475569;">${safeTime}</td>
            </tr>
            <tr>
              <td style="padding:10px 0 0;color:#64748B;vertical-align:top;font-weight:600;">Message</td>
              <td style="padding:10px 0 0;color:#1E293B;line-height:1.55;">${safeMessage}</td>
            </tr>
          </table>
        </div>

        <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#334155;">
          If you would like to add extra details, simply reply to this email or contact us directly at <a href="mailto:info@usolve.in" style="color:#245BCC;text-decoration:none;font-weight:600;">info@usolve.in</a> or <strong>+91 94924 39986</strong>.
        </p>
        <p style="margin:18px 0 0;font-size:14px;color:#0F172A;">
          Best regards,<br />
          <strong>Team USolve</strong>
        </p>
      </td>
    </tr>
    <tr>
      <td style="background:#F8FAFC;padding:16px 28px;border-top:1px solid #E2E8F0;font-size:12px;color:#64748B;line-height:1.5;">
        USolve &bull; Software Development &amp; Digital Solutions<br />
        <a href="https://usolve.in" style="color:#245BCC;text-decoration:none;">https://usolve.in</a> &bull; info@usolve.in
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function handleContactSubmission(
  request: Request,
  env: ContactEnv
): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method Not Allowed' }, 405);
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const rawGotcha = (body._gotcha || '').trim();
  if (rawGotcha.length > 0) {
    return jsonResponse({ success: true, confirmationSent: true }, 200);
  }

  const cleanName = stripHeaderBreaks(body.fullName || body.name || '');
  const cleanEmail = stripHeaderBreaks(body.email || '').toLowerCase();
  const cleanService = stripHeaderBreaks(body.serviceType || body.service || 'General Inquiry');
  const cleanMessage = (body.message || '').trim();

  if (cleanName.length < 2 || cleanName.length > 100) {
    return jsonResponse({ error: 'Please enter a valid full name (2–100 characters).' }, 400);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!cleanEmail || cleanEmail.length > 254 || !emailRegex.test(cleanEmail)) {
    return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
  }

  if (cleanMessage.length < 10 || cleanMessage.length > 3000) {
    return jsonResponse(
      { error: 'Please provide project details between 10 and 3000 characters.' },
      400
    );
  }

  // Server-side Cloudflare Turnstile verification
  const turnstileSecret = env.TURNSTILE_SECRET_KEY?.trim();
  if (turnstileSecret) {
    const token = (body.turnstileToken || '').trim();
    if (!token) {
      return jsonResponse(
        { error: 'Please complete the Cloudflare security check before submitting.' },
        400
      );
    }

    const remoteIp = request.headers.get('CF-Connecting-IP');
    const verification = await verifyTurnstile(token, turnstileSecret, remoteIp);
    if (!verification.ok) {
      return jsonResponse({ error: verification.error }, 403);
    }
  }

  const resendApiKey = env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    return jsonResponse(
      {
        error:
          'Email delivery is not configured yet on this server. Please email us directly at info@usolve.in.',
      },
      503
    );
  }

  const senderEmail = env.VERIFIED_SENDER_EMAIL?.trim() || 'USolve <info@usolve.in>';
  const adminRecipient = env.CONTACT_NOTIFICATION_EMAIL?.trim() || 'info@usolve.in';
  const submittedAt = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }) + ' IST';

  const adminText = [
    `New Project Inquiry from ${cleanName}`,
    '',
    `Client Name: ${cleanName}`,
    `Client Email: ${cleanEmail}`,
    `Service Type: ${cleanService}`,
    `Submitted At: ${submittedAt}`,
    '',
    'Project Details:',
    cleanMessage,
  ].join('\n');

  const userFirstName = cleanName.split(/\s+/)[0] || cleanName;
  const userText = [
    `Hello ${userFirstName},`,
    '',
    'Thank you for reaching out to USolve. We have received your inquiry and our team will review your requirements and respond within 24 business hours.',
    '',
    'Your Inquiry Summary:',
    `- Name: ${cleanName}`,
    `- Email: ${cleanEmail}`,
    `- Service: ${cleanService}`,
    `- Received: ${submittedAt}`,
    `- Message: ${cleanMessage}`,
    '',
    'If you need to add anything, reply directly to this email or write to info@usolve.in.',
    '',
    'Best regards,',
    'Team USolve',
    'https://usolve.in',
  ].join('\n');

  // 1. Send Admin Notification Email
  const adminResult = await sendResendEmail(resendApiKey, {
    from: senderEmail,
    to: [adminRecipient],
    reply_to: cleanEmail,
    subject: `New Inquiry: ${cleanService} — ${cleanName}`,
    html: buildAdminEmailHtml({
      cleanName,
      cleanEmail,
      cleanService,
      cleanMessage,
      submittedAt,
    }),
    text: adminText,
  });

  if (!adminResult.ok) {
    return jsonResponse(
      {
        error:
          'Unable to send inquiry right now. Please contact us directly at info@usolve.in.',
      },
      502
    );
  }

  // 2. Send Branded Confirmation Email to Visitor
  const userResult = await sendResendEmail(resendApiKey, {
    from: senderEmail,
    to: [cleanEmail],
    reply_to: adminRecipient,
    subject: `We received your inquiry — USolve (${cleanService})`,
    html: buildUserConfirmationHtml({
      cleanName,
      cleanEmail,
      cleanService,
      cleanMessage,
      submittedAt,
    }),
    text: userText,
  });

  return jsonResponse({
    success: true,
    confirmationSent: userResult.ok,
    timestamp: submittedAt,
  });
}
