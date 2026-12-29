/* Najava: kalendar, vreme, izbor duda i sto odozgo koji se postavlja dok gost bira. Isti kalendar radi i na strani za slavlja. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); }, H = document.documentElement;
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function jez() { var j = H.lang || 'sr-Latn'; return j === 'sr-Latn' || j === 'sr' ? 'sr-Latn-RS' : j; }
  function ispis(d, o) { try { return d.toLocaleDateString(jez(), o); } catch (e) { return d.toLocaleDateString(); } }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function javi(e) { ['input', 'change'].forEach(function (t) { e.dispatchEvent(new Event(t, { bubbles: true })); }); }

  /* kalendar: mesec po mesec, godinu dana unapred */
  $$('[data-kalendar]').forEach(function (K) {
    var polje = $('input', K), ime = $('.kal-v b', K), dani = $('.kal-d', K), M = $('.kal-m', K), zat = K.dataset.zatvoreno, s = new Date(), danas = iso(s), pocetak = new Date(s.getFullYear(), s.getMonth(), 1), m = 0;
    function prikazi() {
      var g = new Date(pocetak.getFullYear(), pocetak.getMonth() + m, 1), i, d, b;
      ime.textContent = ispis(g, { month: 'long', year: 'numeric' }); $('[data-mesec="-1"]', K).disabled = m < 1; $('[data-mesec="1"]', K).disabled = m > 11;
      dani.textContent = ''; for (i = 0; i < 7; i++) { b = document.createElement('span'); b.textContent = ispis(new Date(2024, 0, 1 + i), { weekday: 'short' }).slice(0, 3); dani.append(b); }
      M.textContent = ''; var br = new Date(g.getFullYear(), g.getMonth() + 1, 0).getDate();
      for (i = 1; i <= br; i++) { d = new Date(g.getFullYear(), g.getMonth(), i); b = document.createElement('button'); b.type = 'button'; b.textContent = i; if (i === 1) b.style.gridColumnStart = (d.getDay() + 6) % 7 + 1; b.dataset.d = iso(d); b.disabled = b.dataset.d < danas || String(d.getDay()) === zat; b.setAttribute('aria-pressed', b.dataset.d === polje.value); b.setAttribute('aria-label', ispis(d, { weekday: 'long', day: 'numeric', month: 'long' })); if (b.dataset.d === danas) b.classList.add('danas'); M.append(b); }
    }
    K.addEventListener('click', function (e) {
      var a = e.target.closest('[data-mesec]'), b = e.target.closest('[data-d]');
      if (a) { m = Math.max(0, Math.min(12, m + +a.dataset.mesec)); prikazi(); }
      if (b && !b.disabled) { polje.value = b.dataset.d; $$('button', M).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); javi(polje); }
    });
    M.addEventListener('keydown', function (e) { var k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!k) return; var l = $$('button', M), i = l.indexOf(document.activeElement) + k; while (l[i] && l[i].disabled) i += k > 0 ? 1 : -1; if (l[i]) { e.preventDefault(); l[i].focus(); } });
    document.addEventListener('jezik', prikazi); prikazi(); if (polje.value) javi(polje);
  });
  $$('[data-broj]').forEach(function (o) { var i = $('input', o); $$('button', o).forEach(function (b) { b.addEventListener('click', function () { i.value = Math.max(+i.min, Math.min(+i.max, (+i.value || 0) + +b.dataset.za)); javi(i); }); }); });

  var S = $('[data-sto]'); if (!S) return;
  var F = S.closest('form'), izbor = F.dud, gosti = F.gosti, dan = F.datum, vreme = F.vreme, kl = $('[data-klizac]'), sed = $$('[data-sediste]', S), NS = $('[data-na-stolu]', S);
  function pokazi(k, v) { $('[data-k=' + k + ']', S).textContent = v; }
  function osvezi() {
    var v = izbor.value, n = +gosti.value || 0, d = dan.value ? new Date(dan.value + 'T12:00') : null;
    sed.forEach(function (e) { e.classList.toggle('ima', +e.dataset.sediste <= n); }); S.classList.toggle('pun', n > 7); $('[data-vise]').hidden = n < 9;
    $$('[data-izbor]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.izbor === v); });
    pokazi('mesto', v === 'u' ? 'U kući' : v ? 'Dud ' + v : 'Svejedno'); pokazi('dan', d ? ispis(d, { weekday: 'long', day: 'numeric', month: 'numeric' }) : ''); pokazi('vreme', vreme.value); pokazi('ime', F.ime.value.trim());
    var i = vreme.selectedIndex; kl.value = i; kl.setAttribute('aria-valuetext', vreme.value); $('[data-vreme]').textContent = vreme.value; S.style.setProperty('--mrk', Math.max(0, Math.min(1, (i - 7) / 8)).toFixed(2));
  }
  sed.forEach(function (e) { e.addEventListener('click', function () { var n = +e.dataset.sediste, g = +gosti.value || 0; gosti.value = n <= g && g < 9 ? Math.max(1, g - 1) : Math.min(8, g + 1); javi(gosti); }); });
  $$('[data-izbor]').forEach(function (b) { b.addEventListener('click', function () { izbor.value = b.dataset.izbor; javi(izbor); }); });
  kl.addEventListener('input', function () { vreme.selectedIndex = Math.min(+kl.max, +kl.value); javi(vreme); });
  /* nedeljom se radi do 17, pa je poslednji ručak u 15:30 */
  dan.addEventListener('change', function () { var n = dan.value && new Date(dan.value + 'T12:00').getDay() === 0; kl.max = n ? 7 : 15; if (vreme.selectedIndex > +kl.max) vreme.selectedIndex = 2; osvezi(); });
  ['input', 'change'].forEach(function (t) { F.addEventListener(t, osvezi); }); document.addEventListener('jezik', osvezi); addEventListener('pageshow', osvezi);
  /* izabrana jela stoje na stolu oko cedulje */
  var MES = [[-.4, -.112], [.4, .112], [.4, -.112], [-.4, .112], [-.62, 0], [.62, 0]], bila = [];
  function jela(l) { if (!l) return; NS.textContent = ''; l.slice(0, 6).forEach(function (k, i) { var m = new Image(); m.src = 'img/' + JELA[k][2]; m.alt = ''; m.style.left = 50 + MES[i][0] / 2.7 * 100 + '%'; m.style.top = 50 + MES[i][1] / 2.7 * 100 + '%'; if (bila.indexOf(k) < 0) m.className = 'nov'; NS.append(m); }); bila = l; }
  document.addEventListener('spisak', function (e) { jela(e.detail); });
  try { jela(Object.keys(JSON.parse(localStorage.getItem(window.SPISAK || 'jela')) || {}).filter(function (k) { return JELA[k]; })); } catch (e) { }
  if (!MIRNO) new IntersectionObserver(function (l) { $('.senka', S).classList.toggle('zive', l[l.length - 1].isIntersecting); }).observe(S);
  osvezi();
})();
