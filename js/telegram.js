/* UstaMarket — buyurtmani /api/order ga yuboradi.
 * DIQQAT: bot tokeni bu yerda YO‘Q va bo‘lmasligi kerak. Token faqat Vercel Environment Variables'da.
 */
(function () {
  'use strict';
  window.UM = window.UM || {};

  // Natija: { ok:true, orderId } yoki Error (err.errKey — language.js dagi 'co.err.*' kaliti)
  UM.sendOrder = async function (payload) {
    var res;
    try {
      res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      var ne = new Error('network'); ne.errKey = 'co.err.network'; throw ne;
    }
    var data = null;
    try { data = await res.json(); } catch (e) {}
    if (res.ok && data && data.ok) return data;

    var key = 'co.err.server';
    if (res.status === 404 || res.status === 405 && !data) key = 'co.err.notfound';
    else if (data && data.code === 'not_configured') key = 'co.err.config';
    else if (res.status === 409) key = 'co.err.price';
    else if (res.status === 429) key = 'co.err.limit';
    else if (data && data.code === 'out_of_stock') key = 'co.err.stock';
    var err = new Error((data && data.message) || 'order_failed');
    err.errKey = key; throw err;
  };
})();
