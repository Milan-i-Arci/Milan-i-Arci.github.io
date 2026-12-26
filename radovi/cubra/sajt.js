/* Navigacija, korpa (samo u ovom pregledaču) i sitni pokreti. Bez spoljnih biblioteka. */
document.documentElement.classList.add('js');
(function () {
  var H = document.documentElement, $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); };
  var bur = $('.burger'), nav = $('#nav');
  function stanje(o) { H.classList.toggle('nav-da', o); bur.setAttribute('aria-expanded', o); }
  bur.addEventListener('click', function () { stanje(bur.getAttribute('aria-expanded') !== 'true'); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && H.classList.contains('nav-da')) { stanje(false); bur.focus(); } });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) stanje(false); });
  matchMedia('(min-width:1081px)').addEventListener('change', function () { stanje(false); });

  /* korpa: {g:{id:komada}, m:[{ime, s:{biljka:grama}, c:cena, n:komada}]} */
  var K = window.KORPA = {
    uzmi: function () { var k; try { k = JSON.parse(localStorage.getItem('cubra-korpa')); } catch (e) { } k = k || {}; k.g = k.g || {}; k.m = k.m || []; return k; },
    stavi: function (k) { try { localStorage.setItem('cubra-korpa', JSON.stringify(k)); } catch (e) { } K.broj(true); dispatchEvent(new Event('korpa')); },
    broj: function (skok) { var k = K.uzmi(), n = 0; Object.keys(k.g).forEach(function (i) { n += k.g[i]; }); k.m.forEach(function (x) { n += x.n; }); $$('[data-broj]').forEach(function (b) { b.textContent = n; b.hidden = !n; if (skok) { b.parentElement.classList.remove('skok'); void b.offsetWidth; b.parentElement.classList.add('skok'); } }); },
    din: function (c) { return String(c).replace(/\B(?=(\d{3})+$)/g, '.') + ' din'; },
    javi: function (b) { b.classList.add('jeste'); clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove('jeste'); }, 1500); }
  };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-dodaj]'); if (!b) return; var k = K.uzmi(), i = b.dataset.dodaj; k.g[i] = (k.g[i] || 0) + 1; K.stavi(k); K.javi(b); });
  K.broj(); addEventListener('storage', function () { K.broj(); dispatchEvent(new Event('korpa')); });

  /* berba: slika prati korak koji se čita */
  var be = $('[data-berba]');
  if (be) { var sl = $$('.b-slike img', be), li = $$('[data-b]', be), io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (!e.isIntersecting) return; var n = +e.target.dataset.b; li.forEach(function (x, i) { x.classList.toggle('tu', i === n); }); sl.forEach(function (x, i) { x.classList.toggle('tu', i <= n); }); }); }, { rootMargin: '-48% 0px -48% 0px' }); li.forEach(function (x) { io.observe(x); }); li[0].classList.add('tu'); sl.forEach(function (x) { x.loading = 'eager'; }); }

  /* polica: strelice i prevlačenje mišem */
  var tr = $('.traka-r');
  if (tr) {
    var l = $('.strelice [data-l]'), d = $('.strelice [data-d]'), k = function () { l.disabled = tr.scrollLeft < 8; d.disabled = tr.scrollLeft > tr.scrollWidth - tr.clientWidth - 8; }, kor = function (s) { tr.scrollBy({ left: s * (tr.firstElementChild.offsetWidth + 24), behavior: 'smooth' }); };
    l.addEventListener('click', function () { kor(-1); }); d.addEventListener('click', function () { kor(1); }); tr.addEventListener('scroll', k, { passive: true }); addEventListener('resize', k); k();
  }

  /* poseta: izohipse se iscrtaju, a oznake stoje na pravom mestu na karti (viewBox 600×420, slice) */
  var po = $('.poseta');
  if (po) {
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { po.classList.add('tu'); o.disconnect(); } }, { threshold: .15 }).observe(po);
    var mesto = function () { var m = $('.mapa'), w = m.clientWidth, h = m.clientHeight, s = Math.max(w / 600, h / 420); [['.vrh-t', 300, 208], ['.mi', 357, 53]].forEach(function (a) { var t = $(a[0]); t.style.left = (w - 600 * s) / 2 + a[1] * s - 6 + 'px'; t.style.top = (h - 420 * s) / 2 + a[2] * s - 12 + 'px'; }); };
    mesto(); addEventListener('resize', mesto);
    var s = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Belgrade' })), m = s.getMonth() + 1, dan = s.getDay(), c = s.getHours(), leto = m >= 4 && m <= 10, ot = leto ? c >= 9 && c < 19 : (dan === 0 || dan > 4) && c >= 10 && c < 16;
    $('[data-sada]').textContent = ot ? 'Otvoreno sada' : 'Sada je zatvoreno';
  }
})();
