/* Tri bođoša, Maks: strane Meni, Prostor, O nama i Galerija. Zajednički deo (jezik, korpa, rezervacija) je u sajt.js. */
(function () {
  var X = window.TBX, TN = window.TN || {}, D = window.SADRZAJ, mirno = X.mirno, p = X.p, J = X.J;
  function $(s, k) { return (k || document).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function ime(j) { return TBM.ime(j, J); }
  function posle(f) { X.posle.push(f); f(); }

  /* --- Složite večeru: tri tanjira, svaki se okreće na sledeće jelo */
  (function () {
    var k = $('[data-vecera]'); if (!k) return; var G = D.meni, i = -1, grupe = G.map(function (g) { return g.jela.filter(function (j) { return j && j.naziv; }).map(function (j) { i++; return { j: j, i: i }; }); });
    var izbor = [grupe[0].concat(grupe[1]), grupe[2], grupe[4]], na = [0, 0, 0], polja = $$('[data-tanjir]', k), sve = $('[data-sve-tri]', k), sum = $('[data-v-suma]', k);
    function trazi(n, sl) { izbor[n].forEach(function (x, m) { if (x.j.slika === sl) na[n] = m; }); }
    trazi(0, 'kozji'); trazi(1, 'rebra'); trazi(2, 'cizkejk');
    function slika(x) { return 'assets/img/jelo-' + x.j.slika + '.webp'; }
    function natpis(n) { var x = izbor[n][na[n]], e = polja[n]; $('[data-ime]', e).textContent = p(ime(x.j)); $('[data-cena]', e).textContent = p(TBM.novac(x.j.cena, J)); }
    function zbir() { sve.dataset.dodaj = na.map(function (m, n) { return izbor[n][m].i; }).join(','); sum.textContent = p(TBM.novac(na.reduce(function (s, m, n) { return s + izbor[n][m].j.cena; }, 0), J)); }
    function okreni(n, smer) {
      var l = izbor[n], e = $('[data-porcija]', polja[n]), stari = $$('img', e).pop(), im = new Image(); na[n] = (na[n] + smer + l.length) % l.length; natpis(n); zbir(); im.alt = ''; im.src = slika(l[na[n]]);
      var moj = na[n]; im.decode().catch(function () {}).then(function () {
        if (moj !== na[n]) return; e.append(im); [l[(na[n] + 1) % l.length], l[(na[n] - 1 + l.length) % l.length]].forEach(function (x) { new Image().src = slika(x); });
        function kraj() { $$('img', e).forEach(function (x) { if (x !== im && im.parentNode) x.remove(); }); } if (mirno || !im.animate) return kraj();
        var O = { duration: 620, easing: 'cubic-bezier(.22,1,.36,1)' }; if (stari) stari.animate([{ transform: 'none' }, { transform: 'translateX(' + -smer * 104 + '%) rotate(' + -smer * 70 + 'deg)' }], O); im.animate([{ transform: 'translateX(' + smer * 104 + '%) rotate(' + smer * 70 + 'deg)' }, { transform: 'none' }], O).onfinish = kraj;
      });
    }
    polja.forEach(function (e, n) {
      $('[data-pre]', e).addEventListener('click', function () { okreni(n, -1); }); $('[data-sle]', e).addEventListener('click', function () { okreni(n, 1); });
      var x0 = null, t = $('[data-porcija]', e); t.addEventListener('pointerdown', function (v) { x0 = v.clientX; }); t.addEventListener('pointerup', function (v) { if (x0 === null) return; var d = v.clientX - x0; x0 = null; if (Math.abs(d) > 30) okreni(n, d < 0 ? 1 : -1); }); t.addEventListener('pointercancel', function () { x0 = null; });
      var im = new Image(); im.alt = ''; im.src = slika(izbor[n][na[n]]); $('[data-porcija]', e).replaceChildren(im);
    });
    $('[data-predlog]', k).addEventListener('click', function () { polja.forEach(function (_, n) { setTimeout(function () { okreni(n, 1 + Math.floor(Math.random() * (izbor[n].length - 2))); }, mirno ? 0 : n * 110); }); });
    posle(function () { [0, 1, 2].forEach(natpis); zbir(); });
  })();

  /* --- Spisak: grupe u traci, izdvajanje po oznaci, uvećano jelo */
  (function () {
    var k = $('[data-meni="puno"]'); if (!k) return; var tr = $('[data-grupe]'), veze = $$('a', tr), gr = $$('.grupa', k), f = '';
    var oko = new IntersectionObserver(function (z) { z.forEach(function (x) { if (!x.isIntersecting) return; veze.forEach(function (a) { var da = a.hash === '#' + x.target.id; if (da) { a.setAttribute('aria-current', 'true'); if (tr.scrollWidth > tr.clientWidth) tr.scrollTo({ left: a.offsetLeft - 20, behavior: mirno ? 'auto' : 'smooth' }); } else a.removeAttribute('aria-current'); }); }); }, { rootMargin: '-30% 0px -65% 0px' }); gr.forEach(function (g) { oko.observe(g); });
    $$('[data-oznaka]').forEach(function (b) {
      b.addEventListener('click', function () {
        f = b.dataset.oznaka; $$('[data-oznaka]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        gr.forEach(function (g, n) { var ima = 0; $$('li', g).forEach(function (l) { var v = !f || l.dataset.oz.indexOf(f) >= 0; l.hidden = !v; if (v) ima++; }); g.hidden = !ima; if (veze[n]) veze[n].hidden = !ima; });
        if (!mirno) k.animate([{ opacity: .25, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
        var v = $('.traka-m').getBoundingClientRect().top; if (v < 90) k.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
    });
    var d = $('[data-jelo-d]'); if (!d || !d.showModal) return;
    k.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-jelo-o]'); if (!b) return; var i = +b.dataset.jeloO, j = X.JELA[i], im = new Image(); im.alt = p(ime(j)); im.src = 'assets/img/jelo-' + j.slika + '.webp'; im.width = 960; im.height = 1200;
      $('[data-d-slika]', d).replaceChildren(im); $('h2', d).textContent = p(ime(j)); $('[data-d-opis]', d).textContent = p(TBM.opis(j, J) || ''); $('.cena', d).textContent = p(TBM.novac(j.cena, J));
      $('.oz', d).replaceChildren.apply($('.oz', d), TBM.oznake(j, J).concat(j.samoUSali ? [TN.usali] : []).map(function (t) { var s = document.createElement('span'); s.textContent = p(t); return s; })); var n = $('[data-dodaj]', d); n.hidden = !!j.samoUSali; n.dataset.dodaj = i; n.dataset.kom = ''; d.showModal(); X.stop(true);
    });
    zatvaranje(d); $('[data-dodaj]', d).addEventListener('click', function () { setTimeout(function () { d.close(); }, 60); });
  })();
  function zatvaranje(d) { d.addEventListener('close', function () { X.stop(false); }); d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-d-zatvori]')) d.close(); }); }

  /* --- Sala od jutra do večeri: ista fotografija u sedam svetala */
  (function () {
    var k = $('[data-svetlo]'); if (!k) return; var SK = [9, 13, 17.8, 18.5, 19.2, 20, 21], r = $('input', k), o = $('[data-svetlo-sat]', k), sl = $$('[data-sl-sale]', k), dirano = false, na = [];
    function crtaj() { var s = +r.value, m = Math.round((s % 1) * 60), i, a = 0; for (i = 0; i < 7; i++) if (SK[i] <= s) a = i; o.textContent = Math.floor(s) + ':' + (m < 10 ? '0' : '') + m; r.style.setProperty('--deo', (s - 9) / 12 * 100 + '%'); r.setAttribute('aria-valuetext', o.textContent);
      sl.forEach(function (x, n) { var v = n <= a ? 1 : n === a + 1 ? (s - SK[a]) / (SK[n] - SK[a]) : 0; if (na[n] !== v) { na[n] = v; x.style.opacity = v; x.style.visibility = v && (n >= a) ? '' : 'hidden'; } }); }
    r.addEventListener('input', function () { dirano = true; crtaj(); }); crtaj();
    Promise.all(sl.map(function (x) { x.loading = 'eager'; return x.decode().catch(function () {}); })).then(function () {
      if (mirno || dirano) return; var t0 = 0; (function korak(t) { if (dirano) return; t0 = t0 || t; var u = Math.min(1, (t - t0) / 5200), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; r.value = 9.5 + e * 10.75; crtaj(); if (u < 1) requestAnimationFrame(korak); })(performance.now());
    });
  })();

  /* --- Plan stolova */
  (function () {
    var k = $('[data-plan]'); if (!k) return; var Z = TN.zone, pn = $('[data-p-panel]', k), ok = $('[data-p-slika]', pn), izb = null;
    function pokazi() {
      var z = izb.dataset.zona, n = +izb.dataset.mesta, br = izb.dataset.sto, o = Z[z]; $('h3', pn).textContent = p(o[0] + (br ? ', ' + (J === 'de' ? TN.sto : TN.sto.toLowerCase()) + ' ' + br : '')); $('[data-p-opis]', pn).textContent = p(o[1]); var m = $('[data-p-mesta]', pn); m.hidden = !n; m.textContent = p(TN.do[n] || '');
      $('a', pn).href = TN.kontakt + '?mesto=' + encodeURIComponent(o[2]) + (br ? '&sto=' + br : '') + '&osoba=' + (n > 2 ? n : 2) + '#rezervacija';
      var st = $('img', ok); if (st && st.dataset.z === z) return; var im = new Image(); im.alt = ''; im.dataset.z = z; im.src = 'assets/img/mesto-' + z + '.webp'; im.decode().catch(function () {}).then(function () { if (izb.dataset.zona !== z) return; ok.append(im); if (mirno) return ok.replaceChildren(im); im.animate([{ clipPath: 'circle(0% at 50% 60%)' }, { clipPath: 'circle(120% at 50% 60%)' }], { duration: 760, easing: 'cubic-bezier(.22,1,.36,1)' }).onfinish = function () { $$('img', ok).forEach(function (x) { if (x !== im && im.parentNode) x.remove(); }); }; });
    }
    function biraj(e) { if (izb) izb.setAttribute('aria-pressed', 'false'); izb = e; e.setAttribute('aria-pressed', 'true'); $$('[data-zona]', k).forEach(function (x) { x.classList.toggle('ista', x.dataset.zona === e.dataset.zona); }); pokazi(); }
    $$('[data-zona]', k).forEach(function (e) { e.addEventListener('click', function () { biraj(e); }); e.addEventListener('keydown', function (v) { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); biraj(e); } }); });
    biraj($('[data-sto="11"]', k)); X.posle.push(pokazi);
  })();

  /* --- O nama: slika sa strane prati priču */
  (function () {
    var k = $('[data-prica]'); if (!k || mirno) return; var sl = $$('[data-p-sl]', k), gl = $$('[data-glava]', k), na = 0; k.classList.add('zivo');
    function na_(n) { if (n === na) return; na = n; sl.forEach(function (x, i) { x.classList.toggle('tu', i <= n); }); gl.forEach(function (x, i) { x.classList.toggle('tu', i === n); }); }
    sl[0].classList.add('tu'); gl[0].classList.add('tu'); var oko = new IntersectionObserver(function (z) { z.forEach(function (x) { if (x.isIntersecting) na_(gl.indexOf(x.target)); }); }, { rootMargin: '-48% 0px -48% 0px' }); gl.forEach(function (g) { oko.observe(g); });
  })();

  /* --- Galerija: redovi pune širine, bez sečenja slika, i pregled preko celog ekrana */
  (function () {
    var k = $('[data-galerija]'); if (!k) return; var sve = $$('button[data-v]', k), vidljive = sve, W0 = 0, d = $('[data-g-d]'), na = 0;
    function slozi() {
      var W = k.getBoundingClientRect().width, G = W < 700 ? 8 : 14, cilj = W < 700 ? 190 : W < 1200 ? 280 : 340, r = vidljive.map(function (b) { return +b.dataset.r; }), N = r.length; if (!N) return; W0 = W;
      /* najbolji prelom u redove: svaki red puni širinu, a visine su što bliže željenoj */
      var B = [0], od = [0], i, j; for (i = 1; i <= N; i++) { B[i] = Infinity; for (j = i - 1; j >= 0 && i - j < 9; j--) { var z = r.slice(j, i).reduce(function (a, b) { return a + b; }, 0), h = (W - G * (i - j - 1)) / z, c = B[j] + Math.pow((h - cilj) / cilj, 2) + (h > cilj * 1.9 ? 4 : 0); if (c < B[i]) { B[i] = c; od[i] = j; } } }
      for (i = N; i > 0; i = od[i]) { j = od[i]; var zz = r.slice(j, i).reduce(function (a, b) { return a + b; }, 0), hh = (W - G * (i - j - 1)) / zz; for (var q = j; q < i; q++) { vidljive[q].style.width = Math.floor(hh * r[q] * 100) / 100 - .02 + 'px'; vidljive[q].style.height = hh + 'px'; } }
      k.style.gap = G + 'px';
    }
    slozi(); new ResizeObserver(function () { if (k.getBoundingClientRect().width !== W0) slozi(); }).observe(k);
    $$('[data-vrsta]').forEach(function (b) { b.addEventListener('click', function () { $$('[data-vrsta]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); vidljive = sve.filter(function (x) { x.hidden = !!b.dataset.vrsta && x.dataset.v !== b.dataset.vrsta; return !x.hidden; }); slozi(); if (!mirno) vidljive.forEach(function (x, n) { x.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 460, delay: Math.min(n, 9) * 28, fill: 'backwards', easing: 'cubic-bezier(.16,1,.3,1)' }); }); }); });
    if (!d || !d.showModal) return; var ok = $('[data-g-slika]', d);
    function prikazi(n, smer) {
      na = (n + vidljive.length) % vidljive.length; var b = vidljive[na], im = new Image(), t = $('img', b); im.alt = t.alt; im.src = b.dataset.v1; $('[data-g-opis]', d).textContent = t.alt; $('[data-g-broj]', d).textContent = na + 1 + ' / ' + vidljive.length; ok.style.setProperty('--r', b.dataset.r); var st = $$('img', ok); ok.append(im);
      if (mirno || !im.animate) st.forEach(function (x) { x.remove(); }); else { im.animate([{ opacity: 0, transform: smer ? 'translateX(' + smer * 60 + 'px)' : 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' }); st.forEach(function (x) { x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' }).onfinish = function () { x.remove(); }; }); }
      new Image().src = vidljive[(na + 1) % vidljive.length].dataset.v1;
    }
    k.addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (!b) return; ok.textContent = ''; d.showModal(); X.stop(true); prikazi(vidljive.indexOf(b), 0); });
    $('[data-g-pre]', d).addEventListener('click', function () { prikazi(na - 1, -1); }); $('[data-g-sle]', d).addEventListener('click', function () { prikazi(na + 1, 1); }); d.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') prikazi(na - 1, -1); if (e.key === 'ArrowRight') prikazi(na + 1, 1); });
    var x0 = null; ok.addEventListener('pointerdown', function (e) { x0 = e.clientX; }); ok.addEventListener('pointerup', function (e) { if (x0 === null) return; var r = e.clientX - x0; x0 = null; if (Math.abs(r) > 40) prikazi(na + (r < 0 ? 1 : -1), r < 0 ? 1 : -1); }); ok.addEventListener('pointercancel', function () { x0 = null; }); zatvaranje(d);
  })();
})();
