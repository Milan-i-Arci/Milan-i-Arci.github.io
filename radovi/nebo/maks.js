/* Nebo, Maks: četiri površine u jednoj sobi, filmovi montaže, presek plafona, listanje vrsta i nalog za merenje */
(function () {
  var H = document.documentElement, N = window.NEBO, SO = N.SOBA, mirno = N.mirno, tacka = N.tacka, pr = N.pr;
  function $(s, k) { return (k || document).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function vidljiv(e, f, prag) { if (!window.IntersectionObserver) return f(true); new IntersectionObserver(function (z) { f(z[z.length - 1].isIntersecting); }, { threshold: prag || .3 }).observe(e); }
  var lako = H.classList.contains('lako'), skrol = 0;
  addEventListener('scroll', function () { skrol = performance.now(); }, { passive: true });
  function steg(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* --- Četiri površine: jedan plafon podeljen u četiri polja. Lampa visi sa njega, a odsjaj je njena slika u ogledalu:
     ista tačka sa druge strane plafona, tačno po perspektivi sobe. */
  (function () {
    var e = $('[data-cetiri]'); if (!e) return;
    var s = $('[data-ce-s]', e), p = $('.ce-p', e), polja = $$('.ce-t', e), dug = $$('[data-ce]', e), sv = $('.ce-l', e), la = $('.lampa', e);
    var g = [0, 1.55, 3.1, 4.65, 6.2], gc = g.slice(), lx = 3.9, ly = 3.7, cx = lx, cy = ly, W = 0, V = 0, raf = 0, dirnuto = 0, vid = false, sad = 2, VIS = .62;
    /* bez grafičke kartice svaki poseban sloj košta pri listanju: tamo se lampa crta u istu sliku */
    var T3 = lako ? 'translate(' : 'translate3d(', KR = lako ? 'px) ' : 'px,0) ';
    sv.innerHTML = '<path class="a"/><path class="b"/>';
    function mere() { var b = s.getBoundingClientRect(); if (!b.width) return; W = Math.max(b.width, b.height * 1.12 * 4 / 3); V = W * .75; p.style.width = W + 'px'; p.style.height = V + 'px'; p.style.left = (b.width - W) * (b.width < 821 ? .56 : .5) + 'px'; sv.setAttribute('viewBox', '0 0 100 100'); sv.setAttribute('preserveAspectRatio', 'none'); crtaj(); }
    function izaberi(i) { sad = i; var sir = innerWidth < 821 ? [.62, .127] : [.49, .17], x = 0; gc = [0]; for (var j = 0; j < 4; j++) { x += SO.x * (j === i ? sir[0] : sir[1]); gc.push(x); } gc[4] = SO.x; dug.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i); }); kreni(); }
    function crtaj() {
      if (!W) return; var d = '', i, BL = .62, z = SO.z - VIS;
      for (i = 0; i < 4; i++) { polja[i].style.clipPath = 'polygon(' + [tacka(g[i], SO.y, SO.z), tacka(g[i + 1], SO.y, SO.z), tacka(g[i + 1], BL, SO.z), tacka(g[i], BL, SO.z)].map(pr).join(',') + ')'; if (i) { var a = tacka(g[i], SO.y, SO.z), b = tacka(g[i], BL, SO.z); d += 'M' + a[0] * 100 + ' ' + a[1] * 100 + 'L' + b[0] * 100 + ' ' + b[1] * 100; } }
      $$('path', sv).forEach(function (q) { q.setAttribute('d', d); });
      var kr = tacka(cx, cy, SO.z), dl = tacka(cx, cy, z), og = tacka(cx, cy, SO.z + VIS), v = .30 * .458 / Math.max(.4, cy - .12) * W, kab = (dl[1] - kr[1]) * V;
      la.style.transform = T3 + dl[0] * W + 'px,' + dl[1] * V + KR + 'scale(' + (v / 150).toFixed(4) + ')'; $('i', la).style.height = kab / (v / 150) + 'px';
      polja.forEach(function (q, j) {
        var o = q.lastElementChild, t = q.dataset.t, m = t === 'matte' ? kr : og, r = t === 'matte' ? 5.4 : t === 'satin' ? 3 : 1;
        o.style.transform = T3 + m[0] * W + 'px,' + m[1] * V + KR + 'scale(' + (v / 150 * r).toFixed(4) + ',' + (v / 150 * r * (t === 'matte' ? .42 : 1)).toFixed(4) + ')';
      });
    }
    function korak(t) {
      raf = 0; if (!vid) return;
      /* dok se strana lista, lampa miruje: listanje ima prednost */
      if (t - skrol < 160 && t - dirnuto > 400) return kreni();
      if (!mirno && t - dirnuto > 3200) { lx = SO.x * (.5 + .40 * Math.sin(t / 2600)); ly = 3.6 + .55 * Math.sin(t / 3700); }
      var mr = 0; [[cx, lx], [cy, ly]].forEach(function (q, i) { var n = q[0] + (q[1] - q[0]) * .13; mr += Math.abs(q[1] - n); if (i) cy = n; else cx = n; });
      for (var i = 1; i < 4; i++) { var n2 = g[i] + (gc[i] - g[i]) * .13; mr += Math.abs(gc[i] - n2); g[i] = n2; }
      crtaj(); if (!mirno || mr > .004) kreni();
    }
    function kreni() { if (!raf && vid) raf = requestAnimationFrame(korak); }
    /* pokazivač -> mesto na plafonu: dubina iz visine na ekranu, pa širina */
    function gde(v) {
      var b = p.getBoundingClientRect(), u = (v.clientX - b.left) / b.width, w = (v.clientY - b.top) / b.height; dirnuto = performance.now();
      var f = .458 * (SO.z - VIS - 1.32) / Math.max(.05, (.5 - w) * .75 + .105); ly = steg(f + .12, 1.9, 5.0); lx = steg(3.25 + (u - .5) / .458 * (ly - .12) - (ly - .12) * .026, .25, SO.x - .25);
      for (var i = 0; i < 4; i++) if (lx >= g[i] && lx < g[i + 1] && i !== sad) { izaberi(i); break; } kreni();
    }
    s.addEventListener('pointermove', function (v) { if (v.pointerType === 'mouse' || v.buttons) gde(v); });
    s.addEventListener('pointerdown', gde);
    dug.forEach(function (b, i) { b.addEventListener('click', function () { izaberi(i); dirnuto = performance.now() + 1500; lx = (gc[i] + gc[i + 1]) / 2; ly = 3.6; kreni(); }); });
    izaberi(2); g = gc.slice(); if (window.ResizeObserver) new ResizeObserver(mere).observe(s); mere();
    vidljiv(s, function (v) { vid = v; e.classList.toggle('zivo', v); kreni(); }, .08);
  })();

  /* --- Montaža: korak na sredini ekrana pusti svoj snimak. Snimak uvek ide do kraja, unazad kad se skroluje naviše. */
  (function () {
    var e = $('[data-mf]'); if (!e) return;
    var sl = $$('.mf-o>img', e), li = $$('li', e), nas = $$('li h3', e), m = $$('.mf-m i', e), kut = $('.mf-v', e), mali = innerWidth < 821 ? '-m' : lako ? '-l' : '', sad = 0, cilj = 0, ide = false, ucit = false, F = {};
    function mirna(n) { sl.forEach(function (i, j) { i.classList.toggle('on', j === n); }); }
    function spremi() { if (ucit || mirno) return; ucit = true; ['1f', '2f', '3f', '3n', '2n', '1n'].forEach(function (k) { var v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.src = 'img/film/m' + k + mali + '.mp4'; kut.appendChild(v); F[k] = v; }); }
    function oznaci() { li.forEach(function (i, j) { i.classList.toggle('on', j === cilj); }); m.forEach(function (i, j) { i.classList.toggle('on', j <= cilj); }); }
    function dalje() {
      if (ide || sad === cilj) return; var nap = cilj > sad, novi = sad + (nap ? 1 : -1), v = F[nap ? novi + 'f' : sad + 'n'];
      /* veliki skok (npr. preko menija): bez niza snimaka, odmah na mirnu sliku */
      if (!v || v.error || v.readyState < 2) { sad = cilj; mirna(sad); return; }
      ide = true; var kraj = false;
      function gotovo() { if (kraj) return; kraj = true; sad = novi; (sl[novi].decode ? sl[novi].decode() : Promise.resolve()).catch(function () {}).then(function () { mirna(novi); requestAnimationFrame(function () { requestAnimationFrame(function () { v.classList.remove('on'); ide = false; dalje(); }); }); }); }
      v.onended = gotovo; setTimeout(gotovo, 5200); v.playbackRate = Math.abs(cilj - sad) > 1 ? 1.8 : 1;
      function kreni() { var pokazi = function () { v.classList.add('on'); }; if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(pokazi); else pokazi(); var q = v.play(); if (q) q.catch(gotovo); }
      if (v.currentTime > .01) { v.onseeked = function () { v.onseeked = null; kreni(); }; v.currentTime = 0; } else kreni();
    }
    function gledaj() { var c = innerHeight * .9, n = 0; nas.forEach(function (l, j) { if (l.getBoundingClientRect().top < c) n = j; }); if (n !== cilj) { cilj = n; oznaci(); dalje(); } }
    addEventListener('scroll', gledaj, { passive: true }); addEventListener('resize', gledaj); mirna(0); oznaci(); gledaj();
    if (window.IntersectionObserver) new IntersectionObserver(function (z) { if (z[0].isIntersecting) spremi(); }, { rootMargin: '900px' }).observe(e); else spremi();
  })();

  /* --- Presek: 44 kadra, plafon se razdvoji na slojeve kad uđe u ekran; linije vode do opisa */
  (function () {
    var e = $('[data-presek]'); if (!e) return;
    var K = 44, c = $('canvas', e), x = c.getContext('2d'), sl = [], stig = 0, k = 0, cilj = 0, raf = 0, t0 = 0, sv = $('.pk-l', e), li = $$('li', e), poc = false;
    var A = { beton: [357, 216, 250, 150], nosac: [629, 373, 1000, 250], profil: [898, 491, 1010, 440], traka: [820, 583, 1000, 630], platno: [367, 691, 260, 640], spot: [611, 799, 960, 860] };
    sv.innerHTML = '<g class="zar"><polyline points="261 551 511 612 1068 559"/><polyline points="261 551 511 612 1068 559"/></g>' + li.map(function (l) { var a = A[l.dataset.sloj]; if (!a) return ''; var d = a[2] > 650 ? 1256 : 44; l.style.setProperty('--y', a[3] / 10.4 + '%'); l.classList.add(d > 650 ? 'd' : 'l'); return '<path data-s="' + l.dataset.sloj + '" pathLength="1" d="M' + a[0] + ' ' + a[1] + 'L' + a[2] + ' ' + a[3] + 'H' + d + '"/><circle data-s="' + l.dataset.sloj + '" cx="' + a[0] + '" cy="' + a[1] + '" r="6"/>'; }).join('');
    function crtaj() { var i = sl[Math.round(k)]; if (i && i.gotova) { x.clearRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0); } }
    function ucitaj() { if (poc) return; poc = true; var mali = innerWidth < 821; if (mali) { c.width = 780; c.height = 624; } for (var i = 0; i < K; i++) (function (i) { var s = new Image(); s.onload = function () { (s.decode ? s.decode() : Promise.resolve()).catch(function () {}).then(function () { s.gotova = true; stig++; if (i === (mirno ? K - 1 : 0)) { k = i; crtaj(); } if (stig === K) kreni(); }); }; s.src = 'img/presek/' + (mali ? 'm' : 'v') + ('0' + i).slice(-2) + '.webp'; sl[i] = s; })(i); }
    function kreni() { if (stig < K || raf) return; if (mirno) { k = cilj; crtaj(); e.classList.toggle('otvoren', cilj > 0); return; } if (k === cilj) return; e.classList.toggle('otvoren', false); t0 = 0; var od = k, doo = cilj; raf = requestAnimationFrame(function f(t) { t0 = t0 || t; var q = Math.min(1, (t - t0) / 1900); k = od + (doo - od) * q; crtaj(); if (q < 1) raf = requestAnimationFrame(f); else { raf = 0; e.classList.toggle('otvoren', k > 0); if (cilj !== k) kreni(); else if (k === K - 1 && innerWidth > 820) { sl[k].className = 'pk-kraj'; sl[k].alt = ''; c.after(sl[k]); requestAnimationFrame(function () { c.style.visibility = 'hidden'; }); } } }); }
    if (window.IntersectionObserver) new IntersectionObserver(function (z) { if (z[0].isIntersecting) ucitaj(); }, { rootMargin: '800px' }).observe(e); else ucitaj();
    vidljiv($('.pk-s', e), function (v) { if (v) { cilj = K - 1; kreni(); } }, innerWidth < 821 ? .2 : .45);
    li.forEach(function (l) { ['pointerenter', 'pointerleave'].forEach(function (n, i) { l.addEventListener(n, function () { e.classList.toggle('biran', !i); $$('[data-s=' + l.dataset.sloj + ']', sv).forEach(function (q) { q.classList.toggle('on', !i); }); }); }); });
  })();

  /* --- Od poziva do plafona: koraci se smenjuju, crta pokazuje dokle se stiglo */
  (function () {
    var e = $('[data-putanja]'); if (!e) return;
    var li = $$('li', e), v = $('video', e), n = 0, vid = false, sat = 0, KOR = 4200;
    function stavi(i) { n = i; li.forEach(function (l, j) { l.classList.toggle('on', j === i); l.classList.toggle('bio', j < i); $('button', l).setAttribute('aria-expanded', j === i); }); }
    function dalje() { clearTimeout(sat); if (!vid || mirno) return; sat = setTimeout(function () { stavi((n + 1) % li.length); dalje(); }, KOR); }
    li.forEach(function (l, i) { $('button', l).addEventListener('click', function () { stavi(i); dalje(); }); });
    stavi(0); vidljiv(e, function (x) { vid = x; e.classList.toggle('zivo', x && !mirno); if (x) { if (!mirno) { if (!v.src) v.src = innerWidth < 760 ? v.dataset.mob : innerWidth * (devicePixelRatio || 1) > 2100 ? v.dataset.v : v.dataset.video; var q = v.play(); if (q) q.catch(function () {}); } } else v.pause(); dalje(); }, .25);
    /* na slabijem računaru snimak zastane dok se lista i odmah nastavi */
    if (lako && !mirno) { var ps = 0; addEventListener('scroll', function () { if (!vid) return; v.pause(); clearTimeout(ps); ps = setTimeout(function () { if (vid) { var q = v.play(); if (q) q.catch(function () {}); } }, 180); }, { passive: true }); }
  })();

  /* --- Vrste: soba stoji, a plafon se menja sa svakom vrstom kroz koju se prolazi */
  (function () {
    var e = $('.niz'); if (!e) return;
    var cl = $$('[data-niz]', e), ve = $$('[data-niz-link]', e), sad = -1, doba = '', nij = 'color';
    function tip(i) { return cl[i].dataset.niz === 'color' ? nij : cl[i].dataset.niz; }
    function stavi(i) { if (i === sad) return; sad = i; doba = ''; cl.forEach(function (a, j) { a.classList.toggle('on', j === i); }); ve.forEach(function (a, j) { if (j === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); N.S.postavi(tip(i), cl[i].dataset.kad); if (cl[i + 1]) N.spremi(tip(i + 1) + '-' + cl[i + 1].dataset.kad, N.S.sirina()).catch(function () {}); }
    function gledaj() { var c = innerHeight * .6, n = 0; cl.forEach(function (a, j) { if (a.getBoundingClientRect().top < c) n = j; }); stavi(n); }
    addEventListener('scroll', gledaj, { passive: true }); addEventListener('resize', gledaj);
    $$('[data-nij]', e).forEach(function (b) { b.addEventListener('click', function () { nij = b.dataset.nij; $$('[data-nij]', e).forEach(function (c) { c.setAttribute('aria-pressed', c === b); }); N.S.postavi(nij, N.S.kad); }); });
    var t = new URLSearchParams(location.search).get('tip'), m = t && document.getElementById(t); if (m) { H.style.scrollBehavior = 'auto'; m.scrollIntoView(); setTimeout(function () { H.style.scrollBehavior = ''; }, 60); }
    gledaj();
  })();

  /* --- Nalog za merenje: puni se dok posetilac bira, a soba pored dobija izabrani plafon */
  (function () {
    var f = $('[data-nalog]'); if (!f) return;
    var pl = $('#plafon'), pov = $('#povrsina'), dan = $('#dan'), vr = $('#vreme'), dani = $('[data-dani-izbor]'), q = new URLSearchParams(location.search);
    function upisi(k, v) { var e = $('[data-na=' + k + ']'); if (e.textContent === v) return; e.textContent = v; if (e.animate && !mirno) e.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' }); }
    function plafon(b, tiho) { $$('[data-pl]').forEach(function (c) { c.setAttribute('aria-pressed', c === b); }); pl.value = b.dataset.ime; upisi('plafon', b.dataset.ime); if (b.dataset.pl) N.S.postavi(b.dataset.pl, b.dataset.kad); }
    $$('[data-pl]').forEach(function (b) { b.addEventListener('click', function () { plafon(b); }); });
    var tr = q.get('plafon'), tb = tr && $('[data-pl="' + tr.replace(/\W/g, '') + '"]'); if (tb) plafon(tb); else pl.value = 'Još ne znam';
    function mere() { var v = String(Math.round(pov.value * 10) / 10).replace('.', ','); $('[data-na-m]').textContent = v + ' m²'; upisi('povrsina', v + ' m²'); }
    pov.addEventListener('input', mere); mere();
    /* narednih sedam dana, imena na jeziku strane */
    var danas = new Date(), izb = 1;
    function datum(i) { return new Date(danas.getFullYear(), danas.getMonth(), danas.getDate() + i); }
    function jez() { return H.lang || 'sr-Latn'; }
    function crtajDane() { dani.innerHTML = ''; for (var i = 0; i < 7; i++) (function (i) { var d = datum(i), b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', i === izb); b.setAttribute('data-ne-prevodi', ''); b.innerHTML = '<small>' + d.toLocaleDateString(jez(), { weekday: 'short' }) + '</small><b>' + d.getDate() + '</b><small>' + d.toLocaleDateString(jez(), { month: 'short' }) + '</small>'; b.addEventListener('click', function () { izb = i; $$('button', dani).forEach(function (c, j) { c.setAttribute('aria-pressed', j === i); }); termin(); }); dani.appendChild(b); })(i); }
    function termin() { var d = datum(izb); dan.value = d.getDate() + '. ' + (d.getMonth() + 1) + '. ' + d.getFullYear() + '.'; var e = $('[data-na=termin]'); e.setAttribute('data-ne-prevodi', ''); upisi('termin', d.toLocaleDateString(jez(), { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + vr.value); }
    $$('[data-vr]').forEach(function (b) { b.addEventListener('click', function () { vr.value = b.dataset.vr; $$('[data-vr]').forEach(function (c) { c.setAttribute('aria-pressed', c === b); }); termin(); }); });
    $('#adresa').addEventListener('input', function () { $('[data-na=adresa]').textContent = this.value.trim() || '…'; });
    crtajDane(); termin(); document.addEventListener('jezik', function () { crtajDane(); termin(); }); new MutationObserver(function () { crtajDane(); termin(); }).observe(H, { attributes: true, attributeFilter: ['lang'] });
  })();

  /* --- Naslovi se spuste kao platno kad uđu u ekran */
  if (!mirno) {
    var ceka = $$('main h2').filter(function (h) { if (h.closest('.niz,.nal') || h.getBoundingClientRect().top < innerHeight) return false; h.classList.add('spusti'); return true; });
    addEventListener('scroll', function () { if (ceka.length) ceka = ceka.filter(function (h) { if (h.getBoundingClientRect().top > innerHeight * .88) return true; h.classList.remove('spusti'); return false; }); }, { passive: true });
  }
  /* zaglavlje je providno preko filma, puno čim se krene naniže */
  var z = $('.s-pocetna .vrh'); if (z) { var gl = function () { z.classList.toggle('pun', scrollY > 60); }; addEventListener('scroll', gl, { passive: true }); gl(); }
})();
