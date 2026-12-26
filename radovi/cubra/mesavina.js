/* Tegla koja se puni: prava fotografija bilja obavijena oko stakla, slojevi redom kojim su dodati. Sve je 2D platno, bez WebGL-a. */
(function () {
  var K = window.KORPA, R = document.querySelector('[data-mix]'), $ = function (s, k) { return (k || R).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || R).querySelectorAll(s)); };
  var P = $('canvas'), c = P.getContext('2d'), W = 960, H = 1200, DNO = 986, SLOJ = 88, L = 160, D = 640, MAX = 8, VRSTA = 5, mirno = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var red = [], ime = $('#ime-caja'), slike = {}, komadi = {}, lete = [], ceka = false, zadnje = 0, stavke = {}, ivice = {};
  $$('.m-b li').forEach(function (l) { stavke[l.dataset.b] = { l: l, c: +l.dataset.c, n: $('b', l).textContent, k: 0, vis: 0, meta: 0 }; });
  function slika(u, posle) { var s = new Image(); s.onload = function () { s.ima = true; if (posle) posle(s); trazi(); }; s.src = 'img/' + u + '.webp'; return s; }
  var prazna = slika('tegla'), sjaj = slika('sjaj');
  /* seme daje istu ivicu sloja pri svakom crtanju */
  function slucaj(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function spremi(b) {
    if (slike[b]) return; var r = slucaj(b.length * 977 + b.charCodeAt(1) * 31 + 7), iv = [], x, y = 0;
    for (x = 0; x <= D; x += 8) { y = y * .55 + (r() - .5) * 15; iv.push(y + Math.sin(x / 53 + r() * .4) * 4); } ivice[b] = iv;
    slike[b] = slika('t-' + b, function (s) {
      komadi[b] = []; for (var i = 0; i < 22; i++) {
        var v = 20 + r() * 26, u = v * (.35 + r() * .4), p = document.createElement('canvas'), g = p.getContext('2d'); p.width = p.height = 52; g.translate(26, 26);
        g.beginPath(); g.moveTo(-v / 2, 0); g.quadraticCurveTo(-v * .1, -u, v / 2, r() * 6 - 3); g.quadraticCurveTo(v * .05, u * .8, -v / 2, 0); g.clip();
        g.drawImage(s, 170 + r() * 250, r() * 660, 52, 52, -26, -26, 52, 52); komadi[b].push(p);
      }
    });
  }
  function put(g) { g.beginPath(); g.moveTo(226, 215); g.lineTo(226, 268); g.bezierCurveTo(200, 292, 168, 320, 166, 372); g.lineTo(168, 930); g.bezierCurveTo(172, 975, 300, 1002, 480, 1004); g.bezierCurveTo(660, 1002, 788, 975, 793, 930); g.lineTo(796, 372); g.bezierCurveTo(794, 320, 760, 292, 734, 268); g.lineTo(734, 215); g.closePath(); }
  function luk(y) { return Math.max(3, (y - 200) / 760 * 46); }
  function povrs(x, y) { var t = (x - 480) / 320; return y - luk(y) * (1 - Math.sqrt(Math.max(0, 1 - t * t))); }
  function crtaj() {
    if (!prazna.ima) return; c.drawImage(prazna, 0, 0, W, H); var y = DNO, gore = null;
    c.save(); put(c); c.clip();
    /* odozgo nadole: gornja ivica donjeg sloja prekriva dno gornjeg */
    var n = red.map(function (b) { var h = stavke[b].vis * SLOJ, m = [b, y, h]; y -= h; if (h > .5) gore = b; return m; });
    n.reverse().forEach(function (m) {
      var b = m[0], h = m[2], t = m[1] - h, iv = ivice[b], i, x; if (h < .5 || !slike[b].ima) return;
      c.save(); c.beginPath(); for (i = 0; i < iv.length; i++) { x = L + i * 8; c.lineTo(x, povrs(x, t) + iv[i] * Math.min(1, h / 40)); } c.lineTo(L + D, m[1] + 60); c.lineTo(L, m[1] + 60); c.closePath();
      c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 10; c.shadowOffsetY = -3; c.fillStyle = '#17130f'; c.fill(); c.shadowColor = 'transparent'; c.clip(); c.drawImage(slike[b], L, m[1] - 700, D, 760); c.restore();
    });
    if (gore && komadi[gore]) { var k = komadi[gore], r = slucaj(91); for (var j = 0; j < 46; j++) { var x = L + 30 + r() * (D - 60), z = r(); c.save(); c.translate(x, povrs(x, y) - z * luk(y) * .5 + 5); c.rotate(r() * 6.3); c.scale(.9, .62); c.drawImage(k[j % k.length], -26, -26); c.restore(); } }
    c.restore();
    lete.forEach(function (p) { c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.scale(1, p.s); c.drawImage(p.k, -26, -26); c.restore(); });
    if (sjaj.ima) { c.globalCompositeOperation = 'screen'; c.drawImage(sjaj, 0, 0, W, H); c.globalCompositeOperation = 'source-over'; } nalepnica();
  }
  /* papirna nalepnica, savijena po tegli */
  var nal = document.createElement('canvas'), ng = nal.getContext('2d'), NW = 330, NH = 196; nal.width = NW * 2; nal.height = NH * 2;
  function pisi() {
    var g = ng, t = ime.value.trim() || ime.placeholder, v = 74; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#e9ece6'; g.fillRect(0, 0, NW, NH);
    g.strokeStyle = 'rgba(33,26,46,.35)'; g.lineWidth = 1; g.strokeRect(9.5, 9.5, NW - 19, NH - 19); g.fillStyle = '#211a2e'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.font = '19px Oranienbaum, serif'; g.fillText('Čubra', NW / 2, 38); do { v -= 2; g.font = v + 'px Oranienbaum, serif'; } while (g.measureText(t).width > NW - 44 && v > 22); g.fillText(t, NW / 2, 98 + v * .3);
    g.font = '14px Commissioner, sans-serif'; g.fillText(zbir() * 10 + ' g', NW / 2, NH - 24);
  }
  function nalepnica() {
    var x, k = 3, a = NW / 2 / 312; for (x = -NW / 2; x < NW / 2; x += k) { var u = Math.asin(x / 312) / Math.asin(a), sx = (u + 1) / 2 * nal.width, dx = 480 + x, dy = 655 - 27 * (1 - Math.sqrt(1 - x * x / 97344)); c.drawImage(nal, Math.min(sx, nal.width - 6), 0, 6, nal.height, dx, dy, k + .6, NH); }
    var g = c.createLinearGradient(480 - NW / 2, 0, 480 + NW / 2, 0); g.addColorStop(0, 'rgba(20,12,24,.16)'); g.addColorStop(.35, 'rgba(20,12,24,.02)'); g.addColorStop(.6, 'rgba(20,12,24,.04)'); g.addColorStop(1, 'rgba(20,12,24,.26)'); c.save(); c.beginPath(); for (x = -NW / 2; x <= NW / 2; x += 5) c.lineTo(480 + x, 655 - 27 * (1 - Math.sqrt(1 - x * x / 97344))); for (x = NW / 2; x >= -NW / 2; x -= 5) c.lineTo(480 + x, 655 + NH - 27 * (1 - Math.sqrt(1 - x * x / 97344))); c.closePath(); c.fillStyle = g; c.fill(); c.restore();
  }
  function trazi() { if (!ceka) { ceka = true; requestAnimationFrame(korak); } }
  function korak(t) {
    var dt = Math.min(.04, (t - zadnje) / 1000 || .016), jos = false, y = DNO; ceka = false; zadnje = t;
    Object.keys(stavke).forEach(function (b) { var s = stavke[b], d = s.meta - s.vis; if (Math.abs(d) > .004) { s.vis = mirno ? s.meta : s.vis + d * Math.min(1, dt * 4.2); jos = true; } else s.vis = s.meta; });
    red = red.filter(function (b) { return stavke[b].meta || stavke[b].vis; }); red.forEach(function (b) { y -= stavke[b].vis * SLOJ; });
    lete = lete.filter(function (p) { p.v += 2300 * dt; p.y += p.v * dt; p.x += p.w * dt; p.r += p.o * dt; return p.y < povrs(p.x, y) + 6; }); if (lete.length) jos = true;
    if (P.offsetParent !== null) crtaj(); if (jos) trazi();
  }
  function zbir() { return Object.keys(stavke).reduce(function (a, b) { return a + stavke[b].k; }, 0); }
  function cena() { return Object.keys(stavke).reduce(function (a, b) { return a + stavke[b].k * stavke[b].c; }, 0); }
  function sipaj(b, n) { if (mirno) return; var k = komadi[b]; if (!k) return setTimeout(function () { if (komadi[b]) sipaj(b, n); }, 120); for (var i = 0; i < 34 * Math.min(n, 2); i++) lete.push({ k: k[i % k.length], x: 350 + Math.random() * 260, y: -30 - Math.random() * 520, v: 250 + Math.random() * 200, w: (Math.random() - .5) * 130, r: Math.random() * 6, o: (Math.random() - .5) * 9, s: .5 + Math.random() * .5 }); }
  function postavi(b, k) { var s = stavke[b], d = k - s.k; if (!d) return; spremi(b); if (k && red.indexOf(b) < 0) red.push(b); s.k = k; s.meta = k; if (d > 0) sipaj(b, d); }
  function stanje() {
    var z = zbir(), v = Object.keys(stavke).filter(function (b) { return stavke[b].k; }).length;
    Object.keys(stavke).forEach(function (b) { var s = stavke[b], ne = !s.k && v >= VRSTA || z >= MAX; s.l.classList.toggle('ima', s.k > 0); s.l.classList.toggle('ne', !s.k && ne); $('output', s.l).textContent = s.k * 10 + ' g'; $('[data-k="-1"]', s.l).disabled = !s.k; $('[data-k="1"]', s.l).disabled = ne; });
    $('[data-gram]').textContent = z * 10 + ' / 80 g'; $('[data-cena]').textContent = K.din(cena()); $('[data-stavi]').disabled = z < MAX;
    $('[data-stanje]').textContent = !z ? 'Tegla je prazna. Počnite od biljke koju volite.' : z >= MAX ? 'Tegla je puna. Dajte joj ime i spustite je u korpu.' : v >= VRSTA ? 'Pet biljaka je dovoljno. Dopunite teglu onima koje su već unutra.' : 'Ima još mesta u tegli.';
    pisi(); trazi();
  }
  R.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]'), r = e.target.closest('[data-recept]'), l;
    if (b) { l = b.closest('li').dataset.b; postavi(l, Math.max(0, stavke[l].k + +b.dataset.k)); stanje(); }
    else if (r) { var n = {}; r.dataset.recept.split(',').forEach(function (x) { x = x.split(':'); n[x[0]] = +x[1]; }); Object.keys(stavke).forEach(function (x) { postavi(x, n[x] || 0); }); red = Object.keys(n).concat(red.filter(function (x) { return !n[x]; })); stanje(); }
    else if (e.target.closest('[data-stavi]')) { var k = K.uzmi(), s = {}; red.forEach(function (x) { if (stavke[x].k) s[stavke[x].n] = stavke[x].k * 10; }); k.m.push({ ime: ime.value.trim() || ime.placeholder, s: s, c: cena(), n: 1 }); K.stavi(k); K.javi(e.target.closest('[data-stavi]')); }
  });
  $$('.m-b li').forEach(function (l) { l.addEventListener('pointerenter', function () { spremi(l.dataset.b); }, { passive: true }); });
  ime.addEventListener('input', function () { pisi(); trazi(); });
  new MutationObserver(function () { pisi(); trazi(); }).observe(ime, { attributes: true, attributeFilter: ['placeholder'] });
  stanje(); if (document.fonts) document.fonts.load('40px Oranienbaum').then(function () { return document.fonts.load('14px Commissioner'); }).then(function () { pisi(); trazi(); });
})();
