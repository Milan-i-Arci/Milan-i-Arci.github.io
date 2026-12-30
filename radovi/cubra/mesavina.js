/* Tegla koja se puni: snimljeni nivoi pravog bilja slažu se u slojeve onim redom kojim ih sipate. Sve je 2D platno, bez WebGL-a.
   U teglu staje MAX podeoka od po 10 grama, sve biljke mogu zajedno, a poručuje se od MIN podeoka. */
(function () {
  var K = window.KORPA, R = document.querySelector('[data-mix]'), $ = function (s, k) { return (k || R).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || R).querySelectorAll(s)); };
  var P = $('canvas'), c = P.getContext('2d'), W = 960, H = 1110, MAX = 10, MIN = 5, SX = 190, SY = 330, G = {"l":[236.2,235.5,234.8,234.1,233.4,232.7,232.0,231.2,230.5,229.8,229.1],"d":[723.8,724.5,725.2,725.9,726.6,727.3,728.0,728.8,729.5,730.2,730.9],"y":[886.7,840.2,793.4,746.4,699.1,651.5,603.6,555.5,507.1,458.4,409.4],"p":[957.9,907.2,856.3,805.1,753.5,701.6,649.4,596.8,544.0,490.7,437.2],"z":[826.7,783.6,740.4,696.9,653.2,609.3,565.1,520.7,476.1,431.2,386.1]}, mirno = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var red = [], ime = $('#ime-caja'), slike = {}, kom = {}, lete = [], ceka = false, zadnje = 0, stavke = {}, zub = [], i;
  $$('.m-b li').forEach(function (l) { stavke[l.dataset.b] = { l: l, c: +l.dataset.c, n: $('b', l).textContent }; });
  function slika(u) { if (slike[u]) return slike[u]; var s = slike[u] = new Image(); s.onload = function () { (s.decode ? s.decode().catch(function () { }) : Promise.resolve()).then(function () { s.ima = true; trazi(); }); }; s.src = 'img/mix/' + u + '.webp'; return s; }
  var prazna = slika('prazna');
  function spremi(b) { if (kom[b]) return; kom[b] = slika('k-' + b); slika(b + '-10'); [2, 4, 6, 8].forEach(function (n) { slika(b + '-' + n); }); }
  /* nazubljena granica između slojeva, uvek ista */
  (function () { var s = 7919, y = 0; for (i = 0; i < 240; i++) { s = (s * 16807) % 2147483647; y = y * .5 + (s / 2147483647 - .5) * 15; zub.push(y); } })();
  function na(a, v) { v = Math.max(0, Math.min(MAX, v)); var j = Math.min(MAX - 1, Math.floor(v)); return a[j] + (a[j + 1] - a[j]) * (v - j); }
  /* linija površine na staklu: napred (dole) ili pozadi (gore) */
  function luk(v, x, pozadi) { var l = na(G.l, v), d = na(G.d, v), y = na(G.y, v), t = (x - (l + d) / 2) / ((d - l) / 2); return y + (na(pozadi ? G.z : G.p, v) - y) * Math.sqrt(Math.max(0, 1 - t * t)); }
  function ivica(v, faza, jacina, pozadi, dy, unazad) { var l = na(G.l, v) - 12, d = na(G.d, v) + 12, n = 90, j, x; for (j = 0; j <= n; j++) { x = l + (d - l) * (unazad ? n - j : j) / n; c.lineTo(x, luk(v, x, pozadi) + dy + zub[(Math.round((x - l) / 5) + faza) % zub.length] * jacina); } }
  /* telo sloja prati unutrašnji zid i zaobljeno dno tegle */
  function dno() { c.lineTo(733, 890); c.quadraticCurveTo(738, 966, 480, 972); c.quadraticCurveTo(222, 966, 227, 890); }
  function privezak(dy) { [[576, 425], [700, 431], [745, 489], [722, 763], [511, 751], [535, 468]].forEach(function (a, j) { c[j ? 'lineTo' : 'moveTo'](a[0], a[1] + dy); }); c.closePath(); }
  function ukupno() { return red.reduce(function (a, m) { return a + m.vis; }, 0); }
  function crtaj() {
    if (!prazna.ima) return; c.drawImage(prazna, 0, 0, W, H); var z = 0, sl = red.filter(function (m) { return m.vis > .02; }).map(function (m, j) { var a = z; z += m.vis; return { b: m.b, a: a, g: z, j: j }; });
    /* odozgo nadole: gornja ivica donjeg sloja prekriva dno gornjeg */
    for (i = sl.length - 1; i >= 0; i--) {
      var m = sl[i], s = slike[m.b + '-10']; if (!s || !s.ima) continue;
      c.save(); c.beginPath(); ivica(m.g, m.j * 37, Math.min(1, m.g - m.a), false, i === sl.length - 1 ? 2 : 0); dno(); c.closePath();
      if (i < sl.length - 1) { c.shadowColor = 'rgba(12,8,4,.6)'; c.shadowBlur = 9; c.shadowOffsetY = -2; c.fillStyle = '#1b150f'; c.fill(); c.shadowColor = 'transparent'; }
      c.clip(); c.drawImage(s, SX, SY); c.restore();
    }
    /* površina: najbliži snimljeni nivo, spušten na trenutnu visinu */
    if (sl.length) {
      var v = sl[sl.length - 1], N = Math.max(2, Math.min(MAX, Math.ceil(z / 2 - .01) * 2)), t = slike[v.b + '-' + N], dy = na(G.p, z) - G.p[N];
      if (t && t.ima) { c.save(); c.beginPath(); ivica(z, 11, .5, false, 9); ivica(z, 11, 0, true, -26 * Math.min(1, z), true); c.closePath(); c.clip(); if (dy > 1) { c.drawImage(t, SX, SY); c.beginPath(); c.rect(0, 0, W, H); privezak(dy); c.clip('evenodd'); } c.drawImage(t, SX, SY + dy); c.restore(); }
    }
    lete.forEach(function (p) { var k = kom[p.b]; if (!k.ima || p.y < -60) return; c.save(); c.globalAlpha = p.stoji ? 1 : .92; c.translate(p.x, p.y); if (!p.stoji) c.scale(1, 1 + p.v * .00022); c.rotate(p.r); c.scale(p.m, p.m * p.s); c.drawImage(k, p.k % 6 * 96, Math.floor(p.k / 6) * 96, 96, 96, -48, -48, 96, 96); c.restore(); });
    /* kanap i privezak stoje ispred stakla */
    c.save(); c.beginPath(); c.rect(243, 296, 474, 22); c.moveTo(576, 425); [[632, 427], [634, 312], [656, 312], [654, 429], [700, 431], [745, 489], [722, 762], [512, 750], [535, 468]].forEach(function (a) { c.lineTo(a[0], a[1]); }); c.closePath(); c.clip(); c.drawImage(prazna, 0, 0, W, H); c.restore();
    natpis();
  }
  var nal = document.createElement('canvas'), ng = nal.getContext('2d'); nal.width = 416; nal.height = 528;
  function redovi(g, t, sir) { var r = [''], w = t.split(' '); w.forEach(function (x) { var p = r[r.length - 1], q = p ? p + ' ' + x : x; if (p && g.measureText(q).width > sir) r.push(x); else r[r.length - 1] = q; }); return r; }
  function pisi() {
    var g = ng, t = ime.value.trim() || ime.placeholder, v = 58, r; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, 208, 264); g.fillStyle = '#2a2033'; g.textAlign = 'center';
    g.font = '19px Oranienbaum, serif'; g.fillText('Čubra', 104, 40); g.fillRect(84, 52, 40, 1);
    do { v -= 2; g.font = v + 'px Oranienbaum, serif'; r = redovi(g, t, 172); } while ((r.length > 3 || r.length * v * 1.02 > 128 || r.some(function (x) { return g.measureText(x).width > 172; })) && v > 16);
    r.forEach(function (x, j) { g.fillText(x, 104, 134 + v * .32 + (j - (r.length - 1) / 2) * v * 1.02); }); g.font = '500 17px Commissioner, sans-serif'; g.fillStyle = '#5b5164'; g.fillText(zbir() * 10 + ' g', 104, 238);
  }
  function natpis() { c.save(); c.transform(208 / 416, 14 / 416, -23 / 528, 264 / 528, 536, 485); c.globalCompositeOperation = 'multiply'; c.drawImage(nal, 0, 0); c.restore(); }
  function trazi() { if (!ceka) { ceka = true; requestAnimationFrame(korak); } }
  function korak(t) {
    var dt = Math.min(.04, (t - zadnje) / 1000 || .016), jos = false; ceka = false; zadnje = t;
    red.forEach(function (m) { if (m.kasni > 0 && m.meta > m.vis && !mirno) { m.kasni -= dt; jos = true; return; } var d = m.meta - m.vis; if (Math.abs(d) > .006) { m.vis = mirno ? m.meta : m.vis + Math.sign(d) * Math.min(Math.abs(d), dt * (1.1 + Math.abs(d) * 2.4)); jos = true; } else m.vis = m.meta; });
    red = red.filter(function (m) { return m.meta || m.vis > .006; }); var z = ukupno();
    lete = lete.filter(function (p) {
      if (p.stoji) { p.stoji -= dt; return p.stoji > 0; } p.v += 1900 * dt; p.y += p.v * dt; p.r += p.o * dt; if (p.y > 330) p.x += p.w * dt;
      var l = na(G.l, z) + 26, d = na(G.d, z) - 26; if (p.x < l) p.x = l; if (p.x > d) p.x = d; var gr = luk(z, p.x, true) * (1 - p.d) + luk(z, p.x) * p.d; if (p.y >= gr - 6) { p.y = gr - 6; p.stoji = .34; } return true;
    });
    if (lete.length) jos = true; if (P.offsetParent !== null) crtaj(); if (jos) trazi();
  }
  function kol(b) { return red.reduce(function (a, m) { return a + (m.b === b ? m.meta : 0); }, 0); }
  function zbir() { return red.reduce(function (a, m) { return a + m.meta; }, 0); }
  function cena() { return red.reduce(function (a, m) { return a + m.meta * stavke[m.b].c; }, 0); }
  function sipaj(b, n) { if (mirno) return; for (var j = 0; j < 46 * Math.min(n, 3); j++) { var u = (Math.random() + Math.random() - 1); lete.push({ b: b, k: Math.floor(Math.random() * 24), x: 480 + u * 150, y: -40 - Math.random() * 420 * Math.min(n, 3), v: 420 + Math.random() * 160, w: u * 190 + (Math.random() - .5) * 90, r: Math.random() * 6, o: (Math.random() - .5) * 8, m: .72 + Math.random() * .5, s: .55 + Math.random() * .45, d: Math.random(), stoji: 0 }); } }
  function dodaj(b, n) { spremi(b); var g = red[red.length - 1]; if (g && g.b === b) { g.meta += n; if (g.kasni <= 0) g.kasni = .30; } else red.push({ b: b, meta: n, vis: 0, kasni: .42 }); sipaj(b, n); }
  function skini(b) { for (var j = red.length - 1; j >= 0; j--) if (red[j].b === b && red[j].meta) { red[j].meta--; return; } }
  function kaze(t) { $('[data-jos]').textContent = t; }
  function stanje() {
    var z = zbir(), tr = $$('.m-traka i'), j = 0; red.forEach(function (m) { for (var q = 0; q < m.meta; q++) tr[j++].dataset.b = m.b; }); for (; j < MAX; j++) delete tr[j].dataset.b;
    Object.keys(stavke).forEach(function (b) { var s = stavke[b], n = kol(b); s.l.classList.toggle('ima', n > 0); $('output', s.l).textContent = n * 10 + ' g'; $('[data-k="-1"]', s.l).disabled = !n; $('[data-k="1"]', s.l).setAttribute('aria-disabled', z >= MAX); });
    R.classList.toggle('puna-t', z >= MAX); $('[data-gram]').textContent = z * 10 + ' / 100 g'; $('[data-cena]').textContent = K.din(cena()); $('[data-stavi]').disabled = z < MIN; $('[data-min]').hidden = z >= MIN; $('[data-prazni]').disabled = !z;
    kaze(!z ? 'Tegla je prazna. Počnite od biljke koju volite.' : z >= MAX ? 'Tegla je puna. Dajte joj ime i spustite je u korpu.' : 'Staje još ' + (MAX - z) * 10 + ' g.'); pisi(); trazi();
  }
  R.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]'), r = e.target.closest('[data-recept]'), l;
    if (b) {
      l = b.closest('li').dataset.b;
      if (+b.dataset.k > 0) { if (zbir() >= MAX) { var m = $('[data-mera]'); m.classList.remove('trese'); void m.offsetWidth; m.classList.add('trese'); return kaze('Staje najviše 100 g. Smanjite jednu biljku da biste dodali drugu.'); } dodaj(l, 1); } else skini(l);
      stanje();
    }
    else if (r) { red.forEach(function (m) { m.meta = 0; }); lete = []; red = red.filter(function (m) { return m.vis > .01; }); var kas = red.length ? .35 : 0; red = []; r.dataset.recept.split(',').forEach(function (x, j) { x = x.split(':'); spremi(x[0]); red.push({ b: x[0], meta: +x[1], vis: 0, kasni: kas + .45 + j * .8 }); setTimeout(function () { if (kol(x[0])) { sipaj(x[0], 2); trazi(); } }, (kas + j * .8) * 1000); }); stanje(); }
    else if (e.target.closest('[data-prazni]')) { red.forEach(function (m) { m.meta = 0; }); lete = []; stanje(); }
    else if (e.target.closest('[data-stavi]')) { var k = K.uzmi(), s = {}; Object.keys(stavke).forEach(function (x) { if (kol(x)) s[stavke[x].n] = kol(x) * 10; }); k.m.push({ ime: ime.value.trim() || ime.placeholder, s: s, c: cena(), n: 1 }); K.stavi(k); K.javi(e.target.closest('[data-stavi]')); }
  });
  $$('.m-b li').forEach(function (l) { stavke[l.dataset.b].n = $('b', l).textContent; l.addEventListener('pointerenter', function () { spremi(l.dataset.b); }, { passive: true }); });
  ime.addEventListener('input', function () { pisi(); trazi(); });
  new MutationObserver(function () { pisi(); trazi(); }).observe(ime, { attributes: true, attributeFilter: ['placeholder'] });
  stanje(); if (document.fonts) document.fonts.load('40px Oranienbaum').then(function () { return document.fonts.load('14px Commissioner'); }).then(function () { pisi(); trazi(); });
  R.mix = { ukupno: ukupno, zbir: zbir };
})();
