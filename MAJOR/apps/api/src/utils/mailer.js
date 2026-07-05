import nodemailer from 'nodemailer';
import logger from './logger.js';

// Lazy-initialized singleton. Built on first use so the API doesn't crash
// at startup if SMTP env vars are missing (e.g. local-only runs that never
// exercise the auth flow).
let cachedTransporter = null;

function buildTransporter() {
    const {
        SMTP_HOST,
        SMTP_PORT,
        SMTP_USER,
        SMTP_PASS,
        SMTP_SECURE, // "true" for port 465, "false" for 587 with STARTTLS
    } = process.env;

    const missing = [];
    if (!SMTP_HOST) missing.push('SMTP_HOST');
    if (!SMTP_PORT) missing.push('SMTP_PORT');
    if (!SMTP_USER) missing.push('SMTP_USER');
    if (!SMTP_PASS) missing.push('SMTP_PASS');

    if (missing.length > 0) {
        throw new Error(
            `SMTP is not configured. Missing env vars: ${missing.join(', ')}. ` +
            `For Gmail use SMTP_HOST=smtp.gmail.com, SMTP_PORT=465, SMTP_SECURE=true, ` +
            `SMTP_USER=<your-gmail>, SMTP_PASS=<16-char app password>.`
        );
    }

    const port = parseInt(SMTP_PORT, 10);
    if (Number.isNaN(port)) {
        throw new Error(`SMTP_PORT must be a number, got "${SMTP_PORT}"`);
    }

    // Default: secure when port is 465 (implicit TLS), otherwise STARTTLS on 587.
    const secure = SMTP_SECURE !== undefined
        ? SMTP_SECURE === 'true'
        : port === 465;

    return nodemailer.createTransport({
        host: SMTP_HOST,
        port,
        secure,
        auth: {
            user: SMTP_USER,
            pass: SMTP_PASS,
        },
    });
}

function getTransporter() {
    if (!cachedTransporter) {
        cachedTransporter = buildTransporter();
    }
    return cachedTransporter;
}

/**
 * Send the OTP email. Throws on transport failure — callers should
 * surface a generic error to the user (don't leak SMTP details).
 *
 * @param {string} toEmail
 * @param {string} code  4-digit code as a string (preserve leading zeros)
 */
async function sendOtpEmail(toEmail, code) {
    const transporter = getTransporter();

    const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER;
    const fromName = process.env.SMTP_FROM_NAME || 'HealthX';

    const subject = `Your HealthX verification code: ${code}`;

    // Plain-text fallback for clients that don't render HTML.
    const text =
        `Your HealthX verification code is: ${code}\n\n` +
        `This code expires in 5 minutes. If you didn't request it, you can ignore this email.\n\n` +
        `— The HealthX team`;

    const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>${subject}</title></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background:#f3f4f6;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width:480px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.06);">
        <tr><td style="padding:32px 32px 8px;">
          <h1 style="margin:0 0 8px;font-size:20px;color:#111827;">HealthX</h1>
          <p style="margin:0;color:#6b7280;font-size:14px;">Your verification code</p>
        </td></tr>
        <tr><td style="padding:24px 32px;">
          <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;padding:24px;text-align:center;">
            <div style="font-size:36px;font-weight:700;letter-spacing:8px;color:#111827;font-family:'SF Mono',Menlo,Consolas,monospace;">
              ${code}
            </div>
          </div>
          <p style="margin:24px 0 0;color:#4b5563;font-size:14px;line-height:1.6;">
            Enter this code in the HealthX login screen to sign in. It expires in
            <strong>5 minutes</strong>.
          </p>
          <p style="margin:16px 0 0;color:#9ca3af;font-size:12px;line-height:1.6;">
            If you didn't request this code, you can safely ignore this email — no one can access your account without it.
          </p>
        </td></tr>
        <tr><td style="padding:16px 32px 32px;border-top:1px solid #f3f4f6;">
          <p style="margin:0;color:#9ca3af;font-size:12px;">This is an automated message. Please don't reply.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

    try {
        const info = await transporter.sendMail({
            from: fromName ? `"${fromName}" <${fromAddress}>` : fromAddress,
            to: toEmail,
            subject,
            text,
            html,
        });
        logger.info('OTP email sent', { to: toEmail, messageId: info.messageId });
        return info;
    } catch (err) {
        logger.error('Failed to send OTP email', { to: toEmail, error: err.message });
        throw err;
    }
}

export { sendOtpEmail, getTransporter };
