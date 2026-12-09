/**
 * UstaMarket — Vercel Serverless Function: POST /api/order
 *
 * Buyurtmani qabul qiladi, tekshiradi va Telegram botga yuboradi.
 * Bot tokeni va chat ID faqat Vercel Environment Variables'dan olinadi:
 *   TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
 * Narxlar mijozdan emas, serverdagi katalogdan (api/_catalog.json) olinadi.
 */
'use strict';

const catalog = require('./_catalog.json');

const MAX_ITEMS = 70;
const MAX_QTY = 99;
const TG_LIMIT = 3800; // Telegram xabar chegarasi 4096 — zaxira bilan
const PHONE_RE = /^\+?[0-9][0-9\s\-()]{7,17}$/;

// Oddiy (best-effort) tezlik cheklovi: bir IP dan daqiqada 5 ta buyurtma
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 60000);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 500) for (const [k, v] of hits) if (!v.some((t) => now - t < 60000)) hits.delete(k);
  return arr.length > 5;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const money = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so‘m";
const clean = (s, max) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);

function fail(res, status, code, message) {
  return res.status(status).json({ ok: false, code, message });
}

function validate(body) {
  if (!body || typeof body !== 'object') return { error: ['bad_request', 'Noto‘g‘ri so‘rov'] };
  if (body.website) return { error: ['spam', 'Rad etildi'] }; // honeypot

  const c = body.customer || {};
  const name = clean(c.name, 80);
  const phone = clean(c.phone, 25);
  const address = clean(c.address, 300);
  const comment = clean(c.comment, 500);
  if (name.length < 2) return { error: ['invalid_name', 'Ism va familiyani kiriting'] };
  if (!PHONE_RE.test(phone)) return { error: ['invalid_phone', 'Telefon raqami noto‘g‘ri'] };
  if (address.length < 5) return { error: ['invalid_address', 'Manzilni to‘liq kiriting'] };

  if (!Array.isArray(body.items) || body.items.length === 0) return { error: ['empty_cart', 'Savatcha bo‘sh'] };
  if (body.items.length > MAX_ITEMS) return { error: ['too_many_items', 'Mahsulotlar soni juda ko‘p'] };

  const merged = new Map();
  for (const it of body.items) {
    const id = Number(it && it.id);
    const qty = Number(it && it.qty);
    const product = catalog[String(id)];
    if (!Number.isInteger(id) || !product) return { error: ['unknown_product', 'Noma’lum mahsulot'] };
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return { error: ['invalid_qty', 'Mahsulot soni noto‘g‘ri'] };
    if (product.stock === 'out') return { error: ['out_of_stock', `Mahsulot qolmagan: ${product.code}`] };
    // Mijoz yuborgan narx serverdagi narx bilan mos kelishi shart
    if (Number(it.price) !== product.price) return { error: ['price_mismatch', 'Narxlar yangilangan. Sahifani yangilang va qayta urinib ko‘ring'], status: 409 };
    merged.set(id, Math.min(MAX_QTY, (merged.get(id) || 0) + qty));
  }

  const lines = [];
  let total = 0;
  for (const [id, qty] of merged) {
    const p = catalog[String(id)];
    const sum = p.price * qty;
    total += sum;
    lines.push({ code: p.code, name: p.name, qty, price: p.price, sum });
  }
  if (body.total != null && Number(body.total) !== total) return { error: ['total_mismatch', 'Umumiy summa mos kelmadi'], status: 409 };

  const lang = ['uz', 'ru', 'en'].includes(body.lang) ? body.lang : 'uz';
  return { order: { name, phone, address, comment, lines, total, lang } };
}

function buildMessages(o, orderId) {
  const when = new Intl.DateTimeFormat('uz-UZ', { timeZone: 'Asia/Tashkent', dateStyle: 'short', timeStyle: 'short' }).format(new Date());
  const head = [
    '🛒 <b>YANGI BUYURTMA — USTAMARKET</b>',
    `🆔 #${orderId} · ${esc(when)}`,
    '',
    `👤 <b>Mijoz:</b> ${esc(o.name)}`,
    `📞 <b>Telefon:</b> ${esc(o.phone)}`,
    `📍 <b>Manzil:</b> ${esc(o.address)}`,
    '',
    '📦 <b>MAHSULOTLAR:</b>',
  ].join('\n');
  const items = o.lines.map(
    (l, i) => `${i + 1}) ${esc(l.name)} (${l.code})\n    Soni: ${l.qty} | Bir dona: ${money(l.price)} | Jami: ${money(l.sum)}`
  );
  const foot = [
    '',
    `💰 <b>JAMI:</b> ${money(o.total)}`,
    `📝 <b>Izoh:</b> ${o.comment ? esc(o.comment) : '—'}`,
    `🌐 Sayt tili: ${o.lang.toUpperCase()}`,
  ].join('\n');

  // Uzun buyurtmani bir nechta xabarga bo‘lib yuboramiz
  const parts = [];
  let cur = head;
  for (const line of items) {
    if ((cur + '\n' + line).length > TG_LIMIT) { parts.push(cur); cur = `🛒 <b>USTAMARKET #${orderId}</b> (davomi)`; }
    cur += '\n' + line;
  }
  if ((cur + foot).length > TG_LIMIT) { parts.push(cur); cur = `🛒 <b>USTAMARKET #${orderId}</b> (yakun)`; }
  parts.push(cur + '\n' + foot);
  return parts;
}

async function sendTelegram(token, chatId, text) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
      signal: ctrl.signal,
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || !data.ok) {
      // Token log'ga chiqmaydi — faqat Telegram javobining tavsifi
      console.error('Telegram error:', r.status, data && data.description);
      return false;
    }
    return true;
  } catch (e) {
    console.error('Telegram request failed:', e && e.name);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(res, 405, 'method_not_allowed', 'Faqat POST so‘rovi qabul qilinadi');
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error('TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID sozlanmagan');
    return fail(res, 500, 'not_configured', 'Server hali sozlanmagan');
  }

  const ip = String((req.headers['x-forwarded-for'] || '').split(',')[0] || 'unknown').trim();
  if (rateLimited(ip)) return fail(res, 429, 'rate_limited', 'Juda ko‘p so‘rov. Birozdan so‘ng urinib ko‘ring');

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (_) { body = null; } }

  const result = validate(body);
  if (result.error) return fail(res, result.status || 400, result.error[0], result.error[1]);

  const orderId = 'UM-' + Date.now().toString(36).toUpperCase().slice(-6);
  const parts = buildMessages(result.order, orderId);
  for (const text of parts) {
    const ok = await sendTelegram(token, chatId, text);
    if (!ok) return fail(res, 502, 'telegram_failed', 'Buyurtmani yuborib bo‘lmadi. Birozdan so‘ng qayta urinib ko‘ring');
  }
  return res.status(200).json({ ok: true, orderId });
};
