/* Živi akvarijum. Pozadina, korenje i prednje bilje su slojevi iste prave fotografije, a ribe plivaju između njih.
   Ribe su izrezane sa fotografija; zamah repa se izračuna jednom, pa se posle samo crtaju gotove sličice.
   Sve je obično 2D platno, bez WebGL-a, pa radi i na računaru bez grafičke kartice. */
(function () {
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, N = 16, slike = {};
  function ucitaj(u) { return slike[u] || (slike[u] = new Promise(function (ok, ne) { var i = new Image(); i.decoding = 'async'; i.onload = function () { ok(i); }; i.onerror = ne; i.src = u; })); }
  function platno(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

  /* savijanje tela: talas ide od glave ka repu, a deo koji se okrene od nas izgleda kraći */
  function savij(img, w, h, jak) {
    var o = [], K = Math.max(14, Math.min(48, Math.round(w / 5)));
    for (var f = 0; f < N; f++) {
      var c = platno(w + 4, h * 1.12), g = c.getContext('2d'), faza = f / N * Math.PI * 2, x = [0], z = 0, zz = [0]; g.imageSmoothingQuality = 'high';
      for (var i = 0; i < K; i++) { var u = (i + .5) / K, a = jak * (.1 + .9 * Math.pow(u, 1.7)) * Math.sin(faza - 3.4 * u); x.push(x[i] + Math.cos(a) * w / K); z += Math.sin(a) / K; zz.push(z); }
      var pom = 2 + w * .3 - x[Math.round(K * .3)];
      for (i = 0; i < K; i++) { var s = 1 + .16 * zz[i + 1], sw = img.width / K; g.drawImage(img, i * sw, 0, Math.min(sw + 1, img.width - i * sw), img.height, x[i] + pom, c.height / 2 - h * s / 2, x[i + 1] - x[i] + .7, h * s); }
      o.push(c);
    }
    return o;
  }
  /* sitne ribe su u senci bilja teško vidljive, pa dobiju malo više svetla */
  function svetlije(i) { var c = platno(i.width, i.height), q = c.getContext('2d'); if ('filter' in q) q.filter = 'brightness(1.3) saturate(1.25)'; q.drawImage(i, 0, 0); return c; }
  function jacina(r) { return r.r < 1.5 ? .42 : .72; }

  /* jedna riba koja pliva u mestu, za policu i prozor sa opisom */
  window.RIBICA = function (cv, r, w, velika) {
    var h = w / r.r, d = Math.min(2, devicePixelRatio || 1), t0 = Math.random() * 9, ide = false, vidi = false, kad = null, g; cv.width = Math.round((w + 4) * d); cv.height = Math.round(h * 1.24 * d); cv.style.width = w + 4 + 'px'; cv.style.height = h * 1.24 + 'px'; g = cv.getContext('2d');
    function crtaj(t) { var f = kad[Math.floor((t * r.b * 1.1 + t0) * N * .9) % N]; g.clearRect(0, 0, cv.width, cv.height); g.drawImage(f, 0, h * d * .06 + Math.sin(t * .9 + t0) * h * d * .05); }
    ucitaj('riba/' + r.id + (velika ? '' : '-s') + '.webp').then(function (i) { kad = savij(i, w * d, h * d, jacina(r)); crtaj(0); cv.classList.add('tu'); if (!MIRNO) { new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; if (vidi && !ide) { ide = true; requestAnimationFrame(p); } }).observe(cv); } });
    var pre = 0; function p(t) { if (!vidi || !cv.isConnected) { ide = false; return; } if (t - pre > 38) { pre = t; crtaj(t / 1000); } requestAnimationFrame(p); }
  };

  window.AKVARIJUM = function (kutija, opc) {
    opc = opc || {}; var cv = platno(10, 10), g = cv.getContext('2d', { alpha: false }), ak = TV.AK[2], L = {}, ribe = [], zrna = [], mreza = {}, W = 0, H = 0, sk = 1, ide = false, vidi = true, pre = 0, spor = 0, red = 0, broj = 0;
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', opc.opis || 'Akvarijum u kom plivaju ribe koje ste izabrali'); kutija.append(cv);
    function mere() { var w = kutija.clientWidth, d = Math.min(2, devicePixelRatio || 1); W = Math.round(Math.min(w * d, spor > 40 ? 1000 : 1600)); H = Math.round(W / ak.o); if (cv.width === W && cv.height === H) return false; cv.width = W; cv.height = H; sk = W / ak.cm; return true; }
    /* slojevi se jednom svedu na veličinu platna */
    function slojevi() { ['', '-sred', '-pred'].forEach(function (s) { var i = L['o' + s]; if (!i) return; var c = platno(W, H), q = c.getContext('2d', { alpha: !!s }); q.imageSmoothingQuality = 'high'; q.drawImage(i, 0, 0, W, H); L['c' + s] = c; }); mreza = {}; }
    function kadrovi(r) { var k = r.id; if (mreza[k]) return mreza[k]; mreza[k] = []; ucitaj('riba/' + r.id + '-s.webp').then(function (i) { var w = r.cm * sk; mreza[k] = savij(r.cm < 5 ? svetlije(i) : i, w, w / r.r, jacina(r)); }); return mreza[k]; }
    function nova(r, i, odmah) {
      var dno = r.z === 'dno', x = ak.x[0] + Math.random() * (ak.x[1] - ak.x[0]), y = dno ? ak.dno : ak.y[0] + Math.random() * (ak.y[1] - ak.y[0]);
      return { r: r, x: x, y: odmah ? y : -.08, vx: (Math.random() - .5) * .02, vy: 0, sm: Math.random() < .5 ? 1 : -1, okret: null, f: Math.random() * N, ox: (Math.random() - .5), oy: (Math.random() - .5), s: Math.random() * 99, sloj: dno ? 1 + (i % 2) : r.cm > 9 ? 1 + (i % 2) : i % 3, v: .92 + Math.random() * .16, ulazi: odmah ? 0 : 1 };
    }
    var A = {
      kutija: kutija, get tank() { return ak; },
      postavi: function (id) { ak = TV.akv(id); var moj = ++broj, m = Math.min(kutija.clientWidth * (devicePixelRatio || 1), 1600) <= 1100 ? '-m' : ''; kutija.style.setProperty('--o', ak.o); kutija.style.aspectRatio = ak.o; kutija.classList.add('ceka');
        return Promise.all(['', '-sred', '-pred'].map(function (s) { return ucitaj('img/' + ak.id + s + m + '.webp'); })).then(function (l) { if (moj !== broj) return; L = { o: l[0], 'o-sred': l[1], 'o-pred': l[2] }; mere(); slojevi(); ribe.forEach(function (f, i) { ribe[i] = nova(f.r, i, true); }); kutija.classList.remove('ceka'); crtaj(0); kreni(); }); },
      ribe: function (s, odmah) { TV.R.forEach(function (r) { var ima = ribe.filter(function (f) { return f.r.id === r.id && !f.ode; }), tr = s[r.id] || 0; for (var i = ima.length; i < tr; i++) ribe.push(nova(r, i, odmah || MIRNO)); for (i = tr; i < ima.length; i++) { if (MIRNO || odmah) ribe.splice(ribe.indexOf(ima[i]), 1); else ima[i].ode = 1; } }); if (MIRNO) setTimeout(function () { crtaj(0); }, 500); kreni(); },
      mutno: 0,
      hrani: function (x) { for (var i = 0; i < 9; i++) zrna.push({ x: Math.max(.03, Math.min(.97, x + (Math.random() - .5) * .1)), y: .02 + Math.random() * .03, v: .035 + Math.random() * .03, s: Math.random() * 9 }); if (zrna.length > 60) zrna.splice(0, zrna.length - 60); },
      crtaj: function () { if (L.c) crtaj(0); }
    };
    if (opc.hrana !== false) cv.addEventListener('click', function (e) { var b = cv.getBoundingClientRect(); A.hrani((e.clientX - b.left) / b.width); kutija.classList.add('hranjeno'); });

    function pomeri(dt, t) {
      var centar = {};
      ribe.forEach(function (f) {
        var r = f.r, k = r.id; if (!centar[k]) { var q = r.id.charCodeAt(0) * 3.7 + r.id.length; centar[k] = { x: .5 + .36 * Math.sin(t * .09 * r.b + q) + .08 * Math.sin(t * .23 + q * 2), y: .5 + .4 * Math.sin(t * .07 + q * 1.7) }; }
        var jato = r.v === 'jato', sir = jato ? .34 : .95, hor = ak.x[1] - ak.x[0], ver = ak.y[1] - ak.y[0], tx = ak.x[0] + hor * (centar[k].x + f.ox * sir + .05 * Math.sin(t * .5 + f.s)), ty = ak.y[0] + ver * (centar[k].y + f.oy * (jato ? .5 : .9) + .05 * Math.sin(t * .4 + f.s * 2)), brz = (.045 + .035 * r.b) * (35 / ak.cm * .35 + .65), jede = null, naj = .3;
        if (r.z === 'dno') ty = ak.dno - Math.abs(Math.sin(t * .13 + f.s)) * .05;
        if (f.ode) { ty = -.2; brz *= 3.2; }
        else zrna.forEach(function (z) { var d = Math.hypot(z.x - f.x, (z.y - f.y) / ak.o); if (d < naj && (r.z !== 'dno' || z.y > .5)) { naj = d; jede = z; } });
        if (jede) { tx = jede.x - f.sm * -.0 ; ty = jede.y; brz *= 2.6; if (naj < r.cm / ak.cm * .45 + .008) zrna.splice(zrna.indexOf(jede), 1); }
        tx = Math.max(ak.x[0], Math.min(ak.x[1], tx)); if (!f.ode) ty = Math.max(ak.y[0], Math.min(r.z === 'dno' ? ak.dno : Math.max(ak.y[1], jede ? .9 : 0), ty));
        var dx = tx - f.x, dy = (ty - f.y) / ak.o, d = Math.hypot(dx, dy) || 1e-6, m = Math.min(1, d * 7) * brz * (.82 + .18 * Math.sin(t * 1.3 + f.s)), ub = 1 - Math.exp(-dt * (jede ? 3.4 : 1.5));
        f.vx += (dx / d * m - f.vx) * ub; f.vy += (dy / d * m * .6 - f.vy) * ub; if (f.ulazi) { f.vy = Math.max(f.vy, .11); if (f.y > ak.y[0]) f.ulazi = 0; }
        f.x += f.vx * dt; f.y += f.vy * dt * ak.o;
        /* okret: riba se suzi, pa raširi na drugu stranu */
        if (!f.okret && f.vx * f.sm < -.006 && t - (f.bio || 0) > 1.1) { f.okret = { p: 0 }; f.bio = t; }
        if (f.okret) { f.okret.p += dt / .5; if (f.okret.p >= .5 && !f.okret.k) { f.okret.k = 1; f.sm = -f.sm; } if (f.okret.p >= 1) f.okret = null; }
        f.f += dt * (7 + Math.hypot(f.vx, f.vy) * 210) * (r.cm > 9 ? .62 : 1.15) * (r.b < .6 ? .7 : 1);
      });
      ribe = ribe.filter(function (f) { return !(f.ode && f.y < -.14); });
      zrna = zrna.filter(function (z) { z.y += z.v * dt; z.x += Math.sin(t * 2 + z.s) * .012 * dt; return z.y < ak.dno + .02; });
    }
    function nacrtaj(sl) {
      ribe.forEach(function (f) { if (f.sloj !== sl) return; var k = kadrovi(f.r); if (!k.length) return; var c = k[Math.floor(f.f) % N], s = (sl === 0 ? .86 : sl === 1 ? .96 : 1.05) * f.v, sir = f.okret ? Math.max(.14, Math.abs(Math.cos(f.okret.p * Math.PI))) : 1, nag = Math.max(-.32, Math.min(.32, f.vy * 3.4));
        g.save(); g.translate(f.x * W, f.y * H); g.scale(-f.sm * sir * s, s); g.rotate(-nag); g.drawImage(c, -c.width / 2, -c.height / 2); g.restore(); });
    }
    function crtaj() {
      if (!L.c) return; g.globalAlpha = 1; g.drawImage(L.c, 0, 0); nacrtaj(0); g.drawImage(L['c-sred'], 0, 0); nacrtaj(1);
      if (zrna.length) { g.fillStyle = '#c9823a'; zrna.forEach(function (z) { g.beginPath(); g.ellipse(z.x * W, z.y * H, W * .0021, W * .0013, z.s, 0, 7); g.fill(); }); }
      g.drawImage(L['c-pred'], 0, 0); nacrtaj(2);
      if (A.mutno > .01) { g.globalAlpha = A.mutno; g.fillStyle = '#d9ded0'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    }
    function p(t) {
      if (!vidi || document.hidden) { ide = false; return; } requestAnimationFrame(p); var d = t - pre; if (d < (spor > 40 ? 30 : 15)) return; pre = t; if (d > 400) d = 16;
      pomeri(Math.min(.06, d / 1000), t / 1000); crtaj();
      /* spor računar: manje platno */
      if (d < 200) { red = red * .95 + d * .05; if (red > 46 && spor < 41 && ++spor === 41) { if (mere()) slojevi(); } }
    }
    function kreni() { if (ide || MIRNO || !L.c || !vidi) return; ide = true; pre = 0; requestAnimationFrame(p); }
    new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; kreni(); }, { rootMargin: '80px' }).observe(kutija);
    document.addEventListener('visibilitychange', kreni); var tm; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(function () { if (L.o && mere()) { slojevi(); crtaj(); } }, 160); });
    return A;
  };
})();
