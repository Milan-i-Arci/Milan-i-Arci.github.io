/* Reka vijuga kroz stranu, a kajak se spušta niz nju dok listate. */
(function () {
  var t = document.querySelector('[data-tok]'); if (!t) return;
  var s = t.querySelector('svg'), P = s.querySelectorAll('path.obala,path.voda,path.matica'), k = s.querySelector('.kajak'), veslo = k.querySelector('.veslo'), put = P[2], L = 0, W, H, zad = -1, mirno = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function crtaj() {
    W = t.clientWidth; H = t.clientHeight; s.setAttribute('viewBox', '0 0 ' + W + ' ' + H); s.setAttribute('width', W); s.setAttribute('height', H);
    var b = t.querySelectorAll('.st'), tel = W < 820, d = '', x = tel ? W * .88 : W * .62, y = -60, o = t.getBoundingClientRect().top;
    d = 'M' + x + ' ' + y;
    b.forEach(function (e, i) { var r = e.getBoundingClientRect(), cy = r.top - o + r.height / 2, nx = tel ? W * (i % 2 ? .87 : .84) : e.classList.contains('l') ? W * .74 : W * .26, my = (y + cy) / 2; d += ' C' + x + ' ' + my + ' ' + nx + ' ' + my + ' ' + nx + ' ' + cy; x = nx; y = cy; });
    d += ' C' + x + ' ' + (y + H) / 2 + ' ' + W * (tel ? .8 : .5) + ' ' + (y + H) / 2 + ' ' + W * (tel ? .8 : .5) + ' ' + (H + 60);
    P.forEach(function (p) { p.setAttribute('d', d); }); L = put.getTotalLength(); zad = -1; pomeri();
  }
  function pomeri() {
    var r = t.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .55 - r.top) / r.height)); if (mirno) p = .12; if (Math.abs(p - zad) < .0002) return; zad = p;
    var a = put.getPointAtLength(p * L), b = put.getPointAtLength(Math.min(L, p * L + 8)), u = Math.atan2(b.y - a.y, b.x - a.x) * 57.3 - 90, m = W < 820 ? .72 : 1.7;
    k.setAttribute('transform', 'translate(' + a.x + ' ' + a.y + ') rotate(' + (u + 180) + ') scale(' + m + ')');
    veslo.setAttribute('transform', 'rotate(' + Math.sin(p * L / 55) * 26 + ' 60 60)');
  }
  var ceka = false; addEventListener('scroll', function () { if (!ceka) { ceka = true; requestAnimationFrame(function () { ceka = false; pomeri(); }); } }, { passive: true });
  new ResizeObserver(crtaj).observe(t);
})();
