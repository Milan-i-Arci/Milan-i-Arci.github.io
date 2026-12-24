/* Vez krstićem na platnu. Prvo se vidi bledo odštampana šara, kao na pravim kuvaricama, pa se preko nje „veze“.
   <canvas data-vez="siroko" data-vez-usko="usko" data-platno> : cela širina roditelja, na uskom ekranu druga šara
   <canvas data-vez="srce" data-bod="6">                       : mala šara, bod u CSS pikselima
   <canvas data-vez="ivica" data-red>                          : traka koja se ponavlja celom širinom */
(function () {
  var KONAC = { 1: ['#2c4aa8', '#1c3485', '#4f6fce'], 2: ['#c92a3f', '#9d1228', '#e8596b'], 3: ['#7f9edb', '#5f80c4', '#b0c6f0'] };
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function procitaj(ime) {
    var s = SARE[ime], b = atob(s[2]), n = s[0] * s[1], g = new Uint8Array(n);
    for (var i = 0; i < n; i++) g[i] = (b.charCodeAt(i >> 2) >> ((i & 3) * 2)) & 3;
    return { w: s[0], h: s[1], g: g };
  }
  function platnice(v) { var c = document.createElement('canvas'); c.width = c.height = v; return c; }
  /* jedan bod: donja nit /, gornja nit \, svaka sa senkom i odsjajem; tri varijante da vez ne bude mašinski */
  function bod(boja, a, k) {
    var c = platnice(a + 2), x = c.getContext('2d'), r = a * .15, p = 1 + a * .17, q = 1 + a * .83, d = (k - 1) * a * .035;
    x.lineCap = 'round';
    function nit(x1, y1, x2, y2) {
      x.lineWidth = a * .34; x.strokeStyle = 'rgba(20,28,60,.28)'; x.beginPath(); x.moveTo(x1, y1 + r * .5); x.lineTo(x2, y2 + r * .5); x.stroke();
      x.strokeStyle = boja[1]; x.lineWidth = a * .33; x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke();
      x.strokeStyle = boja[0]; x.lineWidth = a * .23; x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke();
      x.strokeStyle = boja[2]; x.globalAlpha = .65; x.lineWidth = Math.max(.6, a * .06);
      x.beginPath(); x.moveTo(x1 + (x2 - x1) * .2, y1 + (y2 - y1) * .2 - r * .35); x.lineTo(x1 + (x2 - x1) * .8, y1 + (y2 - y1) * .8 - r * .35); x.stroke(); x.globalAlpha = 1;
    }
    nit(p, q + d, q, p - d); nit(p - d, p, q + d, q);
    return c;
  }
  function tkanina(a) {
    var c = platnice(a * 4), x = c.getContext('2d'), n = a * 4;
    x.fillStyle = '#eef1f6'; x.fillRect(0, 0, n, n);
    for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) {
      x.fillStyle = (i * 7 + j * 5) % 3 ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.3)'; x.fillRect(i * a + a * .12, j * a + a * .12, a * .76, a * .76);
      x.fillStyle = 'rgba(70,84,120,.1)'; x.fillRect(i * a, j * a + a * .46, a, Math.max(.5, a * .06)); x.fillRect(i * a + a * .46, j * a, Math.max(.5, a * .06), a);
      x.fillStyle = 'rgba(60,74,112,.26)'; x.beginPath(); x.arc(i * a, j * a, a * .1, 0, 7); x.fill();
      [[a * 4, 0], [0, a * 4], [a * 4, a * 4]].forEach(function (o) { x.beginPath(); x.arc((i * a) || o[0], (j * a) || o[1], a * .1, 0, 7); x.fill(); });
    }
    return c;
  }
  function Vez(el) {
    var prvi = true, sat = 0, stara = '';
    function crtaj() {
      var kutija = el.parentElement.clientWidth, dpr = Math.min(window.devicePixelRatio || 1, 3);
      var usko = el.dataset.vezUsko && kutija < 700, s = procitaj(usko ? el.dataset.vezUsko : el.dataset.vez), red = 'red' in el.dataset;
      var a, W = s.w, pomak = 0;
      if (el.dataset.bod) { a = Math.max(3, Math.round((el.dataset.bodUsko && innerWidth <= 820 ? +el.dataset.bodUsko : +el.dataset.bod) * dpr)); if (red) W = Math.ceil(kutija * dpr / a); }
      else { a = Math.max(3, Math.ceil(kutija * dpr / s.w)); }
      var kljuc = [a, W, usko].join(); if (kljuc === stara) return; stara = kljuc;
      cancelAnimationFrame(sat);
      el.width = W * a; el.height = s.h * a;
      if (el.dataset.bod) { el.style.width = W * a / dpr + 'px'; el.style.height = s.h * a / dpr + 'px'; }
      else { el.style.width = '100%'; el.style.height = 'auto'; }
      var x = el.getContext('2d'), nit = {}, lista = [];
      for (var b = 1; b < 4; b++) nit[b] = [0, 1, 2].map(function (k) { return bod(KONAC[b], a, k); });
      if ('platno' in el.dataset) { x.fillStyle = x.createPattern(tkanina(a), 'repeat'); x.fillRect(0, 0, el.width, el.height); }
      for (var j = 0; j < s.h; j++) for (var i = 0; i < W; i++) { var v = s.g[j * s.w + (i % s.w)]; if (v) lista.push([i, j, v]); }
      function stavi(t) { x.drawImage(nit[t[2]][(t[0] * 7 + t[1] * 13) % 3], t[0] * a - 1, t[1] * a - 1); }
      if (!prvi || MIRNO || !('platno' in el.dataset) || document.hidden) { lista.forEach(stavi); prvi = false; return; }
      prvi = false;
      /* odštampana šara */
      x.fillStyle = 'rgba(92,120,196,.3)';
      lista.forEach(function (t) { x.fillRect(t[0] * a + a * .25, t[1] * a + a * .25, a * .5, a * .5); });
      /* redosled: natpis sleva nadesno, ostalo od zemlje naviše i od sredine ka krajevima */
      var dole = s.h - 15, natpis = usko ? 78 : 45;
      lista.forEach(function (t) {
        var iv = t[1] < 13 || t[1] > dole;
        t[3] = iv ? Math.abs(t[0] - W / 2) / (W / 2) * .9
          : t[1] < natpis && t[2] === 1 && (usko || Math.abs(t[0] - W / 2) < 103) ? .1 + t[0] / W * .8
          : .05 + (dole - t[1]) / (dole - natpis + 8) * .6 + Math.abs(t[0] - W / 2) / W * .5;
        t[3] += ((t[0] * 31 + t[1] * 17) % 11) / 11 * .03;
      });
      lista.sort(function (p, q) { return p[3] - q[3]; });
      var od = 0, max = lista[lista.length - 1][3], start = 0, TRAJE = 2600;
      (function korak(sada) {
        if (sada) { if (!start) start = sada; var u = Math.min(1, (sada - start) / TRAJE), gde = (1 - Math.pow(1 - u, 1.7)) * max; while (od < lista.length && lista[od][3] <= gde + 1e-6) stavi(lista[od++]); }
        if (od < lista.length) sat = requestAnimationFrame(korak);
      })();
    }
    crtaj(); return crtaj;
  }
  var svi = [].map.call(document.querySelectorAll('canvas[data-vez]'), Vez), t;
  addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { svi.forEach(function (f) { f(); }); }, 120); });
})();
