/**
 * Cloudflare Worker: принимает заявку с формы портфолио и пересылает её в Telegram.
 * Токен бота и chat_id живут в секретах Cloudflare (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID),
 * в браузер они больше не попадают.
 */

const LIMITS = { name: 100, email: 200, message: 3000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Telegram parse_mode: 'HTML' падает на "сырых" <, > и &.
const escapeHtml = (value) =>
    String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

const json = (data, status, headers = {}) =>
    new Response(JSON.stringify(data), {
        status,
        headers: { 'Content-Type': 'application/json', ...headers },
    });

const corsHeaders = (origin) => ({
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
});

const formatDate = (timeZone) => {
    const parts = new Intl.DateTimeFormat('ru-RU', {
        timeZone,
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    }).formatToParts(new Date());
    const get = (type) => parts.find((p) => p.type === type)?.value;
    return {
        time: `${get('hour')}:${get('minute')}`,
        date: `${get('day')}.${get('month')}.${get('year')}`,
    };
};

export default {
    async fetch(request, env) {
        const allowedOrigins = (env.ALLOWED_ORIGINS || '')
            .split(',')
            .map((o) => o.trim())
            .filter(Boolean);
        const origin = request.headers.get('Origin') || '';
        const isAllowed = allowedOrigins.includes(origin);
        const cors = isAllowed ? corsHeaders(origin) : {};

        if (request.method === 'OPTIONS') {
            return new Response(null, { status: isAllowed ? 204 : 403, headers: cors });
        }
        if (request.method !== 'POST') {
            return json({ error: 'Method not allowed' }, 405, cors);
        }
        if (!isAllowed) {
            return json({ error: 'Forbidden' }, 403);
        }

        let body;
        try {
            body = await request.json();
        } catch {
            return json({ error: 'Invalid JSON' }, 400, cors);
        }

        // Скрытое поле-ловушка: человек его не видит, бот заполняет.
        // Отвечаем "успехом", чтобы бот не понял, что его отсеяли.
        if (body && typeof body.website === 'string' && body.website.trim() !== '') {
            return json({ ok: true }, 200, cors);
        }

        const fields = {};
        for (const key of Object.keys(LIMITS)) {
            const value = typeof body?.[key] === 'string' ? body[key].trim() : '';
            if (!value || value.length > LIMITS[key]) {
                return json({ error: `Invalid field: ${key}` }, 400, cors);
            }
            fields[key] = value;
        }
        if (!EMAIL_RE.test(fields.email)) {
            return json({ error: 'Invalid field: email' }, 400, cors);
        }

        const { time, date } = formatDate(env.TIMEZONE || 'Europe/Kyiv');
        const text =
            `Новая заявка!\n\n` +
            `<b>Имя:</b> ${escapeHtml(fields.name)}\n` +
            `<b>Email:</b> ${escapeHtml(fields.email)}\n` +
            `<b>Сообщение:</b> ${escapeHtml(fields.message)}\n\n` +
            `<b>Время отправки:</b> ${time}\n` +
            `<b>Дата отправки:</b> ${date}`;

        const tgResponse = await fetch(
            `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: env.TELEGRAM_CHAT_ID,
                    text,
                    parse_mode: 'HTML',
                }),
            }
        );

        if (!tgResponse.ok) {
            // В логах Cloudflare (wrangler tail) будет видно, что ответил Telegram.
            console.error('Telegram error', tgResponse.status, await tgResponse.text());
            return json({ error: 'Failed to send' }, 502, cors);
        }

        return json({ ok: true }, 200, cors);
    },
};
