/* Tri bođoša, Maks: sadržaj, jezik i pismo, radno vreme, korpa, zahtev za sto i vođenje scena. Tekstovi po jeziku stižu iz strane (window.TB). */
(function () {
  var H = document.documentElement, D = window.SADRZAJ || {}, TB = window.TB, J = TB.jezik, sr = J === 'sr', Q = location.search;
  var L = null; // ujednačen skrol, staje dok je korpa otvorena
  var mirno = matchMedia('(prefers-reduced-motion: reduce)').matches; if (mirno) H.classList.add('mirno');
  function $(s, k) { return (k || document).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function pokusaj(f) { try { f(); } catch (e) { if (window.console) console.warn('Deo sadržaja nije učitan:', e.message); } }

  /* --- Radno vreme. Računa se po satu u Somboru, sa praznicima i radom posle ponoći. */
  var DANI = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'cetvrtak', 'petak', 'subota'];
  function sada() {
    var d = {}; new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Belgrade', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { d[x.type] = x.value; });
    return { datum: d.year + '-' + d.month + '-' + d.day, sat: +d.hour + d.minute / 60 };
  }
  function pomeri(datum, n) { var d = new Date(datum + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function dan(datum) { return new Date(datum + 'T12:00:00Z').getUTCDay(); }
  function praznik(datum) { return (Array.isArray(D.praznici) ? D.praznici : []).filter(function (p) { return p && p.datum === datum; })[0]; }
  function raspon(tekst) {
    var m = String(tekst || '').replace(/[–—]/g, '-').match(/^\s*(\d{1,2})(?:[:.](\d{2}))?\s*-\s*(\d{1,2})(?:[:.](\d{2}))?\s*$/); if (!m) return null;
    var a = +m[1] + (m[2] || 0) / 60, b = +m[3] + (m[4] || 0) / 60; if (a > 24 || b > 24) return null; return [a, b <= a ? b + 24 : b];
  }
  function sati(datum) { var p = praznik(datum); return raspon(p ? p.radi : (D.radnoVreme || {})[DANI[dan(datum)]]); }
  function hhmm(x) { x = x % 24; var m = Math.round((x % 1) * 60); return Math.floor(x) + ':' + (m < 10 ? '0' : '') + m; }
  function h(x) { return J === 'en' || x % 1 ? hhmm(x) : String(x % 24); }
  function odDo(r) { return h(r[0]) + '–' + (r[1] === 24 ? (J === 'en' ? '24:00' : 24) : h(r[1])) + TB.h; }
  function sklop(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }
  function stanje(t) {
    var juce = sati(pomeri(t.datum, -1)), danas = sati(t.datum), do_ = null;
    if (juce && t.sat + 24 < juce[1]) do_ = juce[1] - 24; else if (danas && t.sat >= danas[0] && t.sat < danas[1]) do_ = danas[1];
    if (do_ !== null) return [true, do_ % 24 === 0 ? TB.otvp : sklop(TB.otv, { h: h(do_) })];
    if (danas && t.sat < danas[0]) return [false, sklop(TB.danas, { h: h(danas[0]) })];
    for (var i = 1; i < 15; i++) { var d = pomeri(t.datum, i), s = sati(d); if (s) return [false, sklop(i === 1 ? TB.sutra : TB.drugi, { h: h(s[0]), d: i < 7 ? TB.kada[dan(d)] : +d.slice(8) + '. ' + +d.slice(5, 7) + '.' })]; }
    return [false, TB.neradimo];
  }
  function osvezi() {
    if (!D.radnoVreme) return; // bez podataka ostaje radno vreme upisano u stranici
    var t = sada(), s = stanje(t), tx = p(s[1]); H.classList.toggle('zatvoreno', !s[0]);
    $$('[data-radi]').forEach(function (e) { if (e.textContent !== tx) e.textContent = tx; });
    $$('[data-dan]').forEach(function (e) { e.classList.toggle('danas', e.dataset.dan === DANI[dan(t.datum)]); });
  }
  window.TBVreme = { stanje: stanje, sada: sada };

  /* --- Sadržaj iz data/sadrzaj.js */
  function broj(t) { return '+381' + String(t).replace(/\D/g, '').replace(/^0/, ''); }
  pokusaj(function () {
    if (D.telefon) { $$('a[href^="tel:"]').forEach(function (a) { a.href = 'tel:' + broj(D.telefon); }); $$('[data-tel]').forEach(function (a) { a.textContent = D.telefon; }); }
    if (D.viber) $$('a[href^="viber:"]').forEach(function (a) { a.href = 'viber://chat?number=' + encodeURIComponent(broj(D.viber)); });
  });
  pokusaj(function () {
    $$('[data-dan]').forEach(function (e) { var v = (D.radnoVreme || {})[e.dataset.dan], r = raspon(v); $('dd', e).textContent = r ? odDo(r) : TB.zatv; });
    var t = sada().datum, sl = (D.praznici || []).filter(function (x) { return x && x.datum >= t && x.datum <= pomeri(t, 21); }).sort(function (a, b) { return a.datum < b.datum ? -1 : 1; });
    if (sl.length) { var e = $('[data-izuzetak]'); e.hidden = false; e.textContent = sl.map(function (x) { var r = raspon(x.radi); return +x.datum.slice(8) + '.\u00a0' + +x.datum.slice(5, 7) + '. ' + (x.naziv ? (x[J] || x.naziv) + ', ' : '') + (r ? odDo(r) : TB.nr); }).join('; ') + '.'; }
  });
  /* Jela dobijaju redni broj po redosledu u meniju, isti u strani i u korpi. */
  function novac(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, '.') + '\u00a0RSD'; }
  function ime(j) { return !sr && Array.isArray(j[J]) && j[J][0] || j.naziv; }
  function opis(j) { return !sr && Array.isArray(j[J]) ? j[J][1] : j.opis; }
  var JELA = [];
  pokusaj(function () {
    if (!Array.isArray(D.meni) || !D.meni.length) return;
    var k = $('[data-meni]'), list = $('.bez', k), plus = $('.plus', k), rec = plus.getAttribute('aria-label').split(':')[0], nov = document.createDocumentFragment();
    D.meni.forEach(function (g) {
      if (!g || !Array.isArray(g.jela)) return; var s = document.createElement('section'), n = document.createElement('h3'), u = document.createElement('ul'); n.textContent = !sr && g[J] || g.grupa || ''; s.append(n, u);
      g.jela.forEach(function (j) {
        if (!j || !j.naziv) return; var li = document.createElement('li'), t = document.createElement('div'), r = document.createElement('div'), a = document.createElement('span'), c = document.createElement('span'), i = JELA.push(j) - 1;
        r.className = 'red'; c.className = 'cena'; a.textContent = ime(j).replace(/(\d) (?=(l|dl|cl)\b)/g, '$1\u00a0'); if (j.bezMesa && list) a.append('\u00a0', list.cloneNode(true));
        c.textContent = j.cena > 0 ? novac(j.cena) : TB.pitajte; r.append(a, c); t.append(r); li.append(t);
        if (opis(j)) { var o = document.createElement('p'); o.textContent = opis(j); t.append(o); }
        if (j.cena > 0 && !j.samoUSali) { var b = plus.cloneNode(true); b.dataset.dodaj = i; b.setAttribute('aria-label', rec + ': ' + ime(j)); li.append(b); } u.append(li);
      }); nov.append(s);
    });
    var zn = $('[data-znati]', k); if (nov.childNodes.length) { k.textContent = ''; k.append(nov); if (zn) k.append(zn); }
  });

  /* --- Pismo: ćirilica se dobija preslovljavanjem. Reči sa odvojenim n-j, l-j, d-ž upisati u IZUZECI. */
  var KLJUC = 'tri-bodosa:pismo', IZUZECI = { injekc: 'инјекц', 'nadživ': 'наджив', konjug: 'конјуг', RSD: 'РСД' }, SLOVA = {}, pismo = 'lat', cv = [], at = [], naslov = document.title;
  'a а b б c ц č ч ć ћ d д đ ђ e е f ф g г h х i и j ј k к l л m м n н o о p п r р s с š ш t т u у v в z з ž ж lj љ nj њ dž џ'.split(' ').forEach(function (x, i, n) { if (i % 2 === 0) { var c = n[i + 1]; SLOVA[x] = c; SLOVA[x[0].toUpperCase() + x.slice(1)] = SLOVA[x.toUpperCase()] = c.toUpperCase(); } });
  function cir(s) { s = s.replace(/(\d) h\b/g, '$1 č'); Object.keys(IZUZECI).forEach(function (k) { s = s.replace(new RegExp(k, 'g'), IZUZECI[k]); }); return s.replace(/lj|nj|dž|[a-zčćđšž]/gi, function (x) { return SLOVA[x] || x; }); }
  function p(s) { return pismo === 'cir' ? cir(s) : s; }
  if (sr) try { if (localStorage.getItem(KLJUC) === 'cir') pismo = 'cir'; } catch (e) {}
  var posle = []; // delovi koje iscrtava skripta, pa se posle promene pisma iscrtaju ponovo
  function primeni() {
    if (!sr) { osvezi(); return; }
    H.lang = pismo === 'cir' ? 'sr-Cyrl' : 'sr-Latn'; document.title = p(naslov);
    cv.forEach(function (c) { c[0].data = p(c[1]); }); at.forEach(function (a) { a[0].setAttribute(a[1], p(a[2])); });
    $('[data-kod]').textContent = pismo === 'cir' ? 'Ћир' : 'Lat'; $$('[data-pismo]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.pismo === pismo); });
    osvezi(); posle.forEach(function (f) { f(); }); H.classList.remove('ceka');
  }
  (function () {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) if (n.data.trim() && !n.parentElement.closest('script,[data-ostavi],[data-radi],[data-kod]')) cv.push([n, n.data]);
    $$('[aria-label],[title],[alt],[placeholder]').forEach(function (e) { ['aria-label', 'title', 'alt', 'placeholder'].forEach(function (a) { if (e.getAttribute(a)) at.push([e, a, e.getAttribute(a)]); }); }); primeni();
  })();
  var jez = $('.jez'); $$('[data-pismo]').forEach(function (b) { b.addEventListener('click', function () { pismo = b.dataset.pismo; try { localStorage.setItem(KLJUC, pismo); } catch (e) {} primeni(); jez.open = false; }); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.jez')) jez.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && jez.open) { jez.open = false; $('summary', jez).focus(); } });
  setInterval(osvezi, 30000); document.addEventListener('visibilitychange', function () { if (!document.hidden) osvezi(); });

  /* --- Mapa tek na klik */
  $('[data-mapa-d]').addEventListener('click', function () {
    var f = document.createElement('iframe'); f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(D.mapa || 'Sombor') + '&output=embed'; f.title = p(TB.mapa); f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; var k = $('[data-mapa]'); k.append(f); k.classList.add('otvorena');
  });

  /* --- Poruke: sastavi tekst na srpskom, otvori Viber ili mejl i pokaži ga za kopiranje. Ništa se ne potvrđuje samo. */
  function posalji(tekst, kako, tema, sp) {
    $('pre', sp).textContent = tekst; sp.hidden = false; sp.focus({ preventScroll: true }); sp.scrollIntoView({ block: 'nearest', behavior: mirno ? 'auto' : 'smooth' });
    var a = document.createElement('a'), v = broj(D.viber || '060 000 0333');
    a.href = kako === 'mejl' ? 'mailto:' + (D.mejl || 'sto@tribodosa.rs') + '?subject=' + encodeURIComponent(tema) + '&body=' + encodeURIComponent(tekst.replace(/\n/g, '\r\n')) : 'viber://chat?number=' + encodeURIComponent(v) + '&draft=' + encodeURIComponent(tekst);
    a.click();
  }
  $$('[data-kopiraj]').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = $('span', b), staro = s.textContent, t = $('pre', b.parentNode);
      function ok() { if (s.textContent !== staro) return; s.textContent = p(TB.kop); setTimeout(function () { s.textContent = staro; }, 1800); }
      function rucno() { var r = document.createRange(), q = getSelection(); r.selectNodeContents(t); q.removeAllRanges(); q.addRange(r); try { if (document.execCommand('copy')) ok(); } catch (x) {} }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t.textContent).then(ok, rucno); else rucno();
    });
  });
  function greska(polje, id, tekst) {
    var m = $('#' + id); m.dataset.t = tekst || ''; m.hidden = !tekst; m.textContent = p(tekst || '');
    if (polje) { if (tekst) { polje.setAttribute('aria-invalid', 'true'); polje.setAttribute('aria-describedby', id); } else { polje.removeAttribute('aria-invalid'); polje.removeAttribute('aria-describedby'); } }
    return !tekst;
  }
  function imeTel(f, k) { var e = f.elements; return [[e.ime, greska(e.ime, k + '-ime', e.ime.value.trim() ? '' : TB.gIme)], [e.tel, greska(e.tel, k + '-tel', e.tel.value.replace(/\D/g, '').length < 8 ? TB.gTel : '')]]; }
  function proveraUzivo(f) { f.addEventListener('input', function (e) { var g = e.target.getAttribute && e.target.getAttribute('aria-describedby'); if (g) greska(e.target, g, ''); }); }
  function prvaGreska(l) { var x = l.filter(function (r) { return !r[1]; })[0]; if (x) { x[0].focus({ preventScroll: true }); x[0].scrollIntoView({ block: 'center', behavior: mirno ? 'auto' : 'smooth' }); } return !!x; }
  function gost(e) { return '\nIme: ' + e.ime.value.trim() + '\nTelefon: ' + e.tel.value.trim() + (e.napomena.value.trim() ? '\nNapomena: ' + e.napomena.value.trim() : '') + (sr ? '' : '\nJezik gosta: ' + (J === 'en' ? 'engleski' : 'mađarski')); }
  posle.push(function () { $$('.greska').forEach(function (g) { if (g.dataset.t) g.textContent = p(g.dataset.t); }); });
  $$('[data-osoba]').forEach(function (b) { b.dataset.r = b.dataset.r || b.getAttribute('aria-label'); });

  /* --- Korpa. Pamti se samo dok je kartica otvorena, da preživi promenu jezika. */
  pokusaj(function () {
    var dlg = $('[data-korpa]'), f = $('[data-por]'), e = f.elements, K = {}, obE = $('[data-obavest]'), obT = 0, KK = 'tri-bodosa:korpa';
    if (!JELA.length || !dlg.showModal) { $$('[data-dodaj]').forEach(function (b) { b.hidden = true; }); return; }
    try { var u = JSON.parse(sessionStorage.getItem(KK) || '{}'); JELA.forEach(function (j, i) { if (u[j.naziv] > 0 && j.cena > 0 && !j.samoUSali) K[i] = Math.min(20, Math.floor(u[j.naziv])); }); } catch (x) {}
    function kljucevi() { return Object.keys(K).map(Number).sort(function (a, b) { return a - b; }); }
    function suma() { return kljucevi().reduce(function (s, i) { return s + K[i] * JELA[i].cena; }, 0); }
    function dugme(kol, i, rec) { var iz = $('[data-osoba="' + kol + '"]'), b = document.createElement('button'); b.type = 'button'; b.dataset.kol = kol; b.dataset.i = i; b.append($('svg', iz).cloneNode(true)); b.setAttribute('aria-label', p(iz.dataset.r + ': ' + rec)); return b; }
    function osveziKorpu() {
      var k = kljucevi(), n = k.reduce(function (s, i) { return s + K[i]; }, 0), l = $('[data-lista]'); l.textContent = '';
      k.forEach(function (i) {
        var li = document.createElement('li'), a = document.createElement('span'), c = document.createElement('span'), q = document.createElement('div'), o = document.createElement('output');
        a.textContent = p(ime(JELA[i])); c.className = 'cena'; c.textContent = p(novac(JELA[i].cena * K[i])); q.className = 'brojac mali'; o.textContent = K[i]; q.append(dugme(-1, i, ime(JELA[i])), o, dugme(1, i, ime(JELA[i]))); li.append(a, c, q); l.append(li);
      });
      $$('[data-suma]').forEach(function (x) { x.textContent = p(novac(suma())); }); $$('[data-komada]').forEach(function (x) { x.textContent = n; });
      $('[data-prazna]').hidden = n > 0; f.hidden = !n; $$('[data-korpa-otvori]').forEach(function (b) { b.hidden = !n; }); H.classList.toggle('ima-korpu', n > 0);
      $$('[data-dodaj]').forEach(function (b) { var kom = K[b.dataset.dodaj]; b.classList.toggle('ima', !!kom); b.dataset.kom = kom || ''; });
      $('[data-spremno]', f).hidden = true;
      try { var z = {}; k.forEach(function (i) { z[JELA[i].naziv] = K[i]; }); sessionStorage.setItem(KK, JSON.stringify(z)); } catch (x) {}
    }
    function termini() {
      var t = sada(), d = sati(t.datum), s = e.kad, staro = s.value; while (s.options.length > 1) s.remove(1);
      if (d) for (var x = Math.ceil(Math.max(d[0] + 1, t.sat + 1) * 2) / 2; x <= d[1] - .5; x += .5) { var o = document.createElement('option'); o.value = 'Danas u ' + hhmm(x); o.textContent = p(TB.danasr + ' ' + TB.u + ' ' + hhmm(x)); s.append(o); }
      s.value = staro; if (s.selectedIndex < 0) s.selectedIndex = 0; var z = $('[data-zaj]'); z.hidden = stanje(t)[0]; z.textContent = p(TB.zaj);
    }
    document.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-dodaj]'); if (!b || !JELA[b.dataset.dodaj]) return; var i = b.dataset.dodaj; K[i] = Math.min(20, (K[i] || 0) + 1); osveziKorpu();
      obE.textContent = p(TB.dodato + ': ' + ime(JELA[i])); obE.classList.add('tu'); clearTimeout(obT); obT = setTimeout(function () { obE.classList.remove('tu'); }, 1900);
    });
    $('[data-lista]').addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-kol]'); if (!b) return; var i = +b.dataset.i, kol = b.dataset.kol; K[i] = Math.min(20, K[i] + +kol); if (K[i] < 1) delete K[i]; osveziKorpu();
      ($('[data-kol="' + kol + '"][data-i="' + i + '"]', dlg) || $('[data-kol]', dlg) || $('[data-zatvori]')).focus();
    });
    $$('[data-korpa-otvori]').forEach(function (b) { b.addEventListener('click', function () { termini(); dlg.showModal(); if (L) L.stop(); H.classList.add('zakljucan'); }); });
    dlg.addEventListener('close', function () { if (L) L.start(); H.classList.remove('zakljucan'); });
    dlg.addEventListener('click', function (ev) { if (ev.target === dlg) dlg.close(); }); $('[data-zatvori]').addEventListener('click', function () { dlg.close(); });
    $$('[name=kako]', f).forEach(function (r) { r.addEventListener('change', function () { $('[data-adresa]').hidden = e.kako.value !== 'Dostava'; }); });
    proveraUzivo(f);
    f.addEventListener('submit', function (ev) {
      ev.preventDefault(); var sp = $('[data-spremno]', f), dost = e.kako.value === 'Dostava', l = [];
      if (dost) l.push([e.adresa, greska(e.adresa, 'p-adresa', e.adresa.value.trim().length < 4 ? TB.gAdr : '')]); l = l.concat(imeTel(f, 'p')); if (prvaGreska(l)) { sp.hidden = true; return; }
      var tx = 'Dobar dan, želim da poručim:\n' + kljucevi().map(function (i) { return K[i] + ' x ' + JELA[i].naziv + ', ' + novac(K[i] * JELA[i].cena); }).join('\n') + '\nUkupno: ' + novac(suma()) + '\n' + (dost ? 'Dostava: ' + e.adresa.value.trim() : 'Dolazim po hranu') + '\nKada: ' + e.kad.value + gost(e);
      posalji(tx.replace(/\u00a0/g, ' '), ev.submitter && ev.submitter.value, 'Porudžbina, ' + e.ime.value.trim(), sp);
    });
    posle.push(function () { osveziKorpu(); termini(); }); osveziKorpu();
  });

  /* --- Zahtev za sto: samo dani i termini u kojima se stvarno radi */
  pokusaj(function () {
    var f = $('[data-rez]'), e = f.elements, R = D.rezervacije || {}, max = R.najviseGostiju || 40, unapred = Math.min(60, R.danaUnapred || 21), kraj = R.krajPre || 1.5, dE = $('[data-dani]'), vE = $('[data-vremena]'), ode = 2, dat = '', vr = '';
    function slobodni(d) { var s = sati(d), t = sada(), l = []; if (s) for (var x = s[0]; x <= s[1] - kraj; x += .5) if (d !== t.datum || x > t.sat + .5) l.push(x); return l; }
    function radio(n, v, ck, dis) { var l = document.createElement('label'), i = document.createElement('input'); i.type = 'radio'; i.name = n; i.value = v; i.checked = ck; i.disabled = dis; l.append(i); return l; }
    function dani() {
      var t = sada().datum, y = dE.scrollLeft; dE.textContent = '';
      for (var n = 0; n < unapred; n++) {
        var d = pomeri(t, n), ima = slobodni(d).length > 0; if (!dat && ima) dat = d; var l = radio('datum', d, d === dat, !ima), s = document.createElement('span'), a = document.createElement('small'), b = document.createElement('b'), c = document.createElement('small');
        l.className = 'dan-p'; a.textContent = p(n ? TB.kd[dan(d)] : TB.danasr); b.textContent = +d.slice(8); c.textContent = p(ima ? TB.mes[d.slice(5, 7) - 1] : TB.nr); s.append(a, b, c); l.append(s); dE.append(l);
      }
      dE.scrollLeft = y;
    }
    function vremena() {
      var l = slobodni(dat); if (l.map(hhmm).indexOf(vr) < 0) vr = ''; vE.textContent = '';
      [[0, 12], [12, 17], [17, 30]].forEach(function (g, i) {
        var x = l.filter(function (v) { return v >= g[0] && v < g[1]; }); if (!x.length) return; var r = document.createElement('div'), n = document.createElement('p'), q = document.createElement('div'); r.className = 'deo'; n.textContent = p(TB.deo[i]); q.className = 'pilule';
        x.forEach(function (v) { var o = radio('vreme', hhmm(v), hhmm(v) === vr, false), s = document.createElement('span'); o.className = 'pil'; s.textContent = hhmm(v); o.append(s); q.append(o); }); r.append(n, q); vE.append(r);
      });
    }
    function osoba(n) { return TB.osobe.split('|')[n % 10 === 1 && n % 100 !== 11 ? 0 : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? 1 : 2].replace('{n}', n); }
    function sazetak() {
      $('[data-broj-osoba]').textContent = ode; $('[data-veliko]').hidden = ode <= 8; $('[data-osoba="-1"]').disabled = ode <= 1; $('[data-osoba="1"]').disabled = ode >= max;
      var m = dat && TB.mes[dat.slice(5, 7) - 1], n = dat && +dat.slice(8), d = dat && TB.dan[dan(dat)] + ', ' + (J === 'hu' ? m + ' ' + n + '.' : J === 'en' ? n + ' ' + m : n + '. ' + m);
      $('[data-sazetak]').textContent = p([d ? d.charAt(0).toUpperCase() + d.slice(1) + (vr ? ' ' + TB.u + ' ' + vr : '') : '', osoba(ode)].filter(Boolean).join(', '));
    }
    f.addEventListener('change', function (ev) { if (ev.target.name === 'datum') { dat = ev.target.value; vremena(); } if (ev.target.name === 'vreme') { vr = ev.target.value; greska(null, 'r-vreme', ''); } sazetak(); });
    $$('[data-osoba]').forEach(function (b) { b.addEventListener('click', function () { ode = Math.max(1, Math.min(max, ode + +b.dataset.osoba)); sazetak(); }); });
    proveraUzivo(f);
    f.addEventListener('submit', function (ev) {
      ev.preventDefault(); var sp = $('[data-spremno]', f), l = [[$('input', vE) || $('input:checked', dE), greska(null, 'r-vreme', vr ? '' : TB.gVreme)]].concat(imeTel(f, 'r')); if (prvaGreska(l)) { sp.hidden = true; return; }
      var DS = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'], x = dat.split('-');
      posalji('Dobar dan, želim sto.\nKada: ' + DS[dan(dat)] + ' ' + +x[2] + '. ' + +x[1] + '. ' + x[0] + '. u ' + vr + '\nBroj osoba: ' + ode + '\nMesto: ' + e.mesto.value + '\nPovod: ' + e.povod.value + gost(e), ev.submitter && ev.submitter.value, 'Zahtev za sto, ' + e.ime.value.trim(), sp);
    });
    function sve() { dani(); vremena(); sazetak(); } posle.push(sve); sve();
  });

  /* --- Naslovna scena: prave fotografije, a skrol vodi kameru, oštrinu i svetlo */
  var ulaz = $('[data-ulaz]'), bina = $('.scena'), platno = $('[data-platno]'), nas = $('[data-naslov]'), kor = $$('[data-korak]'), tacke = $$('[data-tacka]'), slike = $$('picture', $('[data-slike]')), snimak = $('[data-snimak]');
  var st = { p: 0 }, S = null, vidi = true, W = 0, V = 0, mis = [0, 0], m2 = [0, 0], usko = false;
  function o01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function gl_(x) { x = o01(x); return x * x * (3 - 2 * x); }
  function prozor(P, a, b, c, d) { return Math.min(o01((P - a) / (b - a)), o01((d - P) / (d - c))); }
  /* Za svaku fotografiju: odnos stranica, žiža na slici, gde žiža stoji na ekranu i koliko je slika široka.
     siroko: širina prema najmanjoj koja prekriva ekran; usko: širina prema širini ekrana. */
  var KADAR = [
    { ime: 'corba', o: 1.5, z: [.425, .44], s: [.69, .55, .92], u: [.5, .66, 1.62], d: .62, od: [.05, .19], do_: [.35, .47] },
    { ime: 'biftek-blizu', o: 1.5, z: [.60, .56], s: [.70, .57, 1.06], u: [.52, .67, 2.05], d: .74, od: [.36, .49], do_: [.64, .76] },
    { ime: 'krempita', o: 2 / 3, z: [.50, .70], s: [.72, .66, 0], u: [.5, .66, 1.2], d: .42, od: [.65, .78], do_: [2, 3] }
  ];
  var KORACI = [[.18, .23, .34, .38], [.47, .52, .63, .67], [.77, .82, 2, 3]];
  function okvir(k) {
    var w; if (usko) w = Math.max(W * k.u[2], k.o > 1 ? V * k.o * .62 : 0); else w = k.o > 1 ? Math.max(W, V * k.o) * k.s[2] : V * 1.42 * k.o;
    var h = w / k.o, m = usko ? k.u : k.s; return [m[0] * W - k.z[0] * w, m[1] * V - k.z[1] * h, w, h];
  }
  function mera() {
    W = bina.clientWidth; V = bina.clientHeight; usko = matchMedia('(max-width:820px),(max-aspect-ratio:9/10)').matches;
    KADAR.forEach(function (k, i) { var r = k.r = okvir(k), e = slike[i].style; e.left = r[0] + 'px'; e.top = r[1] + 'px'; e.width = r[2] + 'px'; e.height = r[3] + 'px'; });
    if (S) S.velicina(W, V, Math.min(devicePixelRatio || 1, usko ? 2 : 1.5));
  }
  function vidljivost(e, v, y) { e.style.opacity = v; e.style.visibility = v > .01 ? 'visible' : 'hidden'; if (y !== undefined) e.style.setProperty('--y', y + 'px'); }
  function tekst(P) {
    if (mirno) return; var n = 1 - gl_((P - .02) / .08); vidljivost(nas, n, (n - 1) * 70);
    var z = 1 - gl_((P - .05) / .13); vidljivost(snimak, z); snimak.style.transform = 'scale(' + (1 + .14 * o01(P / .18)) + ')'; pustiVideo();
    kor.forEach(function (e, i) { var k = KORACI[i], v = gl_(prozor(P, k[0], k[1], k[2], k[3])); vidljivost(e, v, (P < k[1] ? 1 - v : v - 1) * 60); });
    tacke.forEach(function (e, i) { e.style.setProperty('--puno', o01((P - KORACI[i][0]) / (i < 2 ? KORACI[i + 1][0] - KORACI[i][0] : .18)).toFixed(3)); }); tacke[0].parentNode.style.opacity = gl_((P - .15) / .06);
  }
  function slika(P) { KADAR.forEach(function (k, i) { var v = gl_((P - k.od[0]) / (k.od[1] - k.od[0])) * (1 - gl_((P - k.do_[0]) / (k.do_[1] - k.do_[0]))), e = slike[i]; e.style.opacity = v; e.style.transform = 'scale(' + (1 + .08 * o01((P - k.od[0]) / .35)) + ')'; if (P > .01) { var im = $('img', e); if (im.loading === 'lazy') im.loading = 'eager'; } }); }
  /* snimak u zaglavlju: manji fajl za telefon, bez snimka kad gost štedi internet ili ne želi kretanje */
  var vid = $('video', snimak), stedi = navigator.connection && navigator.connection.saveData, ide = false;
  function pustiVideo() {
    var treba = !mirno && !stedi && vidi && !document.hidden && st.p < .18; if (treba === ide) return; ide = treba;
    if (!treba) return vid.pause();
    if (!vid.src) { vid.src = 'assets/video/zar' + (usko ? '-m' : '') + '.mp4'; vid.addEventListener('playing', function () { snimak.classList.add('ide'); }, { once: true }); }
    var q = vid.play(); if (q) q.catch(function () {});
  }
  mera(); if (!mirno) slika(0); tekst(0);

  /* --- Jedan dan pod bođošima: ista sala od 9 do 21 h. Skrol pomera sat, svetlo i pogled. */
  var danE = $('[data-danu]'), bina2 = $('.bina'), platno2 = $('[data-platno2]'), dS = $('.s-dan'), vS = $('.s-vece'), doba = $$('[data-doba]'), satE = $('[data-sat]'), sd = { p: 0 }, S2 = null, vidi2 = false, W2 = 0, V2 = 0;
  /* sat, svetlo u sali, svetlo kroz prozore, lampe, sijalice, zalazak */
  var SVETLO = [[9, [.84, .94, 1.05], [.98, 1, 1.05], 0, 0, .05], [13, [1.08, 1.04, .98], [1.08, 1.08, 1.06], 0, 0, 0], [17.8, [1.02, .82, .60], [1.18, .74, .40], .35, 0, 1], [19.2, [.50, .45, .44], [.42, .36, .50], .72, .30, .45], [20, [.33, .33, .37], [.14, .21, .37], 1.1, .75, .05], [21, [.27, .28, .27], [.024, .05, .072], 1.45, 1.1, 0]];
  /* deo skrola i sat: kratko se zadrži na svakom dobu dana */
  var TOK = [[0, 9], [.20, 9.4], [.38, 13], [.54, 13.6], [.76, 20], [.9, 21], [1, 21]], KORACI2 = [[-1, -.5, .22, .28], [.33, .39, .53, .59], [.70, .77, 2, 3]];
  function izmedju(T, x) {
    var i = 1; while (i < T.length - 1 && x > T[i][0]) i++; var a = T[i - 1], b = T[i], k = o01((x - a[0]) / (b[0] - a[0]));
    return a.map(function (v, n) { return Array.isArray(v) ? v.map(function (q, m) { return q + (b[n][m] - q) * k; }) : v + (b[n] - v) * k; });
  }
  function okvir2(P) { /* kreće od postavljenog stola, završava pod velikom krošnjom */
    var e = gl_(P), z = usko ? 1.02 : 1.22 - .18 * e, w = Math.max(W2, V2 * 1.5) * z, v = w / 1.5, x = (usko ? .24 + .33 * e : .40 + .10 * e) * w - W2 / 2, y = (usko ? .5 : .60 - .13 * e) * v - V2 / 2;
    x = Math.max(w * .012, Math.min(w * .988 - W2, x)); y = Math.max(0, Math.min(v - V2, y)); return [-x, -y, w, v];
  }
  function mera2() { W2 = bina2.clientWidth; V2 = bina2.clientHeight; if (S2) S2.velicina(W2, V2, Math.min(devicePixelRatio || 1, usko ? 2 : 1.5)); }
  function tekst2() {
    var P = sd.p, s = izmedju(TOK, P)[1], m = Math.floor(s * 12 + .01) * 5, t = (m < 600 ? '0' : '') + Math.floor(m / 60) + ':' + (m % 60 < 10 ? '0' : '') + m % 60; if (satE.textContent !== t) satE.textContent = t;
    doba.forEach(function (e, i) { var k = KORACI2[i], v = gl_(prozor(P, k[0], k[1], k[2], k[3])); vidljivost(e, v, (P < k[1] ? 1 - v : v - 1) * 46); }); return s;
  }
  function dan2() {
    if (mirno) return; var s = tekst2(), r = okvir2(sd.p); [dS, vS].forEach(function (e) { e.style.left = r[0] + 'px'; e.style.top = r[1] + 'px'; e.style.width = r[2] + 'px'; e.style.height = r[3] + 'px'; });
    vS.style.opacity = gl_((s - 15.5) / 4.8);
  }
  mera2(); dan2();

  /* točkić miša je blago ujednačen; na telefonu ostaje prirodan skrol */
  if (!mirno && window.gsap) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis && matchMedia('(pointer:fine)').matches) { L = new Lenis({ lerp: .095, anchors: { offset: -90 } }); L.on('scroll', ScrollTrigger.update); gsap.ticker.add(function (t) { L.raf(t * 1000); }); gsap.ticker.lagSmoothing(0); }
    gsap.to(st, { p: 1, ease: 'none', scrollTrigger: { trigger: ulaz, start: 'top top', end: 'bottom bottom', scrub: .5 }, onUpdate: function () { if (!S) { slika(st.p); tekst(st.p); } } });
    $$('[data-otkrij]').forEach(function (e) { gsap.fromTo(e, { '--otk': 0 }, { '--otk': 1, ease: 'power2.out', scrollTrigger: { trigger: e, start: 'top 88%', end: 'top 45%', scrub: .5 } }); });
    gsap.to(sd, { p: 1, ease: 'none', scrollTrigger: { trigger: danE, start: 'top top', end: 'bottom bottom', scrub: .5 }, onUpdate: function () { if (!S2) dan2(); } });
  }
  addEventListener('resize', function () { mera(); mera2(); if (!S) slika(st.p); if (!S2) dan2(); });
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (z) { vidi = z[z.length - 1].isIntersecting; pustiVideo(); if (vidi) vrti(); }).observe(ulaz);
    new IntersectionObserver(function (z) { vidi2 = z[z.length - 1].isIntersecting; if (vidi2) { $$('img', bina2).forEach(function (i) { i.loading = 'eager'; }); pokreni2(); vrti2(); } }, { rootMargin: '60% 0px' }).observe(danE);
  }
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') mis = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });
  document.addEventListener('visibilitychange', function () { pustiVideo(); if (!document.hidden) { vrti(); vrti2(); } });

  /* Efekat dubine stiže posle svega. Slab uređaj ili uređaj bez grafike ostaje na običnim fotografijama. */
  function moze() {
    if (/[?&]efekat=0/.test(Q) || mirno) return false; if (/[?&]efekat=1/.test(Q)) return true;
    if (navigator.deviceMemory && navigator.deviceMemory < 2) return false; if (navigator.connection && navigator.connection.saveData) return false;
    try { var c = document.createElement('canvas').getContext('webgl2'); if (!c) return false; var i = c.getExtension('WEBGL_debug_renderer_info'), n = i ? c.getParameter(i.UNMASKED_RENDERER_WEBGL) : ''; var x = c.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return !/swiftshader|llvmpipe|basic render|software/i.test(n); } catch (e) { return false; }
  }
  function ucitaj(u) { return new Promise(function (ok, ne) { var s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = ne; document.head.append(s); }); }
  var vrtnja = 0, prosli = 0, mere = [], spreman = false;
  var slab = false, skr = null;
  function skripta() { return skr = skr || ucitaj('assets/js/dubina.js').then(function () { return location.protocol === 'file:' ? ucitaj('assets/js/slike-lokalno.js') : 0; }); }
  function odustani() { if (!S) return; slab = true; H.classList.remove('zivo'); var x = S; S = null; slika(st.p); tekst(st.p); setTimeout(function () { try { x.ugasi(); } catch (e) {} }, 700); }
  function prizori(P, s) {
    return KADAR.map(function (k, i) {
      var a = o01((P - k.od[0]) / (k.od[1] - k.od[0])), b = o01((P - k.do_[0]) / (k.do_[1] - k.do_[0])); if (a <= 0 || b >= 1) return null;
      var pre = 1 - gl_(a), sred = o01((P - k.od[0]) / .34);
      return { i: i, okvir: k.r, zize: k.z, pomak: [m2[0] * .010 + Math.sin(s * .32) * .0035, m2[1] * .007 + Math.sin(s * .23) * .002], prilaz: -.10 * pre + .05 * sred + .55 * b * b, zum: 1 + .05 * sred + .22 * b * b,
        ostrina: k.d - pre * .55 + b * .45, otvor: .004 + .055 * pre + .075 * gl_(b), ulaz: a, izlaz: b, para: i === 0 ? 1 : 0, secer: i === 2 ? 1 : 0 };
    }).filter(Boolean);
  }
  var pocetak = 0;
  function crtaj(t) { if (!pocetak) pocetak = t; m2[0] += (mis[0] - m2[0]) * .06; m2[1] += (mis[1] - m2[1]) * .06; S.crtaj(prizori(st.p, (t - pocetak) / 1000), [-.25 + m2[0] * .55, -.35 + m2[1] * .4], t - pocetak); tekst(st.p); }
  function kadar(t) {
    vrtnja = 0; if (!S || !vidi || document.hidden) { prosli = 0; return; }
    if (prosli && spreman) { mere.push(t - prosli); if (mere.length === 70) { var m = mere.slice(20).sort(function (a, b) { return a - b; })[25]; mere = []; if (m > 48 && !/[?&]efekat=1/.test(Q)) return odustani(); } } prosli = t;
    crtaj(t); vrti();
  }
  function vrti() { if (!vrtnja && S) vrtnja = requestAnimationFrame(kadar); }
  function pokreni() {
    if (!moze()) return; var put = function (n, s) { return window.SLIKE_LOKALNO ? SLIKE_LOKALNO[n + s] : 'assets/img/' + n + (s || (usko ? '-m' : '')) + '.webp'; };
    var izv = function () { return KADAR.map(function (k) { return [put(k.ime, ''), put(k.ime, '-dubina')]; }); };
    skripta().then(function () { return TBDubina.napravi(platno, izv()); })
      .then(function (x) { S = x; mera(); window.TBS = { S: x, st: st }; crtaj(performance.now()); requestAnimationFrame(function () { H.classList.add('zivo'); setTimeout(function () { spreman = true; }, 1200); vrti(); }); })
      .catch(function (e) { S = null; console.warn('Efekat dubine nije pokrenut, ostaju fotografije.', e && e.message); });
    platno.addEventListener('webglcontextlost', function (e) { e.preventDefault(); H.classList.remove('zivo'); window.TBX = S; S = null; slika(st.p); });
    platno.addEventListener('webglcontextrestored', function () { if (!window.TBX) return; try { S = window.TBX; S.obnovi(); mera(); H.classList.add('zivo'); vrti(); } catch (e) { S = null; H.classList.remove('zivo'); } });
  }
  var pokrenut2 = false, vrt2 = 0, pro2 = 0, mere2 = [], m3 = [0, 0], cuva2 = null;
  function kadar2(t) {
    vrt2 = 0; if (!S2 || !vidi2 || document.hidden) { pro2 = 0; return; }
    if (pro2) { mere2.push(t - pro2); if (mere2.length === 70) { var m = mere2.slice(20).sort(function (a, b) { return a - b; })[25], x = S2; mere2 = []; if (m > 48 && !/[?&]efekat=1/.test(Q)) { S2 = null; danE.classList.remove('zivo'); dan2(); setTimeout(x.ugasi, 700); return; } } } pro2 = t;
    var l = izmedju(SVETLO, tekst2()), P = sd.p; m3[0] += (mis[0] - m3[0]) * .05; m3[1] += (mis[1] - m3[1]) * .05;
    S2.crtaj(okvir2(P), [(P - .5) * (usko ? -.018 : -.022) + m3[0] * .008 + Math.sin(t / 3100) * .0016, m3[1] * .005 + Math.sin(t / 4300) * .001], { A: l[1], N: l[2], G: l[3], S: l[4], zlat: l[5] }, t); vrti2();
  }
  function vrti2() { if (!vrt2 && S2) vrt2 = requestAnimationFrame(kadar2); }
  function pokreni2() {
    if (pokrenut2 || slab || !moze()) return; pokrenut2 = true;
    skripta().then(function () { return TBDubina.sala(platno2, ['sala', 'sala-dubina', 'sala-maska'].map(function (n) { return window.SLIKE_LOKALNO ? SLIKE_LOKALNO[n] : 'assets/img/' + n + (usko && n !== 'sala-dubina' ? '-m' : '') + '.webp'; })); })
      .then(function (x) { S2 = x; window.TBS2 = { st: sd }; mera2(); vrti2(); requestAnimationFrame(function () { danE.classList.add('zivo'); }); })
      .catch(function (e) { console.warn('Svetlo u sali nije pokrenuto, ostaju fotografije.', e && e.message); });
    platno2.addEventListener('webglcontextlost', function (e) { e.preventDefault(); danE.classList.remove('zivo'); if (S2) cuva2 = S2; S2 = null; dan2(); });
    platno2.addEventListener('webglcontextrestored', function () { if (!cuva2) return; try { cuva2.obnovi(); S2 = cuva2; mera2(); danE.classList.add('zivo'); vrti2(); } catch (e) { S2 = null; } });
  }
  if (document.readyState === 'complete') setTimeout(pokreni, 60); else addEventListener('load', function () { setTimeout(pokreni, 60); });
})();
