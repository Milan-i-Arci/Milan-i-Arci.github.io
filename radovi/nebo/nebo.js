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

  /* --- Scena: ista soba iscrtana sa svakim plafonom, danju i uveče. Kad se plafon promeni, svetlosna linija pređe preko sobe
     i za sobom ostavi novi plafon. Pomeraju se samo gotove slike (transform), pa je glatko i bez grafičke kartice. */
  var BLAGO = 'cubic-bezier(.65,0,.25,1)', MEKO = 'cubic-bezier(.16,1,.3,1)', GUST = window.devicePixelRatio || 1;
  function izvor(n, i) { i.srcset = 'img/' + n + '-m.webp 1200w, img/' + n + '.webp 2400w'; i.src = 'img/' + n + '.webp'; }
  var spremne = {};
  function spremi(n, sir) {
    if (!spremne[n]) { var i = new Image(); i.sizes = sir; i.alt = ''; izvor(n, i); spremne[n] = (i.decode ? i.decode() : new Promise(function (ok) { i.onload = ok; })).then(function () { return i; }, function () { delete spremne[n]; throw 0; }); }
    return spremne[n];
  }
  function Scena(e) {
    var ja = this, sl = $('.slojevi', e), uvod = e.hasAttribute('data-uvod'), W = 0, H1 = 0, iw = 0, ih = 0, x = 0, y = uvod ? (mirno ? 0 : 1) : .3, cx = 0, cy = y, raf = 0, red = 0, ide = false, ceka = null, vuce = null;
    ja.e = e; ja.tip = e.dataset.scena; ja.kad = e.dataset.kad; ja.dirnuto = false; ja.promena = [];
    /* y: 0 = pogled u plafon, 1 = pogled u sobu; x: -1 levo, 1 desno */
    function polozaj() { return 'translate3d(' + (-(iw - W) / 2 * (1 + cx)).toFixed(2) + 'px,' + (-(ih - H1) * cy).toFixed(2) + 'px,0)'; }
    function namesti() { var t = polozaj(); $$('.sl-u>img,.sl-u>.nadsloj', sl).forEach(function (i) { i.style.width = iw + 'px'; i.style.height = ih + 'px'; i.style.transform = t; }); }
    function mere() { var r = e.getBoundingClientRect(); if (!r.width) return; W = r.width; H1 = r.height; iw = Math.ceil(Math.max(W * 1.06, H1 * 1.22 * 4 / 3)); ih = Math.ceil(iw * .75); namesti(); }
    function korak() { raf = 0; cx += (x - cx) * .14; cy += (y - cy) * .14; if (Math.abs(x - cx) + Math.abs(y - cy) < .002) { cx = x; cy = y; } namesti(); if (cx !== x || cy !== y) raf = requestAnimationFrame(korak); }
    function kreni() { if (mirno) { cx = x; cy = y; namesti(); } else if (!raf) raf = requestAnimationFrame(korak); }
    function steg(v, a, b) { return v < a ? a : v > b ? b : v; }
    ja.sirina = function () { return Math.round(iw) + 'px'; };
    ja.postavi = function (t, kad) {
      if (t === ja.tip && kad === ja.kad && !ceka) return;
      if (ide) { ceka = [t, kad]; return; }
      var isti = t === ja.tip, moj = ++red; ja.tip = t; ja.kad = kad; ja.promena.forEach(function (f) { f(t, kad); });
      spremi(t + '-' + kad, ja.sirina()).then(function (i) {
        if (moj !== red) return; ide = true;
        var d = document.createElement('div'), u = document.createElement('div'), stari = sl.lastElementChild; d.className = 'sl'; u.className = 'sl-u'; u.appendChild(i.cloneNode()); d.appendChild(u);
        function gotovo() { if (stari && stari !== d) stari.remove(); $$('.linija', sl).forEach(function (l) { l.remove(); }); ide = false; if (ceka) { var c = ceka; ceka = null; ja.postavi(c[0], c[1]); } }
        sl.appendChild(d); namesti();
        if (mirno || !d.animate) return gotovo();
        if (isti) { d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: 'ease' }).onfinish = gotovo; return; }
        var o = { duration: 1250, easing: BLAGO, fill: 'backwards' }, l = document.createElement('i'); l.className = 'linija'; sl.appendChild(l);
        d.animate([{ transform: 'translate3d(-100%,0,0)' }, { transform: 'none' }], o); u.animate([{ transform: 'translate3d(100%,0,0)' }, { transform: 'none' }], o);
        l.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(' + (W + 8) + 'px,0,0)' }], o).onfinish = gotovo;
      }, function () { ide = false; });
    };
    e.addEventListener('pointerdown', function (v) { if (v.button || v.target.closest('button,a')) return; ja.dirnuto = true; vuce = { x: v.clientX, y: v.clientY, a: x, b: y }; try { e.setPointerCapture(v.pointerId); } catch (q) {} e.classList.add('vuce'); });
    e.addEventListener('pointermove', function (v) {
      if (!vuce) return; x = steg(vuce.a - (v.clientX - vuce.x) * 2 / Math.max(120, iw - W), -1, 1);
      if (v.pointerType === 'mouse') y = steg(vuce.b - (v.clientY - vuce.y) / Math.max(120, ih - H1), 0, 1); kreni();
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { e.addEventListener(n, function () { vuce = null; e.classList.remove('vuce'); }); });
    e.addEventListener('keydown', function (v) { var d = { ArrowLeft: [-.4, 0], ArrowRight: [.4, 0], ArrowUp: [0, -.25], ArrowDown: [0, .25] }[v.key]; if (!d || v.target !== e) return; v.preventDefault(); ja.dirnuto = true; x = steg(x + d[0], -1, 1); y = steg(y + d[1], 0, 1); kreni(); });
    if (window.ResizeObserver) new ResizeObserver(mere).observe(e); mere();
    /* uvod: pogled se jednom podigne od sobe ka plafonu */
    if (uvod && !mirno) {
      var prva = $('img', sl), pusti = function () {
        setTimeout(function () { var t0 = 0; requestAnimationFrame(function k(t) { if (ja.dirnuto) return; t0 = t0 || t; var q = Math.min(1, (t - t0) / 2600), z = q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; y = cy = 1 - z; namesti(); if (q < 1) requestAnimationFrame(k); else ja.podignuto = true; }); }, 500);
      };
      if (prva.complete) pusti(); else prva.addEventListener('load', pusti, { once: true });
    } else ja.podignuto = true;
  }
  var scene = $$('[data-scena]').map(function (e) { return new Scena(e); }), S = scene[0], vrtnja = null;
  function dugme(t) { return $('.tipovi [data-tip=' + t + '],.vrsta [data-tip=' + t + ']'); }
  function oznaci(t, kad) {
    $$('[data-tip]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tip === t); });
    $$('[data-doba]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.doba === kad); });
    var i = $('[data-ime]'), p = $('[data-za=' + t + ']'); if (i && p) { i.textContent = $('b', p).textContent; $('[data-cena]').textContent = $('.cena', p).textContent; }
  }
  function izaberi(t, kad) { if (!S || !dugme(t)) return; S.postavi(t, kad || dugme(t).dataset.kad); }
  if (S) {
    S.promena.push(oznaci);
    var q0 = new URLSearchParams(location.search), trazeno = q0.get('tip') || q0.get('type');
    if (trazeno && dugme(trazeno)) izaberi(trazeno);
    $$('[data-tip]').forEach(function (b) {
      b.addEventListener('click', function () { if (vrtnja) vrtnja(false); izaberi(b.dataset.tip); var r = b.parentNode; if (r.scrollWidth > r.clientWidth) r.scrollTo({ left: b.offsetLeft - r.clientWidth / 2 + b.offsetWidth / 2, behavior: mirno ? 'auto' : 'smooth' }); });
      ['pointerenter', 'focus'].forEach(function (n) { b.addEventListener(n, function () { spremi(b.dataset.tip + '-' + b.dataset.kad, S.sirina()).catch(function () {}); }); });
    });
    $$('[data-doba]').forEach(function (b) { b.addEventListener('click', function () { S.postavi(S.tip, b.dataset.doba); }); });
    $$('[data-tip-link]').forEach(function (a) { a.addEventListener('click', function (v) { v.preventDefault(); izaberi(a.dataset.tipLink); $('#soba').scrollIntoView({ behavior: mirno ? 'auto' : 'smooth' }); }); });
  }

  /* --- Uvod: plafoni se smenjuju sami dok posetilac ne izabere svoj */
  (function () {
    var b = $('[data-vrti]'); if (!b) return;
    var RED = ['stars', 'gloss', 'soaring', 'clouds', 'color', 'lines', 'twolevel'], radi = !mirno, vidi = true, sat = 0, KOR = 5200;
    function sledeci() { var i = RED.indexOf(S.tip); return RED[(i + 1) % RED.length]; }
    function unapred() { var n = sledeci(); spremi(n + '-' + dugme(n).dataset.kad, S.sirina()).catch(function () {}); }
    function otkucaj() { clearTimeout(sat); if (!radi) return; sat = setTimeout(function () { if (vidi && !document.hidden && S.podignuto) { izaberi(sledeci()); setTimeout(unapred, 1600); } otkucaj(); }, KOR); }
    vrtnja = function (da) { radi = da; b.classList.toggle('stoji', !da); b.setAttribute('aria-label', da ? 'Zaustavi smenjivanje plafona' : 'Pusti smenjivanje plafona'); otkucaj(); };
    b.addEventListener('click', function () { vrtnja(!radi); if (radi) izaberi(sledeci()); });
    S.e.addEventListener('pointerdown', function () { if (radi) vrtnja(false); });
    if (window.IntersectionObserver) new IntersectionObserver(function (z) { vidi = z[0].isIntersecting; }, { threshold: .4 }).observe(S.e);
    addEventListener('load', function () { setTimeout(unapred, 1200); }); vrtnja(radi);
  })();

  /* --- Svetlo: od dana do večeri, u tri boje */
  (function () {
    var e = $('[data-svetlo]'); if (!e) return;
    var k = $('[data-dn]', e), noc = $$('.noc', e), dirnuto = false, boja = 'toplo';
    function crtaj() { var v = k.value / 100; e.style.setProperty('--v', k.value + '%'); noc.forEach(function (i) { i.style.opacity = i.dataset.boja === boja ? v : 0; }); }
    k.addEventListener('input', function () { dirnuto = true; e.classList.remove('meko'); crtaj(); });
    $$('[data-b]', e).forEach(function (b) { b.addEventListener('click', function () { dirnuto = true; boja = b.dataset.b; $$('[data-b]', e).forEach(function (c) { c.setAttribute('aria-pressed', c === b); }); e.classList.add('meko'); if (+k.value < 60) k.value = 100; crtaj(); }); });
    if (mirno || !window.IntersectionObserver) { k.value = 100; crtaj(); return; }
    crtaj();
    var o = new IntersectionObserver(function (z) {
      if (!z[0].isIntersecting) return; o.disconnect();
      var t0 = 0; setTimeout(function () { requestAnimationFrame(function f(t) { if (dirnuto) return; t0 = t0 || t; var q = Math.min(1, (t - t0) / 3200); k.value = 100 * (q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2); crtaj(); if (q < 1) requestAnimationFrame(f); }); }, 500);
    }, { threshold: .45 }); o.observe(e);
  })();

  /* --- Montaža: slika prati korak koji je na sredini ekrana */
  (function () {
    var e = $('[data-montaza]'); if (!e) return;
    var sl = $$('.mo-o>img', e), li = $$('li', e), m = $$('.mo-m i', e), sad = -1;
    function korak(n) { if (n === sad) return; sad = n; sl.forEach(function (i, j) { i.classList.toggle('on', j <= n); }); li.forEach(function (i, j) { i.classList.toggle('on', j === n); }); m.forEach(function (i, j) { i.classList.toggle('on', j <= n); }); }
    function gledaj() { var c = innerHeight * (innerWidth < 821 ? .78 : .56), n = 0; li.forEach(function (l, j) { if (l.getBoundingClientRect().top < c) n = j; }); korak(n); }
    addEventListener('scroll', gledaj, { passive: true }); addEventListener('resize', gledaj); gledaj();
  })();

  /* --- Zvezde: sitna treperava svetla tačno preko zvezda sa slike i padalica na dugme */
  (function () {
    var e = $('[data-zvezde]'); if (!e) return;
    var n = $('.zv-n', e), trep = $('[data-z=trep]', e), ug = $('[data-z=ugasi]', e), smer = 0;
    (window.ZVEZDE || []).forEach(function (z, i) { var s = document.createElement('i'); s.style.cssText = 'left:' + z[0] + '%;top:' + z[1] + '%;--d:' + (2.2 + i % 7 * .55) + 's;--c:-' + (i * 1.37 % 6).toFixed(2) + 's'; if (z[2] > 2) s.className = 'v'; n.appendChild(s); });
    function padalica() {
      if (mirno || !n.animate) return; var s = document.createElement('b'), k = smer++ % 3, w = n.offsetWidth, x = w * [.30, .58, .42][k], y = n.offsetHeight * [.05, .10, .16][k]; n.appendChild(s);
      s.animate([{ transform: 'translate3d(' + x + 'px,' + y + 'px,0) rotate(24deg) scaleX(.1)', opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .6 }, { transform: 'translate3d(' + (x + w * .30) + 'px,' + (y + w * .1335) + 'px,0) rotate(24deg) scaleX(1)', opacity: 0 }], { duration: 1300, easing: 'cubic-bezier(.3,.1,.5,1)' }).onfinish = function () { s.remove(); };
    }
    trep.addEventListener('click', function () { var da = trep.getAttribute('aria-pressed') !== 'true'; trep.setAttribute('aria-pressed', da); e.classList.toggle('mirne', !da); });
    ug.addEventListener('click', function () { var da = ug.getAttribute('aria-pressed') !== 'true'; ug.setAttribute('aria-pressed', da); e.classList.toggle('mrak', da); });
    $('[data-z=pad]', e).addEventListener('click', padalica);
    if (window.IntersectionObserver) { var bio = false; new IntersectionObserver(function (z) { var v = z[0].isIntersecting; e.classList.toggle('zivo', v); if (v && !bio) { bio = true; setTimeout(padalica, 900); } }, { threshold: .3 }).observe(e); }
  })();

  /* --- Sjajni u boji: tri nijanse na istoj slici */
  $$('.nij').forEach(function (g) {
    var a = g.closest('article'), d = $('.okvir img:not(.drugo)', a), v = $('.okvir .drugo', a);
    $$('button', g).forEach(function (b) { b.addEventListener('click', function () { $$('button', g).forEach(function (c) { c.setAttribute('aria-pressed', c === b); }); spremi(b.dataset.nij + '-dan', '60vw').then(function () { izvor(b.dataset.nij + '-dan', d); izvor(b.dataset.nij + '-vece', v); }).catch(function () {}); }); });
  });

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

  /* --- Kalkulator: mere sobe, cena i tlocrt plafona sa rasporedom svetla */
  (function () {
    var duz = $('#duz'), sir = $('#sir'), tl = $('[data-tlocrt]'); if (!duz) return;
    var CENA = { matte: 15, satin: 17, gloss: 19, color: 22, soaring: 27, lines: 42, clouds: 45, twolevel: 55, stars: 85 }, st = { spots: 4, lamps: 1, lines: S.tip === 'lines' ? 6 : 0, pipes: 1 };
    function e(n) { return Math.round(n).toLocaleString('de-DE') + ' €'; }
    function br(n) { return String(n).replace('.', ','); }
    function plan(a, b) {
      var k = Math.min(256 / a, 186 / b), w = a * k, h = b * k, x = 160 - w / 2, y = 112 - h / 2, o = '', i, t = S.tip;
      function el(s) { o += s; }
      el('<rect class="tl-p ' + t + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2"/>');
      if (t === 'soaring' || t === 'twolevel') { var u = t === 'twolevel' ? .5 * k : 5; el('<rect class="tl-led" x="' + (x + u) + '" y="' + (y + u) + '" width="' + (w - 2 * u) + '" height="' + (h - 2 * u) + '" rx="2"/>'); }
      if (t === 'stars') for (i = 0; i < 70; i++) el('<circle class="tl-z" cx="' + (x + 6 + (i * 73.7 % 100) / 100 * (w - 12)).toFixed(1) + '" cy="' + (y + 6 + (i * 37.3 % 100) / 100 * (h - 12)).toFixed(1) + '" r="' + (.6 + i % 4 * .3) + '"/>');
      /* linije: upisani pravougaonik dužine koliko je naručeno metara */
      if (st.lines) { var ob = 2 * (a + b) * .62, q = Math.min(1, st.lines / ob), lw = w * .62, lh = h * .62, uk = 2 * (lw + lh); el('<rect class="tl-l" x="' + (160 - lw / 2) + '" y="' + (112 - lh / 2) + '" width="' + lw + '" height="' + lh + '" stroke-dasharray="' + uk * q + ' ' + uk + '"/>'); }
      if (st.spots) { var r1 = Math.max(1, Math.round(Math.sqrt(st.spots * h / w))), n1 = st.spots, c; for (i = 0; i < r1; i++) { c = Math.ceil(n1 / (r1 - i)); n1 -= c; for (var j = 0; j < c; j++) { var px = (x + w * (j + .5) / c).toFixed(1), py = (y + h * (i + .5) / r1).toFixed(1); el('<circle class="tl-o" cx="' + px + '" cy="' + py + '" r="11"/><circle class="tl-s" cx="' + px + '" cy="' + py + '" r="3.4"/>'); } } }
      for (i = 0; i < Math.min(6, st.lamps); i++) { var lx = x + w * (i + 1) / (Math.min(6, st.lamps) + 1); el('<g class="tl-lu"><circle cx="' + lx + '" cy="112" r="9"/><circle cx="' + lx + '" cy="112" r="2.4"/></g>'); }
      for (i = 0; i < Math.min(8, st.pipes); i++) el('<circle class="tl-c" cx="' + (x + 9 + i * 12) + '" cy="' + (y + 9) + '" r="3.6"/>');
      el('<path class="tl-m" d="M' + x + ' ' + (y + h + 14) + 'H' + (x + w) + 'M' + x + ' ' + (y + h + 10) + 'v8M' + (x + w) + ' ' + (y + h + 10) + 'v8M' + (x - 12) + ' ' + y + 'V' + (y + h) + 'M' + (x - 16) + ' ' + y + 'h8M' + (x - 16) + ' ' + (y + h) + 'h8"/>');
      tl.innerHTML = o;
    }
    function racun() {
      var t = S.tip, a1 = duz.value / 10, b1 = sir.value / 10, m = Math.round(a1 * b1 * 10) / 10, a = CENA[t] * m, d = st.spots * 12 + st.lamps * 20 + st.lines * 40 + st.pipes * 8, u = Math.max(150, a + d);
      $('[data-duz]').textContent = br(a1) + ' m'; $('[data-sir]').textContent = br(b1) + ' m';
      $('[data-pov]').textContent = br(m) + ' m²'; $('[data-cp]').textContent = e(a); $('[data-cd]').textContent = e(d); $('[data-ukupno]').textContent = e(u);
      $('[data-platno]').textContent = $('[data-za=' + t + '] b') ? $('[data-za=' + t + '] b').textContent : $('.vrsta [data-tip=' + t + '] span').textContent; $('[data-dani-m]').textContent = m > 40 || t === 'twolevel' ? '2 dana' : '1 dan';
      Object.keys(st).forEach(function (k) { $('[data-v=' + k + ']').textContent = st[k]; });
      $('[data-ka-link]').href = 'kontakty.html?plafon=' + t + '&povrsina=' + m + '&napomena=' + encodeURIComponent('Kalkulator: ' + e(u) + ' (' + br(a1) + ' × ' + br(b1) + ' m, spot ' + st.spots + ', luster ' + st.lamps + ', linije ' + st.lines + ' m, cevi ' + st.pipes + ')');
      plan(a1, b1);
    }
    duz.addEventListener('input', racun); sir.addEventListener('input', racun); S.promena.push(racun);
    $$('[data-k]').forEach(function (b) { b.addEventListener('click', function () { st[b.dataset.k] = Math.max(0, Math.min(40, st[b.dataset.k] + +b.dataset.d)); racun(); }); });
    oznaci(S.tip, S.kad); racun();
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
