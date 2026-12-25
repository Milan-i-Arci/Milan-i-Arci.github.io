/* Kora se ljušti sa uvodne slike, slika prati izabrano piće, crta pokazuje vreme. Bez spoljnih biblioteka. */
(function () {
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  if (!MIRNO) document.documentElement.classList.add('js');
  var redovi = $$('.pice li[data-s]'), tek = 0, sam = true;
  function izaberi(i) { tek = i; redovi.forEach(function (r, j) { r.classList.toggle('sad', i === j); }); $$('[data-slika]').forEach(function (m) { m.classList.toggle('tu', m.dataset.slika === redovi[i].dataset.s); }); }
  redovi.forEach(function (r, i) { ['mouseenter', 'click'].forEach(function (d) { r.addEventListener(d, function () { sam = false; izaberi(i); }); }); });
  if (!MIRNO) setInterval(function () { if (sam && !document.hidden) izaberi((tek + 1) % redovi.length); }, 3200);
  var sat = document.querySelector('[data-sat]');
  function vreme() { var d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Belgrade' })); sat.style.setProperty('--t', (d.getHours() + d.getMinutes() / 60) / 24); }
  vreme(); setInterval(vreme, 60000);
})();
