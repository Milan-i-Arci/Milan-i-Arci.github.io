/* Nebo, rastegljivi plafoni, Maks */
(function () {
  var SATI = { 0: [480, 1320], 1: [480, 1320], 2: [480, 1320], 3: [480, 1320], 4: [480, 1320], 5: [480, 1320], 6: [480, 1320] };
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

  /* --- 3D soba: šest unapred iscrtanih strana (kocka oko posmatrača). Pogled se računa u običnom platnu, bez WebGL-a,
     pa radi i kad pregledač nema grafičko ubrzanje. Dok se soba okreće crta se onoliko tačaka koliko računar stigne, a kad stane u punoj oštrini ekrana. */
  var STRANE = ['napred', 'desno', 'nazad', 'levo', 'gore', 'dole'], N = 1536, sobe = [];
  function strane(t) {
    return Promise.all(STRANE.map(function (n) { return new Promise(function (ok, ne) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = ne; i.src = 'img/' + t + '-' + n + '.webp'; }); })).then(function (sl) {
      var c = document.createElement('canvas'), g, p = new Uint32Array(6 * N * N); c.width = c.height = N; g = c.getContext('2d', { willReadFrequently: true });
      sl.forEach(function (i, k) { g.drawImage(i, 0, 0, N, N); p.set(new Uint32Array(g.getImageData(0, 0, N, N).data.buffer), k * N * N); }); return p;
    });
  }
  function pogled(P, D, w, h, f, yaw, pit, glatko) {
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), rx = cy, rz = sy, fx = sy * cp, fy = sp, fz = -cy * cp, ux = -sy * sp, uy = cp, uz = cy * sp, H2 = N / 2, M = N - 1, o = 0;
    for (var y = 0; y < h; y++) {
      var b = (h / 2 - y - .5) / f, a = (.5 - w / 2) / f, X = fx + ux * b + rx * a, Y = fy + uy * b, Z = fz + uz * b + rz * a, dx = rx / f, dz = rz / f, aY = Y < 0 ? -Y : Y;
      for (var x = 0; x < w; x++, X += dx, Z += dz) {
        var aX = X < 0 ? -X : X, aZ = Z < 0 ? -Z : Z, k, u, v, m;
        if (aZ >= aX && aZ >= aY) { m = H2 / aZ; v = -Y * m; if (Z < 0) { k = 0; u = X * m; } else { k = 2; u = -X * m; } }
        else if (aX >= aY) { m = H2 / aX; v = -Y * m; if (X > 0) { k = 1; u = Z * m; } else { k = 3; u = -Z * m; } }
        else { m = H2 / aY; u = X * m; if (Y > 0) { k = 4; v = -Z * m; } else { k = 5; v = Z * m; } }
        u += H2; v += H2; k *= N * N;
        if (!glatko) { u |= 0; v |= 0; D[o++] = P[k + (v > M ? M : v) * N + (u > M ? M : u)]; continue; }
        u -= .5; v -= .5; if (u < 0) u = 0; if (v < 0) v = 0;
        var iu = u | 0, iv = v | 0, eu = iu < M ? 1 : 0, ev = iv < M ? N : 0, s = (u - iu) * 256 | 0, t = (v - iv) * 256 | 0, q = k + iv * N + iu, A = P[q], B = P[q + eu], C = P[q + ev], E = P[q + ev + eu], s1 = 256 - s, t1 = 256 - t;
        var g1 = ((A & 0xff00ff) * s1 + (B & 0xff00ff) * s) >>> 8 & 0xff00ff, g2 = ((C & 0xff00ff) * s1 + (E & 0xff00ff) * s) >>> 8 & 0xff00ff, z1 = ((A >> 8 & 255) * s1 + (B >> 8 & 255) * s) >> 8, z2 = ((C >> 8 & 255) * s1 + (E >> 8 & 255) * s) >> 8;
        D[o++] = 0xff000000 | (g1 * t1 + g2 * t) >>> 8 & 0xff00ff | ((z1 * t1 + z2 * t) >> 8) << 8;
      }
    }
  }
  function Soba(e) {
    var ja = this, sl = $('.slojevi', e), uvod = e.hasAttribute('data-uvod'), yaw = uvod ? 0 : -8, pit = uvod ? (mirno ? 30 : -6) : 24, cy = yaw, cp = pit, raf = 0, mir = 0, vuce = null, red = 0, c = null, slikaPodaci = null, P = null, udeo = 1, sirina = 0, visina = 0;
    ja.tip = ''; ja.e = e;
    function slika(glatko) {
      if (!P || !c || !sirina) return;
      var t0 = performance.now(), d = glatko ? Math.min(devicePixelRatio || 1, 2, 2600 / sirina) : Math.min(1, 1600 / sirina) * udeo, w = Math.round(sirina * d), h = Math.round(visina * d), g = c.getContext('2d');
      if (c.width !== w || c.height !== h || !slikaPodaci) { c.width = w; c.height = h; slikaPodaci = g.createImageData(w, h); }
      pogled(P, new Uint32Array(slikaPodaci.data.buffer), w, h, Math.max(w * .56, h * .62), cy * Math.PI / 180, cp * Math.PI / 180, glatko); g.putImageData(slikaPodaci, 0, 0);
      if (!glatko) { var ut = udeo * Math.sqrt(20 / Math.max(3, performance.now() - t0)); if (Math.abs(ut - udeo) > .12) udeo = Math.round(Math.max(.5, Math.min(1, ut)) * 10) / 10; }
    }
    function crtaj() { slika(false); clearTimeout(mir); mir = setTimeout(function () { slika(true); }, 110); }
    function korak() { raf = 0; cy += (yaw - cy) * .2; cp += (pit - cp) * .2; if (Math.abs(yaw - cy) + Math.abs(pit - cp) < .05) { cy = yaw; cp = pit; } crtaj(); if (cy !== yaw || cp !== pit) raf = requestAnimationFrame(korak); }
    function kreni() { if (mirno) { cy = yaw; cp = pit; crtaj(); } else if (!raf) raf = requestAnimationFrame(korak); }
    function mere() { var r = e.getBoundingClientRect(); if (r.width === sirina && r.height === visina) return; sirina = r.width; visina = r.height; slika(true); }
    ja.postavi = function (t) {
      if (t === ja.tip) return; ja.tip = t; var moj = ++red;
      strane(t).then(function (p) {
        if (moj !== red) return; var prvi = !P; P = p; c = document.createElement('canvas'); slikaPodaci = null; sl.appendChild(c); slika(true); void c.offsetWidth; c.classList.add('vidi');
        var novi = c; setTimeout(function () { if (novi === c) sl.replaceChildren(c); }, 900); if (prvi) podigni();
      }).catch(function () { if (moj === red) sl.style.background = 'url(img/soba-' + t + '.webp) center/cover'; });
    };
    e.addEventListener('pointerdown', function (v) { if (v.button) return; vuce = { x: v.clientX, y: v.clientY, a: yaw, b: pit }; e.setPointerCapture(v.pointerId); e.classList.add('vuce'); });
    e.addEventListener('pointermove', function (v) { if (!vuce) return; var k = 80 / Math.max(320, e.clientWidth) * (e.clientWidth < 700 ? 1.3 : 1); yaw = vuce.a - (v.clientX - vuce.x) * k; if (v.pointerType === 'mouse') pit = Math.max(-40, Math.min(78, vuce.b + (v.clientY - vuce.y) * k)); kreni(); });
    ['pointerup', 'pointercancel'].forEach(function (n) { e.addEventListener(n, function () { vuce = null; e.classList.remove('vuce'); }); });
    e.addEventListener('keydown', function (v) { var d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[v.key]; if (!d) return; v.preventDefault(); yaw += d[0]; pit = Math.max(-40, Math.min(78, pit + d[1])); kreni(); });
    if (window.ResizeObserver) new ResizeObserver(mere).observe(e); mere();
    /* uvod: pogled se jednom podigne ka plafonu; ako posetilac povuče sobu, prati njega */
    function podigni() {
      if (!uvod || mirno) return;
      setTimeout(function () {
        var t0 = 0;
        requestAnimationFrame(function k(t) {
          if (vuce) return; t0 = t0 || t; var q = Math.min(1, (t - t0) / 2600), z = q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
          pit = cp = -6 + 36 * z; cy = yaw = 9 * z; crtaj(); if (q < 1) requestAnimationFrame(k);
        });
      }, 900);
    }
  }
  var trazeno = new URLSearchParams(location.search).get('tip') || new URLSearchParams(location.search).get('type');
  function izaberi(t) { if (!sobe.length) return; sobe[0].postavi(t); $$('[data-tip]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tip === t); }); }
  $$('[data-soba]').forEach(function (e) { var s = new Soba(e); sobe.push(s); });
  if (sobe[0]) izaberi($$('[data-tip]').some(function (b) { return b.dataset.tip === trazeno; }) ? trazeno : sobe[0].e.dataset.soba);
  $$('[data-tip]').forEach(function (b) { b.addEventListener('click', function () { izaberi(b.dataset.tip); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: mirno ? 'auto' : 'smooth' }); }); });
  $$('[data-tip-link]').forEach(function (a) { a.addEventListener('click', function (v) { v.preventDefault(); izaberi(a.dataset.tipLink); $('#soba').scrollIntoView({ behavior: mirno ? 'auto' : 'smooth' }); }); });

  /* --- Video: učitava se tek kad se dođe do njega; dugme ga zaustavlja */
  $$('[data-video]').forEach(function (v) {
    var b = $('[data-pauza]'), rucno = mirno;
    function stanje() { b.classList.toggle('stoji', v.paused); b.setAttribute('aria-label', v.paused ? 'Pusti video' : 'Zaustavi video'); }
    function pusti() { if (!v.src) v.src = innerWidth < 760 ? v.dataset.mob : innerWidth * (devicePixelRatio || 1) > 2100 ? v.dataset.v : v.dataset.video; var p = v.play(); if (p) p.catch(function () { stanje(); }); }
    v.addEventListener('play', stanje); v.addEventListener('pause', stanje); stanje();
    b.addEventListener('click', function () { if (v.paused) { rucno = false; pusti(); } else { rucno = true; v.pause(); } });
    if (window.IntersectionObserver) new IntersectionObserver(function (z) { if (z[0].isIntersecting) { if (!rucno) pusti(); } else if (!v.paused) v.pause(); }, { threshold: .25 }).observe(v);
  });

  /* --- Pre i posle */
  $$('.uporedi input').forEach(function (i) { i.addEventListener('input', function () { i.parentNode.style.setProperty('--x', i.value + '%'); }); });

  /* --- Kalkulator */
  (function () {
    var pov = $('#pov'); if (!pov) return;
    var CENA = { matte: 15, satin: 17, gloss: 19, color: 22, soaring: 27, lines: 42, clouds: 45, twolevel: 55, stars: 85 }, st = { spots: 4, lamps: 1, lines: sobe[0].tip === 'lines' ? 6 : 0, pipes: 1 };
    function e(n) { return n.toLocaleString('de-DE') + ' €'; }
    function racun() {
      var t = sobe[0].tip, m = +pov.value, a = CENA[t] * m, d = st.spots * 12 + st.lamps * 20 + st.lines * 40 + st.pipes * 8, u = Math.max(150, a + d);
      $('[data-pov]').textContent = m + ' m²'; $('[data-cp]').textContent = e(a); $('[data-cd]').textContent = e(d); $('[data-ukupno]').textContent = e(u);
      $('[data-platno]').textContent = $('.vrsta [data-tip=' + t + '] span').textContent; $('[data-dani-m]').textContent = m > 40 || t === 'twolevel' ? '2 dana' : '1 dan';
      Object.keys(st).forEach(function (k) { $('[data-v=' + k + ']').textContent = st[k]; });
      $('[data-ka-link]').href = 'kontakty.html?plafon=' + t + '&povrsina=' + m + '&napomena=' + encodeURIComponent('Kalkulator: ' + e(u) + ' (spot ' + st.spots + ', luster ' + st.lamps + ', linije ' + st.lines + ' m, cevi ' + st.pipes + ')');
    }
    pov.addEventListener('input', racun);
    $$('[data-k]').forEach(function (b) { b.addEventListener('click', function () { st[b.dataset.k] = Math.max(0, Math.min(40, st[b.dataset.k] + +b.dataset.d)); racun(); }); });
    $$('.vrsta [data-tip]').forEach(function (b) { b.addEventListener('click', racun); }); racun();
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
