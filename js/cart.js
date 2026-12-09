/* UstaMarket — savatcha va sevimlilar (localStorage). */
(function () {
  'use strict';
  window.UM = window.UM || {};
  var MAX = 99;
  var byId = {};
  UM.PRODUCTS.forEach(function (p) { byId[p.id] = p; });
  UM.byId = byId;

  function load(key) { try { var v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function emit() { document.dispatchEvent(new CustomEvent('um:cartchange')); }

  var items = load('um_cart').filter(function (i) {
    var p = byId[i && i.id]; return p && p.stock !== 'out' && Number.isInteger(i.qty) && i.qty >= 1;
  }).map(function (i) { return { id: i.id, qty: Math.min(MAX, i.qty) }; });
  var favs = load('um_favs').filter(function (id) { return byId[id]; });

  function persist() { save('um_cart', items); emit(); }
  function find(id) { for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i]; return null; }

  UM.cart = {
    MAX: MAX,
    items: function () { return items.slice(); },
    lines: function () { return items.map(function (i) { var p = byId[i.id]; return { product: p, qty: i.qty, sum: p.price * i.qty }; }); },
    count: function () { return items.reduce(function (n, i) { return n + i.qty; }, 0); },
    total: function () { return items.reduce(function (s, i) { return s + byId[i.id].price * i.qty; }, 0); },
    // true — qo‘shildi, false — 99 chegarasiga yetdi / mavjud emas
    add: function (id, qty) {
      var p = byId[id]; if (!p || p.stock === 'out') return false;
      qty = Math.max(1, Math.floor(qty) || 1);
      var it = find(id), reached = false;
      if (it) { var n = it.qty + qty; if (n > MAX) { n = MAX; reached = true; } it.qty = n; }
      else { if (qty > MAX) { qty = MAX; reached = true; } items.push({ id: id, qty: qty }); }
      persist(); return !reached;
    },
    setQty: function (id, qty) {
      var it = find(id); if (!it) return;
      qty = Math.floor(qty); if (!(qty >= 1)) qty = 1; if (qty > MAX) qty = MAX;
      it.qty = qty; persist();
    },
    remove: function (id) { items = items.filter(function (i) { return i.id !== id; }); persist(); },
    clear: function () { items = []; persist(); }
  };

  UM.favs = {
    has: function (id) { return favs.indexOf(id) > -1; },
    list: function () { return favs.slice(); },
    toggle: function (id) {
      var i = favs.indexOf(id);
      if (i > -1) favs.splice(i, 1); else favs.push(id);
      save('um_favs', favs); document.dispatchEvent(new CustomEvent('um:favchange', { detail: { id: id } }));
      return i === -1;
    }
  };
})();
