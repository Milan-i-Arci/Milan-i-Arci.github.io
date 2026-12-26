/* RM Parket, Pro. Bez spoljnih biblioteka i bez WebGL-a. */
(function () {
  var SATI = { 1: [480, 1020], 2: [480, 1020], 3: [480, 1020], 4: [480, 1020], 5: [480, 1020], 6: [480, 840] };
  var H = document.documentElement, mirno = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, k) { return (k || document).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function mek(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  /* prelaz po vremenu: kad krene, uvek stigne do kraja */
  function idi(od, do_, ms, radi, kraj) {
    var br = { stop: 0 }, p = 0;
    if (mirno) { radi(do_); if (kraj) kraj(); return br; }
    requestAnimationFrame(function k(t) { if (br.stop) return; p = p || t; var u = Math.min(1, (t - p) / ms); radi(od + (do_ - od) * mek(u)); if (u < 1) requestAnimationFrame(k); else if (kraj) kraj(); });
    return br;
  }
  function slika(src) { return new Promise(function (da, ne) { var i = new Image(); i.onload = function () { (i.decode ? i.decode() : Promise.resolve()).then(function () { da(i); }, function () { da(i); }); }; i.onerror = ne; i.src = src; }); }

  /* --- Radno vreme po satu u Subotici, u minutima od ponoći (posle ponoći preko 1440). 0 = nedelja */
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


  /* --- Pod u sobi: traka po traka, kao kad mašina ide kroz sobu.
     Trake se sužavaju ka tački u koju se stiču linije na fotografiji (NX, NY; mere fotografije 2400 x 1602). */
  var SW = 2400, VRH = 1050, NX = 1087, NY = 714, PRVA = -1.541, SIR = .324, BROJ = 11;
  function Pod(cv) {
    var c = cv.getContext('2d'), staro, novo, p = 0, r = 1;
    function mera() { var w = Math.min(SW, Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1))); if (w && cv.width !== w) { cv.width = w; cv.height = Math.round(w * 552 / SW); } r = cv.width / SW; }
    function traka(i, deo) {
      /* deo 0..1 dužine trake; parne idu od prozora ka nama, neparne nazad */
      var a = PRVA + i * SIR, b = a + SIR + .0015, d0 = 336, d1 = 1602 - NY, z0 = 1 / d0, z1 = 1 / d1, od = d0, do_ = d1;
      if (i % 2) od = 1 / (z1 + (z0 - z1) * deo); else do_ = 1 / (z0 + (z1 - z0) * deo);
      c.beginPath(); c.moveTo((NX + a * od) * r, (NY + od - VRH) * r); c.lineTo((NX + b * od) * r, (NY + od - VRH) * r); c.lineTo((NX + b * do_) * r, (NY + do_ - VRH) * r); c.lineTo((NX + a * do_) * r, (NY + do_ - VRH) * r); c.closePath();
      return i % 2 ? od : do_;
    }
    function crtaj() {
      if (!staro || !cv.width) return;
      c.drawImage(staro, 0, 0, cv.width, cv.height); if (!novo) return;
      var n = Math.floor(p), i, y;
      for (i = 0; i < n && i < BROJ; i++) { c.save(); traka(i, 1); c.clip(); c.drawImage(novo, 0, 0, cv.width, cv.height); c.restore(); }
      if (n < BROJ && p > n) {
        c.save(); y = traka(n, p - n); c.clip(); c.drawImage(novo, 0, 0, cv.width, cv.height); c.restore();
        /* svetla ivica i fina prašina ispred brusnog papira */
        var a = NX + (PRVA + n * SIR) * y, b = a + SIR * y, v = y * .075, g = c.createLinearGradient(0, (NY + y - VRH - v) * r, 0, (NY + y - VRH + v) * r);
        g.addColorStop(0, 'rgba(255,236,214,0)'); g.addColorStop(.5, 'rgba(255,236,214,.75)'); g.addColorStop(1, 'rgba(255,236,214,0)');
        c.fillStyle = g; c.fillRect(a * r, (NY + y - VRH - v) * r, (b - a) * r, 2 * v * r);
      }
    }
    addEventListener('resize', function () { mera(); crtaj(); });
    return {
      slike: function (s, n) { staro = s; novo = n; mera(); crtaj(); },
      p: function (x) { if (x === undefined) return p; p = Math.max(0, Math.min(BROJ, x)); crtaj(); },
      /* koje su trake u kadru */
      kadar: function () { var k = cv.closest('.prozor').getBoundingClientRect(), s = cv.getBoundingClientRect(), f = SW / s.width; function u(x) { return ((x - s.left) * f - NX) / (1602 - NY); }
        return [Math.max(0, (u(k.left) - PRVA) / SIR), Math.min(BROJ, (u(k.right) - PRVA) / SIR)]; },
      izTacke: function (x, y) { var s = cv.getBoundingClientRect(), f = SW / s.width, d = (y - s.top) * f + VRH - NY; return ((((x - s.left) * f - NX) / Math.max(d, 200)) - PRVA) / SIR; }
    };
  }

  /* --- Početna: stari pod se brusi do pola, ostatak dovršava posetilac */
  function uvod() {
    var cv = $('[data-brusi]'), kl = $('#izbruseno'); if (!cv) return;
    var pod = Pod(cv), tok = null, vuce = false;
    function uKlizac() { var k = pod.kadar(), v = Math.max(0, Math.min(100, (pod.p() - k[0]) / (k[1] - k[0]) * 100)); kl.value = v; kl.style.setProperty('--v', v + '%'); }
    function stavi(x) { pod.p(x); uKlizac(); }
    Promise.all([slika(cv.dataset.staro), slika(cv.dataset.novo)]).then(function (s) {
      pod.slike(s[0], s[1]); var k = pod.kadar(), cilj = k[0] + (k[1] - k[0]) * .52; stavi(k[0]);
      tok = idi(k[0], cilj, 3600, stavi);
    }, function () { cv.remove(); });
    function prekini() { if (tok) tok.stop = 1; }
    kl.addEventListener('input', function () { prekini(); var k = pod.kadar(); pod.p(+kl.value >= 99.5 ? BROJ : k[0] + (k[1] - k[0]) * kl.value / 100); kl.style.setProperty('--v', kl.value + '%'); });
    cv.addEventListener('pointerdown', function (e) { prekini(); vuce = true; cv.setPointerCapture(e.pointerId); var c = pod.izTacke(e.clientX, e.clientY); tok = idi(pod.p(), c, 450, stavi); });
    cv.addEventListener('pointermove', function (e) { if (!vuce) return; prekini(); stavi(pod.izTacke(e.clientX, e.clientY)); });
    ['pointerup', 'pointercancel'].forEach(function (d) { cv.addEventListener(d, function () { vuce = false; }); });
    addEventListener('resize', uKlizac);
  }

  /* --- Kvarovi: izbor sa spiska menja sliku istog poda; „Posle“ pokazuje popravljen */
  function kvarovi() {
    var k = $('.kvar .slika'); if (!k) return; var li = $$('.kvar li'), pr = $$('.prekid button');
    function posle(da) { k.classList.toggle('gotovo', da); pr.forEach(function (b, i) { b.setAttribute('aria-pressed', !!i === da); }); }
    li.forEach(function (l, i) { $('button', l).addEventListener('click', function () {
      li.forEach(function (x, j) { x.classList.toggle('na', i === j); $('button', x).setAttribute('aria-expanded', i === j); });
      $$('img[data-k]', k).forEach(function (s, j) { s.classList.toggle('na', i === j); }); posle(false);
    }); });
    pr.forEach(function (b, i) { b.addEventListener('click', function () { posle(!!i); }); });
  }

  /* --- Obnova: brušenje mišem ili prstom; prvi potez ide sam */
  function rucno() {
    var cv = $('[data-rucno]'); if (!cv) return;
    var k = cv.parentNode, c = cv.getContext('2d'), disk = $('.disk'), sl, isk = document.createElement('canvas'), ic = isk.getContext('2d'), ml = [], N = 24, M = 14, pol = 75, pre = null, tok = null, pct = $('[data-pct]'), dodir = false;
    function pokri() { c.globalCompositeOperation = 'source-over'; var s = Math.max(cv.width / sl.width, cv.height / sl.height), w = sl.width * s, v = sl.height * s; c.clearRect(0, 0, cv.width, cv.height); c.drawImage(sl, (cv.width - w) / 2, (cv.height - v) / 2, w, v); ml = []; for (var i = 0; i < N * M; i++) ml.push(0); broj(); }
    function mera() { var d = Math.min(1.5, devicePixelRatio || 1), w = Math.round(k.clientWidth * d), v = Math.round(k.clientHeight * d); if (cv.width === w && cv.height === v) return; cv.width = w; cv.height = v; pol = disk.offsetWidth / 2 || 75;
      var q = Math.ceil(pol * d * 2); isk.width = isk.height = q; var g = ic.createRadialGradient(q / 2, q / 2, 0, q / 2, q / 2, q / 2); g.addColorStop(0, '#000'); g.addColorStop(.72, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); ic.fillStyle = g; ic.fillRect(0, 0, q, q); pokri(); }
    function broj() { var s = 0; ml.forEach(function (x) { s += x; }); pct.textContent = Math.round(s / ml.length * 100) + '%'; }
    function pecat(x, y) { var d = cv.width / k.clientWidth; c.globalCompositeOperation = 'destination-out'; c.drawImage(isk, (x - pol) * d, (y - pol) * d);
      var gw = k.clientWidth / N, gh = k.clientHeight / M; for (var i = 0; i < N; i++) for (var j = 0; j < M; j++) if (Math.hypot((i + .5) * gw - x, (j + .5) * gh - y) < pol) ml[j * N + i] = 1; }
    function do_(x, y) { if (!pre) pre = [x, y]; var u = Math.hypot(x - pre[0], y - pre[1]), n = Math.max(1, Math.ceil(u / (pol * .3))); for (var i = 1; i <= n; i++) pecat(pre[0] + (x - pre[0]) * i / n, pre[1] + (y - pre[1]) * i / n); pre = [x, y]; disk.style.transform = 'translate(' + x + 'px,' + y + 'px)'; broj(); }
    function sam() { var w = k.clientWidth, v = k.clientHeight, red = 2; pre = null; disk.classList.add('tu');
      tok = idi(0, 1, w < 700 ? 2600 : 3000, function (t) { var q = t * red, r = Math.min(red - 1, Math.floor(q)), u = q - r, a = .08 * w, b = .92 * w; if (u > .92 && r < red - 1) { do_(r % 2 ? a : b, v * .14 + (r + (u - .92) / .08) * pol * 1.6); return; } u = Math.min(1, u / .92); do_(r % 2 ? b + (a - b) * u : a + (b - a) * u, v * .14 + r * pol * 1.6); }, function () { pre = null; if (!dodir) disk.classList.remove('tu'); }); }
    function xy(e) { var r = k.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    slika(cv.dataset.rucno).then(function (i) { sl = i; mera(); sam(); addEventListener('resize', mera); }, function () { cv.remove(); });
    cv.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' && !dodir) return; if (tok) { tok.stop = 1; } disk.classList.add('tu'); do_.apply(null, xy(e)); });
    cv.addEventListener('pointerenter', function () { pre = null; });
    cv.addEventListener('pointerdown', function (e) { if (tok) tok.stop = 1; dodir = e.pointerType !== 'mouse'; pre = null; disk.classList.add('tu'); do_.apply(null, xy(e)); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (d) { cv.addEventListener(d, function (e) { if (d === 'pointerup' && e.pointerType === 'mouse') return; dodir = false; pre = null; disk.classList.remove('tu'); }); });
    $('[data-ponovo]').addEventListener('click', function () { if (tok) tok.stop = 1; pokri(); sam(); });
  }

  /* --- Presek daske: korak koji je u sredini ekrana menja crtež */
  function presek() {
    var s = $('.crtez svg'), li = $$('.koraci li'); if (!s) return;
    var sad = -1, ceka = 0;
    function na(i) { if (sad === i) return; sad = i; s.setAttribute('class', 'k' + i); li.forEach(function (l, j) { l.classList.toggle('na', i === j); }); }
    /* Aktivan je poslednji korak čiji je naslov prešao liniju; radi i kad se strana naglo pomeri. */
    function meri() { ceka = 0; var y = innerHeight * (innerWidth > 900 ? .62 : .8), n = 0; li.forEach(function (l, j) { if ($('h3', l).getBoundingClientRect().top < y) n = j; }); na(n); }
    function trazi() { if (!ceka) ceka = requestAnimationFrame(meri); }
    addEventListener('scroll', trazi, { passive: true }); addEventListener('resize', trazi); meri();
  }

  /* --- Nov parket: slog i ton u istoj sobi; nov pod se slaže traku po traku */
  function biraj() {
    var cv = $('[data-slaze]'), f = $('.tabla'); if (!cv) return;
    var pod = Pod(cv), sad = null, tok = null, red = 0, q = new URLSearchParams(location.search), kes = {};
    function v(n) { var e = $('input[name=' + n + ']:checked', f); return e.value; }
    function uzmi(n) { return kes[n] || (kes[n] = slika('img/pod-' + n + '.webp')); }
    function veza() { var a = $('[data-izbor]'); a.href = 'upit.html?vrsta=nov&slog=' + v('slog') + '&ton=' + v('ton'); $$('[data-opis]').forEach(function (d) { d.hidden = d.dataset.opis !== v('slog'); }); }
    function promeni() {
      var ja = ++red, n = v('slog') + '-' + v('ton'); veza();
      uzmi(n).then(function (i) {
        if (ja !== red) return; if (tok) { tok.stop = 1; }
        if (!sad) { sad = i; pod.slike(i, i); pod.p(BROJ); return; }
        var st = sad; sad = i; pod.slike(st, i); var k = pod.kadar(); pod.p(0); tok = idi(Math.floor(k[0]), Math.ceil(k[1]), 1500, pod.p, function () { pod.slike(i, i); pod.p(BROJ); });
      });
    }
    ['slog', 'ton'].forEach(function (n) { var e = $('input[name=' + n + '][value="' + (q.get(n) || '').replace(/[^a-z]/g, '') + '"]', f); if (e) e.checked = true; });
    f.addEventListener('change', promeni); promeni();
    /* slike na manjim pločicama prate izabrani ton */
    f.addEventListener('change', function () { $$('[data-uz]', f).forEach(function (s) { s.src = 'img/uz-' + s.dataset.uz + '-' + v('ton') + '.webp'; }); });
  }

  function traka() { var t = $('.traka'), u = $('main>section'); if (!t || !u) return; if (!window.IntersectionObserver) { t.classList.add('tu'); return; } new IntersectionObserver(function (z) { t.classList.toggle('tu', !z[0].isIntersecting); }, { rootMargin: '-35% 0px 0px 0px' }).observe(u); }

  /* --- Upit: proveri polja, sastavi poruku na srpskom i otvori Viber ili SMS.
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
      if (ev.submitter && ev.submitter.value === 'sms') a.href = 'sms:+' + br + (/iP(hone|ad|od)/.test(navigator.userAgent) ? '&' : '?') + 'body=' + encodeURIComponent(tekst);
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


  osvezi(); zaglavlje(); uvod(); kvarovi(); rucno(); presek(); biraj(); traka(); upit();
  setInterval(osvezi, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) osvezi(); });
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
