/* Etar, parfimerija, Maks */
(function () {
  var SATI = { 0: [600, 1320], 1: [600, 1320], 2: [600, 1320], 3: [600, 1320], 4: [600, 1320], 5: [600, 1320], 6: [600, 1320] };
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
      var v = q.get(p.name); if (!v || p.type === 'hidden') return;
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

  /* --- Uvod: tri filma, svaki parfem izlazi iz svog mirisa. Unapred iscrtano, pa radi i bez grafičke kartice.
     Film uvek ide do kraja, pa kreće sledeći; dugmad vode pravo na izabrani. */
  function uvod() {
    var k = $('[data-uvod]'); if (!k) return;
    var K = $$('.kadar', k), V = $$('video', k), P = $$('.prica', k), D = $$('[data-ide]', k), pz = $('[data-pauza]', k), sad = 0, hoce = !mirno, vidi = true, usao = false;
    var vrsta = innerWidth <= 820 ? '-m' : innerWidth * (devicePixelRatio || 1) > 2100 ? '-v' : '';
    function put(i, sta) { return V[i].dataset.film + vrsta + sta; }
    function slika(i) { var s = $('img', K[i]); if (!s.src) s.src = vrsta ? put(i, '.webp') : V[i].dataset.film + '-s.webp'; }
    function spremi(i) { if (!V[i].getAttribute('src')) { V[i].src = put(i, '.mp4'); V[i].preload = 'auto'; V[i].load(); } }
    function stanje() { pz.classList.toggle('stoji', !hoce); pz.setAttribute('aria-label', hoce ? 'Zaustavi video' : 'Pusti video'); }
    function mir(i) { slika(i); K[i].classList.add('mirno'); D[i].style.setProperty('--p', 1); }
    function pusti() {
      if (!hoce || !vidi || document.hidden) return; var i = sad; spremi(i); K[i].classList.remove('mirno');
      var p = V[i].play(); if (p) p.then(function () { usao = true; }, function (e) { if (i === sad && e.name !== 'AbortError') { hoce = false; stanje(); mir(i); } });
    }
    function idi(i, rucno) {
      if (i !== sad) V[sad].pause(); sad = i;
      [K, P].forEach(function (g) { g.forEach(function (e, j) { e.classList.toggle('vidi', j === i); }); });
      D.forEach(function (e, j) { e.setAttribute('aria-pressed', j === i); e.style.setProperty('--p', 0); });
      if (rucno && !mirno) { hoce = true; stanje(); }
      if (!hoce) return mir(i);
      if (V[i].readyState) V[i].currentTime = 0; pusti();
    }
    V.forEach(function (v, i) {
      v.addEventListener('timeupdate', function () { if (i === sad && v.duration) { D[i].style.setProperty('--p', Math.min(1, v.currentTime / v.duration)); if (v.currentTime > 1.5) spremi((i + 1) % V.length); } });
      v.addEventListener('playing', function () { K[i].classList.remove('mirno'); });
      v.addEventListener('ended', function () { if (i === sad) idi((i + 1) % V.length); });
      v.addEventListener('error', function () { if (i === sad) mir(i); });
    });
    D.forEach(function (b, i) { b.addEventListener('click', function () { idi(i, true); }); });
    pz.addEventListener('click', function () { hoce = !hoce; stanje(); if (hoce) pusti(); else V[sad].pause(); });
    new IntersectionObserver(function (z) { vidi = z[0].isIntersecting; if (vidi) pusti(); else V[sad].pause(); }, { threshold: .15 }).observe(k);
    document.addEventListener('visibilitychange', function () { if (document.hidden) V[sad].pause(); else pusti(); });
    /* telefon: snimak zauzme tačno onoliko koliko ostane, da naslov i dugme stanu iznad donje trake */
    var traka = $$('body > *').filter(function (e) { var s = getComputedStyle(e); return s.position === 'fixed' && s.bottom === '0px' && e.offsetHeight > 40 && e.offsetHeight < 130; })[0];
    function vrhU(e) { var y = 0; while (e && e !== k) { y += e.offsetTop; e = e.offsetParent; } return y; }
    function visina() {
      if (innerWidth > 820) return;
      var h = vrhU($('h1', k)), kraj = 0;
      P.forEach(function (e) { var d = $('.dugme', e); kraj = Math.max(kraj, vrhU(d) + d.offsetHeight - h); });
      var ima = document.documentElement.clientHeight - (traka ? traka.offsetHeight : 0) - (k.getBoundingClientRect().top + scrollY) - kraj - 14 + 64;
      k.style.setProperty('--fv', Math.round(Math.max(230, Math.min(ima, innerWidth * 1.25))) + 'px');
    }
    var sir = innerWidth, vis = innerHeight; visina();
    addEventListener('resize', function () { if (innerWidth !== sir || Math.abs(innerHeight - vis) > 130) { sir = innerWidth; vis = innerHeight; visina(); } });
    addEventListener('load', visina); if (document.fonts) document.fonts.ready.then(visina);
    new MutationObserver(function () { setTimeout(visina, 60); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    /* spora veza: dok snimak ne stigne, stoji fotografija */
    setTimeout(function () { if (sad === 0 && hoce && !V[0].currentTime) { slika(0); K[0].classList.add('mirno'); } }, 2200);
    stanje(); if (!hoce) mir(0); else { K[0].classList.add('vidi'); spremi(0); } K[0].classList.add('vidi');
  }

  /* --- Kuća Etar: bočica od 36 iscrtanih kadrova za svaki miris; prevlačenje, strelice i okret pri promeni mirisa */
  function kuca() {
    var k = $('[data-kuca]'); if (!k) return;
    var b = $('[data-bocica]', k), c = $('canvas', b), x = c.getContext('2d'), N = 36, sl = {}, koji = 'ruza', novi = '', ugao = 0, brz = 0, vuce = false, px = 0, rad = false, okret = 0, od = 0, bio = null;
    function skup(id, kad) {
      if (sl[id]) return sl[id].ok ? kad && kad() : kad && sl[id].red.push(kad);
      var g = sl[id] = { s: [], n: 0, ok: false, red: kad ? [kad] : [] };
      for (var i = 0; i < N; i++) (function (i) {
        var s = new Image(); s.decoding = 'async'; s.src = 'img/spin/' + id + '-' + ('0' + i).slice(-2) + '.webp'; g.s[i] = s;
        s.decode().then(function () {}, function () {}).then(function () { if (++g.n === N) { g.ok = true; g.red.forEach(function (f) { f(); }); } });
      })(i);
    }
    function crtaj() {
      var g = sl[koji], A = g && g.s[((Math.round(ugao) % N) + N) % N]; if (!A || !A.naturalWidth || A === bio) return;
      bio = A; x.clearRect(0, 0, c.width, c.height); x.drawImage(A, 0, 0, c.width, c.height); b.classList.add('radi-se');
    }
    function korak(t) {
      if (okret) {
        /* pun okret; boja se menja dok je bočica okrenuta bokom */
        var p = Math.min(1, (t - okret) / 1500), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; ugao = od + (N - od) * e;
        if (novi && ugao >= N * .25 && p > .3) { koji = novi; novi = ''; }
        if (p === 1) { okret = 0; ugao = 0; }
      } else if (!vuce) {
        brz *= .92; ugao += brz;
        if (Math.abs(brz) < .02) { var m = Math.round(ugao); ugao += (m - ugao) * .25; if (Math.abs(m - ugao) < .01) { ugao = m; brz = 0; crtaj(); rad = false; return; } }
      }
      crtaj(); requestAnimationFrame(korak);
    }
    function kreni() { if (!rad) { rad = true; requestAnimationFrame(korak); } }
    function okreni(id) {
      novi = id; skup(id, function () {
        if (novi !== id) return; if (mirno) { koji = id; novi = ''; ugao = 0; crtaj(); return; }
        ugao = ((ugao % N) + N) % N; od = ugao > N * .5 ? ugao - N : ugao; okret = performance.now(); brz = 0; kreni();
      });
    }
    $$('[data-kk]', k).forEach(function (a) { $('h3 button', a).addEventListener('click', function () {
      if (a.classList.contains('vidi')) return;
      $$('[data-kk]', k).forEach(function (e) { e.classList.toggle('vidi', e === a); $('h3 button', e).setAttribute('aria-expanded', e === a); }); okreni(a.dataset.kk);
    }); });
    var o = new IntersectionObserver(function (z) { if (!z[0].isIntersecting) return; o.disconnect(); skup('ruza', function () { crtaj(); if (!mirno && koji === 'ruza' && !novi && !vuce) { od = 0; okret = performance.now(); kreni(); } skup('citrus', function () { skup('oud'); }); }); }, { rootMargin: '30% 0px' }); o.observe(b);
    b.addEventListener('pointerdown', function (e) { if (!sl.ruza) return; vuce = true; if (novi && sl[novi] && sl[novi].ok) { koji = novi; novi = ''; } okret = 0; px = e.clientX; brz = 0; b.classList.add('vuce'); b.setPointerCapture(e.pointerId); kreni(); });
    b.addEventListener('pointermove', function (e) { if (!vuce) return; var d = (e.clientX - px) / Math.max(260, b.clientWidth * .6) * N * .75; px = e.clientX; ugao += d; brz = d * .6; });
    function pusti() { vuce = false; b.classList.remove('vuce'); }
    b.addEventListener('pointerup', pusti); b.addEventListener('pointercancel', pusti);
    b.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); okret = 0; if (novi) { koji = novi; novi = ''; } brz = e.key === 'ArrowLeft' ? -.36 : .36; kreni(); } });
  }

  /* --- Snimak iza teksta: učita se tek kad je blizu */
  function podloga() {
    $$('video[data-src]').forEach(function (v) {
      if (mirno) return;
      new IntersectionObserver(function (z) { if (z[0].isIntersecting) { if (!v.src) v.src = innerWidth < 700 ? v.dataset.mob : v.dataset.src; var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }, { rootMargin: '20% 0px' }).observe(v);
    });
  }

  /* --- Butici: svaki ima svoje radno vreme */
  function gradovi() {
    var g = $$('[data-grad]'); if (!g.length) return;
    function o() { var m = sada().min; g.forEach(function (e) { var kraj = +e.dataset.grad, ot = m >= 600 && m < kraj; e.classList.toggle('zatvoreno', !ot); $('[data-stanje]', e).textContent = ot ? 'Otvoreno sada · radimo do ' + hm(kraj) : m < 600 ? 'Zatvoreno · otvaramo danas u 10:00' : 'Zatvoreno · otvaramo sutra u 10:00'; }); }
    o(); setInterval(o, 30000);
  }

  /* --- Zakazivanje: do tri mirisa, butik, dan i sat; listić sa strane sve vreme pokazuje izbor */
  function zakazi() {
    var f = $('[data-zakazi]'); if (!f) return;
    var MAX = 3, pol = $('.polica', f), izb = [], butik = 'Beograd', dan = null, sat = '', dani = $('.dani', f), sati = $('.sati-b', f), mes = $('.mesta', f);
    var KRAJ = { 'Beograd': 22, 'Novi Sad': 21 }, DAN = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'];
    function jez() { return H.lang || 'sr-Latn'; }
    function kad(d, o) { return new Intl.DateTimeFormat(jez(), Object.assign({ timeZone: 'UTC' }, o)).format(d); }
    function dva(n) { return ('0' + n).slice(-2); }
    function listaDana() {
      var q = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (p) { q[p.type] = +p.value; });
      var prvi = sada().min >= (KRAJ[butik] - 1) * 60 ? 1 : 0, l = [];
      for (var i = 0; i < 7; i++) l.push(new Date(Date.UTC(q.year, q.month - 1, q.day + i + prvi, 12)));
      l.danas = Date.UTC(q.year, q.month - 1, q.day, 12); return l;
    }
    function upisi() {
      $('#miris').value = izb.length ? izb.map(function (b) { return b.dataset.ime; }).join(', ') : 'Još ne znam';
      $('#butik').value = butik; $('#vreme').value = sat;
      $('#datum').value = DAN[dan.getUTCDay()] + ', ' + dva(dan.getUTCDate()) + '.' + dva(dan.getUTCMonth() + 1) + '.' + dan.getUTCFullYear() + '.';
      $('[data-l=butik]', f).textContent = butik; $('[data-l=vreme]', f).textContent = sat; $('[data-l=dan]', f).textContent = kad(dan, { weekday: 'long', day: 'numeric', month: 'numeric' });
    }
    function crtajDane() {
      var l = listaDana(); if (!dan || !l.some(function (d) { return +d === +dan; })) dan = l[0];
      dani.innerHTML = l.map(function (d) { return '<button type="button" data-ne-prevodi data-d="' + +d + '" aria-pressed="' + (+d === +dan) + '"><span>' + kad(d, { weekday: 'short' }) + '</span><b>' + d.getUTCDate() + '</b><span>' + kad(d, { month: 'short' }) + '</span></button>'; }).join('');
      crtajSate(+dan === l.danas);
    }
    function crtajSate(danas) {
      var m = danas ? sada().min : 0, h = [], slob; for (var i = 10; i < KRAJ[butik]; i++) h.push({ t: i + ':00', ima: i * 60 > m + 20 });
      slob = h.filter(function (x) { return x.ima; }); if (!slob.some(function (x) { return x.t === sat; })) sat = (slob.filter(function (x) { return x.t === '17:00'; })[0] || slob[0]).t;
      sati.innerHTML = h.map(function (x) { return '<button type="button" data-ne-prevodi data-t="' + x.t + '" aria-pressed="' + (x.t === sat) + '"' + (x.ima ? '' : ' disabled') + '>' + x.t + '</button>'; }).join(''); upisi();
    }
    function crtajMesta(novo) {
      mes.innerHTML = izb.length ? izb.map(function (b) { return '<img src="' + $('img', b).getAttribute('src') + '" alt="' + b.dataset.ime + '" data-ne-prevodi' + (b === novo ? '' : ' class="krivo"') + '>'; }).join('') : '<p>Poslužavnik je prazan. Izaberite miris ili ostavite izbor nama.</p>';
      pol.classList.toggle('puna', izb.length >= MAX);
      $$('button', pol).forEach(function (b) { b.setAttribute('aria-pressed', b.hasAttribute('data-prazno') ? !izb.length : izb.indexOf(b) >= 0); }); upisi();
    }
    function izaberi(b) { var i = izb.indexOf(b); if (i >= 0) izb.splice(i, 1); else { if (izb.length >= MAX) izb.shift(); izb.push(b); } crtajMesta(b); }
    function uzmiButik(n) { butik = n; $$('[data-butik]', f).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.butik === n); }); crtajDane(); }
    pol.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-prazno')) { izb = []; crtajMesta(); } else izaberi(b); });
    f.addEventListener('click', function (e) {
      var b = e.target.closest('[data-butik],[data-d],[data-t]'); if (!b) return;
      if (b.dataset.butik) uzmiButik(b.dataset.butik);
      else if (b.dataset.d) { dan = new Date(+b.dataset.d); crtajDane(); $('[data-d="' + b.dataset.d + '"]', dani).focus(); }
      else { sat = b.dataset.t; $$('button', sati).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); upisi(); }
    });
    $$('[data-biraj]').forEach(function (a) { a.addEventListener('click', function () { uzmiButik(a.dataset.biraj); }); });
    document.addEventListener('jezik', crtajDane);
    crtajDane(); var q = new URLSearchParams(location.search).get('miris'), p = q && $$('button', pol).filter(function (b) { return b.dataset.proba === q; })[0];
    if (p) { izaberi(p); requestAnimationFrame(function () { $('#proba').scrollIntoView(); }); } else crtajMesta();
  }

  /* --- Osam sati: klizač menja fazu mirisa */
  function vreme() {
    var v = $('[data-vreme]'); if (!v) return; var r = $('input', v), sl = $$('.slike img', v), fa = $$('.faze>div', v), bila = 0;
    function primeni() {
      var m = +r.value, f = m <= 15 ? 0 : m <= 180 ? 1 : 2, h = Math.floor(m / 60), mi = m % 60;
      r.style.setProperty('--v', m / 4.8 + '%'); r.setAttribute('aria-valuetext', h + ' h ' + mi + ' min');
      if (f !== bila) { bila = f; [sl, fa].forEach(function (g) { g.forEach(function (e, i) { e.classList.toggle('vidi', i === f); }); }); }
    }
    r.addEventListener('input', primeni); primeni();
  }

  /* --- Mirisi, zapremina i katalog */
  var MIR = {"etar-ruza": {"b": "Etar", "n": "Ruža", "t": "", "v": [[50, 12900], [100, 18900]], "o": "ruža, malina, pačuli"},"etar-citrus": {"b": "Etar", "n": "Citrus", "t": "", "v": [[50, 12900], [100, 18900]], "o": "limun, bergamot, neroli"},"etar-oud": {"b": "Etar", "n": "Oud", "t": "", "v": [[50, 12900], [100, 18900]], "o": "oud, dim, sandalovina"}, "br540": {"b": "Maison Francis Kurkdjian", "n": "Baccarat Rouge 540 Extrait", "t": "#E9CFC6", "v": [[70, 41990]], "o": "šafran, gorki badem, ambra, kedar"}, "black-orchid": {"b": "Tom Ford", "n": "Black Orchid", "t": "#E2DBD2", "v": [[50, 18990], [100, 26990]], "o": "crni tartuf, orhideja, pačuli"}, "lost-cherry": {"b": "Tom Ford", "n": "Lost Cherry", "t": "#EBD3D2", "v": [[30, 24990], [50, 33990]], "o": "crna višnja, liker, tonka zrno"}, "sauvage": {"b": "Dior", "n": "Sauvage Eau de Parfum", "t": "#DCE1E8", "v": [[60, 12490], [100, 16490]], "o": "bergamot, sečuanski biber, ambroksan"}, "kirke": {"b": "Tiziana Terenzi", "n": "Kirkè", "t": "#ECE2CC", "v": [[100, 23990]], "o": "marakuja, breskva, mošus, sandalovina"}, "cinnabar": {"b": "Estée Lauder", "n": "Cinnabar", "t": "#EFD9C0", "v": [[50, 8990]], "o": "karanfilić, cimet, tamjan, vanila"}, "intense-cafe": {"b": "Montale", "n": "Intense Café", "t": "#E2D7E3", "v": [[50, 9990], [100, 13990]], "o": "kafa, ruža, vanila, beli mošus"}, "my-way": {"b": "Giorgio Armani", "n": "My Way", "t": "#F0DBE0", "v": [[30, 7990], [50, 10990], [90, 14990]], "o": "cvet narandže, tuberoza, jasmin, vanila"}, "bal-dafrique": {"b": "Byredo", "n": "Bal d’Afrique", "t": "#E7E4DC", "v": [[50, 19990], [100, 27990]], "o": "bergamot, kadifica, vetiver, mošus"}, "good-girl": {"b": "Kilian Paris", "n": "Good Girl Gone Bad", "t": "#EEE7DF", "v": [[50, 26990]], "o": "jasmin, tuberoza, ruža, kajsija"}, "escentric02": {"b": "Escentric Molecules", "n": "Escentric 02", "t": "#E5E3DA", "v": [[30, 5990], [100, 12990]], "o": "ambroksan, vetiver, iris, tamjan"}, "musk-kashmir": {"b": "Attar Collection", "n": "Musk Kashmir", "t": "#E1E1DE", "v": [[100, 9990]], "o": "mošus, kašmir, ruža, oud"}, "pleasures": {"b": "Estée Lauder", "n": "Pleasures Intense", "t": "#EFD8E3", "v": [[50, 7490], [100, 10990]], "o": "božur, beli ljiljan, pačuli"}, "zara-oriental": {"b": "Zara", "n": "Woman Oriental", "t": "#EFE3CF", "v": [[100, 2990]], "o": "vanila, ambra, sandalovina"}};
  function rsd(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.') + ' RSD'; }
  function cenaZa(id, ml) { return MIR[id].v.filter(function (v) { return v[0] === ml; })[0][1]; }
  function katalog() {
    $$('.ml button').forEach(function (b) {
      b.addEventListener('click', function () { $$('button', b.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $('.cena', b.closest('.miris')).textContent = rsd(+b.dataset.c); });
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-dodaj]'); if (!b) return; var m = b.closest('[data-miris]');
      if (b.dataset.dodaj) dodaj(b.dataset.dodaj, +b.dataset.ml); else dodaj(m.dataset.miris, +$('.ml [aria-pressed=true]', m).dataset.ml);
    });
    var mr = $('#mreza'); if (!mr) return;
    var sve = $$('.miris', mr), q = $('#q'), nota = $('#nota'), red = $('#red'), f = 'sve', p = new URLSearchParams(location.search);
    function bez(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'dj'); }
    function najniza(e) { return Math.min.apply(null, MIR[e.dataset.miris].v.map(function (v) { return v[1]; })); }
    function primeni() {
      var t = bez(q.value.trim()), v = sve.filter(function (e) {
        var m = MIR[e.dataset.miris];
        return (f === 'sve' || e.dataset.g.split(' ').indexOf(f) >= 0) && (!nota.value || e.dataset.n.split(' ').indexOf(nota.value) >= 0) && (!t || bez(m.b + ' ' + m.n + ' ' + m.o + ' ' + (window.prevedi ? prevedi(m.o) : '')).indexOf(t) >= 0);
      });
      if (red.value) v.sort(function (a, b) { return (najniza(a) - najniza(b)) * (red.value === 'gore' ? 1 : -1); });
      sve.forEach(function (e) { e.hidden = v.indexOf(e) < 0; e.classList.remove('prvi', 'sirok'); });
      v.concat(sve.filter(function (e) { return e.hidden; })).forEach(function (e) { mr.appendChild(e); });
      /* red je uvek pun: ako nešto fali, prva kartica se raširi */
      var n = v.length, k = n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : n < 3 ? n || 1 : 4, s = n % k ? k - n % k + 1 : 1;
      mr.style.setProperty('--k', n === 1 ? 2 : k); if (n === 1) s = 2;
      if (n) { v[0].classList.add('prvi'); v[0].style.setProperty('--p', s); v[0].classList.toggle('sirok', s > 1); }
      mr.classList.toggle('neparno', n % 2 === 1); mr.hidden = !n; $('#nista').hidden = !!n;
      $$('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === f); });
    }
    $$('[data-f]').forEach(function (b) { b.addEventListener('click', function () { f = b.dataset.f; primeni(); }); });
    q.addEventListener('input', primeni); nota.addEventListener('change', primeni); red.addEventListener('change', primeni);
    $('[data-ponisti]').addEventListener('click', function () { f = 'sve'; q.value = nota.value = red.value = ''; primeni(); });
    if (p.get('nota')) nota.value = p.get('nota');
    primeni();
    if (location.hash) { var c = document.getElementById(location.hash.slice(1)); if (c) requestAnimationFrame(function () { c.scrollIntoView(); }); }
  }

  /* --- Korpa: pamti se u pregledaču, ista na svim stranama. Demo: ništa se ne šalje. */
  var korpa = [], nacin = 'kurir', unos = {}, dlg, jav, jt;
  try { korpa = JSON.parse(localStorage.getItem('etar-korpa') || '[]').filter(function (l) { return MIR[l.id] && MIR[l.id].v.some(function (v) { return v[0] === l.ml; }) && l.k > 0; }); } catch (e) {}
  function esc(s) { return s.replace(/[<>&"]/g, ''); }
  function broj() { return korpa.reduce(function (s, l) { return s + l.k; }, 0); }
  function sacuvaj() { try { localStorage.setItem('etar-korpa', JSON.stringify(korpa)); } catch (e) {} $$('[data-broj-k]').forEach(function (e) { e.textContent = broj(); e.hidden = !broj(); }); }
  function dodaj(id, ml) {
    var l = korpa.filter(function (x) { return x.id === id && x.ml === ml; })[0]; if (l) l.k++; else korpa.push({ id: id, ml: ml, k: 1 });
    sacuvaj(); jav.textContent = 'Dodato u korpu'; jav.classList.add('vidi'); clearTimeout(jt); jt = setTimeout(function () { jav.classList.remove('vidi'); }, 2000);
  }
  var X = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function crtajKorpu(gotovo) {
    var t = $('.k-telo', dlg), d = $('.k-dno', dlg), s = korpa.reduce(function (z, l) { return z + cenaZa(l.id, l.ml) * l.k; }, 0), bes = s >= 10000;
    if (gotovo || !korpa.length) {
      t.innerHTML = gotovo ? '<div class="k-prazno" tabindex="-1"><h3>Porudžbina je spremna</h3><p>' + gotovo + '</p><p>Ovo je demo sajt, pa se porudžbina ne šalje.</p></div>' : '<div class="k-prazno"><h3>Korpa je prazna</h3><p>Izaberite miris ili prvo rezervišite probu u butiku.</p></div>';
      d.innerHTML = '<a class="dugme puno" href="mirisi.html">Pogledajte mirise</a>'; return;
    }
    function opc(v, n, o, c) { return '<label class="nacin"><input type="radio" name="nacin" value="' + v + '"' + (nacin === v ? ' checked' : '') + '><span>' + n + '<small>' + o + '</small></span><span class="cena">' + (c ? rsd(c) : 'besplatno') + '</span></label>'; }
    t.innerHTML = korpa.map(function (l, i) {
      var m = MIR[l.id];
      return '<div class="stavka" style="--t:' + m.t + '"><span class="mali"><img src="img/' + l.id + '.webp" alt=""></span><div class="i1"><small data-ne-prevodi>' + m.b + '</small><b data-ne-prevodi>' + m.n + '</b><span>' + l.ml + ' ml</span><div class="kol"><button type="button" data-kol="' + i + '" data-d="-1" aria-label="Manje">−</button><output>' + l.k + '</output><button type="button" data-kol="' + i + '" data-d="1" aria-label="Više">+</button></div></div><div><span class="cena">' + rsd(cenaZa(l.id, l.ml) * l.k) + '</span><br><button type="button" class="ukl" data-ukl="' + i + '">Ukloni</button></div></div>';
    }).join('') + '<fieldset><legend>Način preuzimanja</legend>' + opc('kurir', 'Kurir po Beogradu', 'Istog dana, za porudžbine do 16 h', bes ? 0 : 390) + opc('posta', 'Dostava po Srbiji', '1–2 dana na kućnu adresu', bes ? 0 : 450) + opc('butik', 'Preuzimanje u butiku', 'Spremno za 2 sata', 0) + '</fieldset><fieldset class="k-polja"><legend>Primalac</legend><label>Ime i prezime<input name="ime" autocomplete="name"></label><label>Telefon<input name="tel" type="tel" autocomplete="tel"></label>' + (nacin === 'butik' ? '<label>Butik<select name="butik"><option value="Knez Mihailova 21">Beograd</option><option value="Zmaj Jovina 12">Novi Sad</option></select></label>' : '<label>Grad i adresa<input name="adresa" autocomplete="street-address"></label>') + '<p class="greska" role="alert" hidden></p></fieldset>';
    var dos = nacin === 'butik' || bes ? 0 : nacin === 'kurir' ? 390 : 450;
    d.innerHTML = '<div><span>Proizvodi</span><span class="cena">' + rsd(s) + '</span></div><div><span>Dostava</span><span class="cena">' + (dos ? rsd(dos) : 'besplatno') + '</span></div><div class="uk"><span>Ukupno</span><span class="cena">' + rsd(s + dos) + '</span></div><button class="dugme puno" type="submit">Poručite</button><p>Slanjem prihvatate <a href="privatnost.html">politiku privatnosti</a>.</p>';
    Object.keys(unos).forEach(function (k) { var e = $('[name="' + k + '"]', t); if (e) e.value = unos[k]; });
  }
  function korpaRadi() {
    jav = document.createElement('div'); jav.className = 'javi'; jav.setAttribute('role', 'status'); document.body.appendChild(jav);
    dlg = document.createElement('dialog'); dlg.className = 'korpa'; dlg.setAttribute('aria-label', 'Korpa');
    dlg.innerHTML = '<form novalidate><div class="k-vrh"><h2>Korpa</h2><button type="button" class="k-x" aria-label="Zatvori">' + X + '</button></div><div class="k-telo"></div><div class="k-dno"></div></form>';
    document.body.appendChild(dlg); sacuvaj();
    $$('[data-korpa]').forEach(function (b) { b.addEventListener('click', function () { crtajKorpu(); dlg.showModal(); H.style.overflow = 'hidden'; }); });
    dlg.addEventListener('close', function () { H.style.overflow = ''; });
    dlg.addEventListener('input', function (e) { if (e.target.name && e.target.name !== 'nacin') { unos[e.target.name] = e.target.value; e.target.removeAttribute('aria-invalid'); $('.greska', dlg).hidden = true; } });
    dlg.addEventListener('change', function (e) { if (e.target.name === 'nacin') { nacin = e.target.value; crtajKorpu(); $('[value=' + nacin + ']', dlg).focus(); } });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('.k-x')) { dlg.close(); return; }
      var k = e.target.closest('[data-kol]'), u = e.target.closest('[data-ukl]'), i;
      if (k) { i = +k.dataset.kol; korpa[i].k += +k.dataset.d; if (korpa[i].k < 1) korpa.splice(i, 1); } else if (u) korpa.splice(+u.dataset.ukl, 1); else return;
      sacuvaj(); crtajKorpu(); (k && $('[data-kol="' + k.dataset.kol + '"][data-d="' + k.dataset.d + '"]', dlg) || $('.k-x', dlg)).focus();
    });
    $('form', dlg).addEventListener('submit', function (e) {
      e.preventDefault(); var f = e.target, g = $('.greska', f); if (!g) return;
      function lose(n, t) { var p = f.elements[n]; p.setAttribute('aria-invalid', 'true'); g.textContent = t; g.hidden = false; p.focus(); }
      if (!f.elements.ime.value.trim()) return lose('ime', 'Unesite ime i prezime.');
      if (f.elements.tel.value.replace(/\D/g, '').length < 8) return lose('tel', 'Upišite broj na koji možemo da vam se javimo.');
      if (nacin !== 'butik' && !f.elements.adresa.value.trim()) return lose('adresa', 'Unesite grad i adresu.');
      korpa = []; sacuvaj();
      crtajKorpu(nacin === 'butik' ? 'Bočica vas čeka u butiku za 2 sata.' : nacin === 'kurir' ? 'Kurir bi vas pozvao sat vremena pre dolaska.' : 'Broj za praćenje bi stigao u poruci na vaš telefon.');
      $('.k-prazno', dlg).focus();
    });
  }
  korpaRadi(); katalog(); uvod(); kuca(); podloga(); vreme(); gradovi(); zakazi();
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
