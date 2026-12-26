/* Radno vreme po satu u Somboru. Dani: 0 = nedelja. Vreme je u satima; 24 = ponoć. */
(function () {
  /* Pismo: strana je napisana latinicom, a ćirilica se dobija preslovljavanjem.
     Reči u kojima nj, lj i dž nisu jedno slovo upisati u IZUZECI. Element sa data-ostavi se ne menja. */
  var KLJUC = 'tri-bodosa:pismo', IZUZECI = { injekc: 'инјекц', nadživ: 'наджив', konjug: 'конјуг' };
  var SLOVA = {};
  'a а b б c ц č ч ć ћ d д đ ђ e е f ф g г h х i и j ј k к l л m м n н o о p п r р s с š ш t т u у v в z з ž ж lj љ nj њ dž џ'
    .split(' ').forEach(function (x, i, n) { if (i % 2 === 0) { SLOVA[x] = n[i + 1]; SLOVA[x[0].toUpperCase() + x.slice(1)] = SLOVA[x.toUpperCase()] = n[i + 1].toUpperCase(); } });
  function cir(s) {
    s = s.replace(/(\d) h\b/g, '$1 č'); // sati: 23 h je 23 ч
    Object.keys(IZUZECI).forEach(function (k) { s = s.replace(new RegExp(k, 'g'), IZUZECI[k]); });
    return s.replace(/lj|nj|dž|[a-zčćđšž]/gi, function (x) { return SLOVA[x] || x; });
  }
  var TB = window.TB; /* tekstovi radnog vremena na stranim jezicima; srpska strana ga nema */
  var pismo = 'lat', cvorovi = [], atributi = [], naslov = document.title;
  if (!TB) try { if (localStorage.getItem(KLJUC) === 'cir') pismo = 'cir'; } catch (e) {}
  function p(s) { return pismo === 'cir' ? cir(s) : s; }

  function popisi() {
    var h = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = h.nextNode())) {
      if (n.data.trim() && !n.parentElement.closest('script,.pismo,[data-ostavi],[data-radi]')) cvorovi.push([n, n.data]);
    }
    document.querySelectorAll('[alt],[aria-label]').forEach(function (e) {
      ['alt', 'aria-label'].forEach(function (a) { if (e.getAttribute(a)) atributi.push([e, a, e.getAttribute(a)]); });
    });
  }
  function primeniPismo() {
    document.documentElement.lang = pismo === 'cir' ? 'sr-Cyrl' : 'sr-Latn';
    document.title = p(naslov);
    cvorovi.forEach(function (c) { c[0].data = p(c[1]); });
    atributi.forEach(function (a) { a[0].setAttribute(a[1], p(a[2])); });
    osvezi();
    document.documentElement.classList.remove('ceka');
  }

  /* radno vreme */
  var SATI = { 0: [10, 22], 1: [9, 23], 2: [9, 23], 3: [9, 23], 4: [9, 23], 5: [9, 24], 6: [9, 24] };

  function sada() {
    var d = {};
    new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Belgrade', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (p) { d[p.type] = p.value; });
    return { dan: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(d.weekday), sat: +d.hour + d.minute / 60 };
  }

  function osvezi() {
    var t = sada(), danas = SATI[t.dan], sutra = SATI[(t.dan + 1) % 7];
    var otvoreno = t.sat >= danas[0] && t.sat < danas[1];
    var tekst = otvoreno ? 'Otvoreno sada, do ' + (danas[1] === 24 ? 'ponoći' : danas[1] + ' h')
      : t.sat < danas[0] ? 'Zatvoreno, otvaramo danas u ' + danas[0] + ' h'
      : 'Zatvoreno, otvaramo sutra u ' + sutra[0] + ' h';
    if (TB) tekst = (otvoreno ? (danas[1] === 24 ? TB.otvp : TB.otv) : t.sat < danas[0] ? TB.zatd : TB.zats).replace('{h}', otvoreno ? danas[1] : t.sat < danas[0] ? danas[0] : sutra[0]);
    tekst = p(tekst);
    document.documentElement.classList.toggle('zatvoreno', !otvoreno);
    document.querySelectorAll('[data-radi]').forEach(function (e) { if (e.textContent !== tekst) e.textContent = tekst; });
    document.querySelectorAll('[data-dani]').forEach(function (e) {
      e.classList.toggle('danas', e.dataset.dani.split(',').indexOf(String(t.dan)) >= 0);
    });
  }

  if (TB) osvezi();
  else {
    popisi();
    primeniPismo();
    document.querySelector('[data-pismo]').addEventListener('click', function () {
      pismo = pismo === 'cir' ? 'lat' : 'cir';
      try { localStorage.setItem(KLJUC, pismo); } catch (e) {}
      primeniPismo();
    });
  }
  setInterval(osvezi, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) osvezi(); });
})();
