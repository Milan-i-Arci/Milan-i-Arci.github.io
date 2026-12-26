/* Cvećara Hederica, Pro */
(function () {
  var SATI = { 0: [480, 840], 1: [480, 1200], 2: [480, 1200], 3: [480, 1200], 4: [480, 1200], 5: [480, 1200], 6: [480, 1200] };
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

  /* --- Cveće iznikne iz luka kad uđe u ekran; prelaz uvek ide do kraja */
  function nicanje() {
    if (mirno || !window.IntersectionObserver) return;
    var o = new IntersectionObserver(function (z) { z.forEach(function (x) { if (x.isIntersecting) { x.target.classList.remove('ceka'); o.unobserve(x.target); } }); }, { threshold: .15 });
    $$('[data-nikni]').forEach(function (e) { e.classList.add('ceka'); o.observe(e); });
  }

  /* --- Povodi: slika prati stavku pod mišem ili tastaturom */
  function povodi() {
    var l = $$('.povodi li'); if (!l.length) return;
    function izaberi(e) { l.forEach(function (x) { x.classList.toggle('na', x === e); }); }
    l.forEach(function (e) { e.addEventListener('pointerenter', function () { izaberi(e); }); e.addEventListener('focusin', function () { izaberi(e); }); });
    izaberi(l[0]);
  }

  /* --- Filter: dugmad [data-filter] i stavke [data-grupa] (jedna ili više grupa, odvojene razmakom) */
  function filter() {
    var dug = $$('[data-filter]'), sve = $$('[data-grupa]'); if (!dug.length) return;
    function primeni(f) {
      if (!dug.some(function (b) { return b.dataset.filter === f; })) f = 'sve';
      dug.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === f); });
      sve.forEach(function (l) { l.hidden = f !== 'sve' && l.dataset.grupa.split(' ').indexOf(f) < 0; l.classList.remove('prvi'); });
      /* red je uvek pun: u tri kolone prva stavka se raširi na mesta koja bi ostala prazna */
      var v = sve.filter(function (l) { return !l.hidden; }), n = v.length, p = n % 3 ? 4 - n % 3 : 1;
      sve.forEach(function (l) { l.classList.remove('sirok', 'dvoje'); });
      v[0].style.setProperty('--p', p); v[0].classList.add('prvi'); v[0].classList.toggle('sirok', p > 1 || n % 2 === 1); v[0].classList.toggle('dvoje', p === 2);
      v[0].parentNode.classList.toggle('neparno', n % 2 === 1);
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

  osvezi(); zaglavlje(); filter(); upit(); povodi(); nicanje();
  setInterval(osvezi, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) osvezi(); });

  /* --- Bršljan: raste kad uđe u ekran i uvek izraste do kraja.
     data-loza="od do": uz ivicu luka ili slike, 0 = dole levo, 1 = dole desno. data-brsljan: vodoravna loza. */
  var LEVO = 'M0 0C-5 5-12 5-15 1C-16-2-15-5-13-7C-19-8-25-13-27-19C-20-19-14-20-10-22C-10-29-5-36 0-42Z',
    DESNO = 'M0 0C5 5 12 5 15 1C16-2 15-5 13-7C19-8 25-13 27-19C20-19 14-20 10-22C10-29 5-36 0-42Z',
    ZILE = 'M0 0V-34M0-2L19-16M0-2L-19-16M0-1L10 1M0-1L-10 1', NS = 'http://www.w3.org/2000/svg';
  function el(ime, a, u) { var e = document.createElementNS(NS, ime); for (var k in a) e.setAttribute(k, a[k]); if (u) u.appendChild(e); return e; }
  function ivica(w, v, r) { r = Math.min(r, w / 2, v); return 'M0 ' + v + 'V' + r + 'A' + r + ' ' + r + ' 0 0 1 ' + r + ' 0H' + (w - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + w + ' ' + r + 'V' + v; }
  function loza(k, odmah) {
    var w = k.clientWidth, v = k.clientHeight, i; if (!w || !v) return;
    var star = $('.loza', k); if (star) star.remove();
    var s = el('svg', { 'class': 'loza', 'aria-hidden': 'true' }), put = el('path', {}), od = 0, do_ = 1, uz = k.hasAttribute('data-loza'), tacke = [];
    if (uz) {
      var g0 = k.dataset.loza.split(' '), r = getComputedStyle(k, k.classList.contains('luk') ? '::before' : null).borderTopLeftRadius;
      put.setAttribute('d', ivica(w, v, r.indexOf('%') > 0 ? parseFloat(r) / 100 * w : parseFloat(r))); od = +g0[0]; do_ = +g0[1];
    } else put.setAttribute('d', 'M0 ' + v / 2 + 'H' + w);
    var L = put.getTotalLength(), a = L * od, d = L * (do_ - od), n = Math.max(6, Math.round(d / 26)), mera = Math.max(.62, Math.min(1.15, (uz ? w : 520) / 420));
    for (i = 0; i <= n; i++) {
      var x = put.getPointAtLength(a + d * i / n), y = put.getPointAtLength(Math.min(L, a + d * i / n + 1)), z = put.getPointAtLength(Math.max(0, a + d * i / n - 1)),
        u = Math.atan2(y.y - z.y, y.x - z.x), t = (Math.sin(i * .9) * 7 + Math.sin(i * .37) * 5) * mera;
      tacke.push([x.x + Math.sin(u) * t, x.y - Math.cos(u) * t]);
    }
    var p = 'M' + tacke[0];
    for (i = 1; i < n; i++) p += 'Q' + tacke[i] + ' ' + [(tacke[i][0] + tacke[i + 1][0]) / 2, (tacke[i][1] + tacke[i + 1][1]) / 2];
    var st = el('path', { d: p, 'class': 'stabljika' }, s), du = st.getTotalLength(), br = Math.round(du / (27 * mera)); st.style.setProperty('--d', du);
    for (i = 1; i <= br; i++) {
      var q = st.getPointAtLength(du * i / br), q0 = st.getPointAtLength(Math.max(0, du * i / br - 2)), ug = Math.atan2(q.y - q0.y, q.x - q0.x) * 57.3 + 90,
        kr = i === br ? 0 : (i % 2 ? 1 : -1) * (46 + i * 37 % 42), vel = mera * (.55 + i * 29 % 50 / 100) * (1 - .35 * i / br),
        g = el('g', { transform: 'translate(' + q.x.toFixed(1) + ' ' + q.y.toFixed(1) + ') rotate(' + (ug + kr).toFixed(1) + ') scale(' + vel.toFixed(2) + ')' }, s),
        l = el('g', { 'class': 'list l' + i * 7 % 3 }, g);
      l.style.setProperty('--k', (i / br * 2.3).toFixed(2) + 's');
      el('path', { 'class': 'z', d: 'M0 0V-9' }, l); var c = el('g', { transform: 'translate(0 -9)' }, l);
      el('path', { 'class': 'a', d: LEVO }, c); el('path', { 'class': 'p', d: DESNO }, c); el('path', { 'class': 'z', d: ZILE }, c);
    }
    k.appendChild(s); k.classList.toggle('izraslo', !!odmah);
  }
  var loze = $$('[data-brsljan],[data-loza]');
  loze.forEach(function (k) { loza(k, mirno); });
  if (!mirno && window.IntersectionObserver) {
    var ol = new IntersectionObserver(function (z) { z.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('raste'); ol.unobserve(x.target); } }); }, { threshold: .1 });
    loze.forEach(function (k) { ol.observe(k); });
  } else loze.forEach(function (k) { k.classList.add('izraslo'); });
  var sir = innerWidth, tr; addEventListener('resize', function () { if (innerWidth === sir) return; sir = innerWidth; clearTimeout(tr); tr = setTimeout(function () { loze.forEach(function (k) { loza(k, true); }); }, 150); });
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
