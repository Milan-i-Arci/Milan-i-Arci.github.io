/* Pogled kroz fotografiju: svako mesto ima 15 sličica istog kadra iz malo pomerenog ugla (sala/<mesto>-00..14.webp).
   Miš, prst ili polako samo od sebe pomera ugao. Radi bez grafičke kartice, crta samo kad se sličica promeni. */
window.Pogled = function (el, na) {
  var N = 15, C = el.querySelector('canvas'), X = C.getContext('2d'), MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var kes = {}, ime = na, cilj = 7, sad = 7, crt = '', rucno = 0, vidi = true, pet = 0, t0 = 0, pre = null, od = 0;
  function put(n, i) { return 'sala/' + n + '-' + (i < 10 ? '0' : '') + i + '.webp'; }
  function uzmi(n, i) { var k = put(n, i), s = kes[k]; if (!s) { s = kes[k] = new Image(); s.onload = function () { s.ok = true; crt = ''; vrti(); }; s.src = k; } return s; }
  function svi(n) { uzmi(n, 7); if (MIRNO) return; setTimeout(function () { if (ime === n) for (var i = 0; i < N; i++) uzmi(n, i); }, 500); }
  function blizu(n, i) { for (var d = 0; d < N; d++) { var a = kes[put(n, i - d)], b = kes[put(n, i + d)]; if (a && a.ok) return a; if (b && b.ok) return b; } return null; }
  function crtaj(t) {
    var i = Math.round(sad), s = blizu(ime, i), p = pre ? Math.min(1, (t - od) / 620) : 1, k = (s ? s.src : '-') + p.toFixed(3); if (k === crt) return; crt = k;
    var W = C.width, H = C.height, e = 1 - Math.pow(1 - p, 3);
    if (p < 1 && pre) { var z = 1 + .55 * e; X.globalAlpha = 1; X.drawImage(pre, W / 2 - W * z / 2, H * .55 - H * z * .55, W * z, H * z); X.globalAlpha = Math.min(1, e * 1.15); if (s) { z = .86 + .14 * e; z = Math.max(z, 1 - .0001); X.drawImage(s, 0, 0, W, H); } X.globalAlpha = 1; }
    else if (s) { X.drawImage(s, 0, 0, W, H); pre = null; }
  }
  function kadar(t) {
    pet = 0; if (!vidi || document.hidden) return; if (!t0) t0 = t;
    if (!MIRNO && !rucno) cilj = 7 + 6.4 * Math.sin((t - t0) / 2600);
    sad += (cilj - sad) * .12; if (Math.abs(cilj - sad) < .02) sad = cilj; crtaj(t); if (!MIRNO && !rucno || sad !== cilj || pre) vrti();
  }
  function vrti() { if (!pet) pet = requestAnimationFrame(kadar); }
  function pomeri(e) { if (MIRNO) return; var r = el.getBoundingClientRect(); rucno = 1; cilj = Math.max(0, Math.min(N - 1, (1 - (e.clientX - r.left) / r.width) * (N - 1))); el.classList.add('dirnut'); vrti(); }
  el.addEventListener('pointermove', pomeri); el.addEventListener('pointerleave', function () { rucno = 0; t0 = performance.now() - 2600 * Math.asin(Math.max(-1, Math.min(1, (sad - 7) / 6.4))); vrti(); });
  new IntersectionObserver(function (l) { vidi = l[0].isIntersecting; if (vidi) vrti(); }).observe(el); document.addEventListener('visibilitychange', vrti);
  svi(ime); vrti();
  return { idi: function (n) { if (n === ime) return; var s = blizu(ime, Math.round(sad)); ime = n; pre = MIRNO ? null : s; od = performance.now(); crt = ''; svi(n); if (window.OPISI) C.setAttribute('aria-label', OPISI[n]); vrti(); }, spremi: function (n) { uzmi(n, 7); }, sada: function () { return ime; } };
};
