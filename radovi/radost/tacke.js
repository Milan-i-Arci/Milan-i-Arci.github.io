/* 20.000 tačaka, po jedna za svakog polaznika: razletele se po podu, pa se slože u plesni par.
   Tačke se upisuju pravo u sliku, bez grafičke kartice; kad se slože, crta se samo blago treperenje. */
(function () {
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  [].forEach.call(document.querySelectorAll('[data-tacke]'), function (kut) {
    var pl = kut.querySelector('canvas'), x = pl.getContext('2d'), N = 20000, m = new Image(), T = null, W, H, sl, b32, t0 = 0, ide = false, krenuo = false, vidi = false, F = new Float32Array(N * 8), C = new Uint32Array(N), kraj = 0, zad = 0;
    m.onload = function () {
      var c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = m.width; c.height = m.height; g.drawImage(m, 0, 0); var d = g.getImageData(0, 0, c.width, c.height).data, zb = 0, z = new Float32Array(c.width * c.height);
      for (var i = 0; i < z.length; i++) { var l = Math.max(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) / 255, y = (i / c.width | 0) / c.height; l = l < .11 || y > .845 && l < .35 ? 0 : Math.pow(l, .8); zb += l; z[i] = zb; }
      for (var k = 0; k < N; k++) { var r = zb * (k + Math.random()) / N, a = 0, e = z.length - 1; while (a < e) { var s = a + e >> 1; if (z[s] < r) a = s + 1; else e = s; } var o = a * 4, j = 1.28; F[k * 8] = (a % c.width + Math.random()) / c.width; F[k * 8 + 1] = ((a / c.width | 0) + Math.random()) / c.height; C[k] = 255 << 24 | Math.min(255, d[o + 2] * j + 14) << 16 | Math.min(255, d[o + 1] * j + 14) << 8 | Math.min(255, d[o] * j + 14); F[k * 8 + 2] = Math.random(); F[k * 8 + 3] = Math.random(); F[k * 8 + 4] = Math.random(); F[k * 8 + 5] = Math.random() * 6.283; }
      T = c.width / c.height; velicina(); if (vidi) kreni();
    }; new IntersectionObserver(function (l) { var e = l[l.length - 1]; if (e.isIntersecting && !m.src) m.src = kut.dataset.tacke; }, { rootMargin: '900px' }).observe(kut);
    function velicina() { var r = kut.getBoundingClientRect(), K = Math.min(1.5, devicePixelRatio || 1); W = pl.width = Math.round(r.width * K); H = pl.height = Math.round(r.height * K); sl = x.createImageData(W, H); b32 = new Uint32Array(sl.data.buffer); if (T && krenuo) crtaj(performance.now()); }
    function crtaj(t) {
      b32.fill(0); var s = (t - t0) / 1000, uz = W < 760, vh = H * (uz ? .62 : 1.0), vw = vh * T; if (vw > W * (uz ? 1.05 : .6)) { vw = W * (uz ? 1.05 : .6); vh = vw / T; } var ox = uz ? (W - vw) / 2 : W * .965 - vw, oy = uz ? H - vh * .97 : (H - vh) / 2 + H * .02, deb = W * H > 1.4e6 ? 2 : 1, sve = true;
      for (var k = 0; k < N; k++) {
        var i = k * 8, p = (s - F[i + 4] * 1.5) / 1.9; if (p < 1) sve = false; p = p < 0 ? 0 : p > 1 ? 1 : p; var q = 1 - Math.pow(1 - p, 3), cx = ox + F[i] * vw, cy = oy + F[i + 1] * vh, px = F[i + 2] * W, py = F[i + 3] * H, u = (1 - q) * 2.2, dx = px - cx, dy = py - cy, cs = Math.cos(u), sn = Math.sin(u), dr = MIRNO ? 0 : Math.sin(s * 1.6 + F[i + 5]) * .9;
        var X = cx + (dx * cs - dy * sn) * (1 - q) + dr | 0, Y = cy + (dx * sn + dy * cs) * (1 - q) + Math.cos(s * 1.3 + F[i + 5]) * dr | 0; if (X < 0 || Y < 0 || X >= W - 2 || Y >= H - 2) continue; var n = Y * W + X, b = C[k]; b32[n] = b; b32[n + 1] = b; if (deb > 1 || k & 1) { b32[n + W] = b; b32[n + W + 1] = b; }
      } x.putImageData(sl, 0, 0); return sve;
    }
    function kadar(t) { if (!vidi) { ide = false; return; } if (t - zad > (kraj ? 45 : 0)) { zad = t; if (crtaj(t)) kraj = 1; } if (!(kraj && MIRNO)) requestAnimationFrame(kadar); else ide = false; }
    function kreni() { if (!T || ide) return; ide = true; if (!krenuo) { krenuo = true; t0 = performance.now() - (MIRNO ? 9000 : 0); kut.classList.add('zivo'); } requestAnimationFrame(kadar); }
    new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; if (vidi) kreni(); }, { threshold: .22 }).observe(kut); new ResizeObserver(function () { if (T) velicina(); }).observe(kut);
  });
})();
