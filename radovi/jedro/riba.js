/* Ribe koje plivaju: crtež se iscrtava u uspravnim trakama, a svaka traka se pomeri po talasu koji raste ka repu.
   Radi bez grafičke kartice; crta se samo dok je riba na ekranu. */
(function () {
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, C = [].slice.call(document.querySelectorAll('canvas[data-riba]')), ribe = [], zive = [], radi = false, pre = 0;
  C.forEach(function (c, n) {
    var r = { c: c, x: c.getContext('2d'), s: new Image(), n: n, vidi: false }; ribe.push(r);
    r.s.onload = function () {
      /* pripremljena u veličini platna, da svaki kadar bude lak */
      c.height = Math.round(c.width * r.s.naturalHeight / r.s.naturalWidth * 1.18); var p = document.createElement('canvas'); p.width = c.width; p.height = Math.round(c.width * r.s.naturalHeight / r.s.naturalWidth); p.getContext('2d').drawImage(r.s, 0, 0, p.width, p.height); r.p = p; crtaj(r, 0); c.classList.add('stigla');
    };
    var ucitano = false; function ucitaj() { if (!ucitano) { ucitano = true; if (innerWidth < 821) c.width = Math.min(c.width, 800); r.s.src = 'img/riba-' + c.dataset.riba + '.webp'; } }
    if (!('IntersectionObserver' in window)) return ucitaj();
    new IntersectionObserver(function (l) { if (l[l.length - 1].isIntersecting) ucitaj(); }, { rootMargin: '900px 0px' }).observe(c);
    new IntersectionObserver(function (l) { r.vidi = l[l.length - 1].isIntersecting; if (r.vidi) { c.classList.add('tu'); kreni(); } }, { threshold: .12 }).observe(c);
  });
  function crtaj(r, t) {
    var p = r.p, w = p.width, h = p.height, k = 5, y0 = (r.c.height - h) / 2, x = r.x; x.clearRect(0, 0, w, r.c.height);
    /* glava je desno i skoro miruje, rep zamahuje */
    for (var i = 0; i < w; i += k) { var u = 1 - i / w, a = h * (.008 + .075 * u * u); x.drawImage(p, i, 0, k, h, i, y0 + Math.sin(t * 2.1 + r.n * 1.7 + u * 4.2) * a, k + .6, h); }
  }
  function kadar(t) { radi = false; zive = ribe.filter(function (r) { return r.vidi && r.p; }); if (t - pre > 30) { pre = t; zive.forEach(function (r) { crtaj(r, t / 1000); }); } if (ribe.some(function (r) { return r.vidi; })) kreni(); }
  function kreni() { if (radi || MIRNO) return; radi = true; requestAnimationFrame(kadar); }
})();
