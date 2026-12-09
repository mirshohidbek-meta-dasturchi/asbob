/* UstaMarket — asosiy interfeys mantiqi. */
(function () {
  'use strict';
  var UM = window.UM;

  /* ====== SOZLAMALAR: o‘zingizning aloqa ma’lumotlaringizni kiriting ====== */
  var CONFIG = {
    phone: '+998 00 000 00 00',   // TODO: haqiqiy telefon raqami
    telegram: 'YOUR_TELEGRAM',    // TODO: Telegram username (@ belgisisiz)
    instagram: '',                // masalan: https://instagram.com/akkaunt  (bo‘sh bo‘lsa yashiriladi)
    facebook: ''                  // masalan: https://facebook.com/sahifa    (bo‘sh bo‘lsa yashiriladi)
  };
  var PAGE = 12;
  var PHONE_RE = /^\+?[0-9][0-9\s\-()]{7,17}$/;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var state = { query: '', cat: 'all', sort: 'default', shown: PAGE };
  var catById = {}; UM.CATEGORIES.forEach(function (c) { catById[c.id] = c; });
  var lastFocus = null;

  /* ====== Toast ====== */
  function toast(key) {
    var box = $('#toasts'), el = document.createElement('div');
    el.className = 'toast'; el.textContent = UM.t(key); box.appendChild(el);
    setTimeout(function () { el.classList.add('out'); setTimeout(function () { el.remove(); }, 320); }, 1900);
  }

  /* ====== Rasm zaxirasi ====== */
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && !t.dataset.failed) { t.dataset.failed = '1'; t.src = 'assets/images/fallback.svg'; }
  }, true);

  /* ====== Mahsulot kartochkasi ====== */
  var heart = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M20.8 4.6a5.500 5.500 0 00-7.800 0L12 5.700l-1-1.100a5.500 5.500 0 00-7.800 7.800l1 1.100L12 21.200l7.800-7.700 1-1.100a5.500 5.500 0 000-7.800z"/></svg>';
  function stockTag(p) { return p.stock === 'out' ? '<span class="tag out">' + UM.t('p.out') + '</span>' : p.stock === 'low' ? '<span class="tag low">' + UM.t('p.low') + '</span>' : ''; }

  function cardHTML(p, i) {
    var name = esc(UM.pick(p.name)), out = p.stock === 'out', fav = UM.favs.has(p.id);
    return '<article class="card' + (out ? ' is-out' : '') + '" data-id="' + p.id + '" style="animation-delay:' + Math.min(i, 11) * 35 + 'ms">' +
      '<div class="card-img" data-act="details" role="button" tabindex="0" aria-label="' + name + '">' +
        '<img src="' + p.image + '" alt="' + name + '" loading="lazy" width="400" height="400">' +
        '<div class="tags">' + (p.isNew ? '<span class="tag">' + UM.t('p.new') + '</span>' : '') + (p.popular ? '<span class="tag pop">' + UM.t('p.popular') + '</span>' : '') + stockTag(p) + '</div>' +
      '</div>' +
      '<button class="fav' + (fav ? ' on' : '') + '" type="button" data-act="fav" aria-pressed="' + fav + '" aria-label="' + UM.t(fav ? 'p.unfav' : 'p.fav') + '" title="' + UM.t(fav ? 'p.unfav' : 'p.fav') + '">' + heart + '</button>' +
      '<div class="card-body">' +
        '<span class="cat-label">' + esc(UM.pick(catById[p.cat].name)) + '</span>' +
        '<button class="card-title" type="button" data-act="details">' + name + '</button>' +
        '<p class="card-desc">' + esc(UM.pick(p.desc)) + '</p>' +
        '<div class="price-row"><span class="price">' + UM.money(p.price) + '</span><span class="code">' + p.code + '</span></div>' +
        '<div class="card-actions">' +
          '<div class="qty"><button type="button" data-act="dec" aria-label="' + UM.t('p.dec') + '" disabled>−</button><output aria-live="polite">1</output><button type="button" data-act="inc" aria-label="' + UM.t('p.inc') + '">+</button></div>' +
          '<button class="btn btn-primary add-btn" type="button" data-act="add"' + (out ? ' disabled' : '') + '>' + UM.t(out ? 'p.outbtn' : 'p.add') + '</button>' +
          '<button class="detail-btn" type="button" data-act="details">' + UM.t('p.details') + '</button>' +
        '</div>' +
      '</div></article>';
  }

  /* ====== Qidiruv, filtr, saralash ====== */
  function matches(p, q) {
    if (!q) return true;
    var hay = (p.name.uz + ' ' + p.name.ru + ' ' + p.name.en + ' ' + p.code).toLowerCase();
    return q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
  }
  function filtered() {
    var q = state.query.trim();
    var list = UM.PRODUCTS.filter(function (p) {
      if (state.cat !== 'all' && p.cat !== state.cat) return false;
      if (state.sort === 'fav' && !UM.favs.has(p.id)) return false;
      return matches(p, q);
    });
    if (state.sort === 'asc') list.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === 'desc') list.sort(function (a, b) { return b.price - a.price; });
    else if (state.sort === 'new') list.sort(function (a, b) { return (b.isNew - a.isNew) || (b.id - a.id); });
    return list;
  }

  function renderCatalog() {
    var list = filtered(), grid = $('#productGrid');
    var part = list.slice(0, state.shown);
    grid.innerHTML = part.map(cardHTML).join('');
    $('#resultCount').textContent = UM.t('catalog.found') + ' ' + list.length + ' ' + UM.t('catalog.items');
    var empty = list.length === 0;
    $('#emptyState').hidden = !empty;
    $('#emptyText').textContent = UM.t(state.sort === 'fav' && !state.query && state.cat === 'all' ? 'catalog.emptyfav' : 'catalog.empty');
    $('#moreBtn').hidden = list.length <= state.shown;
  }
  function renderFeatured() {
    $('#popularGrid').innerHTML = UM.PRODUCTS.filter(function (p) { return p.popular; }).map(cardHTML).join('');
    $('#newGrid').innerHTML = UM.PRODUCTS.filter(function (p) { return p.isNew; }).map(cardHTML).join('');
  }
  function renderCategories() {
    var counts = {}, first = {};
    UM.PRODUCTS.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; if (!first[p.cat]) first[p.cat] = p; });
    $('#catGrid').innerHTML = UM.CATEGORIES.map(function (c) {
      return '<button class="cat-card" type="button" data-cat="' + c.id + '"><div class="cat-thumb"><img src="' + first[c.id].image + '" alt="" loading="lazy"></div>' +
        '<strong>' + c.icon + ' ' + esc(UM.pick(c.name)) + '</strong><span>' + counts[c.id] + ' ' + UM.t('cats.count') + '</span></button>';
    }).join('');
    var sel = $('#catFilter'), cur = state.cat;
    sel.innerHTML = '<option value="all">' + UM.t('catalog.allcats') + '</option>' + UM.CATEGORIES.map(function (c) {
      return '<option value="' + c.id + '">' + esc(UM.pick(c.name)) + '</option>';
    }).join('');
    sel.value = cur;
  }
  function renderAll() { renderFeatured(); renderCategories(); renderCatalog(); }

  function goProducts() { var el = $('#products'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  /* ====== Savatcha ====== */
  function renderCart() {
    var lines = UM.cart.lines(), body = $('#cartBody');
    var n = UM.cart.count();
    var badge = $('#cartCount'); badge.textContent = n > 99 ? '99+' : n;
    badge.classList.add('bump'); setTimeout(function () { badge.classList.remove('bump'); }, 250);
    $('#cartFoot').hidden = lines.length === 0;
    $('#cartTotal').textContent = UM.money(UM.cart.total());
    if (!lines.length) {
      body.innerHTML = '<div class="cart-empty"><div class="empty-ico">🛒</div><h4>' + UM.t('cart.empty') + '</h4><p>' + UM.t('cart.emptyhint') + '</p><button class="btn btn-ghost" type="button" data-act="continue">' + UM.t('cart.continue') + '</button></div>';
      return;
    }
    body.innerHTML = lines.map(function (l) {
      var p = l.product, name = esc(UM.pick(p.name));
      return '<div class="cart-item" data-id="' + p.id + '"><img src="' + p.image + '" alt="' + name + '">' +
        '<div><div class="ci-name">' + name + '</div><div class="ci-unit">' + UM.money(p.price) + ' / ' + UM.t('cart.each') + '</div>' +
        '<div class="ci-row"><div class="qty"><button type="button" data-act="c-dec" aria-label="' + UM.t('p.dec') + '"' + (l.qty <= 1 ? ' disabled' : '') + '>−</button><output>' + l.qty + '</output><button type="button" data-act="c-inc" aria-label="' + UM.t('p.inc') + '">+</button></div>' +
        '<span class="ci-sum">' + UM.money(l.sum) + '</span></div>' +
        '<button class="ci-remove" type="button" data-act="c-del">' + UM.t('cart.remove') + '</button></div></div>';
    }).join('');
  }

  /* ====== Modal / drawer boshqaruvi ====== */
  function anyOpen() { return $$('.modal').some(function (m) { return !m.hidden; }) || $('#cartDrawer').classList.contains('open'); }
  function openModal(id) {
    lastFocus = document.activeElement;
    var m = $('#' + id); m.hidden = false; document.body.classList.add('lock');
    var f = m.querySelector('input:not(.hp),button:not([data-close])') || m.querySelector('button'); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 30);
  }
  function closeModal(m) {
    m.hidden = true; if (!anyOpen()) document.body.classList.remove('lock');
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }
  function openCart() { lastFocus = document.activeElement; $('#cartOverlay').hidden = false; var d = $('#cartDrawer'); d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); $('#cartClose').focus({ preventScroll: true }); }
  function closeCart() { $('#cartOverlay').hidden = true; var d = $('#cartDrawer'); d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); if (!anyOpen()) document.body.classList.remove('lock'); }
  function closeAll() { $$('.modal').forEach(function (m) { if (!m.hidden) closeModal(m); }); if ($('#cartDrawer').classList.contains('open')) closeCart(); }

  /* ====== Batafsil oynasi ====== */
  var currentProduct = null;
  function renderProductModal() {
    var p = currentProduct; if (!p) return;
    var name = esc(UM.pick(p.name)), out = p.stock === 'out', fav = UM.favs.has(p.id);
    var stockTxt = p.stock === 'out' ? '<span class="stock-out">' + UM.t('p.out') + '</span>' : p.stock === 'low' ? '<span class="stock-low">' + UM.t('p.low') + '</span>' : '<span class="stock-in">' + UM.t('p.in') + '</span>';
    $('#pmBody').innerHTML = '<div class="pm-img"><img src="' + p.image + '" alt="' + name + '"></div>' +
      '<div data-id="' + p.id + '"><h3 id="pmTitle">' + name + '</h3>' +
      '<div class="pm-price">' + UM.money(p.price) + '</div><p class="pm-note">' + UM.t('p.sample') + '</p>' +
      '<p>' + esc(UM.pick(p.desc)) + '</p>' +
      '<ul class="pm-meta"><li><span>' + UM.t('p.category') + '</span><b>' + esc(UM.pick(catById[p.cat].name)) + '</b></li><li><span>' + UM.t('p.code') + '</span><b>' + p.code + '</b></li><li><span>' + UM.t('p.availability') + '</span>' + stockTxt + '</li></ul>' +
      '<div class="pm-actions"><div class="qty"><button type="button" data-act="dec" aria-label="' + UM.t('p.dec') + '" disabled>−</button><output aria-live="polite">1</output><button type="button" data-act="inc" aria-label="' + UM.t('p.inc') + '">+</button></div>' +
      '<button class="btn btn-primary" type="button" data-act="add"' + (out ? ' disabled' : '') + '>' + UM.t(out ? 'p.outbtn' : 'p.add') + '</button>' +
      '<button class="icon-btn fav-inline" type="button" data-act="fav" aria-pressed="' + fav + '" aria-label="' + UM.t(fav ? 'p.unfav' : 'p.fav') + '" style="' + (fav ? 'color:#ef4444' : '') + '">' + (fav ? '♥' : '♡') + '</button></div></div>';
  }
  function openDetails(id) { currentProduct = UM.byId[id]; if (!currentProduct) return; renderProductModal(); openModal('productModal'); }

  /* ====== Delegatsiya: kartochka tugmalari ====== */
  document.addEventListener('click', function (e) {
    var cat = e.target.closest('[data-cat]');
    if (cat) { state.cat = cat.getAttribute('data-cat'); state.shown = PAGE; $('#catFilter').value = state.cat; renderCatalog(); goProducts(); return; }
    var btn = e.target.closest('[data-act]'); if (!btn) return;
    var act = btn.getAttribute('data-act'), holder = btn.closest('[data-id]'), id = holder ? Number(holder.getAttribute('data-id')) : 0;
    var out = holder && holder.querySelector('.qty output');

    if (act === 'register') { e.preventDefault(); closeNav(); onRegClick(); return; }
    if (act === 'inc' || act === 'dec') {
      var v = Number(out.textContent) + (act === 'inc' ? 1 : -1);
      if (v > UM.cart.MAX) { v = UM.cart.MAX; toast('toast.max'); }
      v = Math.max(1, v); out.textContent = v;
      var d = holder.querySelector('[data-act="dec"]'); d.disabled = v <= 1; return;
    }
    if (act === 'add') {
      var ok = UM.cart.add(id, Number(out ? out.textContent : 1));
      toast(ok ? 'toast.added' : 'toast.max');
      if (out) { out.textContent = '1'; holder.querySelector('[data-act="dec"]').disabled = true; }
      return;
    }
    if (act === 'fav') {
      var on = UM.favs.toggle(id); toast(on ? 'toast.fav' : 'toast.unfav'); return;
    }
    if (act === 'details') { openDetails(id); return; }
    if (act === 'c-inc') { var it = UM.cart.items().filter(function (x) { return x.id === id; })[0]; if (it && it.qty >= UM.cart.MAX) toast('toast.max'); else UM.cart.setQty(id, it.qty + 1); return; }
    if (act === 'c-dec') { var it2 = UM.cart.items().filter(function (x) { return x.id === id; })[0]; if (it2) UM.cart.setQty(id, it2.qty - 1); return; }
    if (act === 'c-del') { UM.cart.remove(id); toast('toast.removed'); return; }
    if (act === 'continue') { closeCart(); goProducts(); return; }
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.card-img[data-act="details"]')) { e.preventDefault(); openDetails(Number(e.target.closest('[data-id]').getAttribute('data-id'))); }
    if (e.key === 'Escape') { closeAll(); closeLang(); if (!$('#searchPanel').hidden) toggleSearch(false); }
  });
  // modal fonini yoki ✕ ni bosganda yopish
  $$('.modal').forEach(function (m) {
    m.addEventListener('mousedown', function (e) { if (e.target === m) closeModal(m); });
    m.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) closeModal(m); });
  });
  $('#cartOverlay').addEventListener('click', closeCart);
  $('#cartClose').addEventListener('click', closeCart);
  $('#cartBtn').addEventListener('click', openCart);
  $('#clearCart').addEventListener('click', function () { UM.cart.clear(); toast('toast.cleared'); });

  /* ====== Qidiruv (navbar + katalog bir-biriga ulangan) ====== */
  function setQuery(v, from) {
    state.query = v; state.shown = PAGE;
    if (from !== 'nav') $('#navSearch').value = v;
    if (from !== 'cat') $('#catSearch').value = v;
    renderCatalog();
  }
  function toggleSearch(open) {
    var panel = $('#searchPanel'); panel.hidden = !open; $('#searchToggle').setAttribute('aria-expanded', String(open));
    if (open) setTimeout(function () { $('#navSearch').focus(); }, 30);
  }
  $('#searchToggle').addEventListener('click', function () { toggleSearch($('#searchPanel').hidden); });
  $('#searchClose').addEventListener('click', function () { toggleSearch(false); });
  var scrolled = false;
  $('#navSearch').addEventListener('input', function (e) { setQuery(e.target.value, 'nav'); if (e.target.value.trim() && !scrolled) { scrolled = true; goProducts(); } if (!e.target.value.trim()) scrolled = false; });
  $('#catSearch').addEventListener('input', function (e) { setQuery(e.target.value, 'cat'); });
  $('#catFilter').addEventListener('change', function (e) { state.cat = e.target.value; state.shown = PAGE; renderCatalog(); });
  $('#sortSelect').addEventListener('change', function (e) { state.sort = e.target.value; state.shown = PAGE; renderCatalog(); });
  $('#moreBtn').addEventListener('click', function () { state.shown += PAGE; renderCatalog(); });
  $('#resetFilters').addEventListener('click', function () {
    state = { query: '', cat: 'all', sort: 'default', shown: PAGE };
    $('#catSearch').value = ''; $('#navSearch').value = ''; $('#catFilter').value = 'all'; $('#sortSelect').value = 'default'; renderCatalog();
  });

  /* ====== Navbar: menyu, til, rejim ====== */
  function closeNav() { $('#navLinks').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); }
  $('#burger').addEventListener('click', function () { var o = $('#navLinks').classList.toggle('open'); this.setAttribute('aria-expanded', String(o)); });
  $$('#navLinks a[href^="#"]:not([data-action])').forEach(function (a) { a.addEventListener('click', closeNav); });
  document.addEventListener('click', function (e) { if (!e.target.closest('#navbar')) closeNav(); if (!e.target.closest('#lang')) closeLang(); });

  function closeLang() { $('#langMenu').hidden = true; $('#langBtn').setAttribute('aria-expanded', 'false'); }
  $('#langBtn').addEventListener('click', function () { var h = $('#langMenu').hidden; $('#langMenu').hidden = !h; this.setAttribute('aria-expanded', String(h)); });
  $('#langMenu').addEventListener('click', function (e) { var b = e.target.closest('[data-lang]'); if (b) { UM.setLang(b.getAttribute('data-lang')); closeLang(); } });
  $('#themeBtn').addEventListener('click', UM.toggleTheme);

  function syncLangUI() {
    var l = UM.getLang();
    $('#langFlag').textContent = UM.FLAGS[l]; $('#langCode').textContent = l.toUpperCase();
    $$('#langMenu [data-lang]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-lang') === l); b.setAttribute('aria-selected', String(b.getAttribute('data-lang') === l)); });
  }

  // Scroll spy
  var links = $$('#navLinks a[href^="#"]:not([data-action])');
  var spy = ['home', 'products', 'categories', 'about', 'contact'];
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spy.forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ====== Buyurtma ====== */
  function fieldErr(form, name, on) { var f = form.elements[name]; if (f) f.classList.toggle('invalid', !!on); }
  function showErr(el, key) { el.textContent = UM.t(key); el.hidden = false; el.dataset.key = key; }
  function hideErr(el) { el.hidden = true; delete el.dataset.key; }

  function renderCheckoutItems() {
    $('#coItems').innerHTML = UM.cart.lines().map(function (l) {
      return '<li><span>' + esc(UM.pick(l.product.name)) + ' × ' + l.qty + '</span><span>' + UM.money(l.sum) + '</span></li>';
    }).join('');
    $('#coTotal').textContent = UM.money(UM.cart.total());
  }
  $('#checkoutBtn').addEventListener('click', function () {
    if (!UM.cart.count()) return;
    closeCart(); hideErr($('#coError')); $$('#checkoutForm .input').forEach(function (i) { i.classList.remove('invalid'); });
    renderCheckoutItems(); openModal('checkoutModal');
  });
  $('#checkoutForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    var f = e.target, errBox = $('#coError'), btn = $('#coSubmit');
    var v = { name: f.name.value.trim(), phone: f.phone.value.trim(), address: f.address.value.trim(), comment: f.comment.value.trim() };
    hideErr(errBox);
    var key = null;
    fieldErr(f, 'name', v.name.length < 2); fieldErr(f, 'phone', !PHONE_RE.test(v.phone)); fieldErr(f, 'address', v.address.length < 5);
    if (!UM.cart.count()) key = 'co.err.cart';
    else if (v.name.length < 2) key = 'co.err.name';
    else if (!PHONE_RE.test(v.phone)) key = 'co.err.phone';
    else if (v.address.length < 5) key = 'co.err.address';
    if (key) { showErr(errBox, key); return; }

    var payload = {
      customer: v, lang: UM.getLang(), total: UM.cart.total(), website: f.website.value,
      items: UM.cart.items().map(function (i) { return { id: i.id, qty: i.qty, price: UM.byId[i.id].price }; })
    };
    btn.disabled = true; btn.textContent = UM.t('co.sending');
    try {
      var res = await UM.sendOrder(payload);
      // Faqat Telegram'ga yuborilgandan KEYIN muvaffaqiyat ko‘rsatiladi
      UM.cart.clear(); f.reset(); closeModal($('#checkoutModal'));
      $('#okId').textContent = res.orderId || '—'; openModal('successModal');
    } catch (err) {
      showErr(errBox, err.errKey || 'co.err.server');
    } finally {
      btn.disabled = false; btn.textContent = UM.t('co.submit');
    }
  });
  $('#checkoutForm').addEventListener('input', function (e) { e.target.classList.remove('invalid'); });

  /* ====== Ro‘yxatdan o‘tish (DEMO — haqiqiy autentifikatsiya emas) ====== */
  var user = null;
  try { user = JSON.parse(localStorage.getItem('um_demo_user')); } catch (e) {}
  if (!user || typeof user.name !== 'string') user = null;
  function renderUser() {
    var b = $('#regBtn');
    if (user) { b.textContent = '👤 ' + (user.name.length > 12 ? user.name.slice(0, 12) + '…' : user.name); b.removeAttribute('data-i18n'); b.title = UM.t('nav.logout'); }
    else { b.setAttribute('data-i18n', 'nav.register'); b.textContent = UM.t('nav.register'); b.removeAttribute('title'); }
    $$('.mobile-only').forEach(function (a) { a.textContent = user ? '👤 ' + user.name + ' — ' + UM.t('nav.logout') : UM.t('nav.register'); });
  }
  function onRegClick() {
    if (user) { user = null; try { localStorage.removeItem('um_demo_user'); } catch (e) {} renderUser(); toast('toast.logout'); return; }
    hideErr($('#regError')); openModal('regModal');
  }
  $('#regBtn').addEventListener('click', onRegClick);
  $('#regForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, name = f.name.value.trim(), contact = f.contact.value.trim(), p1 = f.pass.value, p2 = f.pass2.value, box = $('#regError');
    var digits = contact.replace(/\D/g, '');
    var contactOk = EMAIL_RE.test(contact) || (PHONE_RE.test(contact) && digits.length >= 9);
    var key = name.length < 2 ? 'reg.err.name' : !contactOk ? 'reg.err.contact' : p1.length < 6 ? 'reg.err.pass' : p1 !== p2 ? 'reg.err.match' : null;
    ['name', 'contact', 'pass', 'pass2'].forEach(function (n) { fieldErr(f, n, false); });
    if (key) { showErr(box, key); fieldErr(f, { 'reg.err.name': 'name', 'reg.err.contact': 'contact', 'reg.err.pass': 'pass', 'reg.err.match': 'pass2' }[key], true); return; }
    // Parol saqlanmaydi va hech qayerga yuborilmaydi — faqat ism va aloqa (demo).
    user = { name: name, contact: contact };
    try { localStorage.setItem('um_demo_user', JSON.stringify(user)); } catch (e2) {}
    f.reset(); hideErr(box); closeModal($('#regModal')); renderUser(); toast('reg.ok');
  });
  $('#regForm').addEventListener('input', function (e) { e.target.classList.remove('invalid'); });

  /* ====== Aloqa ma’lumotlari ====== */
  function applyContacts() {
    var tel = CONFIG.phone.replace(/[^\d+]/g, ''), tg = 'https://t.me/' + CONFIG.telegram;
    $$('.c-phone,.c-call-text').forEach(function (el) { el.textContent = CONFIG.phone; });
    $$('.c-call,.c-call-text').forEach(function (el) { el.href = 'tel:' + tel; });
    $$('.c-tg,.c-tglink-text').forEach(function (el) { el.textContent = '@' + CONFIG.telegram; });
    $$('.c-tglink,.c-tglink-text').forEach(function (el) { el.href = tg; });
    [['c-ig', CONFIG.instagram], ['c-fb', CONFIG.facebook]].forEach(function (x) {
      $$('.' + x[0]).forEach(function (el) { if (x[1]) el.href = x[1]; else el.hidden = true; });
    });
  }

  /* ====== Til / hodisalar ====== */
  document.addEventListener('um:langchange', function () {
    syncLangUI(); renderAll(); renderCart(); renderUser();
    $$('#sortSelect option').forEach(function (o) { o.textContent = UM.t('sort.' + o.value); });
    if (!$('#productModal').hidden) renderProductModal();
    if (!$('#checkoutModal').hidden) { renderCheckoutItems(); var eb = $('#coError'); if (eb.dataset.key) eb.textContent = UM.t(eb.dataset.key); }
    var rb = $('#regError'); if (rb.dataset.key) rb.textContent = UM.t(rb.dataset.key);
    $('#coSubmit').textContent = UM.t('co.submit');
  });
  document.addEventListener('um:cartchange', function () {
    renderCart();
    if (!$('#checkoutModal').hidden) { if (!UM.cart.count()) closeModal($('#checkoutModal')); else renderCheckoutItems(); }
  });
  document.addEventListener('um:favchange', function (e) {
    var id = e.detail.id, on = UM.favs.has(id);
    $$('.card[data-id="' + id + '"] .fav').forEach(function (b) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', UM.t(on ? 'p.unfav' : 'p.fav')); b.title = UM.t(on ? 'p.unfav' : 'p.fav'); });
    if (state.sort === 'fav') renderCatalog();
    if (!$('#productModal').hidden && currentProduct && currentProduct.id === id) renderProductModal();
  });

  /* ====== Boshlash ====== */
  $('#statProducts').textContent = UM.PRODUCTS.length;
  $('#statCats').textContent = UM.CATEGORIES.length;
  $('#year').textContent = new Date().getFullYear();
  applyContacts();
  UM.applyTranslations(); syncLangUI(); renderAll(); renderCart(); renderUser();
  $$('#sortSelect option').forEach(function (o) { o.textContent = UM.t('sort.' + o.value); });
})();
