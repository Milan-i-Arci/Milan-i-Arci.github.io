/* Uvod: snimak, pa tri jela. Svako jelo se pretvara u sledeće onim od čega je napravljeno.
   Prelazi su gotovi snimci od 60 sličica u sekundi (film/<ime>-f = napred, -n = nazad, m- = telefon), pa ih pušta
   sam pregledač i idu glatko i bez grafičke kartice. Prva i poslednja sličica su iste kao mirne slike ispod njih.
   Skrol samo bira jelo. Prelaz, kad krene, sam ide do kraja i ne može da stane na pola. */
(function () {
  var U = document.querySelector('[data-ulaz]'); if (!U) return;
  var $ = function (s) { return U.querySelector(s); }, $$ = function (s) { return [].slice.call(U.querySelectorAll(s)); }, H = document.documentElement;
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, V = navigator.connection || {}, STEDI = V.saveData || /2g/.test(V.effectiveType || ''), SLAB = navigator.deviceMemory && navigator.deviceMemory < 2;
  var vid = $('.snimak video'), pauza = $('[data-pauza]'), nas = $('[data-naslov]'), kor = $$('[data-korak]'), cr = $$('[data-crta]'), P = U.dataset.prelaz.split(','), N = P.length, PRAG = [.08, .38, .68], NATPIS = .6, PRETOP = .55, IZLAZ = 240;
  if (MIRNO) { H.classList.add('mirno'); return; } H.classList.add('uz-film');
  var F = $('[data-prelazi]'), usko = uskoSad(), vidi = true, pos = 0, na = 0, x = null, petlja = 0, pre = 0, ide = false, stao = false, sl = [], kl = {}, blob = {}, krug = 0;
  function uskoSad() { return matchMedia('(max-width:820px),(max-aspect-ratio:9/10)').matches; }
  function o01(a) { return a < 0 ? 0 : a > 1 ? 1 : a; }
  function ka(a, b, dt, v) { var n = a + (b - a) * (1 - Math.exp(-dt * v)); return Math.abs(b - n) < 2e-4 ? b : n; }
  function prosao() { var r = U.getBoundingClientRect(); return o01(-r.top / Math.max(1, r.height - innerHeight * 2)); }
  function cilj(p) { var n = 0; PRAG.forEach(function (g, i) { if (p >= g - (na > i ? .05 : 0)) n = i + 1; }); return n; }
  /* mirne slike: n = jelo na ekranu (0 je uvodni snimak); meko = pretapanje, inače odmah */
  function pokazi(n, meko) { sl.forEach(function (m, i) { m.style.transition = meko && !(i + 1 === n && x && x.s < 0) ? 'opacity ' + PRETOP + 's ease' : 'none'; m.style.opacity = i + 1 === n ? 1 : meko && i + 1 < n ? m.style.opacity : 0; }); }
  /* snimci prelaza: u spremi stoje samo oni koji mogu da budu sledeći */
  function ime(i, s) { return (usko ? 'm-' : '') + P[i] + (s > 0 ? '-f' : '-n'); }
  function spremi() {
    if (x) return; var treba = [[na, 1], [na - 1, -1]].filter(function (a) { return a[0] >= 0 && a[0] < N; }).map(function (a) { return ime(a[0], a[1]); });
    Object.keys(kl).forEach(function (k) { if (treba.indexOf(k) < 0 && !kl[k].odlazi) { kl[k].removeAttribute('src'); kl[k].load(); kl[k].remove(); delete kl[k]; } });
    treba.forEach(function (k) { if (kl[k] || !blob[k]) return; var v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.src = blob[k]; F.append(v); kl[k] = v; });
  }
  function preuzmi() {
    if (STEDI || SLAB) return; var red = [], k0 = ++krug; [1, -1].forEach(function (s) { P.forEach(function (_, i) { red.push(ime(i, s)); }); });
    (function dalje() { if (!red.length || k0 !== krug) return; var t = [ime(Math.min(N - 1, na), 1), ime(Math.max(0, na - 1), -1)], n = Math.max(0, red.findIndex(function (k) { return t.indexOf(k) >= 0; })), k = red.splice(n, 1)[0]; fetch('film/' + k + '.mp4', { priority: 'low' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { if (k0 === krug) { blob[k] = URL.createObjectURL(b); spremi(); } }).catch(function () { }).then(dalje); })();
  }
  function kreni(c) {
    var s = c > na ? 1 : -1, i = s > 0 ? na : na - 1, v = kl[ime(i, s)]; x = { i: i, s: s, t: 0, v: null, u: 0, stoji: 0 };
    if (!v || v.readyState < 2) return pokazi(i + (s > 0 ? 1 : 0), true); /* snimak još stiže: slike se pretope */
    x.v = v; clearTimeout(v.odlazi); v.odlazi = 0; if (v.currentTime) v.currentTime = 0; v.playbackRate = Math.abs(c - na) > 1 ? 1.7 : 1; v.style.transition = 'opacity ' + (i ? .16 : .3) + 's linear'; v.style.opacity = 1;
    var q = v.play(), moj = x; if (q) q.catch(function () { if (x === moj && !document.hidden) { x.v = null; v.style.opacity = 0; pokazi(i + (s > 0 ? 1 : 0), true); } });
  }
  function gotov() {
    var v = x.v; na = x.s > 0 ? x.i + 1 : x.i; x = null; pokazi(na); if (!v) return spremi();
    v.pause(); v.style.transition = 'opacity ' + IZLAZ + 'ms linear'; v.style.opacity = 0; v.odlazi = setTimeout(function () { v.odlazi = 0; v.currentTime = 0; spremi(); }, IZLAZ + 40);
  }
  function korak(dt) {
    var c = cilj(pos); if (!x) { if (c === na) return false; kreni(c); return true; }
    if (!x.v) x.t += dt / PRETOP; else { var t = x.v.currentTime / (x.v.duration || 2); x.stoji = t > x.t ? 0 : x.stoji + dt; x.t = t; if (x.v.ended || x.stoji > 1.5) x.t = 1; else if (x.v.paused) x.v.play().catch(function () { }); if (!x.i && x.s < 0 && !x.u && t > .2) { x.u = 1; if (vid.readyState) vid.currentTime = x.v.duration; } }
    if (x.t >= .999) gotov(); return true;
  }
  function odmah() { if (x && x.v) { x.v.pause(); x.v.style.opacity = 0; x.v.currentTime = 0; } x = null; na = cilj(pos); pokazi(na); spremi(); }
  function mirno() { var u = usko; sl.forEach(function (m) { m.remove(); }); sl = P.map(function (_, i) { var m = new Image(); m.alt = ''; m.decoding = 'async'; m.src = 'film/s' + i + (u ? '-m' : '') + '.webp'; F.prepend(m); return m; }).slice(); sl.forEach(function (m) { F.insertBefore(m, F.querySelector('video')); }); }
  function tu(e, v, gore) { if (!v) e.classList.toggle('gore', !!gore); if (e.classList.contains('tu') !== v) { e.classList.toggle('tu', v); e.inert = !v; } }
  function tekst() {
    var n = x ? x.t > NATPIS ? x.i + (x.s > 0 ? 1 : 0) : -1 : na; tu(nas, n === 0, true); kor.forEach(function (e, i) { tu(e, n === i + 1, x ? x.s > 0 : na > i + 1); });
    U.classList.toggle('jelo', !!(na || x)); cr.forEach(function (e, i) { e.style.setProperty('--p', o01((pos - PRAG[i]) / ((PRAG[i + 1] || 1) - PRAG[i])).toFixed(3)); }); pusti();
  }
  function pusti() {
    var t = !stao && !STEDI && vidi && !document.hidden && !na && (!x || x.t < .12); if (t === ide || !vid) return; ide = t; if (!t) return vid.pause();
    if (!vid.src) { vid.src = usko ? vid.dataset.mob : vid.dataset.src; vid.addEventListener('playing', function () { U.classList.add('snima'); pauza.hidden = false; }, { once: true }); } var q = vid.play(); if (q) q.catch(function () { });
  }
  pauza.addEventListener('click', function () { stao = !stao; pauza.classList.toggle('stoji', stao); pusti(); });
  function kadar(t) {
    petlja = 0; if (!vidi || document.hidden) { pre = 0; return; } var dt = Math.min(.05, pre ? (t - pre) / 1000 : .016), c = prosao(); pre = t; if (Math.abs(c - pos) > .45) { pos = c; odmah(); } pos = ka(pos, c, dt, 26);
    var ima = korak(dt); tekst(); if (ima || pos !== c) vrti(); else pre = 0;
  }
  function vrti() { if (!petlja) petlja = requestAnimationFrame(kadar); }
  function mera() { var u = uskoSad(); if (u === usko) return; usko = u; blob = {}; Object.keys(kl).forEach(function (k) { kl[k].remove(); }); kl = {}; x = null; mirno(); pokazi(na); preuzmi(); }
  mirno(); pos = prosao(); odmah(); tekst(); vrti(); addEventListener('scroll', function () { if (vidi) vrti(); }, { passive: true }); addEventListener('resize', function () { mera(); vrti(); }); document.addEventListener('visibilitychange', function () { pusti(); vrti(); });
  new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; pusti(); if (vidi) vrti(); else { pos = prosao(); odmah(); tekst(); } }).observe(U);
  function krece() { setTimeout(preuzmi, 250); } if (document.readyState === 'complete') krece(); else addEventListener('load', krece);
})();
