/* Klizač temperature: gvožđe na crtežu dobija boju koju stvarno ima na toj temperaturi. */
(function () {
  var k = document.querySelector('[data-boja]'); if (!k) return;
  var r = k.querySelector('input'), g = k.querySelector('svg'), b = k.querySelector('output b'), op = k.querySelectorAll('[data-b]');
  var S = [[20, 96, 101, 106, 0], [480, 92, 88, 88, 0], [650, 128, 28, 18, .15], [800, 200, 44, 14, .4], [950, 255, 106, 20, .65], [1100, 255, 184, 48, .85], [1250, 255, 243, 196, 1]];
  function osvezi() {
    var t = +r.value, i = 1; while (i < S.length - 1 && t > S[i][0]) i++; var a = S[i - 1], c = S[i], q = (t - a[0]) / (c[0] - a[0]), m = function (n) { return a[n] + (c[n] - a[n]) * q; };
    var boja = 'rgb(' + [1, 2, 3].map(function (n) { return Math.round(m(n)); }).join(',') + ')'; k.style.setProperty('--vruce', boja); g.style.filter = m(4) > .02 ? 'drop-shadow(0 0 ' + (m(4) * 34).toFixed(0) + 'px ' + boja + ')' : 'none';
    b.textContent = t + ' °C'; var n = t < 550 ? 0 : t < 820 ? 1 : t < 1020 ? 2 : t < 1190 ? 3 : 4; op.forEach(function (e) { e.hidden = +e.dataset.b !== n; });
  }
  r.addEventListener('input', osvezi); osvezi();
})();
