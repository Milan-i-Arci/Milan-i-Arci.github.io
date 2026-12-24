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
    $$('[data-radi]').forEach(function (e) { 
      var u = tx, z; if (e.textContent !== u && e.dataset.kratko !== u) { e.textContent = u; delete e.dataset.kratko; }
      if (!e.dataset.kratko && e.closest('.vrh') && e.scrollWidth > e.clientWidth && (z = u.indexOf(', ')) > 0) { e.dataset.kratko = u; e.textContent = u.charAt(z + 2).toUpperCase() + u.slice(z + 3); } // na uskom telefonu bez reči „Zatvoreno“
    });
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
    if (sl.length) { var e = $('[data-izuzetak]'); e.hidden = false; e.textContent = sl.map(function (x) { var r = raspon(x.radi); var d = +x.datum.slice(8), m = +x.datum.slice(5, 7); return (J === 'en' ? d + '\u00a0' + TB.mes[m - 1] : J === 'hu' ? TB.mes[m - 1] + '\u00a0' + d + '.' : d + '.\u00a0' + m + '.') + ' ' + (x.naziv ? (x[J] || x.naziv) + ', ' : '') + (r ? odDo(r) : TB.nr); }).join('; ') + '.'; }
  });
  /* Jela dobijaju redni broj po redosledu u meniju, isti u strani i u korpi. */
  function novac(x, srpski) { return String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, srpski || sr ? '.' : J === 'en' ? ',' : '\u00a0') + '\u00a0RSD'; }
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
        r.className = 'red'; c.className = 'cena'; a.textContent = ime(j).replace(/(\d) (?=(l|dl|cl)\b)/g, '$1\u00a0'); if (j.bezMesa && list) { var w = a.textContent.match(/^(.*?)(\S+)$/), z = document.createElement('span'); if (w) { z.className = 'uz'; a.textContent = w[1]; z.append(w[2], '\u00a0', list.cloneNode(true)); a.append(z); } }
        c.textContent = j.cena > 0 ? novac(j.cena) : TB.pitajte; r.append(a, c); t.append(r); if (/^[a-z]+$/.test(j.slika || '')) { li.dataset.sl = j.slika; var im = document.createElement('img'); im.className = 'sl'; im.alt = ''; im.loading = 'lazy'; im.width = im.height = 88; im.src = 'assets/img/jelo-' + j.slika + '-s.webp'; li.append(im); } li.append(t);
        if (opis(j)) { var o = document.createElement('p'); o.textContent = opis(j); t.append(o); }
        if (j.cena > 0 && !j.samoUSali) { var b = plus.cloneNode(true); b.dataset.dodaj = i; b.setAttribute('aria-label', rec + ': ' + ime(j)); li.append(b); } u.append(li);
      }); nov.append(s);
    });
    var zn = $('[data-znati]', k); if (nov.childNodes.length) { k.textContent = ''; k.append(nov); if (zn) k.append(zn); }
  });

  /* --- Pismo: ćirilica se dobija preslovljavanjem. Reči sa odvojenim n-j, l-j, d-ž upisati u IZUZECI. */
  var KLJUC = 'tri-bodosa:pismo', IZUZECI = { injekc: 'инјекц', 'nadživ': 'наджив', konjug: 'конјуг', RSD: 'РСД', Pexels: 'Пекселс', 'Wikimedia Commons': 'Викимедијина остава' }, SLOVA = {}, pismo = 'lat', cv = [], at = [], naslov = document.title;
  'a а b б c ц č ч ć ћ d д đ ђ e е f ф g г h х i и j ј k к l л m м n н o о p п r р s с š ш t т u у v в z з ž ж lj љ nj њ dž џ'.split(' ').forEach(function (x, i, n) { if (i % 2 === 0) { var c = n[i + 1]; SLOVA[x] = c; SLOVA[x[0].toUpperCase() + x.slice(1)] = SLOVA[x.toUpperCase()] = c.toUpperCase(); } });
  function cir(s) { s = s.replace(/(\d) h\b/g, '$1 č'); Object.keys(IZUZECI).forEach(function (k) { s = s.replace(new RegExp(k, 'g'), IZUZECI[k]); }); return s.replace(/lj|nj|dž|[a-zčćđšž]/gi, function (x) { return SLOVA[x] || x; }); }
  function p(s) { return pismo === 'cir' ? cir(s) : s; }
  if (sr) try { if (localStorage.getItem(KLJUC) === 'cir') pismo = 'cir'; } catch (e) {}
  var posle = []; // delovi koje iscrtava skripta, pa se posle promene pisma iscrtaju ponovo
  function primeni() {
    if (!sr) { osvezi(); return; }
    H.lang = pismo === 'cir' ? 'sr-Cyrl' : 'sr-Latn'; $$('[data-priv]').forEach(function (a) { a.setAttribute('href', pismo === 'cir' ? 'privatnost-cir.html' : 'privatnost.html'); }); document.title = p(naslov);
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
    /* jelo odleti u porudžbinu, pa se dugme javi */
    function uKorpu(b, j) {
      var c = $$('[data-korpa-otvori]').filter(function (x) { return x.offsetWidth; })[0]; if (mirno || !c || !c.animate) return; var a = b.getBoundingClientRect(), d = c.getBoundingClientRect(), e = document.createElement('span'), dx = d.left + d.width / 2 - a.left - a.width / 2, dy = d.top + d.height / 2 - a.top - a.height / 2;
      e.className = 'leti'; e.style.left = a.left + a.width / 2 - 28 + 'px'; e.style.top = a.top + a.height / 2 - 28 + 'px'; if (/^[a-z]+$/.test(j.slika || '')) e.style.backgroundImage = 'url(assets/img/jelo-' + j.slika + '-s.webp)'; document.body.append(e);
      e.animate([{ transform: 'scale(.4)', easing: 'cubic-bezier(.16,1,.3,1)' }, { transform: 'scale(1)', offset: .28, easing: 'cubic-bezier(.6,0,.9,.4)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.3)' }], { duration: 620 }).onfinish = function () { e.remove(); c.animate([{ transform: 'none' }, { transform: 'scale(1.09)', offset: .35 }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.16,1,.3,1)' }); };
    }
    function termini() {
      var t = sada(), d = sati(t.datum), s = e.kad, staro = s.value; while (s.options.length > 1) s.remove(1);
      if (d) for (var x = Math.ceil(Math.max(d[0] + 1, t.sat + 1) * 2) / 2; x <= d[1] - .5; x += .5) { var o = document.createElement('option'); o.value = 'Danas u ' + hhmm(x); o.textContent = p(TB.danasr + ' ' + TB.u + ' ' + hhmm(x)); s.append(o); }
      s.value = staro; if (s.selectedIndex < 0) s.selectedIndex = 0; var z = $('[data-zaj]'); z.hidden = stanje(t)[0]; z.textContent = p(TB.zaj);
    }
    document.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-dodaj]'); if (!b || !JELA[b.dataset.dodaj]) return; var i = b.dataset.dodaj; K[i] = Math.min(20, (K[i] || 0) + 1); osveziKorpu(); uKorpu(b, JELA[i]);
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
      var tx = 'Dobar dan, želim da poručim:\n' + kljucevi().map(function (i) { return K[i] + ' x ' + JELA[i].naziv + ', ' + novac(K[i] * JELA[i].cena, true); }).join('\n') + '\nUkupno: ' + novac(suma(), true) + '\n' + (dost ? 'Dostava: ' + e.adresa.value.trim() : 'Dolazim po hranu') + '\nKada: ' + e.kad.value + gost(e);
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
    /* fotografija pokazuje salu u izabrano vreme, a bašta svoju sliku */
    var pg = $('[data-pogled]'), pgS = '', pgN = $('p', pg); if (matchMedia('(max-width:820px),(max-aspect-ratio:9/10)').matches) f.children[1].after(pg);
    function pogled() {
      var x0 = vr || hhmm(slobodni(dat)[0] || 13), x = +x0.split(':')[0] + x0.split(':')[1] / 60, b = e.mesto.value === 'Bašta', u = b ? 'basta' : 'sala-' + (x < 11 ? 0 : x < 16 ? 1 : x < 18.2 ? 2 : x < 19 ? 3 : x < 19.8 ? 4 : x < 20.6 ? 5 : 6); pgN.textContent = p(b ? TB.pgB : sklop(TB.pg, { t: x0 })); if (u === pgS) return; var prva = !pgS; pgS = u;
      if (prva && u === 'sala-1') return; var i = new Image(); i.alt = ''; i.src = 'assets/img/' + u + '.webp'; i.className = 'nova'; i.decode().catch(function () {}).then(function () { if (pgS !== u) return; pgN.before(i); setTimeout(function () { $$('img', pg).forEach(function (o) { if (o !== i && pgS === u) o.remove(); }); }, 800); });
    }
    f.addEventListener('change', function (ev) { setTimeout(pogled, 0); if (ev.target.name === 'datum') { dat = ev.target.value; vremena(); } if (ev.target.name === 'vreme') { vr = ev.target.value; greska(null, 'r-vreme', ''); } sazetak(); });
    $$('[data-osoba]').forEach(function (b) { b.addEventListener('click', function () { ode = Math.max(1, Math.min(max, ode + +b.dataset.osoba)); sazetak(); }); });
    proveraUzivo(f);
    f.addEventListener('submit', function (ev) {
      ev.preventDefault(); var sp = $('[data-spremno]', f), l = [[$('input', vE) || $('input:checked', dE), greska(null, 'r-vreme', vr ? '' : TB.gVreme)]].concat(imeTel(f, 'r')); if (prvaGreska(l)) { sp.hidden = true; return; }
      var DS = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'], x = dat.split('-');
      posalji('Dobar dan, želim sto.\nKada: ' + DS[dan(dat)] + ' ' + +x[2] + '. ' + +x[1] + '. ' + x[0] + '. u ' + vr + '\nBroj osoba: ' + ode + '\nMesto: ' + e.mesto.value + '\nPovod: ' + e.povod.value + gost(e), ev.submitter && ev.submitter.value, 'Zahtev za sto, ' + e.ime.value.trim(), sp);
    });
    function sve() { dani(); vremena(); sazetak(); pogled(); } posle.push(sve); sve();
  });

  /* --- Scene se crtaju na običnom platnu od unapred pripremljenih kadrova, zato idu glatko i bez ubrzane grafike.
     film/v, p, s = prelazi (vatra, para, šećer) po 32 kadra; m ispred imena = verzija za telefon. */
  function o01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function gl_(x) { x = o01(x); return x * x * (3 - 2 * x); }
  function jeUsko() { return matchMedia('(max-width:820px),(max-aspect-ratio:9/10)').matches; }
  var usko = jeUsko(), stedi = navigator.connection && navigator.connection.saveData, slab = navigator.deviceMemory && navigator.deviceMemory < 2, lokalno = location.protocol === 'file:';
  function slikaU(u) { return new Promise(function (ok, ne) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = ne; i.src = u; }); }
  function mapaU(u) { /* gotova sličica u memoriji: dekodira se van glavne niti */
    if (!window.createImageBitmap) return slikaU(u);
    return lokalno ? slikaU(u).then(function (i) { return createImageBitmap(i); }) : fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r.blob(); }).then(function (b) { return createImageBitmap(b); });
  }
  function platnoZa(e) { var c = e.getContext('2d'), o = { e: e, c: c, W: 1, V: 1, k: 1 }; o.mera = function (W, V) { o.W = W; o.V = V; o.k = Math.min(devicePixelRatio || 1, usko ? 2 : 1.5); e.width = Math.round(W * o.k); e.height = Math.round(V * o.k); c.imageSmoothingQuality = 'medium'; }; return o; }
  /* koliko je deo strane prošao dok je scena zakačena, od 0 do 1 */
  function prosao(e, visak) { var r = e.getBoundingClientRect(), h = r.height - innerHeight * (1 + visak); return o01(-r.top / Math.max(1, h)); }
  /* pokret stiže skrol za desetinu sekunde; bez ovoga točkić miša skače */
  function ka(x, cilj, dt, brz) { var n = x + (cilj - x) * (1 - Math.exp(-dt * brz)); return Math.abs(cilj - n) < .00015 ? cilj : n; }

  /* --- Naslovna scena: snimak žara, pa tri jela. Svaki prelaz pravi ono što je na tanjiru.
     Skrol samo bira jelo. Prelaz, kad krene, sam ide do kraja i ne može da stane na pola. */
  var ulaz = $('[data-ulaz]'), bina = $('.scena'), pl = platnoZa($('[data-platno]')), nas = $('[data-naslov]'), kor = $$('[data-korak]'), tacke = $$('[data-tacka]'), snimak = $('[data-snimak]'), BR = 32, DP = 1;
  var JELO = ['corba', 'biftek', 'krempita'], ZIZA = usko ? [[.5, .665], [.52, .67], [.5, .665]] : [[.70, .53], [.70, .55], [.70, .64]], PRELAZ = ['v', 'p', 's'], PRAG = [.08, .38, .68], TRAJE = [1.25, 1.15, 1.15], NATPIS = [.74, .66, .62];
  var st = { p: 0, s: 0, z: 0, x: null }, vidi = true, mirne = [], blob = {}, kadrovi = {}, trazi = {}, poslednji = '', smer = 1, bezFilma = mirno || stedi || slab;
  function kadarU(i) { return 'assets/film/' + (usko ? 'm' : '') + PRELAZ[i / BR | 0] + (i % BR < 10 ? '0' : '') + i % BR + '.webp'; }
  /* koje jelo traži mesto na strani; nazad se prelazi malo kasnije, da se na granici ne ljulja */
  function ciljS(P) { var n = 0; PRAG.forEach(function (g, i) { if (P >= g - (st.s > i ? .05 : 0)) n = i + 1; }); return n; }
  function ciljZ() { return st.s ? o01((st.p - PRAG[st.s - 1]) / ((PRAG[st.s] || 1) - PRAG[st.s - 1])) : 0; }
  /* st.s = jelo na ekranu (0 je snimak), st.x = prelaz u toku { i, smer, t } */
  function gdeJe() {
    var x = st.x; if (x && x.t > 0 && x.t < 1) return { prelaz: x.i, k: Math.min(BR - 1, Math.floor(x.t * BR)), t: x.t };
    return st.s ? { slika: st.s - 1, z: st.z } : { nista: true };
  }
  function korak(dt) { /* pomera prelaz za dt sekundi; vraća true dok ima posla */
    var c = ciljS(st.p), x = st.x;
    if (!x) {
      if (c === st.s) { var z = ciljZ(), n = ka(st.z, z, dt, 7); st.z = n; return n !== z; }
      smer = c > st.s ? 1 : -1; x = st.x = { i: smer > 0 ? st.s : st.s - 1, smer: smer, t: smer > 0 ? 0 : 1, pre: true };
    }
    var brz = Math.abs(c - st.s) > 1 ? 2 : 1, kr = x.smer > 0 ? 1 : 0; /* preskače li se više jela, prelazi idu brže */
    if (x.pre && st.s && st.z !== kr) { st.z += Math.sign(kr - st.z) * Math.min(Math.abs(kr - st.z), dt * 6 * brz); return true; }
    x.pre = false; x.t += x.smer * dt / TRAJE[x.i] * brz;
    if (x.t >= 1 || x.t <= 0) { st.s = x.smer > 0 ? x.i + 1 : x.i; st.z = x.smer > 0 ? 0 : 1; st.x = null; }
    return true;
  }
  function odmah() { st.s = ciljS(st.p); st.x = null; st.z = ciljZ(); poslednji = ''; }
  function prekrij(o, m, z, f) { /* slika preko celog platna, uvećana z puta oko žiže f (udeo slike) */
    var w = m.naturalWidth || m.width, h = m.naturalHeight || m.height, W = o.e.width, V = o.e.height, s = Math.max(W / w, V / h), d = s * (z - 1), x = (W - w * s) * (usko ? .5 : .62), y = (V - h * s) * .5;
    o.c.drawImage(m, x - (f ? f[0] * w * d : 0), y - (f ? f[1] * h * d : 0), w * s * z, h * s * z);
  }
  function najblizi(i) { var g = (i / BR | 0) * BR; for (var d = 0; d < BR; d++) { if (i - d >= g && kadrovi[i - d]) return i - d; if (i + d < g + BR && kadrovi[i + d]) return i + d; } return -1; }
  function crtaj() {
    var g = gdeJe(), c = pl.c, id = g.nista ? '-' : g.prelaz === undefined ? 's' + g.slika + g.z.toFixed(4) : 0, n = -1;
    if (g.prelaz !== undefined) { n = najblizi(g.prelaz * BR + g.k); id = n >= 0 ? 'k' + n : 'x' + g.t.toFixed(3) + g.prelaz; }
    if (id === poslednji) return; poslednji = id;
    c.globalAlpha = 1;
    if (g.nista) return c.clearRect(0, 0, pl.e.width, pl.e.height);
    if (g.prelaz === undefined) { if (mirne[g.slika]) prekrij(pl, mirne[g.slika], 1 + .07 * g.z, ZIZA[g.slika]); return; }
    if (n >= 0) { if (!g.prelaz) c.clearRect(0, 0, pl.e.width, pl.e.height); return prekrij(pl, kadrovi[n], 1); }
    /* kadrovi još nisu stigli: slika se pretapa, ništa ne trza i ništa nije prazno */
    var a = mirne[g.prelaz - 1], b = mirne[g.prelaz], t = gl_((g.t - .3) / .4); if (!g.prelaz) c.clearRect(0, 0, pl.e.width, pl.e.height); else if (a) prekrij(pl, a, 1.07, ZIZA[g.prelaz - 1]); if (b) { c.globalAlpha = t; prekrij(pl, b, 1); c.globalAlpha = 1; }
  }
  /* u memoriji stoji samo prozor kadrova oko mesta na kom je gost */
  function prozor() {
    if (bezFilma) return; var g = gdeJe(), c, i;
    if (g.nista) c = 0; else if (g.prelaz !== undefined) c = g.prelaz * BR + g.k; else c = smer > 0 ? Math.min(BR * 3 - 1, (g.slika + 1) * BR) : g.slika * BR + BR - 1;
    var od = c - (smer > 0 ? 4 : 11), do_ = c + (smer > 0 ? 11 : 4);
    Object.keys(kadrovi).forEach(function (k) { if (+k < od - 3 || +k > do_ + 3) { if (kadrovi[k].close) kadrovi[k].close(); delete kadrovi[k]; } });
    for (i = 0; i < 16; i++) (function (j) {
      if (j < Math.max(0, od) || j > Math.min(BR * 3 - 1, do_) || kadrovi[j] || trazi[j] || !(blob[j] || lokalno)) return; trazi[j] = 1;
      (blob[j] ? createImageBitmap(blob[j]) : mapaU(kadarU(j))).then(function (m) { delete trazi[j]; kadrovi[j] = m; vrti(); }, function () { trazi[j] = 1; });
    })(smer > 0 ? c + (i < 12 ? i : 11 - i) : c - (i < 12 ? i : 11 - i));
  }
  /* preuzimanje: redom, najviše šest odjednom, posle učitane strane */
  function preuzmi() {
    if (bezFilma || lokalno || !window.createImageBitmap) return; var red = [], i, U_ = usko; for (i = 0; i < BR * 3; i++) red.push(i);
    function dalje() { if (!red.length || U_ !== usko) return; var g = gdeJe(), c = g.prelaz !== undefined ? g.prelaz * BR + g.k : g.nista ? 0 : (g.slika + 1) * BR, n = red.findIndex(function (x) { return x >= c; }); var j = red.splice(n < 0 ? 0 : n, 1)[0]; fetch(kadarU(j), { priority: 'low' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { blob[j] = b; prozor(); }).catch(function () {}).then(dalje); }
    for (i = 0; i < 6; i++) dalje();
  }
  function mirneSlike() { JELO.forEach(function (n, i) { slikaU('assets/img/' + n + (usko ? '-m' : '') + '.webp').then(function (m) { return m.decode ? m.decode().then(function () { return m; }, function () { return m; }) : m; }).then(function (m) { mirne[i] = m; poslednji = ''; vrti(); }, function () {}); }); }
  function tu(e, v, gore) { var ima = e.classList.contains('tu'); if (!v) e.classList.toggle('gore', !!gore); if (ima !== v) { e.classList.toggle('tu', v); e.inert = !v; } }
  function tekst(P) { /* natpis odlazi čim prelaz krene, a sledeći stiže dok se prelaz smiruje */
    var x = st.x, n = x ? x.smer > 0 ? (x.t > NATPIS[x.i] ? x.i + 1 : -1) : (x.t < .3 ? x.i : -1) : st.s;
    tu(nas, n === 0, true); document.body.classList.toggle('na-vrhu', n === 0); kor.forEach(function (e, i) { tu(e, n === i + 1, x ? x.smer > 0 : st.s > i + 1); });
    snimak.style.visibility = st.s || x && x.i ? (x && !x.i ? '' : 'hidden') : ''; pustiVideo();
    tacke.forEach(function (e, i) { e.style.setProperty('--puno', o01((P - PRAG[i]) / ((PRAG[i + 1] || 1) - PRAG[i])).toFixed(3)); }); tacke[0].parentNode.classList.toggle('tu', !!(st.s || x));
  }
  function mera() {
    var u = jeUsko(); if (u !== usko) { usko = u; blob = {}; Object.keys(kadrovi).forEach(function (k) { delete kadrovi[k]; }); trazi = {}; mirne = []; ZIZA = usko ? [[.5, .665], [.52, .67], [.5, .665]] : [[.70, .53], [.70, .55], [.70, .64]]; if (!mirno) { mirneSlike(); preuzmi(); } }
    pl.mera(bina.clientWidth, bina.clientHeight); poslednji = '';
  }
  /* snimak u zaglavlju: manji fajl za telefon, bez snimka kad gost štedi internet ili ne želi kretanje */
  var vid = $('video', snimak), ide = false, stao = false, pauza = $('[data-pauza]');
  function pustiVideo() {
    var treba = !mirno && !stedi && !stao && vidi && !document.hidden && (!st.s || !!st.x && !st.x.i); if (treba === ide) return; ide = treba;
    if (!treba) return vid.pause();
    if (!vid.src) { vid.src = 'assets/video/zar' + (usko ? '-m' : '') + '.mp4'; vid.addEventListener('playing', function () { snimak.classList.add('ide'); pauza.hidden = false; }, { once: true }); }
    var q = vid.play(); if (q) q.catch(function () {});
  }
  pauza.addEventListener('click', function () { stao = !stao; pauza.setAttribute('aria-pressed', stao); pustiVideo(); });
  var vrtnja = 0, tPre = 0;
  function kadar(t) {
    vrtnja = 0; if (!vidi || document.hidden) { tPre = 0; return; } var dt = Math.min(.05, tPre ? (t - tPre) / 1000 : .016), cilj = prosao(ulaz, DP); tPre = t;
    if (Math.abs(cilj - st.p) > .45) { st.p = cilj; odmah(); } st.p = ka(st.p, cilj, dt, 26); var ima = korak(dt);
    tekst(st.p); prozor(); crtaj(); if (ima || st.p !== cilj) vrti(); else tPre = 0;
  }
  function vrti() { if (!vrtnja && !mirno) vrtnja = requestAnimationFrame(kadar); }

  /* --- Jedan dan pod bođošima: ulazak kroz znak tri krošnje, pa ista sala od 9 do 21 h. Skrol pomera sat, svetlo i pogled. */
  var danE = $('[data-danu]'), bina2 = $('.bina'), pl2 = platnoZa($('[data-platno2]')), doba = $$('[data-doba]'), satE = $('[data-sat]'), sd = { p: 0 }, vidi2 = false, SK = [9, 13, 17.8, 18.5, 19.2, 20, 21], sala = [], salaTrazi = false, posl2 = '', VR = .17;
  /* deo skrola i sat: kratko se zadrži na svakom dobu dana */
  var TOK = [[0, 9], [.20, 9.4], [.38, 13], [.54, 13.6], [.76, 20], [.9, 21], [1, 21]], KORACI2 = [[.015, .27], [.34, .57], [.752, 2]];
  function izmedju(T, x) { var i = 1; while (i < T.length - 1 && x > T[i][0]) i++; var a = T[i - 1], b = T[i]; return a[1] + (b[1] - a[1]) * o01((x - a[0]) / (b[0] - a[0])); }
  function salaU(i) { return 'assets/img/sala-' + i + (usko ? '-m' : '') + '.webp'; }
  function ucitajSalu() {
    if (salaTrazi || mirno) return; salaTrazi = true; var U_ = usko;
    (stedi ? [0, 1, 6] : [0, 1, 6, 2, 4, 3, 5]).reduce(function (p, i) { return p.then(function () { return U_ !== usko ? 0 : slikaU(salaU(i)).then(function (m) { return (m.decode ? m.decode().catch(function () {}) : Promise.resolve()).then(function () { sala[i] = m; danE.classList.add('zivo'); posl2 = ''; vrti2(); }); }).catch(function () {}); }); }, Promise.resolve());
  }
  function okvir2(P, V_) { /* kreće od postavljenog stola, završava pod velikom krošnjom */
    var W = pl2.e.width, V = pl2.e.height, e = gl_(P), z = (usko ? 1.02 : 1.20 - .17 * e) * (1 + .22 * V_), w = Math.max(W, V * 1.5) * z, v = w / 1.5, x = (usko ? .24 + .33 * e : .40 + .10 * e) * w - W / 2, y = (usko ? .5 : .60 - .13 * e) * v - V / 2;
    var lo = usko ? .062 : .012, hi = usko ? .757 : .988; x = Math.max(w * lo, Math.min(w * hi - W, x)); y = Math.max(0, Math.min(v - V, y)); return [-x, -y, w, v];
  }
  function slojSale(i, r, a) { var m = sala[i]; if (!m) return; pl2.c.globalAlpha = a; pl2.c.drawImage(m, r[0] + (usko ? .06 * r[2] : 0), r[1], usko ? r[2] * .6993 : r[2], r[3]); }
  /* znak restorana kao vrata: tri krošnje, 48 x 34 jedinice kao u zaglavlju */
  function znakPut(c) {
    var P = Math.PI; c.moveTo(12, 21); c.arc(24, 21, 12, P, 0); c.closePath();
    c.moveTo(3, 21); c.arc(12, 21, 9, P, P * 1.579); c.arc(24, 21, 13.1, P * 1.2319, P, true); c.closePath();
    c.moveTo(37.1, 21); c.arc(24, 21, 13.1, 0, -P * .2319, true); c.arc(36, 21, 9, -P * .579, 0); c.closePath();
  }
  function vrata(e) {
    var c = pl2.c, W = pl2.e.width, V = pl2.e.height, k0 = Math.min(W * (usko ? .86 : .50) / 48, V * .5 / 34), k1 = Math.max(V / 7.6, W / 17), k = k0 * Math.pow(k1 / k0, e), fy = 19 - 4 * Math.min(1, e * 2.2);
    c.save(); c.globalAlpha = 1; c.setTransform(k, 0, 0, k, W / 2 - 24 * k, V / 2 - fy * k); var g = 40 * W / k + 400; c.beginPath(); c.rect(-g, -g, 2 * g, 2 * g); znakPut(c); c.fillStyle = '#0f2a20'; c.fill('evenodd');
    c.strokeStyle = '#d9ae62'; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = Math.max(5, W * (usko ? .008 : .0042)) / k; c.beginPath(); znakPut(c); c.stroke();
    c.beginPath(); [[9, 21], [39, 21], [24, 21]].forEach(function (s) { c.moveTo(s[0], s[1]); c.lineTo(s[0], 32); }); c.stroke(); c.restore();
  }
  var satS = ''; satE.textContent = ''; for (var ci = 0; ci < 5; ci++) satE.append(document.createElement(ci === 2 ? 'b' : 'i')); /* svaka cifra ima svoje mesto, sat ne poskakuje */
  function crtaj2() {
    var P = sd.p, e = o01(P / VR), U_ = o01((P - VR) / (1 - VR)), s = izmedju(TOK, U_), id = P.toFixed(5); if (id === posl2) return; posl2 = id;
    var m = Math.floor(s * 12 + .01) * 5, t = (m < 600 ? '0' : '') + Math.floor(m / 60) + ':' + (m % 60 < 10 ? '0' : '') + m % 60; if (satS !== t) { satS = t; t.split('').forEach(function (x, i) { var c = satE.children[i]; if (c.textContent !== x) c.textContent = x; }); }
    satE.classList.toggle('tu', U_ > .01); danE.classList.toggle('unutra', U_ > 0); doba.forEach(function (x, i) { var k = KORACI2[i]; tu(x, U_ >= k[0] && U_ < k[1], U_ >= k[1]); });
    if (!sala[0]) return; var a = 0, b, r = okvir2(U_, 1 - (1 - Math.pow(1 - e, 3))), i; for (i = 0; i < 7; i++) if (sala[i] && SK[i] <= s) a = i; for (b = a + 1; b < 7 && !sala[b]; b++);
    slojSale(a, r, 1); if (b < 7 && s > SK[a]) slojSale(b, r, o01((s - SK[a]) / (SK[b] - SK[a]))); pl2.c.globalAlpha = 1; if (e < 1) vrata(e * e * (3 - 2 * e) * .55 + e * e * .45);
  }
  var vrt2 = 0, tP2 = 0;
  function kadar2(t) { vrt2 = 0; if (!vidi2 || document.hidden) { tP2 = 0; return; } var dt = Math.min(.05, tP2 ? (t - tP2) / 1000 : .016), c = prosao(danE, 0); tP2 = t; sd.p = Math.abs(c - sd.p) > .3 ? c : ka(sd.p, c, dt, L ? 26 : 15); crtaj2(); if (sd.p !== c) vrti2(); else tP2 = 0; }
  function vrti2() { if (!vrt2 && !mirno) vrt2 = requestAnimationFrame(kadar2); }
  function mera2() { pl2.mera(bina2.clientWidth, bina2.clientHeight); posl2 = ''; }

  /* --- Pokretanje. Točkić miša je blago ujednačen; na telefonu ostaje prirodan skrol. */
  if (!mirno) {
    if (window.Lenis && matchMedia('(pointer:fine)').matches) { L = new Lenis({ lerp: .14, anchors: { offset: -90 } }); (function r(t) { L.raf(t); requestAnimationFrame(r); })(performance.now()); }
    mera(); mera2(); st.p = prosao(ulaz, DP); odmah(); tekst(st.p); mirneSlike();
    addEventListener('scroll', function () { if (vidi) vrti(); if (vidi2) vrti2(); }, { passive: true });
    addEventListener('resize', function () { var u = usko; mera(); if (u !== usko) { sala = []; salaTrazi = false; if (vidi2) ucitajSalu(); } mera2(); vrti(); vrti2(); });
    new IntersectionObserver(function (z) { vidi = z[z.length - 1].isIntersecting; pustiVideo(); if (vidi) vrti(); else { st.p = prosao(ulaz, DP); odmah(); tekst(st.p); } if (!vidi) Object.keys(kadrovi).forEach(function (k) { if (kadrovi[k].close) kadrovi[k].close(); delete kadrovi[k]; }); }).observe(ulaz);
    new IntersectionObserver(function (z) { vidi2 = z[z.length - 1].isIntersecting; if (vidi2) { ucitajSalu(); vrti2(); } }, { rootMargin: '120% 0px' }).observe(danE);
    var otk = new IntersectionObserver(function (z) { z.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('tu'); otk.unobserve(x.target); } }); }, { threshold: .35 }); $$('[data-naslov-o],[data-otkrij]').forEach(function (e) { e.classList.add('ceka-o'); otk.observe(e); });
    document.addEventListener('visibilitychange', function () { pustiVideo(); if (!document.hidden) { vrti(); vrti2(); } });
    var kreni = function () { pustiVideo(); setTimeout(preuzmi, 250); }; if (document.readyState === 'complete') kreni(); else addEventListener('load', kreni);
  }
  window.TBS = { st: st, k: kadrovi, b: function () { return Object.keys(blob).length; } }; window.TBS2 = { st: sd };

  /* --- Fotografija jela prati pokazivač dok gost čita meni (samo uz miša) */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) (function () {
    var k = document.createElement('div'), m = $('[data-meni]'), sad = '', x = 0, y = 0, cx = 0, cy = 0, r = 0, pr = 0; k.className = 'uz-kursor'; k.setAttribute('aria-hidden', 'true'); document.body.append(k);
    function hod(t) { var dt = Math.min(.05, (t - pr) / 1000 || .016); pr = t; var a = mirno ? 1 : 1 - Math.exp(-dt * 16); x += (cx - x) * a; y += (cy - y) * a; k.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; r = sad && Math.abs(cx - x) + Math.abs(cy - y) > .4 ? requestAnimationFrame(hod) : 0; }
    /* slika stoji uz ivicu kolone, da ne pokrije red koji gost čita */
    function mesto(e) { var u = (e.target.closest('li') || m).getBoundingClientRect(); cx = (u.left > innerWidth * .45 ? u.left - 298 : u.right + 28) + (e.clientX - u.left - u.width / 2) * .06; cx = Math.max(12, Math.min(innerWidth - 282, cx)); cy = Math.max(92, Math.min(innerHeight - 354, e.clientY - 169)); }
    function sakrij() { sad = ''; k.classList.remove('tu'); }
    m.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return; var li = e.target.closest('li[data-sl]'); mesto(e); if (!li || e.target.closest('.plus')) return sakrij();
      if (li.dataset.sl !== sad) { var nova = !sad; sad = li.dataset.sl; var i = new Image(); i.alt = ''; i.src = 'assets/img/jelo-' + sad + '.webp'; if (nova) { x = cx; y = cy; k.textContent = ''; } k.append(i); while (k.children.length > 2) k.firstChild.remove(); k.classList.add('tu'); }
      if (!r) { pr = performance.now(); r = requestAnimationFrame(hod); }
    });
    m.addEventListener('pointerleave', sakrij); addEventListener('scroll', function () { if (sad) sakrij(); }, { passive: true });
  })();
})();
