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

  /* --- Geometrija: tačka u sobi (metri) -> mesto na slici (delovi širine i visine). Ista kamera kojom je soba iscrtana. */
  var SOBA = { x: 6.2, y: 5.5, z: 2.95 }, KS = Math.sin(Math.PI / 120), KC = Math.cos(Math.PI / 120);
  function tacka(x, y, z) { var a = x - 3.25, b = y - .12, f = b * KC - a * KS, r = a * KC + b * KS; f = Math.max(f, .05); return [.5 + .458 * r / f, .5 - (.458 * (z - 1.32) / f - .105) / .75]; }
  function pr(t) { return (t[0] * 100).toFixed(2) + '% ' + (t[1] * 100).toFixed(2) + '%'; }
  /* prednja ivica platna na dubini y, malo ulegnuta kao da se platno razvlači */
  function ivica(y, sag) { var o = [], i; for (i = 0; i <= 10; i++) { var u = i / 10; o.push(tacka(SOBA.x * u, y, SOBA.z - sag * 4 * u * (1 - u))); } return o; }
  window.NEBO = { SOBA: SOBA, tacka: tacka, pr: pr, ivica: ivica };

  /* --- Scena: ista soba iscrtana sa svakim plafonom, danju i uveče. Kad se plafon promeni, novo platno se razvuče
     od zida ka posetiocu, prateći perspektivu sobe, a svetlo u sobi se promeni zajedno sa njim. */
  var TRAJE = 1500;
  function izvor(n, i) { i.srcset = 'img/' + n + '-m.webp 1200w, img/' + n + '.webp 2400w'; i.src = 'img/' + n + '.webp'; }
  var spremne = {};
  function spremi(n, sir) {
    if (!spremne[n]) { var i = new Image(); i.sizes = sir; i.alt = ''; izvor(n, i); spremne[n] = (i.decode ? i.decode() : new Promise(function (ok) { i.onload = ok; })).then(function () { return i; }, function () { delete spremne[n]; throw 0; }); }
    return spremne[n];
  }
  function Scena(e) {
    var ja = this, sl = $('.slojevi', e), uvod = e.hasAttribute('data-uvod'), W = 0, H1 = 0, iw = 0, ih = 0, x = 0, y = uvod ? 0 : .3, cx = 0, cy = y, raf = 0, red = 0, ide = false, ceka = null, vuce = null;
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
        function gotovo() { if (stari && stari !== d) stari.remove(); ide = false; if (ceka) { var c = ceka; ceka = null; ja.postavi(c[0], c[1]); } }
        sl.appendChild(d); namesti();
        if (mirno || !d.animate) return gotovo();
        if (isti) { d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: 'ease' }).onfinish = gotovo; return; }
        /* soba (sve osim plafona) se pretopi, a plafon se razvlači; crta je svetla ivica platna */
        var g = document.createElement('div'); g.className = 'sl plaf'; var gu = u.cloneNode(true); g.appendChild(gu); sl.appendChild(g);
        var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), c1 = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'), c2 = c1.cloneNode(); sv.setAttribute('class', 'nadsloj rub'); sv.appendChild(c1); sv.appendChild(c2); gu.appendChild(sv); namesti();
        var im = $('img', gu), L = tacka(0, SOBA.y, SOBA.z), D = tacka(SOBA.x, SOBA.y, SOBA.z);
        $('img', u).style.clipPath = 'polygon(0% 27.4%,' + pr(L) + ',' + pr(D) + ',100% 28%,100% 100%,0% 100%)';
        im.style.clipPath = 'polygon(0 0,0 0,0 0)'; sv.setAttribute('viewBox', '0 0 ' + iw + ' ' + ih);
        d.animate([{ opacity: 0 }, { opacity: 0, offset: .12 }, { opacity: 1, offset: .9 }, { opacity: 1 }], { duration: TRAJE, easing: 'ease-in-out', fill: 'both' });
        var t0 = 0; requestAnimationFrame(function k(t) {
          t0 = t0 || t; var q = Math.min(1, (t - t0) / TRAJE), v = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
          /* ravnomerno po slici, ne po metrima: zato se dubina računa iz visine na ekranu */
          var dub = 1 / (1 / 5.38 + v * (1 / .75 - 1 / 5.38)) + .12, r = ivica(dub, .16 * (1 - v) * Math.min(1, v * 6));
          if (q < 1) {
            im.style.clipPath = 'polygon(' + pr(L) + ',' + r.map(pr).join(',') + ',' + pr(D) + ')';
            var n = r.map(function (p) { return (p[0] * iw).toFixed(1) + ',' + (p[1] * ih).toFixed(1); }).join(' '); c1.setAttribute('points', n); c2.setAttribute('points', n); sv.style.opacity = q > .85 ? (1 - q) / .15 : 1;
            requestAnimationFrame(k);
          } else { $('img', u).style.clipPath = ''; g.remove(); gotovo(); }
        });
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
    /* uvod: film kroz sobu. Kamera se podiže ka plafonu, dan prelazi u veče i zvezde se pale. Poslednji kadar je ista slika koja stoji ispod. */
    var f = $('[data-film-uvod]', e), H_ = document.documentElement;
    function skloni() { if (!f) return; var v = f; f = null; ja.podignuto = true; y = cy = 0; namesti(); H_.classList.remove('film-pokriva'); document.body.classList.remove('film-ide'); document.body.classList.add('film-gotov'); if (!v.animate) return v.remove(); v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, easing: 'ease', fill: 'forwards' }).onfinish = function () { v.remove(); }; }
    if (uvod && f && !mirno && document.body.classList.contains('film-ide')) {
      try { sessionStorage.setItem('nebo-film', 1); } catch (x) {} y = cy = .72; namesti();
      f.src = innerWidth < 821 ? f.dataset.mali : f.dataset.velik.replace('.mp4', $('html.lako') ? '-l.mp4' : '.mp4');
      var cuvar = setTimeout(skloni, 9000), prosla = 0;
      (function prati() { if (!f) return; if (f.duration) { var q = Math.min(1, f.currentTime / f.duration), z = Math.max(0, Math.min(1, (q - .06) / .72)); z = z * z * (3 - 2 * z); y = cy = .72 * (1 - z); namesti(); if (q > .45) document.body.classList.add('film-naslov'); H_.classList.toggle('film-pokriva', q > .02 && q < .8); } requestAnimationFrame(prati); })();
      f.addEventListener('playing', function () { clearTimeout(cuvar); cuvar = setTimeout(skloni, 14000); }, { once: true });
      f.addEventListener('ended', skloni); f.addEventListener('error', skloni); var pp = f.play(); if (pp) pp.catch(skloni);
    } else if (f) { f.remove(); f = null; document.body.classList.remove('film-ide'); ja.podignuto = true; y = cy = 0; namesti(); document.body.classList.add('film-gotov'); } else ja.podignuto = true;
  }
  var scene = $$('[data-scena]').map(function (e) { return new Scena(e); }), S = scene[0], vrtnja = null;
  function dugme(t) { return $('.tipovi [data-tip=' + t + '],.vrsta [data-tip=' + t + ']'); }
  function oznaci(t, kad) {
    $$('[data-tip]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tip === t); });
    $$('[data-doba]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.doba === kad); });
    var i = $('[data-ime]'), p = $('[data-za=' + t + ']'); if (i && p) { i.textContent = $('b', p).textContent; $('[data-cena]').textContent = $('.cena', p).textContent; if ($('[data-sad]')) $('[data-sad]').href = 'vidy.html?tip=' + t; }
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
    if (!S || !S.e.hasAttribute('data-uvod')) return;
    var RED = ['stars', 'gloss', 'soaring', 'clouds', 'color', 'lines', 'twolevel'], radi = !mirno, vidi = true, sat = 0, KOR = 5600;
    function sledeci() { var i = RED.indexOf(S.tip); return RED[(i + 1) % RED.length]; }
    function unapred() { var n = sledeci(); spremi(n + '-' + dugme(n).dataset.kad, S.sirina()).catch(function () {}); }
    function otkucaj() { clearTimeout(sat); if (!radi) return; sat = setTimeout(function () { if (vidi && !document.hidden && S.podignuto) { izaberi(sledeci()); setTimeout(unapred, 2000); } otkucaj(); }, KOR); }
    vrtnja = function (da) { radi = da; otkucaj(); };
    S.e.addEventListener('pointerdown', function () { if (radi) vrtnja(false); });
    if (window.IntersectionObserver) new IntersectionObserver(function (z) { vidi = z[0].isIntersecting; }, { threshold: .4 }).observe(S.e);
    addEventListener('load', function () { setTimeout(unapred, 1200); }); otkucaj();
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

  /* --- Zvezde: sitna treperava svetla tačno preko zvezda sa slike i padalica na dugme */
  (function () {
    var e = $('[data-zvezde]'); if (!e) return;
    var n = $('.zv-n', e), trep = $('[data-z=trep]', e), ug = $('[data-z=ugasi]', e), smer = 0;
    (window.ZVEZDE || []).forEach(function (z, i) { var s = document.createElement('i'); s.style.cssText = 'left:' + z[0] + '%;top:' + z[1] + '%;--d:' + (2.2 + i % 7 * .55) + 's;--c:-' + (i * 1.37 % 6).toFixed(2) + 's'; if (z[2] > 2) s.className = 'v'; n.appendChild(s); });
    /* zvezdice ne zalaze iza teksta */
    function iznad() { var g = $('.zv-t', e).getBoundingClientRect().top - n.getBoundingClientRect().top - 12, h = n.offsetHeight; $$('i', n).forEach(function (s) { s.style.display = parseFloat(s.style.top) / 100 * h > g ? 'none' : ''; }); }
    if (window.ResizeObserver) new ResizeObserver(iznad).observe($('.zv-t', e)); addEventListener('resize', iznad); iznad();
    function padalica() {
      if (mirno || !n.animate) return; var s = document.createElement('b'), k = smer++ % 3, w = n.offsetWidth, x = w * [.30, .58, .42][k], y = n.offsetHeight * [.05, .10, .16][k]; n.appendChild(s);
      s.animate([{ transform: 'translate3d(' + x + 'px,' + y + 'px,0) rotate(24deg) scaleX(.1)', opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .6 }, { transform: 'translate3d(' + (x + w * .30) + 'px,' + (y + w * .1335) + 'px,0) rotate(24deg) scaleX(1)', opacity: 0 }], { duration: 1300, easing: 'cubic-bezier(.3,.1,.5,1)' }).onfinish = function () { s.remove(); };
    }
    trep.addEventListener('click', function () { var da = trep.getAttribute('aria-pressed') !== 'true'; trep.setAttribute('aria-pressed', da); e.classList.toggle('mirne', !da); });
    ug.addEventListener('click', function () { var da = ug.getAttribute('aria-pressed') !== 'true'; ug.setAttribute('aria-pressed', da); e.classList.toggle('mrak', da); });
    $('[data-z=pad]', e).addEventListener('click', padalica);
    if (window.IntersectionObserver) { var bio = false; new IntersectionObserver(function (z) { var v = z[0].isIntersecting; e.classList.toggle('zivo', v); if (v && !bio) { bio = true; setTimeout(padalica, 900); } }, { threshold: .3 }).observe(e); }
  })();

  window.NEBO.S = S; window.NEBO.spremi = spremi; window.NEBO.mirno = mirno; window.NEBO.oznaci = oznaci;

  /* --- Pre i posle */
  $$('.uporedi input').forEach(function (i) { i.addEventListener('input', function () { i.parentNode.style.setProperty('--x', i.value + '%'); }); });

  /* --- Kalkulator: mere sobe, cena i tlocrt plafona sa rasporedom svetla */
  (function () {
    var duz = $('#duz'), sir = $('#sir'), tl = $('[data-tlocrt]'); if (!duz) return;
    var CENA = { matte: 15, satin: 17, gloss: 19, color: 22, soaring: 27, lines: 42, clouds: 45, twolevel: 55, stars: 85 }, st = { spots: 4, lamps: 1, lines: S.tip === 'lines' ? 6 : 0, pipes: 1 };
    function e(n) { return Math.round(n).toLocaleString('de-DE') + ' €'; }
    function br(n) { return String(n).replace('.', ','); }
    /* soba gledana odozdo: plafon gore, dva zida se spuštaju od njega; mere se menjaju glatko */
    var sad = null, cilj = null, rf = 0;
    function plan(a, b) { cilj = [a, b]; if (!sad || mirno) { sad = cilj.slice(); crtajSobu(); return; } if (!rf) rf = requestAnimationFrame(function k() { rf = 0; sad[0] += (cilj[0] - sad[0]) * .2; sad[1] += (cilj[1] - sad[1]) * .2; if (Math.abs(cilj[0] - sad[0]) + Math.abs(cilj[1] - sad[1]) < .01) sad = cilj.slice(); crtajSobu(); if (sad[0] !== cilj[0] || sad[1] !== cilj[1]) rf = requestAnimationFrame(k); }); }
    function crtajSobu() {
      var a = sad[0], b = sad[1], h = 2.6, C = .866, t = S.tip, i, j, o = '', k = Math.min(300 / ((a + b) * C), 236 / ((a + b) * .42 + h)), X0 = 180 - (a - b) * C * k / 2, Y0 = 20 + (a + b) * .42 * k;
      function P(x, y, z) { return (X0 + (x - y) * C * k).toFixed(1) + ',' + (Y0 - (x + y) * .42 * k + z * k).toFixed(1); }
      function lik(p, c) { o += '<polygon class="' + c + '" points="' + p.join(' ') + '"/>'; }
      function krug(x, y, r, c) { var q = P(x, y, 0).split(','); o += '<ellipse class="' + c + '" cx="' + q[0] + '" cy="' + q[1] + '" rx="' + (r * k * 1.2).toFixed(1) + '" ry="' + (r * k * .6).toFixed(1) + '"/>'; }
      lik([P(0, 0, 0), P(a, 0, 0), P(a, 0, h), P(0, 0, h)], 'pl-z1'); lik([P(0, 0, 0), P(0, b, 0), P(0, b, h), P(0, 0, h)], 'pl-z2');
      lik([P(a * .3, 0, h * .3), P(a * .7, 0, h * .3), P(a * .7, 0, h), P(a * .3, 0, h)], 'pl-pr');
      if (t === 'soaring' || t === 'twolevel') { lik([P(0, 0, 0), P(a, 0, 0), P(a, 0, h * .5), P(0, 0, h * .5)], 'pl-sj'); lik([P(0, 0, 0), P(0, b, 0), P(0, b, h * .5), P(0, 0, h * .5)], 'pl-sj'); }
      lik([P(0, 0, 0), P(a, 0, 0), P(a, b, 0), P(0, b, 0)], 'pl-p ' + t);
      if (/gloss|color|stars/.test(t)) lik([P(a * .3, 0, 0), P(a * .7, 0, 0), P(a * .7, b * .55, 0), P(a * .3, b * .55, 0)], 'pl-od');
      if (t === 'soaring' || t === 'twolevel') { var u = t === 'twolevel' ? .55 : .1; lik([P(u, u, 0), P(a - u, u, 0), P(a - u, b - u, 0), P(u, b - u, 0)], 'pl-led'); }
      if (t === 'clouds') for (i = 0; i < 5; i++) krug(a * (.2 + i * 37 % 60 / 100), b * (.2 + i * 53 % 64 / 100), .5 + i % 3 * .16, 'pl-ob');
      if (t === 'stars') for (i = 0; i < 80; i++) krug(a * (.03 + (i * 73.7 % 94) / 100), b * (.03 + (i * 37.3 % 94) / 100), .012 + i % 4 * .008, 'pl-zv');
      if (st.lines) { var ob = 2 * (a + b) * .62, q = Math.min(1, st.lines / ob), T = [[a * .19, b * .19], [a * .81, b * .19], [a * .81, b * .81], [a * .19, b * .81], [a * .19, b * .19]], ost = q * ob, d = 'M' + P(T[0][0], T[0][1], 0); for (i = 0; i < 4 && ost > 0; i++) { var l = Math.abs(T[i + 1][0] - T[i][0]) + Math.abs(T[i + 1][1] - T[i][1]), w = Math.min(1, ost / l); d += 'L' + P(T[i][0] + (T[i + 1][0] - T[i][0]) * w, T[i][1] + (T[i + 1][1] - T[i][1]) * w, 0); ost -= l; } o += '<path class="pl-l1" d="' + d + '"/><path class="pl-l2" d="' + d + '"/>'; }
      if (st.spots) { var r1 = Math.max(1, Math.round(Math.sqrt(st.spots * b / a))), n1 = st.spots, c; for (i = 0; i < r1; i++) { c = Math.ceil(n1 / (r1 - i)); n1 -= c; for (j = 0; j < c; j++) { krug(a * (j + .5) / c, b * (i + .5) / r1, .2, 'pl-o'); krug(a * (j + .5) / c, b * (i + .5) / r1, .06, 'pl-s'); } } }
      var n2 = Math.min(6, st.lamps); for (i = 0; i < n2; i++) { var lx = a * (i + 1) / (n2 + 1), v1 = P(lx, b / 2, 0).split(','), v2 = P(lx, b / 2, .75).split(','); o += '<path class="pl-k" d="M' + v1 + 'L' + v2 + '"/><circle class="pl-h" cx="' + v2[0] + '" cy="' + v2[1] + '" r="' + (.42 * k).toFixed(1) + '"/><circle class="pl-lu" cx="' + v2[0] + '" cy="' + v2[1] + '" r="' + (.13 * k).toFixed(1) + '"/>'; }
      for (i = 0; i < Math.min(8, st.pipes); i++) { var cx = .18 + i * .24, w1 = P(cx, .12, 0), w2 = P(cx, .12, h); o += '<path class="pl-c" d="M' + w1 + 'L' + w2 + '"/>'; }
      var m1 = P(a / 2, b, -.32).split(','), m2 = P(a, b / 2, -.32).split(',');
      o += '<text class="pl-m" x="' + m1[0] + '" y="' + m1[1] + '" text-anchor="end">' + br(Math.round(a * 10) / 10) + ' m</text><text class="pl-m" x="' + m2[0] + '" y="' + m2[1] + '">' + br(Math.round(b * 10) / 10) + ' m</text>';
      tl.innerHTML = o;
    }
    function racun() {
      var t = S.tip, a1 = duz.value / 10, b1 = sir.value / 10, m = Math.round(a1 * b1 * 10) / 10, a = CENA[t] * m, d = st.spots * 12 + st.lamps * 20 + st.lines * 40 + st.pipes * 8, u = Math.max(150, a + d);
      $('[data-duz]').textContent = br(a1) + ' m'; $('[data-sir]').textContent = br(b1) + ' m';
      $('[data-pov]').textContent = br(m) + ' m²'; $('[data-cp]').textContent = e(a); $('[data-cd]').textContent = e(d); var uk = $('[data-ukupno]'), pre = uk.dataset.v || ''; if (pre !== String(u)) { uk.textContent = e(u); uk.dataset.v = u; if (pre && uk.animate && !mirno) uk.animate([{ transform: 'translateY(' + (u > +pre ? 22 : -22) + '%)', opacity: .2 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' }); }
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
