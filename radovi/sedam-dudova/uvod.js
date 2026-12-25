/* Uvod: snimak, pa tri jela. Svako jelo se pretvara u sledeće onim od čega je napravljeno.
   Prelazi su unapred iscrtani (film/, po 32 sličice; m ispred imena = telefon), pa idu glatko i bez grafičke kartice.
   Skrol samo bira jelo. Prelaz, kad krene, sam ide do kraja i ne može da stane na pola. */
(function () {
  var U = document.querySelector('[data-ulaz]'); if (!U) return;
  var $ = function (s) { return U.querySelector(s); }, $$ = function (s) { return [].slice.call(U.querySelectorAll(s)); }, H = document.documentElement;
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, V = navigator.connection || {}, STEDI = V.saveData || /2g/.test(V.effectiveType || ''), SLAB = navigator.deviceMemory && navigator.deviceMemory < 2;
  var vid = $('video'), pauza = $('[data-pauza]'), nas = $('[data-naslov]'), kor = $$('[data-korak]'), cr = $$('[data-crta]'), P = U.dataset.prelaz.split(','), BR = 32, N = P.length, PRAG = [.08, .38, .68], TRAJE = [1.35, 1.25, 1.25], NATPIS = .68;
  if (MIRNO) { H.classList.add('mirno'); return; } H.classList.add('uz-film');
  var C = $('canvas'), X = C.getContext('2d'), bina = C.parentElement, L = null;
  function uskoSad() { return matchMedia('(max-width:820px),(max-aspect-ratio:9/10)').matches; }
  var usko = uskoSad(), vidi = true, blob = {}, sl = {}, trazi = {}, mirne = [], pos = 0, na = 0, zum = 0, x = null, smer = 1, posl = '', petlja = 0, pre = 0, ide = false, stao = false;
  function o01(a) { return a < 0 ? 0 : a > 1 ? 1 : a; }
  function put(i) { var k = i % BR; return 'film/' + (usko ? 'm' : '') + P[i / BR | 0] + (k < 10 ? '0' : '') + k + '.webp'; }
  function prosao() { var r = U.getBoundingClientRect(); return o01(-r.top / Math.max(1, r.height - innerHeight * 2)); }
  function cilj(p) { var n = 0; PRAG.forEach(function (g, i) { if (p >= g - (na > i ? .05 : 0)) n = i + 1; }); return n; }
  function ciljZ() { return na ? o01((pos - PRAG[na - 1]) / ((PRAG[na] || 1) - PRAG[na - 1])) : 0; }
  function ka(a, b, dt, v) { var n = a + (b - a) * (1 - Math.exp(-dt * v)); return Math.abs(b - n) < 2e-4 ? b : n; }
  function korak(dt) {
    var c = cilj(pos);
    if (!x) { if (c === na) { var z = ciljZ(), s = zum; zum = ka(zum, z, dt, 7); return s !== zum; } smer = c > na ? 1 : -1; x = { i: smer > 0 ? na : na - 1, s: smer, t: smer > 0 ? 0 : 1, u: true }; }
    var v = Math.abs(c - na) > 1 ? 2 : 1, kr = x.s > 0 ? 1 : 0;
    if (x.u && na && zum !== kr) { zum += Math.sign(kr - zum) * Math.min(Math.abs(kr - zum), dt * 6 * v); return true; } /* slika se prvo vrati u okvir sa kog film kreće */
    x.u = false; x.t += x.s * dt / TRAJE[x.i] * v; if (x.t >= 1 || x.t <= 0) { na = x.s > 0 ? x.i + 1 : x.i; zum = x.s > 0 ? 0 : 1; x = null; } return true;
  }
  function odmah() { na = cilj(pos); x = null; zum = ciljZ(); posl = ''; }
  function crtajSliku(m, z, f) {
    var w = m.width, h = m.height, W = C.width, Q = C.height, s = Math.max(W / w, Q / h) * z, px = f ? f[0] : .5, py = f ? f[1] : .5, s0 = s / z, ox = (W - w * s0) * (usko ? .5 : .62), oy = (Q - h * s0) * .5;
    X.drawImage(m, ox - px * w * (s - s0), oy - py * h * (s - s0), w * s, h * s);
  }
  function najblizi(i) { var g = (i / BR | 0) * BR; for (var d = 0; d < BR; d++) { if (i - d >= g && sl[i - d]) return i - d; if (i + d < g + BR && sl[i + d]) return i + d; } return -1; }
  function crtaj() {
    var F = usko ? [.5, .665] : [.7, .5], u = x && !x.u && x.t > 0 && x.t < 1, n = u ? najblizi(x.i * BR + Math.min(BR - 1, x.t * BR | 0)) : -1, k = u ? n < 0 ? 'x' + x.i + x.t.toFixed(3) : 'k' + n : na ? 's' + na + zum.toFixed(4) : '-';
    if (k === posl) return; posl = k; X.globalAlpha = 1;
    if (!u) { if (!na) X.clearRect(0, 0, C.width, C.height); else if (mirne[na - 1]) crtajSliku(mirne[na - 1], 1 + .06 * zum, F); return; }
    if (!x.i) X.clearRect(0, 0, C.width, C.height);
    if (n >= 0) return crtajSliku(sl[n], 1);
    var a = mirne[x.i - 1], b = mirne[x.i]; if (a) crtajSliku(a, 1.06, F); if (b) { X.globalAlpha = o01((x.t - .3) / .4); crtajSliku(b, 1); X.globalAlpha = 1; } /* film još stiže: slika se pretopi, ništa nije prazno */
  }
  function sada() { return x ? x.i * BR + Math.min(BR - 1, Math.max(0, x.t * BR | 0)) : !na ? 0 : smer > 0 ? Math.min(BR * N - 1, na * BR) : na * BR - 1; }
  function prozor() { /* u memoriji stoji samo 16 sličica oko mesta na kom je gost */
    if (STEDI || SLAB) return; var c = sada(); Object.keys(sl).forEach(function (k) { if (Math.abs(+k - c) > 15) { sl[k].close(); delete sl[k]; } });
    for (var i = -4; i < 12; i++) (function (j) { if (j < 0 || j >= BR * N || sl[j] || trazi[j] || !blob[j]) return; trazi[j] = 1; createImageBitmap(blob[j]).then(function (m) { delete trazi[j]; sl[j] = m; if (x) { posl = posl === 'k' + j ? '' : posl; } vrti(); }, function () { }); })(c + (smer > 0 ? i : -i));
  }
  function preuzmi() {
    if (STEDI || SLAB || !window.createImageBitmap) return; var red = [], U_ = usko; for (var i = 0; i < BR * N; i++) red.push(i);
    function dalje() { if (!red.length || U_ !== usko) return; var c = sada(), n = red.findIndex(function (a) { return a >= c; }), j = red.splice(n < 0 ? 0 : n, 1)[0]; fetch(put(j), { priority: 'low' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { if (U_ === usko) { blob[j] = b; prozor(); } }).catch(function () { }).then(dalje); }
    for (i = 0; i < 6; i++) dalje();
  }
  function mirno() { var U_ = usko; for (var i = 0; i < N; i++) (function (i) { var m = new Image(); m.src = 'film/s' + i + (usko ? '-m' : '') + '.webp'; m.decode().then(function () { if (U_ === usko) { mirne[i] = m; posl = ''; vrti(); } }, function () { }); })(i); }
  function tu(e, v, gore) { if (!v) e.classList.toggle('gore', !!gore); if (e.classList.contains('tu') !== v) { e.classList.toggle('tu', v); e.inert = !v; } }
  function tekst() {
    var n = x ? x.s > 0 ? (x.t > NATPIS ? x.i + 1 : -1) : (x.t < .3 ? x.i : -1) : na; tu(nas, n === 0, true); kor.forEach(function (e, i) { tu(e, n === i + 1, x ? x.s > 0 : na > i + 1); });
    U.classList.toggle('jelo', !!(na || x)); cr.forEach(function (e, i) { e.style.setProperty('--p', o01((pos - PRAG[i]) / ((PRAG[i + 1] || 1) - PRAG[i])).toFixed(3)); }); pusti();
  }
  function pusti() {
    var t = !stao && !STEDI && vidi && !document.hidden && (!na || !!x && !x.i); if (t === ide || !vid) return; ide = t; if (!t) return vid.pause();
    if (!vid.src) { vid.src = usko ? vid.dataset.mob : vid.dataset.src; vid.addEventListener('playing', function () { U.classList.add('snima'); pauza.hidden = false; }, { once: true }); } var q = vid.play(); if (q) q.catch(function () { });
  }
  pauza.addEventListener('click', function () { stao = !stao; pauza.classList.toggle('stoji', stao); pusti(); });
  function kadar(t) {
    petlja = 0; if (!vidi || document.hidden) { pre = 0; return; } var dt = Math.min(.05, pre ? (t - pre) / 1000 : .016), c = prosao(); pre = t; if (Math.abs(c - pos) > .45) { pos = c; odmah(); } pos = ka(pos, c, dt, 26);
    var ima = korak(dt); tekst(); prozor(); crtaj(); if (ima || pos !== c) vrti(); else pre = 0;
  }
  function vrti() { if (!petlja) petlja = requestAnimationFrame(kadar); }
  function mera() { var u = uskoSad(), k = Math.min(devicePixelRatio || 1, u ? 2 : 1.5); if (u !== usko) { usko = u; blob = {}; sl = {}; trazi = {}; mirne = []; mirno(); preuzmi(); } C.width = Math.round(bina.clientWidth * k); C.height = Math.round(bina.clientHeight * k); X.imageSmoothingQuality = 'high'; posl = ''; }
  mera(); pos = prosao(); odmah(); tekst(); mirno(); vrti(); addEventListener('scroll', function () { if (vidi) vrti(); }, { passive: true }); addEventListener('resize', function () { mera(); vrti(); }); document.addEventListener('visibilitychange', function () { pusti(); vrti(); });
  new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; pusti(); if (vidi) vrti(); else { pos = prosao(); odmah(); tekst(); Object.keys(sl).forEach(function (k) { sl[k].close(); }); sl = {}; } }).observe(U);
  function kreni() { setTimeout(preuzmi, 250); } if (document.readyState === 'complete') kreni(); else addEventListener('load', kreni);
})();
