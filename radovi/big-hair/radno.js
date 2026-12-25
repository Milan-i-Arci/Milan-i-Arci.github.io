/* "Otvoreno sada" po beogradskom vremenu; radno vreme je u data-radno (0 = nedelja) */
(function () {
  var e = document.querySelector('[data-radno]'); if (!e) return;
  var R = JSON.parse(e.dataset.radno);
  function osvezi() {
    var d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Belgrade' })), n = d.getHours() * 60 + d.getMinutes();
    var m = function (s) { var p = s.split(':'); return p[0] * 60 + +p[1]; }, r = R[d.getDay()], o = !!r && n >= m(r[0]) && n < m(r[1]);
    e.classList.toggle('radi', o); e.children[0].hidden = !o; e.children[1].hidden = o;
    document.querySelectorAll('[data-dan]').forEach(function (x) { x.classList.toggle('danas', x.dataset.dan.split(',').indexOf(String(d.getDay())) > -1); });
  }
  osvezi(); setInterval(osvezi, 60000);
})();

/* --- Animacije. Bez biblioteka; kad je na uređaju isključen pokret, sve stoji mirno */
(function () {
  var mirno = matchMedia('(prefers-reduced-motion:reduce)').matches, D = document;
  function $$(s) { return [].slice.call(D.querySelectorAll(s)); }

  /* slike se očešljaju u trakama, redovi cena uklize; svaki prelaz ide do kraja */
  if (!mirno && window.IntersectionObserver) {
    var o = new IntersectionObserver(function (z) { z.forEach(function (x) { if (x.isIntersecting) { x.target.classList.remove('ceka'); o.unobserve(x.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
    $$('[data-cesalj]').forEach(function (e) { for (var n = 0; n < 9; n++) { var i = D.createElement('i'); i.style.setProperty('--n', n); e.appendChild(i); } });
    $$('[data-cesalj],.cene tr').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight * .9) { e.classList.add('ceka'); o.observe(e); } });
    /* slova u vrhu kasne za stranicom, kosa manje: dubina bez zamućenja */
    var h = D.querySelector('.uvod h1'), c = 0;
    addEventListener('scroll', function () { if (!c) c = requestAnimationFrame(function () { c = 0; if (scrollY < innerHeight) h.style.transform = 'translate3d(0,' + Math.round(scrollY * .28) + 'px,0)'; }); }, { passive: true });
  }

  /* pramenovi vise sa ivice; makaze jednom prođu i podšišaju ih, posle se samo njišu */
  var k = D.querySelector('[data-pramenovi]'); if (!k) return;
  var P = k.firstElementChild, g = P.getContext('2d'), W, V, d, S = [], pada = [], rez, poc = 0, gotovo = false, radi = false, snaga = 0, mis = -999, pre = 0, seme = 9;
  function sl() { seme = (seme * 16807) % 2147483647; return seme / 2147483647; }
  function meri() {
    W = k.clientWidth; V = k.clientHeight; d = Math.min(devicePixelRatio || 1, 1.5); P.width = W * d; P.height = V * d; rez = V * .5; seme = 9; S = [];
    var n = Math.min(400, Math.round(W / 3.6));
    for (var i = 0; i < n; i++) { var x = (i + sl()) * W / n, t = .66 + .22 * Math.sin(x / 90) * Math.sin(x / 37) + sl() * .16; S.push({ x: x, l: V * Math.min(.96, t), b: 1.1 + sl() * 2.3, z: (sl() - .5) * 26, f: sl() * 6.3, a: 4 + sl() * 9, m: sl() < .09, s: gotovo }); }
  }
  function pramen(s, t) {
    var l = s.s ? rez + (s.b % 1) * 5 : s.l, u = Math.max(0, 1 - Math.abs(s.x - mis) / 150), n = Math.sin(t / 620 + s.f + s.x / 160) * s.a * (.35 + snaga) + u * snaga * 46 * (s.x < mis ? -1 : 1);
    g.lineWidth = s.b; g.strokeStyle = s.m ? '#c4128f' : '#141213'; g.beginPath(); g.moveTo(s.x, -4); g.bezierCurveTo(s.x + s.z, s.l * .3, s.x - s.z + n * .3, Math.min(l, s.l * .62), s.x + n * l / V + s.z * .3, l); g.stroke();
  }
  function makaze(x, y, u) {
    var r = Math.max(46, Math.min(96, W * .075));
    [1, -1].forEach(function (z) {
      g.save(); g.translate(x, y); g.rotate(z * u); g.scale(r / 100, z * r / 100);
      g.fillStyle = '#c4128f'; g.beginPath(); g.moveTo(-6, -9); g.lineTo(150, -1); g.lineTo(150, 1); g.lineTo(0, 8); g.closePath(); g.fill();
      g.strokeStyle = '#c4128f'; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-62, 20); g.stroke(); g.beginPath(); g.ellipse(-96, 32, 34, 23, -.2, 0, 7); g.stroke();
      g.restore();
    });
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r * .045, 0, 7); g.fill();
  }
  function crtaj(t) {
    var dt = Math.min(40, t - (pre || t)); pre = t;
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, V); g.lineCap = 'butt';
    var T = 2600, q = poc ? (t - poc) / T : 0, sx = -120 + (W + 340) * (q < 1 ? q * q * (3 - 2 * q) : 1);
    if (poc && !gotovo) S.forEach(function (s) { if (!s.s && s.x < sx + 40) { s.s = true; if (s.l > rez + 8) pada.push({ x: s.x, y: rez, l: s.l - rez, b: s.b, m: s.m, v: .02 + sl() * .05, r: 0, w: (sl() - .5) * .0016, h: (sl() - .5) * .04 }); } });
    S.forEach(function (s) { pramen(s, t); });
    pada = pada.filter(function (p) {
      p.v += dt * .00085; p.y += p.v * dt; p.x += p.h * dt; p.r += p.w * dt;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.lineWidth = p.b; g.strokeStyle = p.m ? '#c4128f' : '#141213'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(p.b, p.l * .5, 0, p.l); g.stroke(); g.restore();
      return p.y < V + 20;
    });
    if (poc && q < 1) makaze(sx, rez, .06 + .3 * Math.abs(Math.sin(t / 120)));
    if (poc && q >= 1) gotovo = true;
    snaga *= Math.pow(.9985, dt);
  }
  function petlja(t) { crtaj(t); if ((poc && !gotovo) || pada.length || snaga > .03) requestAnimationFrame(petlja); else { radi = false; pre = 0; } }
  function kreni() { if (!radi) { radi = true; requestAnimationFrame(petlja); } }
  meri();
  if (mirno) { S.forEach(function (s) { s.s = true; }); gotovo = true; snaga = 0; crtaj(0); }
  else crtaj(0);
  var sir = W; addEventListener('resize', function () { if (k.clientWidth === sir) return; sir = k.clientWidth; meri(); crtaj(pre || 0); });
  if (mirno) return;
  function vidi() { var r = k.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }
  function pogledaj() {
    var r = k.getBoundingClientRect(); if (!vidi()) return;
    if (!poc && r.top + rez < innerHeight * .8) { poc = performance.now() + 150; }
    snaga = Math.min(1, snaga + .1); kreni();
  }
  addEventListener('scroll', pogledaj, { passive: true });
  k.addEventListener('pointermove', function (e) { mis = e.clientX; snaga = Math.min(1, snaga + .14); kreni(); });
  k.addEventListener('pointerleave', function () { mis = -999; });
})();
