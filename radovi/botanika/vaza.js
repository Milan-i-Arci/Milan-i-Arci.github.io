/* Nega: isti cvet, prava visina vode. Vaza je unapred iscrtana sa 12 nivoa, a glava cveta je fotografija. */
(function () {
  var k = document.querySelector('[data-vaza]'); if (!k) return;
  var p = k.querySelector('canvas'), X = p.getContext('2d'), t = [].slice.call(k.querySelectorAll('[role=tab]')), MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var N = 12, vode = [], gl = {}, voda = 0, cilj = 0, sad = null, pre = null, poc = 0, radi = false;
  var VX = 389, VY = 128, VEL = { ruza: 330, lala: 440, hortenzija: 470, gerber: 400, bozur: 400, ljiljan: 470, anemona: 350, eukaliptus: 560 };
  function sl(put, f) { var i = new Image(); i.onload = function () { i.ok = true; f(); }; i.src = put; return i; }
  function kreni() { if (!radi) { radi = true; requestAnimationFrame(korak); } }
  function cvet(b, f, a) {
    if (!b) return; var i = gl[b.dataset.c]; if (!i || !i.ok) return; var v = b.dataset.v, d = VEL[v] / Math.max(i.width, i.height), w = i.width * d, h = i.height * d;
    X.save(); X.globalAlpha = a; X.translate(VX, VY + 14); X.rotate((1 - f) * -.22); X.scale(.55 + .45 * f, .55 + .45 * f); var y = v === 'lala' ? -h * .60 : v === 'eukaliptus' ? -h * .485 : v === 'gerber' || v === 'anemona' ? -h * .5 : -h * .78; var s = v === 'lala' ? .655 : 1; /* lala: dršku crta vaza */ X.drawImage(i, 0, 0, i.width, i.height * s, -w / 2 + (v === 'eukaliptus' ? 9 : 0), y, w, h * s); X.restore();
  }
  function korak(z) {
    var jos = false, d = cilj - voda; if (Math.abs(d) < .03) voda = cilj; else { voda += MIRNO ? d : Math.sign(d) * Math.min(Math.abs(d), .05 + Math.abs(d) * .045); jos = true; }
    var f = MIRNO ? 1 : Math.min(1, (performance.now() - poc) / 850); if (f < 1) jos = true; var e = 1 - Math.pow(1 - f, 4);
    X.globalAlpha = 1; X.fillStyle = '#0a060d'; X.fillRect(0, 0, 760, 1240); X.save(); X.translate(0, 240);
    var a = Math.floor(voda), o = voda - a, A = vode[a], B = vode[Math.min(N - 1, a + 1)]; if (A && A.ok) X.drawImage(A, 0, 0, 760, 1000); if (o > .01 && B && B.ok) { X.globalAlpha = o; X.drawImage(B, 0, 0, 760, 1000); X.globalAlpha = 1; }
    if (pre && f < 1) cvet(pre, 1, Math.max(0, 1 - f * 2.6)); cvet(sad, e, Math.min(1, f * 2.2)); X.restore();
    if (jos) requestAnimationFrame(korak); else { radi = false; pre = null; }
  }
  function na(b, fokus) {
    if (b === sad) return; pre = sad; sad = b; poc = performance.now(); cilj = +b.dataset.voda; if (!pre) voda = 0;
    t.forEach(function (x) { var j = x === b; x.setAttribute('aria-selected', j); x.tabIndex = j ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !j; });
    if (!gl[b.dataset.c]) gl[b.dataset.c] = sl('img/c/' + b.dataset.c + '.webp', kreni); if (fokus) b.focus(); kreni();
  }
  p.height = 1240; for (var i = 0; i < N; i++) vode.push(sl('img/vaza/' + (i < 10 ? '0' : '') + i + '.webp', kreni));
  t.forEach(function (b, i) { b.addEventListener('click', function () { na(b); }); b.addEventListener('keydown', function (e) { var s = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (s) { e.preventDefault(); na(t[(i + s + t.length) % t.length], true); } }); });
  new IntersectionObserver(function (l, o) { if (l[0].isIntersecting) { o.disconnect(); na(t[0]); } }).observe(p);
})();
