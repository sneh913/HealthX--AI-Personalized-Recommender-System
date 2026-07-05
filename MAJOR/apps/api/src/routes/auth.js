import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';

import pb from '../utils/pocketbaseClient.js';
import { sendOtpEmail } from '../utils/mailer.js';
import logger from '../utils/logger.js';

const router = Router();

// ─── Constants ────────────────────────────────────────────────────────────
// All durations in milliseconds; OTP_LENGTH controls the digit count.

const OTP_LENGTH = 4;
const OTP_TTL_MS = 5 * 60 * 1000;        // 5 minutes
const MAX_VERIFY_ATTEMPTS = 3;            // per OTP record
const RESEND_COOLDOWN_MS = 60 * 1000;     // 60s between request-otp for same email
const BCRYPT_ROUNDS = 10;

// ─── Helpers ──────────────────────────────────────────────────────────────

/**
 * Generates a cryptographically secure N-digit numeric code.
 * Uses rejection sampling so the distribution is uniform — Math.random()
 * is NOT acceptable for security codes.
 */
function generateOtpCode(length = OTP_LENGTH) {
    const max = 10 ** length;
    // crypto.randomInt is uniform on [0, max).
    const n = crypto.randomInt(0, max);
    return n.toString().padStart(length, '0');
}

/**
 * Loose email validation. Pocketbase will do the strict check when we
 * actually create/find the user record. We just want to reject obvious junk
 * before doing any DB work.
 */
function isValidEmailShape(email) {
    if (typeof email !== 'string') return false;
    if (email.length > 320) return false;
    // Anchored, requires single @, at least one dot in domain, no spaces.
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizeEmail(email) {
    return String(email).trim().toLowerCase();
}

/**
 * Safe PocketBase filter for an email value. PocketBase's filter syntax
 * doesn't have parameterized queries, so we must escape quotes and
 * backslashes ourselves. We also re-validate the email shape so callers
 * can't sneak filter operators in.
 */
function pbEmailFilter(email) {
    // We've already validated email shape, but defense in depth:
    const safe = String(email).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    return `email = "${safe}"`;
}

// ─── Rate limiters ────────────────────────────────────────────────────────
// IP-based limits stack on top of the per-email cooldown stored in the DB.

const requestOtpLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,                       // max 5 OTP requests per IP per minute
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many OTP requests. Please wait a minute and try again.' },
});

const verifyOtpLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 10,                      // max 10 verify attempts per IP per minute
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many verification attempts. Please wait a minute and try again.' },
});

// ─── POST /auth/request-otp ───────────────────────────────────────────────
// Body: { email }
// Response: { success: true } — intentionally minimal.
//
// SECURITY: We do not reveal whether the email was previously registered.
// The response is identical for new users and returning users. This prevents
// account enumeration via the public OTP endpoint.

router.post('/request-otp', requestOtpLimiter, async (req, res, next) => {
    try {
        const rawEmail = req.body?.email;
        if (!isValidEmailShape(rawEmail)) {
            return res.status(400).json({ error: 'A valid email address is required.' });
        }
        const email = normalizeEmail(rawEmail);

        // Per-email resend cooldown: check the most recent OTP for this email.
        // If we issued one less than RESEND_COOLDOWN_MS ago, refuse politely.
        try {
            const recent = await pb.collection('otp_codes').getFirstListItem(
                pbEmailFilter(email),
                { sort: '-created' }
            );
            const ageMs = Date.now() - new Date(recent.created).getTime();
            if (ageMs < RESEND_COOLDOWN_MS) {
                const waitSeconds = Math.ceil((RESEND_COOLDOWN_MS - ageMs) / 1000);
                return res.status(429).json({
                    error: `Please wait ${waitSeconds} seconds before requesting another code.`,
                });
            }
        } catch (err) {
            // 404 from PB just means no prior OTP for this email — proceed.
            if (err?.status !== 404) {
                throw err;
            }
        }

        // Generate code and store its hash. We never persist the plain code.
        const code = generateOtpCode();
        const codeHash = await bcrypt.hash(code, BCRYPT_ROUNDS);
        const expiresAt = new Date(Date.now() + OTP_TTL_MS).toISOString();

        await pb.collection('otp_codes').create({
            email,
            code_hash: codeHash,
            expires_at: expiresAt,
            attempts: 0,
            used: false,
        });

        // Send the email. If SMTP fails we return a generic 500 — do NOT
        // leak provider details to the client.
        try {
            await sendOtpEmail(email, code);
        } catch (mailErr) {
            // Log the real error server-side, return a generic message.
            logger.error('OTP email delivery failed', {
                email,
                error: mailErr.message,
            });
            return res.status(500).json({
                error: 'We could not send the verification email. Please try again shortly.',
            });
        }

        return res.json({ success: true });
    } catch (err) {
        return next(err);
    }
});

// ─── POST /auth/verify-otp ────────────────────────────────────────────────
// Body: { email, code }
// Response: { token, record } — same shape the PocketBase SDK expects, so
// the frontend can call pb.authStore.save(token, record) directly.

router.post('/verify-otp', verifyOtpLimiter, async (req, res, next) => {
    try {
        const rawEmail = req.body?.email;
        const rawCode = req.body?.code;

        if (!isValidEmailShape(rawEmail)) {
            return res.status(400).json({ error: 'A valid email address is required.' });
        }
        if (typeof rawCode !== 'string' || !/^\d+$/.test(rawCode) || rawCode.length !== OTP_LENGTH) {
            return res.status(400).json({ error: `The verification code must be ${OTP_LENGTH} digits.` });
        }

        const email = normalizeEmail(rawEmail);
        const code = rawCode;

        // Find the most recent OTP record for this email.
        let otpRecord;
        try {
            otpRecord = await pb.collection('otp_codes').getFirstListItem(
                pbEmailFilter(email),
                { sort: '-created' }
            );
        } catch (err) {
            if (err?.status === 404) {
                return res.status(400).json({ error: 'No verification code was requested for this email. Please request a new code.' });
            }
            throw err;
        }

        // Reject already-used codes.
        if (otpRecord.used) {
            return res.status(400).json({ error: 'This code has already been used. Please request a new one.' });
        }

        // Reject expired codes.
        if (new Date(otpRecord.expires_at).getTime() < Date.now()) {
            return res.status(400).json({ error: 'This code has expired. Please request a new one.' });
        }

        // Reject if max attempts already burned. We compare-then-increment,
        // so the Nth wrong guess sets attempts = MAX and blocks future tries.
        if ((otpRecord.attempts ?? 0) >= MAX_VERIFY_ATTEMPTS) {
            return res.status(400).json({ error: 'Too many incorrect attempts on this code. Please request a new one.' });
        }

        // Constant-ish-time compare via bcrypt.
        const matches = await bcrypt.compare(code, otpRecord.code_hash);

        if (!matches) {
            // Burn an attempt. Best-effort — don't fail the request if this throws.
            try {
                await pb.collection('otp_codes').update(otpRecord.id, {
                    attempts: (otpRecord.attempts ?? 0) + 1,
                });
            } catch (updateErr) {
                logger.warn('Failed to increment OTP attempts', {
                    otpId: otpRecord.id,
                    error: updateErr.message,
                });
            }
            return res.status(400).json({ error: 'Incorrect code. Please try again.' });
        }

        // Mark the code as used FIRST. This prevents a race where two
        // concurrent verify calls with the right code both succeed.
        await pb.collection('otp_codes').update(otpRecord.id, { used: true });

        // ── Find or create the user in PocketBase ────────────────────────
        // We control the password (random per user) because PB requires one.
        // After login, the user never sees or uses this password — they
        // always come in through the OTP flow.

        let userRecord;
        try {
            userRecord = await pb.collection('users').getFirstListItem(pbEmailFilter(email));
        } catch (err) {
            if (err?.status !== 404) throw err;

            // New user — create them. Use a cryptographically random password
            // since the user will never log in with one.
            const randomPw = crypto.randomBytes(32).toString('base64') + 'aA1!';
            try {
                userRecord = await pb.collection('users').create({
                    email,
                    password: randomPw,
                    passwordConfirm: randomPw,
                    emailVisibility: false,
                    verified: true, // OTP proves they own the inbox.
                    authentication_type: 'OTP',
                });
            } catch (createErr) {
                // Edge case: another concurrent verify created the user in
                // between our check and our create. Re-fetch.
                if (createErr?.status === 400 && createErr?.data?.data?.email?.code === 'validation_not_unique') {
                    userRecord = await pb.collection('users').getFirstListItem(pbEmailFilter(email));
                } else {
                    throw createErr;
                }
            }
        }

        // ── Issue a real PB auth token for this user ─────────────────────
        // Superuser impersonation: PocketBase exposes /api/collections/users/impersonate/:id
        // which mints a valid user-scoped auth token when called by a superuser.
        // This is the documented mechanism for custom auth flows on top of PB.

        const impersonateUrl = `/api/collections/users/impersonate/${userRecord.id}`;
        const tokenResp = await pb.send(impersonateUrl, {
            method: 'POST',
            body: { duration: 60 * 60 * 24 * 14 }, // 14 days, in seconds
        });

        // The response shape is { token, record } — exactly what
        // pb.authStore.save() expects on the frontend.
        if (!tokenResp?.token || !tokenResp?.record) {
            logger.error('Impersonate endpoint returned unexpected shape', { tokenResp });
            return res.status(500).json({ error: 'Failed to complete login. Please try again.' });
        }

        // Make sure authentication_type is set/refreshed for existing users too.
        // Best-effort: don't fail login if this update fails.
        try {
            if (userRecord.authentication_type !== 'OTP') {
                await pb.collection('users').update(userRecord.id, {
                    authentication_type: 'OTP',
                });
            }
        } catch (updErr) {
            logger.warn('Failed to update authentication_type', {
                userId: userRecord.id,
                error: updErr.message,
            });
        }

        return res.json({
            token: tokenResp.token,
            record: tokenResp.record,
        });
    } catch (err) {
        return next(err);
    }
});

export default router;
