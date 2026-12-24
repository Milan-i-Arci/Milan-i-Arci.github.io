/* Tri bođoša, Maks: sadržaj, pismo, radno vreme, mapa i vođenje scene. */
(function () {
  var H = document.documentElement, D = window.SADRZAJ || {}, Q = location.search;
  var mirno = matchMedia('(prefers-reduced-motion: reduce)').matches; if (mirno) H.classList.add('mirno');
  function $(s, k) { return (k || document).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function pokusaj(f) { try { f(); } catch (e) { if (window.console) console.warn('Deo sadržaja nije učitan:', e.message); } }

  /* --- Radno vreme. Računa se po satu u Somboru, sa praznicima i radom posle ponoći. */
  var DANI = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'cetvrtak', 'petak', 'subota'];
  var KADA = ['u nedelju', 'u ponedeljak', 'u utorak', 'u sredu', 'u četvrtak', 'u petak', 'u subotu'];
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
  function h(x) { x = x % 24; var m = Math.round((x % 1) * 60); return Math.floor(x) + (m ? ':' + (m < 10 ? '0' : '') + m : '') + ' h'; }
  function stanje(t) {
    var juce = sati(pomeri(t.datum, -1)), danas = sati(t.datum), do_ = null;
    if (juce && t.sat + 24 < juce[1]) do_ = juce[1] - 24; else if (danas && t.sat >= danas[0] && t.sat < danas[1]) do_ = danas[1];
    if (do_ !== null) return [true, 'Otvoreno do ' + (do_ % 24 === 0 ? 'ponoći' : h(do_))];
    if (danas && t.sat < danas[0]) return [false, 'Zatvoreno, otvaramo u ' + h(danas[0])];
    for (var i = 1; i < 15; i++) { var d = pomeri(t.datum, i), s = sati(d); if (s) return [false, 'Zatvoreno, otvaramo ' + (i === 1 ? 'sutra' : i < 7 ? KADA[dan(d)] : +d.slice(8) + '. ' + +d.slice(5, 7) + '.') + ' u ' + h(s[0])]; }
    return [false, 'Trenutno ne radimo'];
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
    if (D.telefon) { $$('a[href^="tel:"]').forEach(function (a) { a.href = 'tel:' + broj(D.telefon); }); $('[data-tel]').textContent = D.telefon; }
    if (D.viber) $$('a[href^="viber:"]').forEach(function (a) { a.href = 'viber://chat?number=' + encodeURIComponent(broj(D.viber)); });
  });
  pokusaj(function () {
    $$('[data-dan]').forEach(function (e) { var v = (D.radnoVreme || {})[e.dataset.dan], r = raspon(v); $('dd', e).textContent = r ? String(v).replace(/\s*-\s*/, '–') + ' h' : 'zatvoreno'; });
    var t = sada().datum, sl = (D.praznici || []).filter(function (x) { return x && x.datum >= t && x.datum <= pomeri(t, 21); }).sort(function (a, b) { return a.datum < b.datum ? -1 : 1; });
    if (sl.length) { var e = $('[data-izuzetak]'); e.hidden = false; e.textContent = sl.map(function (x) { var r = raspon(x.radi); return +x.datum.slice(8) + '. ' + +x.datum.slice(5, 7) + '. ' + (x.naziv ? x.naziv + ', ' : '') + (r ? String(x.radi).replace(/\s*-\s*/, '–') + ' h' : 'ne radimo'); }).join('; ') + '.'; }
  });
  pokusaj(function () {
    if (!Array.isArray(D.meni) || !D.meni.length) return;
    var k = $('[data-meni]'), list = $('.bez', k), nov = document.createDocumentFragment();
    D.meni.forEach(function (g) {
      if (!g || !Array.isArray(g.jela)) return; var s = document.createElement('section'), n = document.createElement('h3'), u = document.createElement('ul'); n.textContent = g.grupa || ''; s.append(n, u);
      g.jela.forEach(function (j) {
        if (!j || !j.naziv) return; var li = document.createElement('li'), r = document.createElement('div'), a = document.createElement('span'), c = document.createElement('span');
        r.className = 'red'; c.className = 'cena'; a.textContent = j.naziv; if (j.bezMesa && list) a.append('\u00a0', list.cloneNode(true));
        c.textContent = j.cena > 0 ? String(Math.round(j.cena)).replace(/\B(?=(\d{3})+$)/g, '.') + ' RSD' : 'Pitajte osoblje'; r.append(a, c); li.append(r);
        if (j.opis) { var o = document.createElement('p'); o.textContent = j.opis; li.append(o); } u.append(li);
      }); nov.append(s);
    });
    if (nov.childNodes.length) { k.textContent = ''; k.append(nov); }
  });

  /* --- Pismo: ćirilica se dobija preslovljavanjem. Reči sa odvojenim n-j, l-j, d-ž upisati u IZUZECI. */
  var KLJUC = 'tri-bodosa:pismo', IZUZECI = { injekc: 'инјекц', 'nadživ': 'наджив', konjug: 'конјуг', RSD: 'РСД' }, SLOVA = {}, pismo = 'lat', cv = [], at = [], naslov = document.title;
  'a а b б c ц č ч ć ћ d д đ ђ e е f ф g г h х i и j ј k к l л m м n н o о p п r р s с š ш t т u у v в z з ž ж lj љ nj њ dž џ'.split(' ').forEach(function (x, i, n) { if (i % 2 === 0) { var c = n[i + 1]; SLOVA[x] = c; SLOVA[x[0].toUpperCase() + x.slice(1)] = SLOVA[x.toUpperCase()] = c.toUpperCase(); } });
  function cir(s) { s = s.replace(/(\d) h\b/g, '$1 č'); Object.keys(IZUZECI).forEach(function (k) { s = s.replace(new RegExp(k, 'g'), IZUZECI[k]); }); return s.replace(/lj|nj|dž|[a-zčćđšž]/gi, function (x) { return SLOVA[x] || x; }); }
  function p(s) { return pismo === 'cir' ? cir(s) : s; }
  try { if (localStorage.getItem(KLJUC) === 'cir') pismo = 'cir'; } catch (e) {}
  function primeni() {
    H.lang = pismo === 'cir' ? 'sr-Cyrl' : 'sr-Latn'; document.title = p(naslov);
    cv.forEach(function (c) { c[0].data = p(c[1]); }); at.forEach(function (a) { a[0].setAttribute(a[1], p(a[2])); });
    $('[data-kod]').textContent = pismo === 'cir' ? 'Ћир' : 'Lat'; $$('[data-pismo]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.pismo === pismo); });
    osvezi(); H.classList.remove('ceka');
  }
  (function () {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) if (n.data.trim() && !n.parentElement.closest('script,[data-ostavi],[data-radi],[data-kod]')) cv.push([n, n.data]);
    $$('[aria-label],[title],[alt]').forEach(function (e) { ['aria-label', 'title', 'alt'].forEach(function (a) { if (e.getAttribute(a)) at.push([e, a, e.getAttribute(a)]); }); }); primeni();
  })();
  var jez = $('.jez'); $$('[data-pismo]').forEach(function (b) { b.addEventListener('click', function () { pismo = b.dataset.pismo; try { localStorage.setItem(KLJUC, pismo); } catch (e) {} primeni(); jez.open = false; }); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.jez')) jez.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && jez.open) { jez.open = false; $('summary', jez).focus(); } });
  setInterval(osvezi, 30000); document.addEventListener('visibilitychange', function () { if (!document.hidden) osvezi(); });

  /* --- Mapa tek na klik */
  $('[data-mapa-d]').addEventListener('click', function () {
    var f = document.createElement('iframe'); f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(D.mapa || 'Sombor') + '&output=embed'; f.title = 'Mapa'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; var k = $('[data-mapa]'); k.append(f); k.classList.add('otvorena');
  });

  /* --- Naslovna scena */
  var ulaz = $('[data-ulaz]'), bina = $('.scena'), platno = $('[data-platno]'), sala = $('[data-sala]'), video = $('video', sala), zavesa = $('[data-zavesa]'), senka = $('[data-senka]'), nas = $('[data-naslov]'), kraj = $('[data-kraj]'), kor = $$('[data-korak]'), ozn = $$('[data-oznaka]'), slike = $$('picture', $('[data-slike]'));
  var st = { p: 0 }, S = null, vidi = true, W = 0, V = 0, mis = [0, 0], usko = false;
  function o01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function prozor(P, a, b, c, d) { return o01((P - a) / (b - a)) * o01((d - P) / (d - c)); }
  function vidljivost(e, v, y) { e.style.opacity = v; e.style.visibility = v > .01 ? 'visible' : 'hidden'; if (y !== undefined) e.style.transform = y; }
  var KORACI = [[.27, .31, .385, .415], [.415, .45, .525, .555], [.555, .59, .655, .69]];
  function tekst(P) {
    if (mirno) return;
    var n = 1 - o01((P - .03) / .09), sr = usko ? '' : ' translateY(-46%)'; vidljivost(nas, n, 'translateY(' + (1 - n) * -60 + 'px)' + sr); senka.style.opacity = Math.max(n, usko ? 0 : .0);
    kor.forEach(function (e, i) { var k = KORACI[i], v = prozor(P, k[0], k[1], k[2], k[3]), y = (P < k[1] ? 1 - v : v - 1) * 46; vidljivost(e, v, 'translateY(' + y + 'px)' + (usko ? '' : ' translateY(-50%)')); });
    var dig = o01((P - .13) / .14) * (1 - o01((P - .72) / .13)); dig = dig * dig * (3 - 2 * dig);
    zavesa.style.opacity = dig * .93; sala.style.transform = 'scale(' + (1.02 + dig * .2) + ')';
    vidljivost(kraj, o01((P - .93) / .05), 'translateY(' + (1 - o01((P - .93) / .05)) * 30 + 'px)');
    var red = S ? 1 : 0; ozn.forEach(function (e, i) {
      var v = red * prozor(P, .315 + i * .016, .34 + i * .016, .655, .68), z = S && S.oz[i + 1]; if (z) vidljivost(e, v, 'translate(' + z[0].toFixed(1) + 'px,' + z[1].toFixed(1) + 'px) translate(-50%,0)');
    });
  }
  function slika(P) { var k = P < .2 ? 0 : P < .76 ? 1 : 2; slike.forEach(function (e, i) { e.classList.toggle('tu', i === k); if (i === k || P > .02) { var im = $('img', e); if (im.loading === 'lazy') im.loading = 'eager'; } }); }
  function mera() { W = bina.clientWidth; V = bina.clientHeight; usko = matchMedia('(max-width:820px),(max-aspect-ratio:9/10)').matches; if (S) S.velicina(W, V); }
  function pusti() { if (!mirno && vidi && !document.hidden) { var q = video.play(); if (q) q.catch(function () {}); } else video.pause(); }
  mera(); slika(0); tekst(0); pusti();

  /* tačkić miša blago ujednačen; na telefonu ostaje prirodan skrol */
  if (!mirno && window.gsap) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis && matchMedia('(pointer:fine)').matches) { var L = new Lenis({ lerp: .095, anchors: { offset: -90 } }); L.on('scroll', ScrollTrigger.update); gsap.ticker.add(function (t) { L.raf(t * 1000); }); gsap.ticker.lagSmoothing(0); }
    gsap.to(st, { p: 1, ease: 'none', scrollTrigger: { trigger: ulaz, start: 'top top', end: 'bottom bottom', scrub: .55 }, onUpdate: function () { if (!S) { slika(st.p); tekst(st.p); } } });
  }
  addEventListener('resize', mera);
  if (window.IntersectionObserver) new IntersectionObserver(function (z) { vidi = z[z.length - 1].isIntersecting; pusti(); if (vidi) vrti(); }).observe(ulaz);
  document.addEventListener('visibilitychange', pusti);
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') mis = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });

  /* 3D stiže posle svega. Slab uređaj ili uređaj bez grafike ostaje na unapred iscrtanim slikama. */
  function moze() {
    if (/[?&]3d=0/.test(Q) || mirno) return false; if (/[?&]3d=1/.test(Q)) return true;
    if (navigator.deviceMemory && navigator.deviceMemory < 3) return false; if (navigator.connection && navigator.connection.saveData) return false;
    try { var c = document.createElement('canvas').getContext('webgl2'); if (!c) return false; var i = c.getExtension('WEBGL_debug_renderer_info'), n = i ? c.getParameter(i.UNMASKED_RENDERER_WEBGL) : ''; var x = c.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return !/swiftshader|llvmpipe|basic render|software/i.test(n); } catch (e) { return false; }
  }
  function ucitaj(u) { return new Promise(function (ok, ne) { var s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = ne; document.head.append(s); }); }
  var vrtnja = 0, prosli = 0, mere = [], spreman = false;
  function odustani() { if (!S) return; H.classList.remove('zivo'); var x = S; S = null; slika(st.p); tekst(st.p); setTimeout(function () { try { x.ugasi(); } catch (e) {} }, 700); }
  function kadar(t) {
    vrtnja = 0; if (!S || !vidi || document.hidden) { prosli = 0; return; }
    if (prosli && spreman) { mere.push(t - prosli); if (mere.length === 70) { var m = mere.slice(20).sort(function (a, b) { return a - b; })[25]; mere = []; if (m > 48 && !/[?&]3d=1/.test(Q)) return odustani(); } } prosli = t;
    S.mis(mis[0], mis[1]); S.crtaj(st.p, t); tekst(st.p); vrti();
  }
  function vrti() { if (!vrtnja && S) vrtnja = requestAnimationFrame(kadar); }
  function pokreni() {
    if (!moze()) return;
    ucitaj('assets/js/scena.js').then(function () { return ucitaj('assets/js/scena-podaci.js'); }).then(function () {
      var x = TBScena.napravi(platno, window.SCENA_PODACI, { usko: innerWidth / innerHeight < .9 }); window.SCENA_PODACI = null;
      return x.slike.then(function () { x.velicina(W, V); return x.R.compileAsync ? x.R.compileAsync(x.S, x.C) : 0; }).then(function () { S = x; window.TBS = { S: x, st: st }; x.crtaj(st.p, performance.now()); requestAnimationFrame(function () { H.classList.add('zivo'); setTimeout(function () { spreman = true; }, 1200); vrti(); }); });
    }).catch(function (e) { console.warn('3D prizor nije pokrenut, ostaju slike.', e && e.message); });
    platno.addEventListener('webglcontextlost', function (e) { e.preventDefault(); H.classList.remove('zivo'); slika(st.p); });
    platno.addEventListener('webglcontextrestored', function () { H.classList.add('zivo'); vrti(); });
  }
  if (document.readyState === 'complete') setTimeout(pokreni, 60); else addEventListener('load', function () { setTimeout(pokreni, 60); });
})();
