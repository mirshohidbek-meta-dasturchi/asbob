// Telegram'ga haqiqiy so‘rov yubormasdan /api/order ni tekshiradi (fetch soxta).
process.env.TELEGRAM_BOT_TOKEN = 'TEST_TOKEN';
process.env.TELEGRAM_CHAT_ID = '12345';
const sent = [];
let tgOk = true;
global.fetch = async (url, opts) => {
  sent.push({ url, body: JSON.parse(opts.body) });
  return { ok: tgOk, json: async () => ({ ok: tgOk, description: 'mock' }) };
};
const handler = require('../api/order.js');
const catalog = require('../api/_catalog.json');
const mkRes = () => { const r = { headers: {}, setHeader(k, v) { r.headers[k] = v; }, status(c) { r.code = c; return r; }, json(b) { r.body = b; return r; } }; return r; };
const call = async (method, body, ip = '1.1.1.' + Math.random()) => { const res = mkRes(); await handler({ method, body, headers: { 'x-forwarded-for': ip } }, res); return res; };
const good = () => ({ customer: { name: 'Ali Valiyev', phone: '+998901234567', address: 'Toshkent, Chilonzor 5', comment: '<b>test</b>' }, items: [{ id: 1, qty: 2, price: catalog[1].price }, { id: 2, qty: 1, price: catalog[2].price }], total: catalog[1].price * 2 + catalog[2].price, lang: 'uz', website: '' });
let fails = 0;
const t = (name, cond) => { console.log((cond ? 'OK   ' : 'FAIL ') + name); if (!cond) fails++; };
(async () => {
  let r = await call('GET'); t('GET -> 405', r.code === 405);
  r = await call('POST', good()); t('valid order -> 200', r.code === 200 && r.body.ok);
  t('token only in URL, not in text', sent[0].url.includes('TEST_TOKEN') && !sent[0].body.text.includes('TEST_TOKEN'));
  t('message has header/total', sent[0].body.text.includes('YANGI BUYURTMA') && sent[0].body.text.includes('JAMI'));
  t('html escaped', sent[0].body.text.includes('&lt;b&gt;test'));
  let b = good(); b.customer.name = ''; r = await call('POST', b); t('empty name -> 400', r.code === 400);
  b = good(); b.customer.phone = 'abc'; r = await call('POST', b); t('bad phone -> 400', r.code === 400);
  b = good(); b.items = []; r = await call('POST', b); t('empty cart -> 400', r.code === 400);
  b = good(); b.items[0].qty = 0; r = await call('POST', b); t('qty 0 -> 400', r.code === 400);
  b = good(); b.items[0].qty = 1.5; r = await call('POST', b); t('qty fractional -> 400', r.code === 400);
  b = good(); b.items[0].price = 1; r = await call('POST', b); t('tampered price -> 409', r.code === 409);
  b = good(); b.items[0].id = 9999; r = await call('POST', b); t('unknown product -> 400', r.code === 400);
  b = good(); b.total = 5; r = await call('POST', b); t('wrong total -> 409', r.code === 409);
  b = good(); b.website = 'bot'; r = await call('POST', b); t('honeypot -> 400', r.code === 400);
  const outId = Object.keys(catalog).find((k) => catalog[k].stock === 'out');
  b = good(); b.items = [{ id: Number(outId), qty: 1, price: catalog[outId].price }]; b.total = catalog[outId].price; r = await call('POST', b); t('out of stock -> 400', r.code === 400);
  // 70 xil mahsulot — xabar bo‘linishi
  const all = Object.keys(catalog).filter((k) => catalog[k].stock !== 'out');
  b = good(); b.items = all.map((k) => ({ id: Number(k), qty: 99, price: catalog[k].price })); b.total = all.reduce((s, k) => s + catalog[k].price * 99, 0);
  sent.length = 0; r = await call('POST', b); t('large order -> 200, split into chunks', r.code === 200 && sent.length > 1 && sent.every((s) => s.body.text.length < 4096));
  tgOk = false; r = await call('POST', good()); t('telegram failure -> 502', r.code === 502); tgOk = true;
  delete process.env.TELEGRAM_BOT_TOKEN; r = await call('POST', good()); t('missing env -> 500', r.code === 500);
  process.env.TELEGRAM_BOT_TOKEN = 'TEST_TOKEN';
  const ip = '9.9.9.9'; let last; for (let i = 0; i < 7; i++) last = await call('POST', good(), ip); t('rate limit -> 429', last.code === 429);
  console.log(fails ? `\n${fails} ta test o‘tmadi` : '\nBarcha testlar o‘tdi'); process.exit(fails ? 1 : 0);
})();
