/* Biranje stola: kamera sa cele terase doleti do izabranog stola. Slike su unapred izračunate u 3D programu,
   pa radi glatko i bez grafičke kartice. PUT = gde je sto na svakoj slici leta [x, y, veličina]. */
var PUT = {"v":[[[0.1592,0.5091,0.1337],[0.1578,0.5096,0.137],[0.1508,0.5127,0.1567],[0.139,0.5209,0.2096],[0.1342,0.5391,0.3321],[0.1725,0.5763,0.604],[0.2805,0.6288,1.022],[0.3252,0.6467,1.1701]],[[0.383,0.5091,0.1337],[0.3827,0.5096,0.1369],[0.3807,0.5121,0.1561],[0.3778,0.519,0.2072],[0.3785,0.5346,0.3247],[0.396,0.5684,0.5851],[0.4392,0.6206,0.9964],[0.4571,0.6395,1.147]],[[0.617,0.5091,0.1337],[0.6173,0.5096,0.1369],[0.6193,0.5121,0.1561],[0.6222,0.519,0.2072],[0.6215,0.5346,0.3247],[0.604,0.5684,0.5851],[0.5608,0.6206,0.9964],[0.5429,0.6395,1.147]],[[0.8408,0.5091,0.1337],[0.8422,0.5096,0.137],[0.8492,0.5127,0.1567],[0.861,0.5209,0.2096],[0.8658,0.5391,0.3321],[0.8275,0.5763,0.604],[0.7195,0.6288,1.022],[0.6748,0.6467,1.1701]],[[0.1708,0.5828,0.1995],[0.1704,0.5834,0.2041],[0.1692,0.5867,0.2311],[0.1719,0.5941,0.3008],[0.1952,0.6065,0.4495],[0.2697,0.6234,0.7274],[0.3831,0.6378,1.056],[0.4192,0.6413,1.1517]],[[0.8292,0.5828,0.1995],[0.8296,0.5834,0.2041],[0.8308,0.5867,0.2311],[0.8281,0.5941,0.3008],[0.8048,0.6065,0.4495],[0.7303,0.6234,0.7274],[0.6169,0.6378,1.056],[0.5808,0.6413,1.1517]]],"m":[[[0.1424,0.4812,0.1052],[0.1397,0.4817,0.1081],[0.1254,0.485,0.1258],[0.0991,0.4938,0.1736],[0.0762,0.5119,0.2862],[0.1058,0.5405,0.5404],[0.2296,0.5688,0.9407],[0.2839,0.5765,1.0852]],[[0.3773,0.4812,0.1052],[0.3764,0.4817,0.1081],[0.372,0.4846,0.1253],[0.3642,0.4925,0.1716],[0.3591,0.5089,0.2795],[0.3745,0.5357,0.5232],[0.425,0.5643,0.9171],[0.447,0.5728,1.0638]],[[0.6227,0.4812,0.1052],[0.6236,0.4817,0.1081],[0.628,0.4846,0.1253],[0.6358,0.4925,0.1716],[0.6409,0.5089,0.2795],[0.6255,0.5357,0.5232],[0.575,0.5643,0.9171],[0.553,0.5728,1.0638]],[[0.8576,0.4812,0.1052],[0.8603,0.4817,0.1081],[0.8746,0.485,0.1258],[0.9009,0.4938,0.1736],[0.9238,0.5119,0.2862],[0.8942,0.5405,0.5404],[0.7704,0.5688,0.9407],[0.7161,0.5765,1.0852]],[[0.1613,0.5248,0.1539],[0.1597,0.5254,0.158],[0.1517,0.5293,0.1822],[0.1416,0.5381,0.2453],[0.1507,0.5524,0.3829],[0.2237,0.5675,0.6479],[0.3558,0.5735,0.9718],[0.4,0.5737,1.0681]],[[0.8387,0.5248,0.1539],[0.8403,0.5254,0.158],[0.8483,0.5293,0.1822],[0.8584,0.5381,0.2453],[0.8493,0.5524,0.3829],[0.7763,0.5675,0.6479],[0.6442,0.5735,0.9718],[0.6,0.5737,1.0681]]]}, TAC = {"v":[[0.1577,0.4653],[0.3825,0.4653],[0.6175,0.4653],[0.8423,0.4653],[0.1525,0.6706],[0.8475,0.6706]],"m":[[0.1397,0.4618],[0.3764,0.4618],[0.6236,0.4618],[0.8603,0.4618],[0.1456,0.5641],[0.8544,0.5641]]};
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  /* dan i vreme mogu da stignu sa početne: ?dan=2027-01-02&vreme=19:00 */
  var U = new URLSearchParams(location.search), F = $('[data-upit]'), fd = F.elements.datum, ft = F.elements.vreme, fg = F.elements.gosti, fs = F.elements.sto;
  if (/^\d{4}-\d\d-\d\d$/.test(U.get('dan') || '')) fd.value = U.get('dan');
  if ([].some.call(ft.options, function (o) { return o.value === U.get('vreme'); })) ft.value = U.get('vreme');
  /* kartica na stolu ispisuje ono što je izabrano */
  function kartica() {
    $$('[data-k-s]').forEach(function (e) { e.hidden = e.dataset.kS !== fs.value; }); $('[data-k-vreme]').textContent = ft.value; $('[data-k-gosti]').textContent = fg.value || '–';
    var d = $('[data-k-dan]'); $('[data-k-nema]').hidden = !!fd.value; d.hidden = !fd.value; if (fd.value) { var j = document.documentElement.lang || 'sr-Latn'; d.textContent = new Intl.DateTimeFormat(j === 'sr' ? 'sr-Latn' : j, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(fd.value + 'T12:00')); }
    var n = 0; $$('[data-izabrano] li>span:first-child>span:first-child').forEach(function (x) { n += parseInt(x.textContent, 10) || 0; }); $('[data-k-jela]').hidden = !n; $('[data-k-jela] b').textContent = n;
  }
  F.addEventListener('input', kartica); F.addEventListener('change', kartica); new MutationObserver(kartica).observe($('[data-izabrano]'), { childList: true }); new MutationObserver(kartica).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  setTimeout(kartica);
  var S = $('[data-scena]'), C = $('.ram canvas'), X = C.getContext('2d'), MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, mob = matchMedia('(max-width:820px)');
  var sloj = document.createElement('canvas'), Y = sloj.getContext('2d'), slike = {}, st = { sto: 0, u: 0, noc: 0 }, cilj = { sto: 0, noc: 0 }, radi = false, pre = 0;
  /* k = 0 cela terasa, 7 pogled sa stola (zasebne slike); 1–6 su slike leta, sve u jednoj datoteci 3 x 2 */
  function uzmi(d, i, k) {
    var let_ = k > 0 && k < 7, p = 'sto/' + (mob.matches ? 'm-' : '') + (let_ ? 'let-' + d + '-' + i : d + '-' + (k ? 's' + i : 'pre')) + '.webp', s = slike[p];
    if (!s) { s = slike[p] = new Image(); s.onload = function () { s.ok = true; kreni(); }; s.src = p; }
    if (!let_) return { s: s, ok: s.ok, x: 0, y: 0, w: s.naturalWidth, h: s.naturalHeight };
    var w = s.naturalWidth / 3, h = s.naturalHeight / 2; return { s: s, ok: s.ok, x: (k - 1) % 3 * w, y: Math.floor((k - 1) / 3) * h, w: w, h: h };
  }
  /* meke ivice, da se dve slike pretope bez vidljivog ruba */
  var meka = document.createElement('canvas'), Z = meka.getContext('2d');
  function mekano(n) { var w = meka.width = n.w > 1000 ? 960 : n.w, h = meka.height = Math.round(w * n.h / n.w), r = .14; Z.drawImage(n.s, n.x, n.y, n.w, n.h, 0, 0, w, h); Z.globalCompositeOperation = 'destination-in'; [[w, 0], [0, h]].forEach(function (q) { var g = Z.createLinearGradient(0, 0, q[0], q[1]); g.addColorStop(0, 'transparent'); g.addColorStop(r, '#000'); g.addColorStop(1 - r, '#000'); g.addColorStop(1, 'transparent'); Z.fillStyle = g; Z.fillRect(0, 0, w, h); }); return meka; }
  function mera() { var r = C.getBoundingClientRect(), w = Math.min(mob.matches ? 960 : 1920, Math.round(r.width * Math.min(2, devicePixelRatio || 1))); C.width = sloj.width = w; C.height = sloj.height = Math.round(w * r.height / r.width); tacke(); kreni(); }
  function tacke() { var P = TAC[mob.matches ? 'm' : 'v']; $$('.tacka').forEach(function (t, i) { t.style.left = P[i][0] * 100 + '%'; t.style.top = P[i][1] * 100 + '%'; }); }
  function crtaj(x, d) {
    var w = C.width, h = C.height, i = Math.max(0, st.sto - 1), f = st.u * 7, k = Math.min(6, Math.floor(f)), a = f - k, P = PUT[mob.matches ? 'm' : 'v'][i];
    if (a < .001 || a > .999 || k === 6 && f >= 7) { var s = uzmi(d, i, Math.round(f)); if (s.ok) x.drawImage(s.s, s.x, s.y, s.w, s.h, 0, 0, w, h); return s.ok; }
    var A = uzmi(d, i, k), B = uzmi(d, i, k + 1), p = P[k], q = P[k + 1], cx = p[0] + (q[0] - p[0]) * a, cy = p[1] + (q[1] - p[1]) * a, v = p[2] * Math.pow(q[2] / p[2], a);
    [[A, p, 1], [B, q, a]].forEach(function (n) { if (!n[0].ok) return; var m = v / n[1][2]; x.globalAlpha = n[2]; var X0 = (cx - n[1][0] * m) * w, Y0 = (cy - n[1][1] * m) * h, o = n[0]; if (n[2] < 1) x.drawImage(mekano(o), X0, Y0, w * m, h * m); else x.drawImage(o.s, o.x, o.y, o.w, o.h, X0, Y0, w * m, h * m); }); x.globalAlpha = 1; return A.ok;
  }
  function spremno(i) { for (var k = 0; k < 8; k++) if (!uzmi(cilj.noc ? 'vece' : 'dan', i - 1, k).ok) return false; return true; }
  function kadar(t) {
    var dt = Math.min(.05, (t - pre) / 1000 || 0), kraj = true; pre = t;
    if (st.noc !== cilj.noc) { st.noc += (cilj.noc > st.noc ? 1 : -1) * dt / .9; st.noc = Math.max(0, Math.min(1, st.noc)); kraj = false; }
    if (st.sto !== cilj.sto && st.u === 0 && cilj.sto) st.sto = cilj.sto;
    var hoce = cilj.sto && st.sto === cilj.sto ? 1 : 0;
    if (st.u !== hoce) { if (hoce && !spremno(st.sto) && st.u === 0) { S.classList.add('leti'); } else { st.u = MIRNO ? hoce : Math.max(0, Math.min(1, st.u + (hoce ? dt / 1.7 : -dt / 1.1))); } kraj = false; }
    var gl = st.noc >= 1 ? 'vece' : 'dan'; if (crtaj(X, gl)) S.classList.add('gotova');
    if (st.noc > 0 && st.noc < 1) { Y.clearRect(0, 0, C.width, C.height); if (crtaj(Y, 'vece')) { X.globalAlpha = st.noc; X.drawImage(sloj, 0, 0); X.globalAlpha = 1; } }
    var sedi = st.u === 1 && !!cilj.sto; S.classList.toggle('sedi', sedi); S.classList.toggle('leti', !sedi && (st.u > 0 || !!cilj.sto));
    radi = !kraj; if (radi) requestAnimationFrame(kadar);
  }
  function kreni() { if (radi) return; radi = true; pre = performance.now(); requestAnimationFrame(kadar); }
  function ucitaj(i) { for (var k = 0; k < 8; k++) uzmi(cilj.noc ? 'vece' : 'dan', i - 1, k); }
  var izbor = $('[name=sto]'), vreme = $('[name=vreme]');
  function sedi(n) { cilj.sto = n; if (n) { ucitaj(n); $$('[data-info]').forEach(function (e) { e.hidden = +e.dataset.info !== n; }); if (mob.matches) scrollTo({ top: S.getBoundingClientRect().top + scrollY - document.querySelector('.vrh').offsetHeight, behavior: MIRNO ? 'auto' : 'smooth' }); } $$('.tacka').forEach(function (t) { t.setAttribute('aria-pressed', +t.dataset.sto === n); }); kreni(); }
  function doba(v) { cilj.noc = v ? 1 : 0; $$('[data-doba]').forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.doba === 'vece') === !!v); }); if (cilj.sto) ucitaj(cilj.sto); kreni(); }
  $$('.tacka').forEach(function (t) { t.addEventListener('click', function () { sedi(+t.dataset.sto); izbor.value = t.dataset.sto; kartica(); }); t.addEventListener('pointerenter', function () { ucitaj(+t.dataset.sto); }); });
  $('[data-nazad-terasa]').addEventListener('click', function () { var n = cilj.sto; sedi(0); setTimeout(function () { var t = $('[data-sto="' + n + '"]'); if (t) t.focus({ preventScroll: true }); }, MIRNO ? 50 : 1300); });
  izbor.addEventListener('change', function () { sedi(+izbor.value || 0); });
  $$('[data-doba]').forEach(function (b) { b.addEventListener('click', function () { doba(b.dataset.doba === 'vece'); }); });
  vreme.addEventListener('change', function () { doba(parseInt(vreme.value, 10) >= 18); });
  $$('[data-broj]').forEach(function (o) { var i = o.querySelector('input'); o.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { i.value = Math.max(+i.min, Math.min(+i.max, (+i.value || 0) + +b.dataset.korak)); i.dispatchEvent(new Event('input', { bubbles: true })); }); }); });
  if (parseInt(vreme.value, 10) >= 18) doba(true); uzmi('dan', 0, 0); uzmi('vece', 0, 0); addEventListener('resize', mera); mob.addEventListener('change', mera); mera();
  /* kad je strana mirna, unapred spremi letove da odgovor bude trenutan */
  addEventListener('load', function () { if (navigator.connection && navigator.connection.saveData) return; var n = 1; (function dalje() { if (n > 6) return; ucitaj(n++); setTimeout(dalje, 700); })(); });
})();
