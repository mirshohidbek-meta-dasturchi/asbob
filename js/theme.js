/* UstaMarket — Tun/Kun rejimi. Tanlov localStorage'da saqlanadi. */
(function () {
  'use strict';
  window.UM = window.UM || {};
  var theme = 'dark';
  try { var s = localStorage.getItem('um_theme'); if (s === 'light' || s === 'dark') theme = s; } catch (e) {}

  function apply() {
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0b0c' : '#f4f4f5');
  }
  UM.getTheme = function () { return theme; };
  UM.toggleTheme = function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('um_theme', theme); } catch (e) {}
    apply();
  };
  apply();
})();
