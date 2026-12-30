/* Navigacija, korpa (samo u ovom pregledaču) i otkrivanje. Bez spoljnih biblioteka. */
document.documentElement.classList.add('js');
(function () {
  var H = document.documentElement, $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); };
  var bur = $('.burger'), nav = $('#nav'), vrh = $('.vrh');
  function stanje(o) { H.classList.toggle('nav-da', o); bur.setAttribute('aria-expanded', o); }
  bur.addEventListener('click', function () { stanje(bur.getAttribute('aria-expanded') !== 'true'); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && H.classList.contains('nav-da')) { stanje(false); bur.focus(); } });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) stanje(false); }); matchMedia('(min-width:1081px)').addEventListener('change', function () { stanje(false); });
  function sk() { vrh.classList.toggle('pun', scrollY > 30); } addEventListener('scroll', sk, { passive: true }); sk();

  /* korpa: {g:{id:komada}, a:[{t:akvarijum, s:{riba:komada}}]} */
  var K = window.KORPA = {
    uzmi: function () { var k; try { k = JSON.parse(localStorage.getItem('tiha-voda-korpa')); } catch (e) { } k = k || {}; k.g = k.g || {}; k.a = k.a || []; return k; },
    stavi: function (k) { try { localStorage.setItem('tiha-voda-korpa', JSON.stringify(k)); } catch (e) { } K.broj(true); dispatchEvent(new Event('korpa')); },
    broj: function (skok) { var k = K.uzmi(), n = k.a.length; Object.keys(k.g).forEach(function (i) { n += k.g[i]; }); $$('[data-broj]').forEach(function (b) { b.textContent = n; b.hidden = !n; if (skok) { b.parentElement.classList.remove('skok'); void b.offsetWidth; b.parentElement.classList.add('skok'); } }); },
    dodaj: function (id, n, b) { var k = K.uzmi(); k.g[id] = (k.g[id] || 0) + n; K.stavi(k); if (b) K.javi(b); },
    javi: function (b) { b.classList.add('jeste'); clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove('jeste'); }, 1600); }
  };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-dodaj]'); if (b) K.dodaj(b.dataset.dodaj, +b.dataset.kom || 1, b); });
  K.broj(); addEventListener('storage', function () { K.broj(); dispatchEvent(new Event('korpa')); });

  /* rame uz rame: ribe u stvarnoj međusobnoj srazmeri, lenjir ispod */
  var sr = $('[data-srazmera]');
  if (sr) {
    var red = ['neon', 'gupi', 'rasbora', 'kori', 'moss', 'kongo', 'beta-plava', 'zebra', 'skalar2', 'diskus', 'geofag'], sad = 0;
    var slozi = function () {
      var w = sr.clientWidth, raz = 3.2, uk = red.reduce(function (z, i) { return z + TV.riba(i).cm + raz; }, 0), px = Math.max(w / uk, w < 900 ? 13 : 9); if (Math.abs(px - sad) < .4) return; sad = px; var t = $('.sr-red', sr); t.textContent = ''; t.style.setProperty('--cm', px + 'px'); t.style.width = Math.max(w, uk * px) + 'px';
      red.forEach(function (i) { var r = TV.riba(i), a = document.createElement('a'), c = document.createElement('canvas'), b = document.createElement('b'), s = document.createElement('span'); a.href = 'ribe.html#' + i; a.style.width = r.cm * px + 'px'; b.textContent = r.ime; s.textContent = String(r.cm).replace('.', ',') + ' cm'; s.setAttribute('data-ne-prevodi', ''); a.append(c, b, s); t.append(a); RIBICA(c, r, r.cm * px, r.cm * px > 180); });
    };
    slozi(); var tm; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(slozi, 200); });
  }

  /* akvarijum na početnoj */
  var zi = $('[data-zivi]');
  if (zi) {
    var A = AKVARIJUM(zi), s = { neon: 20, rasbora: 12, kongo: 8 }, pok = function () { $$('[data-u]').forEach(function (b) { $('output', b.parentNode).textContent = s[b.dataset.u] || 0; }); };
    var krenulo = false; new IntersectionObserver(function (l, o) { if (l[l.length - 1].isIntersecting && !krenulo) { krenulo = true; o.disconnect(); A.ribe(s, true); A.postavi('koren'); } }, { rootMargin: '700px' }).observe(zi);
    $$('[data-u]').forEach(function (b) { b.addEventListener('click', function () { var i = b.dataset.u, r = TV.riba(i), n = (s[i] || 0) + +b.dataset.n; if (n < 0) n = 0; if (n > 30) return; s[i] = n; A.ribe(s); pok(); $('[data-nastavi]').href = 'akvarijum.html#koren&' + Object.keys(s).filter(function (k) { return s[k]; }).map(function (k) { return k + '=' + s[k]; }).join('&'); }); }); pok();
  }

  /* radno vreme */
  var sada = $('[data-sada]');
  if (sada) { var d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Belgrade' })), c = d.getHours(), dan = d.getDay(), ot = dan && c >= 10 && c < (dan === 6 ? 15 : 20); sada.textContent = ot ? 'Otvoreno sada' : 'Sada je zatvoreno'; sada.classList.toggle('ne', !ot); }

  /* delovi se podignu kad uđu u ekran; prelaz ide po vremenu, pa se uvek završi */
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) { var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('tu'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' }); $$('[data-iz]').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('krij'); io.observe(e); } }); }
})();
