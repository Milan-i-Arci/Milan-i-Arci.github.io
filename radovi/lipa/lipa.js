/* Restoran Lipa, Pro */
(function () {
  var SATI = { 0: [720, 1320], 1: [660, 1380], 2: [660, 1380], 3: [660, 1380], 4: [660, 1380], 5: [660, 1440], 6: [660, 1440] };
  var H = document.documentElement, mirno = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, k) { return (k || document).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); }

  /* --- Radno vreme po satu u Somboru, u minutima od ponoći (posle ponoći preko 1440). 0 = nedelja */
  var DANI = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'], bilo = '';
  function hm(m) { if (m > 1440) m -= 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
  function sada() {
    var d = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { d[x.type] = x.value; });
    return { dan: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(d.weekday), min: +d.hour * 60 + +d.minute };
  }
  function osvezi() {
    var t = sada(), h = SATI[t.dan], j = SATI[(t.dan + 6) % 7], kraj = 0, s, danas = t.dan;
    if (j && t.min + 1440 < j[1]) { kraj = j[1]; danas = (t.dan + 6) % 7; } else if (h && t.min >= h[0] && t.min < h[1]) kraj = h[1];
    if (kraj) s = 'Otvoreno sada · radimo do ' + hm(kraj);
    else if (h && t.min < h[0]) s = 'Zatvoreno · otvaramo danas u ' + hm(h[0]);
    else for (var i = 1; i < 8; i++) { var d = (t.dan + i) % 7; if (SATI[d]) { s = 'Zatvoreno · otvaramo ' + (i === 1 ? 'sutra' : DANI[d]) + ' u ' + hm(SATI[d][0]); break; } }
    H.classList.toggle('zatvoreno', !kraj);
    if (s !== bilo) { bilo = s; $$('[data-radi]').forEach(function (e) { e.textContent = s; }); }
    $$('[data-dani]').forEach(function (e) { e.classList.toggle('danas', e.dataset.dani.split(',').indexOf(String(danas)) >= 0); });
  }

  function zaglavlje() {
    var nav = $('#nav'), b = $('.burger'); if (!b) return;
    function otvori(da) { nav.classList.toggle('otvoren', da); b.setAttribute('aria-expanded', da); }
    b.addEventListener('click', function () { otvori(!nav.classList.contains('otvoren')); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.vrh') || e.target.closest('#nav a')) otvori(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('otvoren')) { otvori(false); b.focus(); } });
  }

  /* --- Slike se otkriju kad uđu u ekran; prelaz uvek ide do kraja */
  function otkrivanje() {
    if (mirno || !window.IntersectionObserver) return;
    var o = new IntersectionObserver(function (z) { z.forEach(function (x) { if (x.isIntersecting) { x.target.classList.remove('ceka-pogled'); o.unobserve(x.target); } }); }, { threshold: .2 });
    $$('[data-otkrij]').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight * .9) { e.classList.add('ceka-pogled'); o.observe(e); } });
  }

  /* --- Filter: dugmad [data-filter] i stavke [data-grupa] (jedna ili više grupa, odvojene razmakom) */
  function filter() {
    var dug = $$('[data-filter]'), sve = $$('[data-grupa]'); if (!dug.length) return;
    function primeni(f) {
      if (!dug.some(function (b) { return b.dataset.filter === f; })) f = 'sve';
      dug.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === f); });
      sve.forEach(function (l) { l.hidden = f !== 'sve' && l.dataset.grupa.split(' ').indexOf(f) < 0; l.classList.remove('prvi'); });
      /* red je uvek pun: broj kolona prema broju stavki, a prva se raširi ako nešto fali */
      var v = sve.filter(function (l) { return !l.hidden; }), n = v.length, k = [5, 4, 3].filter(function (x) { return n % x === 0; })[0] || Math.min(4, n), m = v[0].parentNode;
      if (n < 3) k = n; m.style.setProperty('--k', k); v[0].style.setProperty('--p', n % k ? k - n % k + 1 : 1);
      v[0].classList.add('prvi'); m.classList.toggle('neparno', n % 2 === 1);
    }
    dug.forEach(function (b) { b.addEventListener('click', function () { primeni(b.dataset.filter); }); });
    primeni(new URLSearchParams(location.search).get('grupa') || 'sve');
  }

  /* --- Upit: proveri polja, sastavi poruku na srpskom i otvori Viber ili WhatsApp.
     Redosled redova u poruci je redosled polja; početak reda je u data-red. */
  function upit() {
    var f = $('[data-upit]'); if (!f) return;
    var q = new URLSearchParams(location.search), spremno = $('[data-spremno]'), polja = $$('[data-red]', f);
    polja.forEach(function (p) {
      var v = q.get(p.name); if (!v) return;
      if (p.tagName === 'SELECT') { $$('option', p).forEach(function (o) { if (o.value === v || o.dataset.k === v) p.value = o.value; }); } else p.value = v.slice(0, 160);
    });
    $$('input[type=date]', f).forEach(function (d) { var n = new Date(); d.min = n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2); });
    function lose(p) { var v = p.value.trim(); return p.required && (p.type === 'tel' ? v.replace(/\D/g, '').length < 8 : !v); }
    function proveri(p) {
      var g = lose(p), m = $('#g-' + p.id); if (!m) return true;
      m.hidden = !g; m.textContent = g ? p.dataset.greska : '';
      if (g) { p.setAttribute('aria-invalid', 'true'); p.setAttribute('aria-describedby', m.id); } else { p.removeAttribute('aria-invalid'); p.removeAttribute('aria-describedby'); }
      return !g;
    }
    /* greška nestaje dok se kuca, da se dugmad ne pomere baš pri dodiru */
    polja.forEach(function (p) { p.addEventListener('input', function () { if (p.hasAttribute('aria-invalid') && !lose(p)) proveri(p); }); });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var l = polja.filter(function (p) { return !proveri(p); });
      if (l.length) { spremno.hidden = true; l[0].focus(); return; }
      var tekst = f.dataset.upit + '\n' + polja.map(function (p) {
        var v = p.value.trim(); if (p.type === 'date' && v) v = v.split('-').reverse().join('.') + '.';
        return v ? p.dataset.red + ': ' + v : '';
      }).filter(Boolean).join('\n');
      $('pre', spremno).textContent = tekst; spremno.hidden = false; spremno.focus({ preventScroll: true });
      spremno.scrollIntoView({ block: 'nearest', behavior: mirno ? 'auto' : 'smooth' });
      if (f.hasAttribute('data-demo')) return;
      var a = document.createElement('a'), br = f.dataset.broj;
      if (ev.submitter && ev.submitter.value === 'wa') { a.href = 'https://wa.me/' + br + '?text=' + encodeURIComponent(tekst); a.target = '_blank'; a.rel = 'noopener'; }
      else a.href = 'viber://chat?number=%2B' + br + '&draft=' + encodeURIComponent(tekst);
      a.click();
    });
    $('[data-kopiraj]').addEventListener('click', function () {
      var b = this, t = $('pre', spremno);
      function ok() { b.textContent = 'Kopirano'; setTimeout(function () { b.textContent = 'Kopirajte poruku'; }, 1800); }
      function rucno() { var r = document.createRange(); r.selectNodeContents(t); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { if (document.execCommand('copy')) ok(); } catch (x) {} }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t.textContent).then(ok, rucno); else rucno();
    });
  }

  osvezi(); zaglavlje(); filter(); upit(); otkrivanje();
  setInterval(osvezi, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) osvezi(); });

  /* --- Vez: grana lipe se izveze jednom, bod po bod, pa ostaje. Sve je na platnu (canvas), bez grafičke kartice. */
  (function () {
    var CRV = '#8c1733', ZEL = '#76871a', S = 41, C = 20, mirno = matchMedia('(prefers-reduced-motion:reduce)').matches;
    function sara(duz) {
      var p = {}, x, y, k;
      function b(x, y, c) { if (x >= 0 && x < S && y >= 0 && y < duz) p[x + ',' + y] = c; }
      for (y = 0; y < duz; y++) {
        var z = Math.abs(y % 8 - 4);
        [[0, 1], [S - 1, -1]].forEach(function (s) {
          b(s[0] + s[1], y, CRV); b(s[0] + s[1] * (3 + z / 2 | 0), y, CRV); b(s[0] + s[1] * (6 - z / 2 | 0), y, CRV); b(s[0] + s[1] * 8, y, y % 2 ? ZEL : CRV);
        });
      }
      function stab(y) { return C + Math.round(1.6 * Math.sin(y / 7)); }
      for (y = 0; y < duz; y++) b(stab(y), y, ZEL);
      for (k = 0, y = duz - 4; y > -12; y -= 13, k++) {
        var st = k % 2 ? 1 : -1, x0 = stab(y), i, j;
        for (i = 1; i <= 2; i++) b(x0 + st * i, y - i, ZEL);
        for (i = 0; i <= 10; i++) for (j = -6; j <= 6; j++) {
          var u = -(i - 3.6) / 5.2, v = j / 5.2, d = u * u + v * v - 1;
          var list = d * d * d - v * v * u * u * u * 1.15 <= 0;
          if (list && !(j === 0 && i > 0 && i < 9) && !(i > 1 && i < 8 && Math.abs(j) === 8 - i && i % 2 === 0)) b(x0 + st * (i + 1), y - 5 + j + (i >> 2), CRV);
        }
        var o = -st;
        for (i = 1; i <= 9; i++) { b(x0 + o * i, y - 6 - (i >> 1), ZEL); if (i > 2 && i < 9) b(x0 + o * i, y - 7 - (i >> 1), ZEL); }
        for (i = 1; i <= 4; i++) b(x0 + o * (3 + (i >> 1)), y - 6 + i, ZEL);
        [[5, 0], [8, -3], [3, 1]].forEach(function (f, n) { var fx = x0 + o * f[0], fy = y + f[1] - 1 + (n === 0 ? 1 : 0); b(fx, fy, ZEL); b(fx + 1, fy, CRV); b(fx - 1, fy, CRV); b(fx, fy + 1, CRV); b(fx, fy - 1, CRV); });
      }
      return p;
    }
    function crta(duz) {
      var p = {}, x;
      for (x = 0; x < duz; x++) { var z = Math.abs(x % 16 - 8); [0, 1].forEach(function (s) { var y = s ? 12 - z : 4 + z; p[y + ',' + x] = z === 4 ? ZEL : CRV; }); if (z >= 7) for (var j = 7; j < 10; j++) p[j + ',' + x] = ZEL; if (z <= 1) { p['8,' + x] = CRV; if (!z) { p['7,' + x] = CRV; p['9,' + x] = CRV; } } }
      return p;
    }
    $$('[data-vez]').forEach(function (c) {
      var peskir = c.dataset.vez === 'peskir', radi = 0, staro = '', prvo = true;
      function crtaj() {
        var r = c.getBoundingClientRect(), W = Math.round(r.width), V = Math.round(r.height); if (!W || !V || staro === W + 'x' + V) return; staro = W + 'x' + V;
        var lezi = W > V, d = Math.min(devicePixelRatio || 1, 2), sir = lezi ? V : W, duz = lezi ? W : V, kol = peskir ? S : 17, cel = sir / kol, n = Math.ceil(duz / cel);
        c.width = W * d; c.height = V * d; var g = c.getContext('2d'); g.scale(d, d); g.lineCap = 'round'; g.lineWidth = cel * .3;
        var p = peskir ? sara(n) : crta(n), b = [];
        Object.keys(p).forEach(function (k) { var q = k.split(','), x = +q[0], y = +q[1], r = lezi ? y / n : 1 - y / n; r += Math.abs(x - kol / 2) / kol * .08; b.push([r, x, y, p[k], 0], [r + .035, x, y, p[k], 1]); });
        b.sort(function (a, e) { return a[0] - e[0]; });
        function do_(i, m) { for (; i < m; i++) { var q = b[i], x = (lezi ? q[2] : q[1]) * cel, y = (lezi ? q[1] : q[2]) * cel, e = cel * .2, f = cel - e; g.strokeStyle = q[3]; g.beginPath(); if (q[4]) { g.moveTo(x + e, y + e); g.lineTo(x + f, y + f); } else { g.moveTo(x + f, y + e); g.lineTo(x + e, y + f); } g.stroke(); } return i; }
        var moj = ++radi;
        if (!prvo || mirno) return do_(0, b.length); prvo = false;
        var i = 0, t0 = 0, T = peskir ? 2800 : 1600;
        requestAnimationFrame(function k(t) { if (moj !== radi) return; t0 = t0 || t; var q = Math.min(1, (t - t0) / T); q = 1 - Math.pow(1 - q, 1.7); i = do_(i, Math.ceil(q * b.length)); if (i < b.length) requestAnimationFrame(k); });
      }
      crtaj(); new ResizeObserver(crtaj).observe(c);
    });
  })();
})();

/* --- Naslovi: ako se reč prelomi na pola (duge reči u prevodima), slova se smanje dok ne stane cela */
(function () {
  var RE; try { RE = new RegExp('[\\p{L}]+', 'gu'); } catch (e) { return; }
  function lomi(h) {
    var w = document.createTreeWalker(h, 4), n, m, r = document.createRange();
    while ((n = w.nextNode())) { RE.lastIndex = 0; while ((m = RE.exec(n.data))) {
      if (m[0].length < 6) continue;
      r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      var q = [].filter.call(r.getClientRects(), function (x) { return x.width > 0; });
      if (q.length > 1 && Math.abs(q[0].top - q[q.length - 1].top) > 2) return true;
    } }
    return false;
  }
  function uklopi() {
    [].forEach.call(document.querySelectorAll('h1,h2,h3'), function (h) {
      if (h.dataset.manji) { h.style.fontSize = h.style.maxWidth = ''; delete h.dataset.manji; }
      if (!h.offsetWidth || !lomi(h)) return;
      var g = getComputedStyle(h), f = parseFloat(g.fontSize), k = .96; h.dataset.manji = '1';
      if (g.maxWidth.slice(-2) === 'px') h.style.maxWidth = g.maxWidth;
      do { h.style.fontSize = f * k + 'px'; k -= .04; } while (k > .4 && lomi(h));
    });
  }
  var c = 0, s = innerWidth; function kasnije() { cancelAnimationFrame(c); c = requestAnimationFrame(uklopi); }
  new MutationObserver(kasnije).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  addEventListener('resize', function () { if (innerWidth !== s) { s = innerWidth; kasnije(); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(kasnije);
  addEventListener('load', kasnije); kasnije();
})();
