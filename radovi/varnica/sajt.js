/* Varnice u uvodu i ćevapi koji padaju u porciju. Bez spoljnih biblioteka. */
(function () {
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches; if (MIRNO || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('pao'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.porcije li,[data-otkrij]').forEach(function (e) { io.observe(e); });
  var c = document.querySelector('[data-varnice]'), x = c.getContext('2d'), V = [], w, h, r = Math.min(devicePixelRatio || 1, 2), radi = false, pre = 0;
  function mera() { w = c.clientWidth; h = c.clientHeight; c.width = w * r; c.height = h * r; x.setTransform(r, 0, 0, r, 0, 0); }
  function nova(v, start) { v.x = Math.random() * w; v.y = start ? Math.random() * h : h * (.55 + Math.random() * .5); v.b = 26 + Math.random() * 90; v.n = Math.random() * 6.3; v.t = 0; v.z = 2 + Math.random() * 3.5; v.r = .7 + Math.random() * 1.7; return v; }
  mera(); addEventListener('resize', mera); for (var i = 0; i < (w < 700 ? 34 : 70); i++) V.push(nova({}, true));
  function kadar(t) {
    if (!radi) return; var d = Math.min(.05, (t - pre) / 1000 || 0); pre = t; x.clearRect(0, 0, w, h); x.globalCompositeOperation = 'lighter';
    V.forEach(function (v) {
      v.t += d; v.y -= v.b * d; var sx = Math.sin(v.t * 1.7 + v.n) * 22 * d + 7 * d; v.x += sx; if (v.t > v.z || v.y < 0) nova(v);
      var a = Math.sin(Math.PI * Math.min(1, v.t / v.z)); x.strokeStyle = 'rgba(255,' + Math.round(120 + 90 * a) + ',60,' + a * .9 + ')'; x.lineWidth = v.r; x.lineCap = 'round';
      x.beginPath(); x.moveTo(v.x, v.y); x.lineTo(v.x - sx * 3, v.y + v.b * .055); x.stroke();
    }); requestAnimationFrame(kadar);
  }
  new IntersectionObserver(function (l) { var o = l[0].isIntersecting; if (o && !radi) { radi = true; pre = performance.now(); requestAnimationFrame(kadar); } else if (!o) radi = false; }).observe(c);
})();
