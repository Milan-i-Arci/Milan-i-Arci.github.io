/* Juca Optika, Pro */
(function () {
  var H = document.documentElement, mirno = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, k) { return (k || document).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); }

  /* --- Radno vreme po satu u Somboru, u minutima od ponoći. 0 = nedelja */
  var RADNI = [[510, 780], [1020, 1140]], SATI = { 0: [], 1: RADNI, 2: RADNI, 3: RADNI, 4: RADNI, 5: RADNI, 6: [[540, 720]] };
  var DANI = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'];
  function hm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
  function sada() {
    var d = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { d[x.type] = x.value; });
    return { dan: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(d.weekday), min: +d.hour * 60 + +d.minute };
  }
  var bilo = '';
  function osvezi() {
    var t = sada(), s, otv = SATI[t.dan].filter(function (x) { return t.min >= x[0] && t.min < x[1]; })[0];
    if (otv) s = 'Otvoreno sada · zatvaramo u ' + hm(otv[1]);
    else {
      var sled = SATI[t.dan].filter(function (x) { return t.min < x[0]; })[0];
      if (sled) s = 'Zatvoreno · otvaramo danas u ' + hm(sled[0]);
      else for (var i = 1; i < 8; i++) { var d = (t.dan + i) % 7; if (SATI[d].length) { s = 'Zatvoreno · otvaramo ' + (i === 1 ? 'sutra' : DANI[d]) + ' u ' + hm(SATI[d][0][0]); break; } }
    }
    H.classList.toggle('zatvoreno', !otv);
    if (s !== bilo) { bilo = s; $$('[data-radi]').forEach(function (e) { e.textContent = s; }); }
    $$('[data-dani]').forEach(function (e) { e.classList.toggle('danas', e.dataset.dani.split(',').indexOf(String(t.dan)) >= 0); });
    /* zlatna crtica: koliko je sada sati, na traci od 8 do 19 */
    $$('.crta u').forEach(function (e) { e.remove(); });
    if (t.min >= 480 && t.min <= 1140) $$('.danas .crta').forEach(function (e) { var u = document.createElement('u'); u.style.setProperty('--t', (t.min - 480) / 6.6 + '%'); e.appendChild(u); });
  }

  function zaglavlje() {
    var nav = $('#nav'), b = $('.burger');
    function otvori(da) { nav.classList.toggle('otvoren', da); b.setAttribute('aria-expanded', da); }
    b.addEventListener('click', function () { otvori(!nav.classList.contains('otvoren')); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.vrh')) otvori(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('otvoren')) { otvori(false); b.focus(); } });
  }

  /* --- Početni ekran: osoba stigne mutna, zlatno sočivo doplovi do njenih naočara, zastane, pa naraste dok sve ne postane oštro.
     Zamućenje je gotova sličica, a oštra slika se docrtava na platnu, samo tamo gde se nešto menja, pa ide glatko i bez grafičke kartice. */
  function izlog() {
    var o = $('[data-izlog]'); if (!o) return;
    var L = $$('.lice', o), B = $$('[data-biraj]'), prsten = $('.prsten', o), na = 0, krug = 0, sat = 0, vidi = true, izabrano = false, ide = false;
    /* dva platna: malo ide uz sočivo, celo služi samo dok sočivo raste */
    var platna = [0, 1].map(function () { var c = document.createElement('canvas'); c.hidden = true; o.insertBefore(c, prsten); return c; });
    function sprema(c, m, T, D) {
      var t = innerWidth <= 820, sw = t ? 900 : 2400, sv = t ? 1500 : 1240; c.width = Math.round(T.w * D); c.height = Math.round(T.v * D);
      var k = Math.max(c.width / sw, c.height / sv), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high';
      if (m.naturalWidth) g.drawImage(m, (c.width - sw * k) * (t ? .5 : 1), (c.height - sv * k) * (t ? 1 : .12), sw * k, sv * k); return c;
    }
    /* gde su naočare na slici: računar (2400×1240), telefon (900×1500) */
    var MESTA = [[[1660, 480], [450, 850]], [[1552, 653], [281, 1138]], [[1558, 447], [279, 853]]];
    function tacka(i) {
      var t = innerWidth <= 820, w = o.clientWidth, v = o.clientHeight, sw = t ? 900 : 2400, sv = t ? 1500 : 1240, k = Math.max(w / sw, v / sv), p = MESTA[i][t ? 1 : 0];
      return { x: p[0] * k + (w - sw * k) * (t ? .5 : 1), y: p[1] * k + (v - sv * k) * (t ? 1 : .12), w: w, v: v };
    }
    function gotovo(i) { L.forEach(function (l, n) { l.hidden = n !== i; l.style.zIndex = ''; l.style.opacity = ''; l.classList.remove('mutna'); }); platna.forEach(function (c) { c.hidden = true; }); prsten.style.opacity = 0; ide = false; dalje(); }
    function dalje() { clearTimeout(sat); if (!mirno && !izabrano) sat = setTimeout(function () { if (vidi && !document.hidden) pokazi((na + 1) % L.length); else dalje(); }, 5200); }
    function pokazi(i, prvi) {
      var moj = ++krug, l = L[i], img = $('.ostro img', l), mut = $('.mutno img', l); clearTimeout(sat);
      na = i; B.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); });
      $$('img', l).forEach(function (m) { m.loading = 'eager'; });
      if (mirno) return gotovo(i);
      ide = true; prsten.style.opacity = 0; platna.forEach(function (c) { c.hidden = true; });
      L.forEach(function (x, n) { x.style.zIndex = n === i ? 1 : 0; }); l.classList.add('mutna'); l.style.opacity = prvi ? 1 : 0; l.hidden = false;
      function cela(m) { return m.decode ? m.decode().catch(function () {}) : Promise.resolve(); }
      Promise.all([cela(img), cela(mut)]).then(function () {
        if (moj !== krug) return;
        var od = 0, T = tacka(i), D = Math.min(2, window.devicePixelRatio || 1), r0 = Math.min(T.w, T.v * 1.3) * (T.w < 820 ? .29 : .2), R = Math.hypot(Math.max(T.x, T.w - T.x), Math.max(T.y, T.v - T.y)) + 20, poc = prvi ? 250 : 450;
        var O = sprema(document.createElement('canvas'), img, T, D), pola = Math.ceil((r0 + 14) * D), malo = platna[0], celo = platna[1], m = malo.getContext('2d'), c = null, bilo = 0;
        sprema(celo, mut, T, D); malo.width = malo.height = pola * 2; malo.style.width = malo.style.height = pola * 2 / D + 'px';
        (function kadar(s) {
          if (moj !== krug) return; if (!od) od = s; var ms = s - od;
          if (!prvi) l.style.opacity = Math.min(1, ms / 450);
          var u = Math.max(0, Math.min(1, (ms - poc) / 1150)), e = 1 - Math.pow(1 - u, 4), g = Math.max(0, Math.min(1, (ms - poc - 1500) / 1000)), z = g < .5 ? 4 * g * g * g : 1 - Math.pow(-2 * g + 2, 3) / 2;
          var x = Math.round((-r0 * 1.2 + (T.x + r0 * 1.2) * e) * D), y = Math.round((T.v * .82 + (T.y - T.v * .82) * e) * D), r = r0 + (R - r0) * z;
          if (g >= 1) return gotovo(i);
          if (!g) {
            /* sočivo putuje: menja se samo mali kvadrat oko njega */
            if (u > 0 && (u < 1 || malo.hidden)) {
              m.clearRect(0, 0, pola * 2, pola * 2); m.save(); m.beginPath(); m.arc(pola, pola, r0 * D, 0, 7); m.clip(); m.drawImage(O, pola - x, pola - y); m.restore();
              malo.style.transform = 'translate(' + (x - pola) / D + 'px,' + (y - pola) / D + 'px)'; malo.hidden = false;
            }
          } else {
            /* sočivo raste: docrtava se samo novi prsten slike, ne cela slika */
            if (!c) { c = celo.getContext('2d'); celo.hidden = false; malo.hidden = true; }
            c.save(); c.beginPath(); c.arc(x, y, r * D, 0, 7); if (bilo > 3) { c.moveTo(x + bilo - 3, y); c.arc(x, y, bilo - 3, 0, 7, true); } c.clip('evenodd'); c.drawImage(O, 0, 0); c.restore(); bilo = r * D;
          }
          if (u > 0) { prsten.style.transform = 'translate(' + x / D + 'px,' + y / D + 'px) scale(' + (r / 96).toFixed(3) + ')'; prsten.style.opacity = Math.max(0, 1 - z * 2.2); }
          requestAnimationFrame(kadar);
        })(performance.now());
      });
    }
    B.forEach(function (b, i) { b.addEventListener('click', function () { if (i === na && ide) return; izabrano = true; pokazi(i); }); });
    if (window.IntersectionObserver) new IntersectionObserver(function (z) { vidi = z[z.length - 1].isIntersecting; }, { threshold: .3 }).observe(o);
    addEventListener('resize', function () { if (ide) { krug++; gotovo(na); } });
    if (mirno) return;
    pokazi(0, true);
    /* ostale slike stignu posle učitavanja strane, da sledeća osoba ne kasni */
    addEventListener('load', function () { setTimeout(function () { $$('img', o).forEach(function (m) { m.loading = 'eager'; }); }, 600); });
  }
  /* na telefonu naslov uvek staje, i kad je prevod duži */
  function naslov() { var h = $('.rec h1'); if (h) h.style.setProperty('--h1', Math.min(13, 88 / (Math.max.apply(null, $$('span', h).map(function (x) { return x.textContent.trim().length; })) * .5)) + 'vw'); }

  /* --- Kako vidi neko sa dioptrijom: naočare se skidaju i vraćaju, a mogu i da se pomeraju mišem ili prstom.
     Tri jačine zamućenja su gotove slike koje se pretapaju. */
  function pogled() {
    var o = $('[data-pogled]'); if (!o) return;
    var n = $('.nao', o), R = $('.jacina input'), I = $('.jacina output'), D = $('[data-skini]'), M = $$('[data-mana]'), mana = 0, nose = false, dirano = false, x, y, cx, cy, br = .1, crta = 0;
    function mera() { return { w: o.clientWidth, v: o.clientHeight }; }
    function stavi() { n.style.setProperty('--x', x.toFixed(1) + 'px'); n.style.setProperty('--y', y.toFixed(1) + 'px'); }
    function kadar() { x += (cx - x) * br; y += (cy - y) * br; if (Math.abs(cx - x) + Math.abs(cy - y) < .4) { x = cx; y = cy; crta = 0; } else crta = requestAnimationFrame(kadar); stavi(); }
    function idi(a, b, k) { cx = a; cy = b; br = mirno ? 1 : k; if (!crta) crta = requestAnimationFrame(kadar); }
    function dom() { var m = mera(); return [m.w * .5, m.v * (innerWidth > 820 ? .52 : .56)]; }
    function nosi(da) { nose = da; var d = dom(); if (da && y < -mera().v * .3) x = d[0]; idi(d[0], da ? d[1] : -mera().v * .7, .085); var s = $$('span', D); s[0].hidden = !da; s[1].hidden = da; }
    function jacina() {
      var v = +R.value, t = v / +R.max * 3;
      ['.m1', '.m2', '.m3'].forEach(function (k, i) { $$(k, o).forEach(function (m) { m.style.opacity = Math.max(0, Math.min(1, t - i)).toFixed(3); }); });
      I.textContent = (mana === 1 ? '+' : '−') + v.toFixed(2).replace('.', ',');
    }
    function izaberi(i) {
      mana = i; M.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
      $$('.nacin', o).forEach(function (q, k) { q.hidden = k !== i; }); $$('[data-opis]').forEach(function (q, k) { q.hidden = k !== i; });
      $$('.dan', n).forEach(function (q) { q.hidden = i === 2; }); $$('.noc', n).forEach(function (q) { q.hidden = i !== 2; });
      R.max = i === 2 ? 3 : i === 1 ? 4 : 6; R.value = i === 2 ? 1.5 : i === 1 ? 2.5 : 3; jacina();
    }
    M.forEach(function (b, i) { b.addEventListener('click', function () { dirano = true; izaberi(i); }); });
    R.addEventListener('input', jacina);
    D.addEventListener('click', function () { dirano = true; nosi(!nose); });
    var drzi = false;
    function za(e) { if (!nose) return; dirano = true; var q = o.getBoundingClientRect(); idi(Math.max(q.width * .2, Math.min(q.width * .8, e.clientX - q.left)), Math.max(q.height * .22, Math.min(q.height * .85, e.clientY - q.top)), .16); }
    o.addEventListener('pointerdown', function (e) { drzi = true; if (e.pointerType !== 'mouse') try { o.setPointerCapture(e.pointerId); } catch (z) {} za(e); });
    o.addEventListener('pointermove', function (e) { if (drzi || e.pointerType === 'mouse') za(e); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (k) { o.addEventListener(k, function () { drzi = false; }); });
    x = cx = dom()[0]; y = cy = mirno ? dom()[1] : -mera().v * .7; nose = mirno; stavi(); jacina(); nosi(mirno);
    kadVidi(o, function () { $$('img', o).forEach(function (i) { i.loading = 'eager'; }); }, 0, '1500px');
    if (!mirno) kadVidi(o, function () { setTimeout(function () { if (!dirano) nosi(true); }, 1300); }, .5);
    var sir = innerWidth; addEventListener('resize', function () { if (innerWidth === sir) return; sir = innerWidth; var d = dom(); x = cx = d[0]; y = cy = nose ? d[1] : -mera().v * .7; stavi(); });
  }

  function otkrivanje() {
    if (mirno || !window.IntersectionObserver) return;
    var o = new IntersectionObserver(function (z) { z.forEach(function (x) { if (x.isIntersecting) { x.target.classList.remove('ceka-pogled'); o.unobserve(x.target); } }); }, { threshold: .25 });
    $$('[data-otkrij]').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight * .9) { e.classList.add('ceka-pogled'); o.observe(e); } });
  }

  function kadVidi(e, kako, prag, ranije) {
    if (!window.IntersectionObserver) return kako();
    var o = new IntersectionObserver(function (z) { if (z.some(function (x) { return x.isIntersecting; })) { o.disconnect(); kako(); } }, { threshold: prag || 0, rootMargin: ranije || '0px' });
    o.observe(e);
  }

  /* --- Kroz staklo: sočivo ide za mišem ili prstom; pri svakom izboru samo uđe u sliku */
  function stakla() {
    var okvir = $('[data-prizori]'); if (!okvir) return;
    /* mesto na kom se sočivo zaustavi: računar, telefon (udeo širine i visine) */
    var MESTA = [[[.4, .56], [.5, .6]], [[.62, .56], [.55, .57]], [[.6, .5], [.5, .52]], [[.6, .46], [.52, .44]], [[.56, .62], [.5, .62]]];
    var s, x = 0, y = 0, cx = 0, cy = 0, crta = 0, brzo = .16, sat = 0;
    function mera() { return { w: okvir.clientWidth, v: okvir.clientHeight }; }
    function stavi() { s.style.setProperty('--x', x.toFixed(1) + 'px'); s.style.setProperty('--y', y.toFixed(1) + 'px'); }
    function kadar() {
      x += (cx - x) * brzo; y += (cy - y) * brzo;
      if (Math.abs(cx - x) + Math.abs(cy - y) < .4) { x = cx; y = cy; crta = 0; } else crta = requestAnimationFrame(kadar);
      stavi();
    }
    function idi(a, b, br) { var m = mera(); cx = Math.max(0, Math.min(m.w, a)); cy = Math.max(0, Math.min(m.v, b)); brzo = mirno ? 1 : br; if (!crta) crta = requestAnimationFrame(kadar); }
    function mesto() { var p = MESTA[+s.dataset.prizor][innerWidth > 820 ? 0 : 1], m = mera(); return [p[0] * m.w, p[1] * m.v]; }
    function svetlo(da) { var p = $('[data-prizor="3"]', okvir); p.classList.toggle('sunce', da); $$('[data-svetlo]', p).forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.svetlo === '1') === da); }); }
    function udji() {
      s = $('.prizor:not([hidden])', okvir); clearTimeout(sat);
      var m = mera(), p = mesto(); x = mirno ? p[0] : -m.w * .1; y = mirno ? p[1] : m.v * .3; stavi(); idi(p[0], p[1], .055);
      if (s.dataset.prizor === '3') { svetlo(false); sat = setTimeout(function () { svetlo(true); }, 2200); }
    }
    $$('[data-svetlo]', okvir).forEach(function (b) { b.addEventListener('click', function () { clearTimeout(sat); svetlo(b.dataset.svetlo === '1'); }); });
    $$('.prizor', okvir).forEach(function (p) {
      function za(e, br) { var o = p.getBoundingClientRect(); idi(e.clientX - o.left, e.clientY - o.top, br); }
      var drzi = false;
      p.addEventListener('pointerdown', function (e) { if (e.target.closest('.svetlo')) return; drzi = true; p.classList.add('vuce'); if (e.pointerType !== 'mouse') try { p.setPointerCapture(e.pointerId); } catch (x) {} za(e, .2); });
      p.addEventListener('pointermove', function (e) { if ((e.pointerType === 'mouse' && !e.target.closest('.svetlo')) || drzi) za(e, .2); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { p.addEventListener(n, function () { drzi = false; p.classList.remove('vuce'); }); });
    });
    $$('[data-staklo]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('aria-pressed') === 'true') return;
        $$('[data-staklo]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        $$('.prizor', okvir).forEach(function (q) { q.hidden = q.dataset.prizor !== b.dataset.staklo; });
        udji();
      });
    });
    s = $('.prizor', okvir); var p = mesto(); x = cx = p[0]; y = cy = p[1]; stavi();
    if (!mirno) { x = -mera().w * .1; stavi(); }
    kadVidi(okvir, udji, .35);
    /* sve slike krenu unapred: oštra je isečena sočivom, pa bi inače čekala da sočivo uđe */
    kadVidi(okvir, function () {
      function sve() { $$('img', okvir).forEach(function (i) { i.loading = 'eager'; }); }
      var prva = $('.slika img', okvir); $$('.prizor:not([hidden]) img', okvir).forEach(function (i) { i.loading = 'eager'; });
      if (prva.complete && prva.naturalWidth) sve(); else { prva.addEventListener('load', sve); prva.addEventListener('error', sve); }
    }, 0, '1800px');
    var sir = innerWidth; addEventListener('resize', function () { if (innerWidth === sir) return; sir = innerWidth; var p = mesto(); x = cx = p[0]; y = cy = p[1]; stavi(); });
  }

  function slojevi(red) {
    var sloj = document.createElement('span'); while (red.firstChild) sloj.appendChild(red.firstChild);
    var S = [sloj, sloj.cloneNode(true), sloj.cloneNode(true)]; S.forEach(function (x) { red.appendChild(x); }); return S;
  }
  /* --- Tabla kroz naočare: slova u staklima su mutna, sama se izoštre iz tri okreta, posle okreće posetilac */
  function slova() {
    var t = $('[data-slova]'); if (!t) return;
    var r = $('input', t), dirano = false;
    /* tri gotova sloja (oštro, malo mutno, mutno) se pretapaju; zamućenje se ne računa u hodu */
    var OBA = $$('.redovi', t).map(slojevi);
    function mutno() {
      var m = Math.max(0, Math.abs(r.value - 68) / 68 * 2.1 - .06), a = Math.min(1, m), b = Math.max(0, Math.min(1, m - 1));
      OBA.forEach(function (S) { S[0].style.opacity = 1 - a; S[1].style.opacity = a * (1 - b); S[2].style.opacity = b; });
    }
    r.addEventListener('input', function () { dirano = true; mutno(); });
    if (mirno) return;
    r.value = 6; mutno();
    kadVidi(t, function () {
      var od = performance.now() + 500, K = [6, 30, 50, 68];
      (function kadar(s) {
        if (dirano) return;
        var q = Math.max(0, (s - od) / 850), i = Math.min(2, Math.floor(q)), u = Math.min(1, (q - i) * 1.7);
        r.value = K[i] + (K[i + 1] - K[i]) * (1 - Math.pow(1 - u, 3)); mutno();
        if (q < 3) requestAnimationFrame(kadar);
      })(performance.now());
    }, .45);
  }

  function velike() {
    var v = $('[data-velike]'); if (!v || mirno) return;
    v.classList.add('ceka'); kadVidi(v, function () { v.classList.remove('ceka'); }, .3);
  }

  function sova() {
    var k = $('[data-sova]'); if (!k) return;
    var z = $$('[data-zenica]', k), vidi = false;
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { vidi = e[e.length - 1].isIntersecting; }).observe(k);
    document.addEventListener('pointermove', function (e) {
      if (!vidi) return;
      var o = k.getBoundingClientRect(), a = e.clientX - o.left - o.width / 2, b = e.clientY - o.top - o.height * .45, d = Math.hypot(a, b) || 1, n = Math.min(1, d / 160) * 11;
      z.forEach(function (g) { g.style.transform = 'translate(' + (a / d * n).toFixed(1) + 'px,' + (b / d * n).toFixed(1) + 'px)'; });
    }, { passive: true });
  }
  /* poslednji red staje celom širinom na svakom jeziku; ispod oštrog natpisa je mutna kopija koja nestane kad sova stavi naočare */
  function zavrsni() {
    var p = $('[data-vidimo]'); if (!p) return; var t = (p.firstElementChild || p).textContent.trim();
    p.style.setProperty('--vk', Math.min(17, 86 / (t.length * .56)) + 'vw');
    if (!p.firstElementChild) { var a = document.createElement('span'); a.textContent = t; p.textContent = ''; p.appendChild(a); }
    if (mirno) return; var m = p.children[1]; if (!m) { m = p.appendChild(document.createElement('span')); m.setAttribute('aria-hidden', 'true'); m.setAttribute('data-ne-prevodi', ''); } m.textContent = t;
  }
  /* delovi koji čekaju da dođu na ekran */
  function cekaju() {
    if (mirno) return;
    [['.u-soc .okvir', .6], ['[data-sklopi]', .6], ['.kraj', .45], ['[data-lupa]', 0]].forEach(function (x) { $$(x[0]).forEach(function (e) { e.classList.add('ceka'); kadVidi(e, function () { requestAnimationFrame(function () { requestAnimationFrame(function () { e.classList.remove('ceka'); }); }); }, x[1]); }); });
  }

  function kolekcija() {
    var sve = $$('.modeli li'), dug = $$('[data-filter]'); if (!sve.length) return;
    function primeni(f) {
      if (!dug.some(function (b) { return b.dataset.filter === f; })) f = 'sve';
      dug.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === f); });
      sve.forEach(function (l) { l.hidden = f !== 'sve' && l.dataset.grupa !== f; l.classList.remove('prvi'); });
      var v = sve.filter(function (l) { return !l.hidden; }); if (v.length % 2) v[0].classList.add('prvi');
    }
    dug.forEach(function (b) { b.addEventListener('click', function () { primeni(b.dataset.filter); }); });
    primeni(new URLSearchParams(location.search).get('grupa') || 'sve');
  }

  /* --- Upit: proveri polja, sastavi poruku na srpskom i otvori Viber ili WhatsApp */
  function upit() {
    var f = $('[data-upit]'); if (!f) return;
    var e = f.elements, q = new URLSearchParams(location.search), spremno = $('[data-spremno]'), model = q.get('model');
    if (model) { e.usluga.value = /sočiva/i.test(model) ? 'sociva' : 'proba'; e.napomena.value = 'Model: ' + model.slice(0, 60); }
    else if (q.get('usluga')) { e.usluga.value = q.get('usluga'); if (!e.usluga.value) e.usluga.selectedIndex = 0; }
    var U = { pregled: 'određivanje dioptrije', izrada: 'izbor i izrada dioptrijskih naočara', proba: 'proba okvira iz kolekcije', sociva: 'kontaktna sočiva', sunce: 'sunčane naočare', popravka: 'popravka ili podešavanje naočara' };
    function proveri(ime) {
      var v = e[ime].value.trim(), g = '';
      if (ime === 'ime' && !v) g = 'Unesite ime i prezime.';
      if (ime === 'tel' && v.replace(/\D/g, '').length < 8) g = 'Upišite broj na koji možemo da vam se javimo.';
      var m = $('#g-' + ime); m.hidden = !g; m.textContent = g;
      if (g) { e[ime].setAttribute('aria-invalid', 'true'); e[ime].setAttribute('aria-describedby', m.id); } else { e[ime].removeAttribute('aria-invalid'); e[ime].removeAttribute('aria-describedby'); }
      return !g;
    }
    /* greška nestaje dok se kuca, da se dugmad ne pomere baš pri dodiru */
    ['ime', 'tel'].forEach(function (i) {
      e[i].addEventListener('input', function () { if (e[i].hasAttribute('aria-invalid') && !(i === 'ime' ? !e.ime.value.trim() : e.tel.value.replace(/\D/g, '').length < 8)) proveri(i); });
    });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var lose = ['ime', 'tel'].filter(function (i) { return !proveri(i); });
      if (lose.length) { spremno.hidden = true; e[lose[0]].focus(); return; }
      var nap = e.napomena.value.trim();
      var tekst = 'Dobar dan, šaljem upit sa sajta.\nTreba mi: ' + U[e.usluga.value] + '\nKad mi odgovara: ' + e.kad.value + '\nIme: ' + e.ime.value.trim() + '\nTelefon: ' + e.tel.value.trim() + (nap ? '\nNapomena: ' + nap : '') + (/^sr/.test(H.lang) ? '' : '\nJezik kupca: ' + H.lang);
      $('pre', spremno).textContent = tekst; spremno.hidden = false; spremno.focus({ preventScroll: true });
      spremno.scrollIntoView({ block: 'nearest', behavior: mirno ? 'auto' : 'smooth' });
      var a = document.createElement('a');
      if (ev.submitter && ev.submitter.value === 'wa') { a.href = 'https://wa.me/38162477888?text=' + encodeURIComponent(tekst); a.target = '_blank'; a.rel = 'noopener'; }
      else a.href = 'viber://chat?number=%2B38162477888&draft=' + encodeURIComponent(tekst);
      a.click();
    });
    $('[data-kopiraj]').addEventListener('click', function () {
      var b = this, t = $('pre', spremno);
      function ok() { b.textContent = 'Kopirano'; setTimeout(function () { b.textContent = 'Kopirajte poruku'; }, 1800); }
      function rucno() { var r = document.createRange(); r.selectNodeContents(t); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { if (document.execCommand('copy')) ok(); } catch (x) {} }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t.textContent).then(ok, rucno); else rucno();
    });
  }

  osvezi(); zaglavlje(); izlog(); stakla(); pogled(); slova(); cekaju(); velike(); sova(); kolekcija(); upit(); otkrivanje();
  document.addEventListener('jezik', function () { naslov(); zavrsni(); });
  document.addEventListener('DOMContentLoaded', function () { naslov(); zavrsni(); });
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
