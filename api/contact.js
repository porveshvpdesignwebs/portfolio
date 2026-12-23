import { metric } from '@vercel/functions';
import { Resend } from 'resend';
import { escapeHtml, sanitizeHeaderValue } from './_lib/escapeHtml.js';
import { getDatabase } from './_lib/mongodb.js';
import { checkRateLimit } from './_lib/rateLimit.js';

const LIMITS = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 120,
  discordMax: 50,
  messageMin: 10,
  messageMax: 2000,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DISCORD_REGEX = /^[a-zA-Z0-9._#\- ]+$/;

function applyCorsHeaders(req, res) {
  const allowedList = (process.env.ALLOWED_ORIGIN || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const origin = req.headers.origin;
  if (origin && allowedList.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function parseRequestBody(body) {
  if (!body) return null;
  if (typeof body === 'object') return body;
  if (typeof body === 'string') {
    try {
      return JSON.parse(body);
    } catch {
      return null;
    }
  }
  return null;
}

function validateContactPayload(payload) {
  const errors = {};

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const discord = typeof payload.discord === 'string' ? payload.discord.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';
  const website = typeof payload.website === 'string' ? payload.website.trim() : '';

  if (website.length > 0) {
    return { isBot: true, data: null, errors: {} };
  }

  if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax) {
    errors.name = `Please enter your name (${LIMITS.nameMin}–${LIMITS.nameMax} characters).`;
  }

  if (!email || email.length > LIMITS.emailMax || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (discord.length > 0) {
    if (discord.length > LIMITS.discordMax) {
      errors.discord = `Discord username must be ${LIMITS.discordMax} characters or fewer.`;
    } else if (!DISCORD_REGEX.test(discord)) {
      errors.discord = 'Discord username contains invalid characters.';
    }
  }

  if (message.length < LIMITS.messageMin || message.length > LIMITS.messageMax) {
    errors.message = `Message must be between ${LIMITS.messageMin} and ${LIMITS.messageMax} characters.`;
  }

  return {
    isBot: false,
    errors,
    data: { name, email, discord, message },
  };
}

function buildEmailHtml({ name, email, discord, message, submittedAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeDiscord = discord ? escapeHtml(discord) : 'Not provided';
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');
  const safeTime = escapeHtml(submittedAt.toUTCString());

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>New Portfolio Message</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#071918;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#F5DABF;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;border-radius:16px;overflow:hidden;border:1px solid rgba(245,218,191,0.28);background-color:#0F3D3A;">
      <tr>
        <td style="padding:28px 32px;background:linear-gradient(135deg,#6C151E 0%,#4B0E16 100%);border-bottom:1px solid rgba(245,218,191,0.25);">
          <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#F5DABF;opacity:0.85;">Portfolio Contact Form</p>
          <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.15;color:#F5DABF;">New message from ${safeName}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 32px;background-color:#0B2F2C;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;font-size:13px;color:#E3C7AB;width:130px;border-bottom:1px solid rgba(245,218,191,0.14);">Sender Name</td>
              <td style="padding:10px 0;font-size:14px;color:#FBF3EA;font-weight:600;border-bottom:1px solid rgba(245,218,191,0.14);">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;font-size:13px;color:#E3C7AB;border-bottom:1px solid rgba(245,218,191,0.14);">Email (Reply-To)</td>
              <td style="padding:10px 0;font-size:14px;color:#F5DABF;border-bottom:1px solid rgba(245,218,191,0.14);"><a href="mailto:${safeEmail}" style="color:#F5DABF;text-decoration:underline;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:10px 0;font-size:13px;color:#E3C7AB;border-bottom:1px solid rgba(245,218,191,0.14);">Discord</td>
              <td style="padding:10px 0;font-size:14px;color:#FBF3EA;font-family:ui-monospace,SFMono-Regular,monospace;border-bottom:1px solid rgba(245,218,191,0.14);">${safeDiscord}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;font-size:13px;color:#E3C7AB;">Received</td>
              <td style="padding:10px 0;font-size:13px;color:#E3C7AB;">${safeTime}</td>
            </tr>
          </table>
          <div style="margin-top:18px;padding:20px;border-radius:12px;background-color:#071918;border:1px solid rgba(245,218,191,0.2);">
            <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#E3C7AB;opacity:0.8;">Message</p>
            <p style="margin:0;font-size:15px;line-height:1.65;color:#FBF3EA;">${safeMessage}</p>
          </div>
          <p style="margin:20px 0 0;font-size:12px;color:#B99F88;">Hit Reply in your email client to respond directly to ${safeEmail}.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildEmailText({ name, email, discord, message, submittedAt }) {
  return [
    'New message from your portfolio contact form',
    '--------------------------------------------',
    `Name: ${name}`,
    `Email: ${email}`,
    `Discord: ${discord || 'Not provided'}`,
    `Received: ${submittedAt.toUTCString()}`,
    '',
    'Message:',
    message,
  ].join('\n');
}

export default async function handler(req, res) {
  const startedAt = performance.now();
  let outcome = 'error';

  applyCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({
      ok: false,
      error: 'Method not allowed. Please send a POST request.',
    });
  }

  const contentType = req.headers['content-type'] || '';
  if (!contentType.includes('application/json')) {
    return res.status(415).json({
      ok: false,
      error: 'Unsupported content type. Expected application/json.',
    });
  }

  const payload = parseRequestBody(req.body);
  if (!payload) {
    return res.status(400).json({
      ok: false,
      error: 'Invalid JSON request body.',
    });
  }

  const { isBot, errors, data } = validateContactPayload(payload);

  // Honeypot triggered — pretend success silently so bots don't adapt
  if (isBot) {
    outcome = 'honeypot';
    metric('contact.submission', 1, { outcome });
    return res.status(200).json({
      ok: true,
      message: 'Thanks! Your message has been received.',
    });
  }

  if (Object.keys(errors).length > 0) {
    outcome = 'validation_error';
    metric('contact.submission', 1, { outcome });
    return res.status(400).json({
      ok: false,
      error: 'Please check the highlighted fields and try again.',
      fieldErrors: errors,
    });
  }

  // Verify required backend configuration before attempting DB or email calls
  const isProd = process.env.VERCEL_ENV === 'production';
  const hasMongoUri =
    Boolean(process.env.MONGODB_URI) && !process.env.MONGODB_URI.includes('YOUR_DB_USER');
  const hasResendKey =
    Boolean(process.env.RESEND_API_KEY) &&
    process.env.RESEND_API_KEY !== 're_your_resend_api_key_here';

  if (!hasMongoUri) {
    outcome = 'config_error';
    metric('contact.submission', 1, { outcome });
    return res.status(503).json({
      ok: false,
      error: isProd
        ? 'The contact service is temporarily unconfigured. Please email porveshvp@gmail.com directly.'
        : 'Database is not configured yet. Missing MONGODB_URI in .env.local (see README.md).',
    });
  }

  if (isProd && !hasResendKey) {
    outcome = 'config_error';
    metric('contact.submission', 1, { outcome });
    return res.status(503).json({
      ok: false,
      error: 'The contact service is temporarily unconfigured. Please email porveshvp@gmail.com directly.',
    });
  }

  try {
    const db = await getDatabase();

    // Check MongoDB-backed rate limit
    const rate = await checkRateLimit(db, req);
    res.setHeader('X-RateLimit-Remaining', String(rate.remaining));

    if (!rate.allowed) {
      outcome = 'rate_limited';
      res.setHeader('Retry-After', String(rate.retryAfterSeconds));
      metric('contact.submission', 1, { outcome });
      return res.status(429).json({
        ok: false,
        error: `Too many messages sent recently. Please wait ${Math.ceil(rate.retryAfterSeconds / 60)} minute(s) and try again.`,
      });
    }

    const submittedAt = new Date();
    const messagesCollection = db.collection('contact_messages');

    const insertResult = await messagesCollection.insertOne({
      name: data.name,
      email: data.email,
      discord: data.discord || null,
      message: data.message,
      userAgent: sanitizeHeaderValue(req.headers['user-agent'] || '', 200),
      emailSent: false,
      createdAt: submittedAt,
    });

    // In local development, allow testing real MongoDB persistence even before RESEND_API_KEY is added
    if (!hasResendKey) {
      await messagesCollection.updateOne(
        { _id: insertResult.insertedId },
        {
          $set: {
            emailSent: false,
            emailError: 'Skipped locally: RESEND_API_KEY not configured in .env.local',
          },
        }
      );

      outcome = 'saved_no_email';
      return res.status(200).json({
        ok: true,
        saved: true,
        emailSent: false,
        message:
          'Your message was saved! Automatic email alerts are paused until the admin finishes email setup.',
      });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const resend = new Resend(resendApiKey);
    const toEmail = process.env.CONTACT_TO_EMAIL || 'porveshvp@gmail.com';
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';
    const subject = `New Portfolio Message from ${sanitizeHeaderValue(data.name, 60)}`;

    const emailResponse = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject,
      html: buildEmailHtml({ ...data, submittedAt }),
      text: buildEmailText({ ...data, submittedAt }),
    });

    if (emailResponse.error) {
      await messagesCollection.updateOne(
        { _id: insertResult.insertedId },
        {
          $set: {
            emailSent: false,
            emailError: sanitizeHeaderValue(emailResponse.error.message || 'Resend error', 300),
          },
        }
      );

      outcome = 'email_error';
      console.error('Resend API error:', emailResponse.error);
      return res.status(502).json({
        ok: false,
        saved: true,
        error:
          'Your message was saved, but the email notification could not be sent right now. Please try emailing porveshvp@gmail.com directly.',
      });
    }

    await messagesCollection.updateOne(
      { _id: insertResult.insertedId },
      {
        $set: {
          emailSent: true,
          resendId: emailResponse.data?.id || null,
        },
      }
    );

    outcome = 'success';
    return res.status(200).json({
      ok: true,
      message: 'Message sent! Thanks for reaching out — I will get back to you soon.',
    });
  } catch (error) {
    outcome = 'server_error';
    console.error('Contact API error:', error);
    return res.status(500).json({
      ok: false,
      error:
        'Something went wrong while sending your message. Please try again later or email porveshvp@gmail.com directly.',
    });
  } finally {
    const durationMs = Math.round(performance.now() - startedAt);
    metric('contact.submission', 1, { outcome });
    metric('contact.latency_ms', durationMs, { outcome });
  }
}
