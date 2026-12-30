/* Orman sa tri police: jezičci, strelice ili prevlačenje prstom. Svih 24 proizvoda je na najviše dva dodira. */
(function () {
  var O = document.querySelector('[data-polica]'); if (!O) return;
  var $$ = function (s) { return [].slice.call(O.querySelectorAll(s)); }, kl = O.querySelector('.p-klizac'), str = $$('.p-str'), tab = $$('[data-p]'), l = O.querySelector('.strelice [data-l]'), d = O.querySelector('.strelice [data-d]'), n = 0, x0 = null, y0 = 0, dx = 0;
  function idi(k) {
    n = Math.max(0, Math.min(str.length - 1, k)); kl.style.transform = 'translate3d(' + -100 * n + '%,0,0)';
    str.forEach(function (s, i) { s.inert = i !== n; }); tab.forEach(function (t, i) { t.setAttribute('aria-pressed', i === n); }); l.disabled = !n; d.disabled = n === str.length - 1;
  }
  tab.forEach(function (t, i) { t.addEventListener('click', function () { idi(i); }); });
  l.addEventListener('click', function () { idi(n - 1); }); d.addEventListener('click', function () { idi(n + 1); });
  kl.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; }, { passive: true });
  kl.addEventListener('touchmove', function (e) { if (x0 === null) return; dx = e.touches[0].clientX - x0; if (Math.abs(e.touches[0].clientY - y0) > Math.abs(dx)) { x0 = null; dx = 0; } }, { passive: true });
  kl.addEventListener('touchend', function () { if (x0 !== null && Math.abs(dx) > 48) idi(n + (dx < 0 ? 1 : -1)); x0 = null; });
  /* slike sa druge dve police stignu čim se orman približi, da listanje ne čeka */
  new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); $$('img').forEach(function (i) { i.loading = 'eager'; }); } }, { rootMargin: '60% 0px' }).observe(O);
  idi(0);
})();
