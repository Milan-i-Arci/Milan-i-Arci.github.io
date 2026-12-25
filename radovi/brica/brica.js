/* Berbernica Brica, Pro */
(function () {
  var SATI = { 0: null, 1: [600, 1200], 2: [600, 1200], 3: [600, 1200], 4: [600, 1200], 5: [600, 1200], 6: [540, 1020] };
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
    var v = $('.vrh'), s = $('.stubic'), siroko = matchMedia('(min-width:1181px)'), c = 0;
    function mesto() { H.style.setProperty('--od', Math.round(v.getBoundingClientRect().bottom) + 'px'); }
    function otvori(da) { if (da) mesto(); nav.classList.toggle('otvoren', da); H.classList.toggle('meni-otvoren', da); b.setAttribute('aria-expanded', da); }
    siroko.addEventListener('change', function () { otvori(false); });
    addEventListener('resize', function () { if (nav.classList.contains('otvoren')) mesto(); });
    /* stub u logou se okreće dok se strana pomera */
    if (s && !mirno) addEventListener('scroll', function () { if (c) return; c = requestAnimationFrame(function () { c = 0; s.style.setProperty('--okret', (scrollY / 900 % 1 * .4078).toFixed(4) + 'em'); }); }, { passive: true });
    b.addEventListener('click', function () { otvori(!nav.classList.contains('otvoren')); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.vrh') || e.target.closest('#nav a')) otvori(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('otvoren')) { otvori(false); b.focus(); } });
  }

  /* --- Slike se otkriju kad uđu u ekran; prelaz uvek ide do kraja */
  function otkrivanje() {
    if (mirno || !window.IntersectionObserver) return;
    var o = new IntersectionObserver(function (z) { z.forEach(function (x) { if (x.isIntersecting) { x.target.classList.remove('ceka-pogled'); o.unobserve(x.target); } }); }, { threshold: .06 });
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

  /* --- Pena: preko uvoda je pena za brijanje, britva je skine u četiri poteza. Jednom po poseti; platno se posle ukloni. */
  (function () {
    var mirno = matchMedia('(prefers-reduced-motion:reduce)').matches, d = Math.min(devicePixelRatio || 1, 1.5), seme = 7;
    function sl() { seme = (seme * 16807) % 2147483647; return seme / 2147483647; }
    function mehur(g, x, y, r) {
      g.fillStyle = 'rgba(120,150,205,.16)'; g.beginPath(); g.arc(x + r * .05, y + r * .13, r, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.fillStyle = 'rgba(190,208,238,.28)'; g.beginPath(); g.arc(x + r * .2, y + r * .28, r * .62, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x - r * .06, y - r * .03, r * .74, 0, 7); g.fill();
    }
    function platno(c) { var r = c.getBoundingClientRect(); c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); var g = c.getContext('2d'); g.scale(d, d); return { g: g, w: r.width, h: r.height }; }

    /* ivica od pene između plavog i belog dela */
    $$('[data-pena=ivica]').forEach(function (c) {
      var staro = 0;
      function crtaj() {
        var w = Math.round(c.getBoundingClientRect().width); if (!w || w === staro) return; staro = w; seme = 11;
        var p = platno(c), i, n = Math.ceil(w / 15), gore = !!c.closest('.dole'); p.g.fillStyle = '#fff';
        for (i = 0; i < n * 2.4; i++) { var x = sl() * w, v = .5 + .5 * Math.sin(x / 118) * Math.sin(x / 53 + 1), r = 9 + sl() * 21, dub = (p.h - 32) * v * (.55 + sl() * .45); mehur(p.g, x, gore ? dub - r * .5 : p.h - dub + r * .5, r); }
        p.g.fillRect(0, gore ? 0 : p.h - 13, w, 13);
      }
      crtaj(); new ResizeObserver(crtaj).observe(c);
    });

    var u = $('[data-pena=uvod]'); if (!u) return;
    var vec; try { vec = sessionStorage.getItem('brica-pena'); sessionStorage.setItem('brica-pena', '1'); } catch (e) {}
    if (vec || mirno || document.hidden) { u.remove(); return; }
    var p = platno(u), g = p.g, W = p.w, V = p.h, i;
    g.fillStyle = '#fff'; g.fillRect(0, 0, W, V);
    for (i = 0; i < 230; i++) mehur(g, sl() * W, sl() * V, 14 + sl() * Math.min(W, V) * .085);
    var N = 4, traka = V / N, T = 560, t0 = 0, x0 = [], b = document.createElement('div');
    b.className = 'britva'; b.innerHTML = '<svg viewBox="0 0 90 260" aria-hidden="true"><path d="M20 8h34l8 12v176H20z" fill="#dfe8f5"/><path d="M20 8h10v188H20z" fill="#f9fbff"/><path d="M20 8v188" stroke="#8ea6cc" stroke-width="2"/><path d="M36 196h26l-2 22c14 12 20 24 20 42H52c0-20-8-34-16-44z" fill="#101828"/><circle cx="50" cy="208" r="5" fill="#c4d2e8"/></svg>';
    u.parentNode.appendChild(b); b.style.height = traka * 1.5 + 'px'; var bs = b.offsetWidth;
    requestAnimationFrame(function k(t) {
      t0 = t0 || t; var e = t - t0 - 420, n = Math.max(0, Math.min(N - 1, Math.floor(e / T))), q = Math.max(0, Math.min(1, (e - n * T) / (T * .86)));
      q = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      var x = (n % 2 ? 1 - q : q) * (W + bs * 2) - bs;
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000';
      for (var m = 0; m <= n; m++) {
        var od = x0[m] === undefined ? (m % 2 ? W + bs : -bs) : x0[m], do_ = m < n ? (m % 2 ? -bs : W + bs) : x; if (od === do_) continue;
        var y = m * traka, a = Math.min(od, do_) - 2, l = Math.abs(do_ - od) + 4; g.beginPath(); g.moveTo(a, y - 9 + 3 * Math.sin(a / 40)); g.lineTo(a + l, y - 9 + 3 * Math.sin((a + l) / 40)); g.lineTo(a + l, y + traka + 5 * Math.sin((a + l) / 31)); g.lineTo(a, y + traka + 5 * Math.sin(a / 31)); g.fill(); x0[m] = do_;
      }
      b.style.transform = 'translate3d(' + (x - (n % 2 ? 0 : bs * .3)) + 'px,' + (n * traka - traka * .06) + 'px,0) scaleX(' + (n % 2 ? 1 : -1) + ')'; b.style.opacity = 1;
      if (e < N * T) requestAnimationFrame(k); else { u.remove(); b.remove(); }
    });
  })();

  /* --- Izbor frizure: oštrica skine staru sliku, nova ostane; upit prati izabrano ime */
  (function () {
    var b = $$('[data-friz]'), a = $('[data-friz-link]'); if (!a) return;
    var o = $('.izbor .sl'), sat = 0;
    b.forEach(function (x) { x.addEventListener('click', function () {
      if (x.getAttribute('aria-pressed') === 'true') return;
      b.forEach(function (y) { y.setAttribute('aria-pressed', y === x); });
      var sl = $$('[data-slika]'), n = sl.filter(function (s) { return s.dataset.slika === x.dataset.friz; })[0], im = $('img', n);
      function pokazi() {
        if (x.getAttribute('aria-pressed') !== 'true') return;
        sl.forEach(function (s) { s.classList.toggle('pre', !mirno && s.classList.contains('on') && s !== n); s.classList.toggle('on', s === n); });
        if (mirno) return;
        o.style.setProperty('--sir', o.offsetWidth + 'px'); o.classList.remove('radi'); void o.offsetWidth; o.classList.add('radi');
        clearTimeout(sat); sat = setTimeout(function () { o.classList.remove('radi'); sl.forEach(function (s) { s.classList.remove('pre'); }); }, 800);
      }
      im.loading = 'eager'; if (im.decode) im.decode().then(pokazi, pokazi); else pokazi();
      a.href = 'kontakt.html?usluga=' + x.dataset.friz;
    }); });
  })();

  /* --- Brijanje: skrol bira korak, a prelaz se uvek odigra do kraja */
  (function () {
    var s = $('[data-brijanje]'); if (!s) return;
    if (mirno) { s.classList.add('mirno'); return; }
    var kd = $$('.kd', s), li = $$('li', s), o = $('.ostrica', s), bio = 0, zauzet = false;
    function korak() {
      var r = s.getBoundingClientRect(), put = r.height - innerHeight, q = Math.max(0, Math.min(1, -r.top / put)), n = q < .34 ? 0 : q < .67 ? 1 : 2;
      if (r.top < innerHeight * 1.5) $$('img', s).forEach(function (i) { i.loading = 'eager'; });
      if (n === bio || zauzet) return;
      var sl = bio + (n > bio ? 1 : -1), nap = sl > bio; bio = sl; zauzet = true;
      kd.forEach(function (k, i) { k.classList.toggle('on', i <= sl); });
      li.forEach(function (k, i) { k.classList.toggle('on', i === sl); });
      if (o.animate) { var w = o.parentNode.offsetWidth; o.animate([{ opacity: 1, transform: 'translate3d(' + (nap ? 0 : w) + 'px,0,0)' }, { opacity: 1, transform: 'translate3d(' + (nap ? w : 0) + 'px,0,0)' }], { duration: 950, easing: 'cubic-bezier(.65,0,.2,1)' }); }
      setTimeout(function () { zauzet = false; korak(); }, 980);
    }
    addEventListener('scroll', korak, { passive: true }); addEventListener('resize', korak); korak();
  })();

  /* --- Naslovi, redovi cena i traka stuba kad uđu u ekran */
  (function () {
    if (mirno || !window.IntersectionObserver) return;
    var o = new IntersectionObserver(function (z) { z.forEach(function (x) { if (!x.isIntersecting) return; var e = x.target; e.classList.remove('ceka'); if (e.hasAttribute('data-brij')) { e.classList.add('ide'); setTimeout(function () { e.classList.remove('ide'); }, 1000); } o.unobserve(e); }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('[data-brij],.cen li,.majst li').forEach(function (e) {
      if (e.getBoundingClientRect().top < innerHeight * .92) return;
      if (e.tagName === 'LI') e.style.setProperty('--k', [].indexOf.call(e.parentNode.children, e) % 3 * .08 + 's');
      e.classList.add('ceka'); o.observe(e);
    });
    var t = new IntersectionObserver(function (z) { z.forEach(function (x) { x.target.classList.toggle('vidi', x.isIntersecting); }); });
    $$('.stub').forEach(function (e) { t.observe(e); });
    /* portret u uvodu ostaje malo iza stranice */
    var k = $('[data-klizi]'), c = 0; if (!k) return;
    addEventListener('scroll', function () { if (c) return; c = requestAnimationFrame(function () { c = 0; if (scrollY < innerHeight * 1.2) k.style.transform = 'translate3d(0,' + Math.round(scrollY * .1) + 'px,0)'; }); }, { passive: true });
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
