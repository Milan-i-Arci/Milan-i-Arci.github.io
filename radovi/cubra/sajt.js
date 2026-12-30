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
})();
