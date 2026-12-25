/* Kora se ljušti sa uvodne slike, slika prati izabrano piće, sto se menja kroz dan. Bez spoljnih biblioteka. */
(function () {
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  if (!MIRNO) document.documentElement.classList.add('js');
  var redovi = $$('.pice li[data-s]'), tek = 0, sam = true;
  function izaberi(i) { tek = i; redovi.forEach(function (r, j) { r.classList.toggle('sad', i === j); }); $$('[data-slika]').forEach(function (m) { m.classList.toggle('tu', m.dataset.slika === redovi[i].dataset.s); }); }
  redovi.forEach(function (r, i) { ['mouseenter', 'click'].forEach(function (d) { r.addEventListener(d, function () { sam = false; izaberi(i); }); }); });
  if (!MIRNO) setInterval(function () { if (sam && !document.hidden) izaberi((tek + 1) % redovi.length); }, 3200);
  /* Sto kroz dan: kad se deo pojavi, dan prođe od jutra do sadašnjeg doba u Karlovcima. Dodir na sat bira doba. */
  var deo = document.querySelector('.vreme'), dugmad = [].slice.call(deo.querySelectorAll('.doba button')), doba = 0, prati = true, krenuo = false;
  function sat() { return new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Belgrade' })); }
  function sadaDoba() { var h = sat().getHours(); return h < 8 || h >= 21 ? 3 : h < 12 ? 0 : h < 17 ? 1 : 2; }
  function postavi(n) { doba = n; deo.dataset.doba = n; dugmad.forEach(function (d, i) { d.setAttribute('aria-pressed', i === n); }); }
  function korak() { if (prati && doba < sadaDoba()) { postavi(doba + 1); setTimeout(korak, 3000); } }
  dugmad.forEach(function (d, i) { d.addEventListener('click', function () { prati = false; postavi(i); }); });
  function vreme() { var d = sat(), e = deo.querySelector('.sada'); e.hidden = false; e.querySelector('b').textContent = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  vreme(); setInterval(vreme, 20000);
  if (MIRNO || !('IntersectionObserver' in window)) postavi(sadaDoba());
  else {
    new IntersectionObserver(function (u) { deo.classList.toggle('zivo', u[0].isIntersecting); }).observe(deo);
    new IntersectionObserver(function (u, o) { if (u[0].isIntersecting && !krenuo) { krenuo = true; o.disconnect(); setTimeout(korak, 2200); } }, { threshold: .55 }).observe(deo.querySelector('.sto'));
  }
})();
