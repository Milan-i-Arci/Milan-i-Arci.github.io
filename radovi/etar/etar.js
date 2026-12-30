/* Etar, parfimerija, Maks. Katalog je u podaci.js (window.MIR). */
(function () {
  var H = document.documentElement, D = document, MIR = window.MIR, ID = Object.keys(MIR), mirno = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, k) { return (k || D).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || D).querySelectorAll(s)); }
  function hm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
  function sada() {
    var d = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { d[x.type] = x.value; });
    return { dan: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(d.weekday), min: +d.hour * 60 + +d.minute };
  }
  var IK = {
    kor: '<path d="M6 8h12l-1 12H7zM9 8a3 3 0 0 1 6 0"/>', plus: '<path d="M12 5v14M5 12h14"/>', str: '<path d="M5 12h14M13 6l6 6-6 6"/>', stl: '<path d="M19 12H5M11 6l-6 6 6 6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', lupa: '<circle cx="11" cy="11" r="6"/><path d="M15.500 15.500L20 20"/>', pok: '<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-4 0-5-4-2.500-4S12 7 12 7s0-4 2.500-4S16 7 12 7z"/>',
    kur: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.500" r="1.800"/><circle cx="17" cy="17.500" r="1.800"/>', kuca: '<path d="M4 20V9l8-5 8 5v11zM9 20v-6h6v6"/>', kan: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>'
  };
  function ik(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + IK[n] + '</svg>'; }
  function rsd(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.') + ' RSD'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pun(id) { return MIR[id].b === 'Hugo Boss' ? MIR[id].n : MIR[id].b + ' ' + MIR[id].n; }
  function sr(id) { var v = MIR[id].v; return v[Math.min(1, v.length - 1)]; }
  function cenaZa(id, ml) { var c = MIR[id].v.filter(function (v) { return v[0] === ml; })[0]; return c ? c[1] : 0; }
  function sl(id, s, x) { return '<img src="img/p/' + id + '-m.webp" srcset="img/p/' + id + '-m.webp 720w, img/p/' + id + '.webp 1500w" sizes="' + (s || '(max-width:999px) 50vw, 25vw') + '" width="720" height="900" alt="' + esc(pun(id)) + '" data-ne-prevodi ' + (x || 'loading="lazy" decoding="async"') + '>'; }
  var POR = { svez: 'Sveži', cvet: 'Cvetni', slat: 'Slatki', drvo: 'Drveni', zacin: 'Začinski' }, POL = { f: 'Ženski', m: 'Muški', u: 'Uniseks' };
  /* cela fotografija je kartica; ime i cena su na njoj, note izađu na prelazak mišem */
  function kartica(id, s) {
    var m = MIR[id], v = sr(id);
    return '<article class="kar" data-miris="' + id + '" style="--b:' + m.c + '"><a href="miris.html?id=' + id + '">' + sl(id, s) + '<span class="kar-t"><small data-ne-prevodi>' + m.b + '</small><b data-ne-prevodi>' + m.n + '</b><span class="kar-n"><span>' + m.p[0].split(', ').slice(0, 2).concat(m.p[2].split(', ').slice(0, 1)).join(', ') + '</span></span><span class="kar-c"><span class="cena">' + rsd(v[1]) + '</span><i data-ne-prevodi>' + v[0] + ' ml</i></span></span></a><button type="button" class="plus" data-dodaj="' + id + '" data-ml="' + v[0] + '" aria-label="Dodajte u korpu">' + ik('plus') + '</button></article>';
  }
  function slicni(id, n) {
    var a = MIR[id], na = a.p.join(', ').split(', ');
    return ID.filter(function (x) { return x !== id && a.y !== 0 && MIR[x].y !== 0 || x !== id && a.y === 0; }).map(function (x) {
      var b = MIR[x], z = b.p.join(', ').split(', ').filter(function (q) { return na.indexOf(q) >= 0; });
      return { id: x, z: z, o: z.length + (b.f === a.f ? 2.5 : 0) + (b.g === a.g ? 2 : b.g === 'u' || a.g === 'u' ? .8 : -2) - (b.b === a.b ? 1.6 : 0) };
    }).sort(function (p, q) { return q.o - p.o; }).slice(0, n);
  }

  function zaglavlje() {
    var nav = $('#nav'), b = $('.burger'), v = $('.vrh'), y0 = scrollY; if (!b) return;
    function otvori(da) { nav.classList.toggle('otvoren', da); b.setAttribute('aria-expanded', da); }
    b.addEventListener('click', function () { otvori(!nav.classList.contains('otvoren')); });
    D.addEventListener('click', function (e) { if (!e.target.closest('.vrh') || e.target.closest('#nav a')) otvori(false); });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('otvoren')) { otvori(false); b.focus(); } });
    addEventListener('scroll', function () { v.classList.toggle('sabijen', scrollY > 60); }, { passive: true });
  }

  /* --- Otkrivanje pri skrolovanju: jednom i uvek do kraja */
  var oko = !mirno && window.IntersectionObserver ? new IntersectionObserver(function (z) { z.forEach(function (x) {
    if (!x.isIntersecting) return; var e = x.target; oko.unobserve(e); e.classList.add('ide'); e.classList.remove('ceka');
    setTimeout(function () { e.classList.remove('ide'); e.style.removeProperty('--k-d'); }, 1900);
  }); }, { rootMargin: '0px 0px -7% 0px' }) : null;
  function otkrij(k) {
    if (!oko) return;
    $$('.kar,.dva dl div,.mapa,[data-izron]', k).forEach(function (e) {
      if (!e.offsetParent || e.classList.contains('vidjen') || e.closest('.sina')) return; e.classList.add('vidjen'); var r = e.getBoundingClientRect(); if (r.top < innerHeight * .95) return;
      e.style.setProperty('--k-d', Math.min(5, Math.round(r.left / Math.max(1, innerWidth) * 4)) * .09 + 's'); e.classList.add('ceka'); oko.observe(e);
    });
  }

  /* --- Uvod: jedan film sa četiri parfema. Svaki stoji u svojoj boji, a boja sledećeg ga prekrije. Bez grafičke kartice radi isto. */
  function uvod() {
    var k = $('[data-uvod]'); if (!k) return;
    var S = 6.6, T = 2.2, P = $$('.prica', k), B = $$('[data-ide]', k), v = $('video', k), pl = $('.platno', k), sad = 0, vidi = true, n = P.length;
    var vr = innerWidth <= 820 ? 'm' : innerWidth * (devicePixelRatio || 1) > 2300 ? 'v' : 'd';
    function pokazi(i) { if (i === sad) return; sad = i; P.forEach(function (e, j) { e.classList.toggle('vidi', j === i); }); B.forEach(function (e, j) { e.setAttribute('aria-pressed', j === i); }); }
    function sat() {
      if (vidi && !v.paused) { var t = v.currentTime + T * .52, i = Math.floor(t / S) % n; if (!pl.classList.contains('skok-u')) { pokazi(i); B[i].style.setProperty('--p', (t % S) / S); } }
    }
    function pusti() { if (mirno || !vidi || D.hidden) return; var p = v.play(); if (p) p.catch(function () {}); }
    B.forEach(function (b, i) { b.addEventListener('click', function () {
      if (mirno || !v.duration) { pokazi(i); var q = 'img/film/uvod-' + (vr === 'm' ? 'm' : 'd') + (i ? '-' + i : '') + '.webp'; $('picture source', k).srcset = q; $('picture img', k).src = q; return; }
      pl.classList.add('skok-u'); pokazi(i); b.style.setProperty('--p', 0);
      setTimeout(function () {
        v.currentTime = i * S + .06;
        v.addEventListener('seeked', function f() { v.removeEventListener('seeked', f); function g() { pl.classList.remove('skok-u'); pusti(); } v.requestVideoFrameCallback ? (v.requestVideoFrameCallback(g), setTimeout(g, 300)) : g(); });
      }, 260);
    }); });
    if (!mirno) { v.src = 'img/film/uvod-' + vr + '.mp4'; v.addEventListener('playing', function () { k.classList.add('ide-film'); }); setInterval(sat, 90); pusti(); }
    new IntersectionObserver(function (z) { vidi = z[0].isIntersecting; if (vidi) pusti(); else v.pause(); }, { threshold: .1 }).observe(k);
    D.addEventListener('visibilitychange', function () { if (D.hidden) v.pause(); else pusti(); });
    /* telefon: film zauzme tačno onoliko koliko ostane, da naslov i dugme stanu iznad donje trake */
    var traka = $('.traka');
    function vrhU(e) { var y = 0; while (e && e !== k) { y += e.offsetTop; e = e.offsetParent; } return y; }
    function visina() {
      if (innerWidth > 820) return;
      var h = vrhU($('h1', k)), kraj = 0;
      P.forEach(function (e) { var d = $('.dugme', e); kraj = Math.max(kraj, vrhU(d) + d.offsetHeight - h); });
      var ima = H.clientHeight - (traka ? traka.offsetHeight : 0) - (k.getBoundingClientRect().top + scrollY) - kraj - 66 + 50;
      k.style.setProperty('--fv', Math.round(Math.max(200, Math.min(ima, innerWidth * 1.15))) + 'px');
    }
    var sir = innerWidth, vis = innerHeight; visina();
    addEventListener('resize', function () { if (innerWidth !== sir || Math.abs(innerHeight - vis) > 130) { sir = innerWidth; vis = innerHeight; visina(); } });
    addEventListener('load', visina); if (D.fonts) D.fonts.ready.then(visina);
    new MutationObserver(function () { setTimeout(visina, 60); }).observe(H, { attributes: true, attributeFilter: ['lang'] });
  }

  /* --- Police koje se listaju: strelice, prevlačenje mišem, prst */
  function sine() {
    $$('[data-sina]').forEach(function (s) {
      var r = $('.sina', s), l = $('[data-l]', s), d = $('[data-d]', s), x0 = 0, s0 = 0, vuce = false, dalje = false;
      if (s.dataset.sina) r.innerHTML = s.dataset.sina.split(' ').map(function (id) { return kartica(id, '(max-width:700px) 74vw, 26vw'); }).join('');
      function st() { if (l) { l.disabled = r.scrollLeft < 8; d.disabled = r.scrollLeft > r.scrollWidth - r.clientWidth - 8; } }
      function ko(z) { r.scrollBy({ left: z * Math.max(260, r.clientWidth * .7), behavior: mirno ? 'auto' : 'smooth' }); }
      if (l) { l.onclick = function () { ko(-1); }; d.onclick = function () { ko(1); }; } r.addEventListener('scroll', st, { passive: true }); st(); addEventListener('load', st);
      r.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button) return; vuce = true; dalje = false; x0 = e.clientX; s0 = r.scrollLeft; });
      addEventListener('pointermove', function (e) { if (!vuce) return; if (Math.abs(e.clientX - x0) > 5) { dalje = true; r.classList.add('vuce'); } if (dalje) r.scrollLeft = s0 - (e.clientX - x0); });
      addEventListener('pointerup', function () { vuce = false; r.classList.remove('vuce'); });
      r.addEventListener('click', function (e) { if (dalje) { e.preventDefault(); e.stopPropagation(); dalje = false; } }, true); r.addEventListener('dragstart', function (e) { e.preventDefault(); });
    });
  }

  /* --- Bina: strana stoji, a svaki korak skrola pokrene ceo prelaz do kraja (vek parfema, porodice) */
  function bine() {
    $$('[data-bina]').forEach(function (b) {
      var put = b.parentNode, S = $$('[data-scena]', b), G = $$('[data-gde]', b), n = S.length, sad = 0, red = 0, cek = 0, brk = $('.brojke', b);
      put.style.setProperty('--n', n);
      function broj(g) { if (!brk) return; String(g).split('').forEach(function (c, i) { brk.children[i].firstChild.style.transform = 'translate3d(0,-' + c * 10 + '%,0)'; }); brk.setAttribute('aria-label', g); }
      function stavi(i) {
        if (i === sad) return; var dole = i > sad, st = S[sad], no = S[i]; sad = i;
        S.forEach(function (e) { e.classList.remove('odlazi', 'gore'); });
        st.classList.toggle('gore', !dole); no.classList.toggle('gore', !dole); st.classList.add('odlazi'); st.classList.remove('vidi'); no.classList.remove('spremna'); void no.offsetWidth; no.classList.add('vidi');
        G.forEach(function (e, j) { if (j === i) e.setAttribute('aria-current', 'true'); else e.removeAttribute('aria-current'); });
        var g = G[i], tr = g && g.parentNode; if (tr && tr.scrollWidth > tr.clientWidth) tr.scrollTo({ left: g.offsetLeft - tr.clientWidth / 2 + g.offsetWidth / 2, behavior: 'smooth' });
        broj(no.dataset.scena);
      }
      function gde() {
        cek = 0; var r = put.getBoundingClientRect(), h = r.height - b.offsetHeight; if (h < 60) return;
        var i = Math.max(0, Math.min(n - 1, Math.floor((parseFloat(getComputedStyle(b).top) - r.top + 4) / h * n))), t = performance.now();
        if (i !== sad) { if (t < red) { cek = setTimeout(gde, red - t + 10); return; } red = t + (mirno ? 0 : 620); stavi(i > sad ? sad + 1 : sad - 1); if (sad !== i) cek = setTimeout(gde, 640); }
      }
      function na(i) { var h = put.offsetHeight - b.offsetHeight, y = put.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(b).top); red = 0; stavi(i); red = performance.now() + 900; H.style.scrollBehavior = 'auto'; scrollTo(0, y + h * (i + .5) / n); H.style.scrollBehavior = ''; }
      G.forEach(function (g, i) { g.addEventListener('click', function (e) { e.preventDefault(); na(i); }); });
      addEventListener('scroll', function () { if (!cek) gde(); }, { passive: true }); broj(S[0].dataset.scena); S[0].classList.add('vidi');
      var hs = location.hash.slice(1); if (hs) S.forEach(function (e, i) { if (e.id === hs && i) addEventListener('load', function () { na(i); }); });
      gde();
    });
  }

  /* --- Ako volite ovaj, probajte ova tri */
  function volite() {
    var k = $('[data-volite]'); if (!k) return; var r = $('.birani', k), izl = $('.predlozi', k), g = $('.voli-slika', k), L = k.dataset.volite.split(' ');
    r.innerHTML = L.map(function (id, i) { return '<button type="button" data-v="' + id + '" aria-pressed="' + !i + '">' + sl(id, '84px') + '<span data-ne-prevodi>' + MIR[id].n + '</span></button>'; }).join('');
    function daj(id, prvi) {
      $$('button', r).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === id); });
      var s = slicni(id, 3), n = D.createElement('div'); n.className = 'vs'; n.innerHTML = '<a href="miris.html?id=' + id + '">' + sl(id, '(max-width:820px) 92vw, 36vw') + '<span class="kar-t"><small data-ne-prevodi>' + MIR[id].b + '</small><b data-ne-prevodi>' + MIR[id].n + '</b></span></a>';
      g.appendChild(n); if (prvi || mirno) { while (g.children.length > 1) g.firstChild.remove(); } else { n.classList.add('ulazi'); n.addEventListener('animationend', function () { while (g.firstChild && g.firstChild !== n) g.firstChild.remove(); n.classList.remove('ulazi'); }); }
      izl.innerHTML = s.map(function (x, i) { var m = MIR[x.id], v = sr(x.id); return '<li style="--i:' + i + '"><a href="miris.html?id=' + x.id + '">' + sl(x.id, '140px') + '<span><small data-ne-prevodi>' + m.b + '</small><b data-ne-prevodi>' + m.n + '</b><span class="zaj"><span>Zajedničko</span><em>' + (x.z.length ? x.z.slice(0, 3).join(', ') : POR[m.f].toLowerCase()) + '</em></span><span class="cena">' + rsd(v[1]) + '</span></span></a><button type="button" class="plus" data-dodaj="' + x.id + '" data-ml="' + v[0] + '" aria-label="Dodajte u korpu">' + ik('plus') + '</button></li>'; }).join('');
    }
    r.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && b.getAttribute('aria-pressed') !== 'true') daj(b.dataset.v); }); daj(L[0], true);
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

  /* --- Dubina: velike slike kasne za okvirom; korak probe koji je u sredini se osvetli */
  function dubina() {
    if (mirno) return; var dub = $$('.grad .pomak,.tok .okvir img'), kor = $$('[data-tok] li'), z = $$('.zid>div'), c = 0; if (!dub.length && !kor.length && !z.length) return;
    function crtaj() {
      c = 0; var V = innerHeight;
      if (kor.length) { var n = 0, naj = 1e9; kor.forEach(function (e, i) { var r = e.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - V * .52); if (d < naj) { naj = d; n = i; } }); kor.forEach(function (e, i) { e.classList.toggle('sada', i === n); }); }
      dub.forEach(function (e) { var r = e.parentNode.getBoundingClientRect(); if (r.bottom < -100 || r.top > V + 100) return; var q = (r.top + r.height / 2) / V - .5; e.style.transform = 'translate3d(0,' + Math.round(Math.max(-.7, Math.min(.7, q)) * r.height * -.11) + 'px,0)'; });
      if (z.length && scrollY < V * 1.2) z.forEach(function (e, i) { e.style.transform = 'translate3d(' + Math.round((i % 2 ? 1 : -1) * scrollY * .32) + 'px,0,0)'; });
    }
    addEventListener('scroll', function () { if (!c) c = requestAnimationFrame(crtaj); }, { passive: true }); addEventListener('resize', crtaj); crtaj();
  }

  /* --- Katalog: pun red pri svakom filteru, kartice se presele umesto da skoče */
  function bez(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'dj').replace(/[’']/g, ''); }
  function katalog() {
    var mr = $('#mreza'); if (!mr) return;
    var q = $('#q'), marka = $('#marka'), red = $('#red'), pol = 'sve', por = 'sve', p = new URLSearchParams(location.search), kl = {}, prvi = true;
    var BR = ID.map(function (i) { return MIR[i].b; }).filter(function (b, i, a) { return a.indexOf(b) === i; }).sort(function (a, b) { return a.localeCompare(b); });
    marka.insertAdjacentHTML('beforeend', BR.map(function (b) { return '<option value="' + b + '" data-ne-prevodi>' + b + '</option>'; }).join(''));
    var zid = $('.zid'); if (zid) { var W = 'sauvage-elixir la-belle gabrielle eros-energy coco-mademoiselle ombre-leather flora acqua-profondo la-nuit|twilly no5-leau green-irish paradoxe h24 rose-goldea fahrenheit bright-crystal myslf'.split('|'); zid.innerHTML = W.map(function (r) { return '<div>' + r.split(' ').map(function (i) { return '<img src="img/p/' + i + '-m.webp" width="720" height="900" alt="" decoding="async">'; }).join('') + '</div>'; }).join(''); }
    ID.forEach(function (id) { var t = D.createElement('div'); t.innerHTML = kartica(id, '(max-width:999px) 50vw, (max-width:1400px) 48vw, 640px'); kl[id] = t.firstChild; kl[id].id = id; });
    function lista() {
      var t = bez(q.value.trim()), v = ID.filter(function (id) {
        var m = MIR[id], no = m.p.join(', ');
        return (pol === 'sve' || m.g === pol) && (por === 'sve' || m.f === por) && (!marka.value || m.b === marka.value) && (!t || bez(m.b + ' ' + m.n + ' ' + m.k + ' ' + no + ' ' + $('.kar-n', kl[id]).textContent).indexOf(t) >= 0);
      });
      if (red.value === 'novo') v.sort(function (a, b) { return MIR[b].y - MIR[a].y; });
      else if (red.value) v.sort(function (a, b) { return (sr(a)[1] - sr(b)[1]) * (red.value === 'gore' ? 1 : -1); });
      return v;
    }
    function primeni() {
      var v = lista(), n = v.length, k = n < 4 ? n || 1 : 4, vel = k === 4 ? n % 4 + (n > 24 ? 4 * Math.floor(n / 28) : 0) : 0, staro = {}, na = {};
      if (!prvi && !mirno) $$('.kar', mr).forEach(function (e) { var r = e.getBoundingClientRect(); if (r.bottom > -200 && r.top < innerHeight + 200) staro[e.id] = r; });
      /* velike kartice: prva i zatim ravnomerno; broj velikih je takav da poslednji red bude pun */
      for (var i = 0; i < vel; i++) na[n < 12 ? i : Math.round(i * (n - 6) / vel) + (i % 2 ? 1 : 0)] = 1;
      while (Object.keys(na).length < vel) { for (i = 0; na[i]; i++); na[i] = 1; }
      var f = D.createDocumentFragment(); v.forEach(function (id, i) { var e = kl[id]; e.classList.toggle('velika', !!na[i]); e.classList.toggle('desno', !!na[i] && i % 3 === 1 && n > 12); f.appendChild(e); });
      mr.replaceChildren(f); mr.style.setProperty('--k', k); mr.className = 'mreza n' + Math.min(n, 4); mr.hidden = !n; $('#nista').hidden = !!n;
      $('[data-ukupno]').textContent = n; 
      $$('[data-pol]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.pol === pol); }); $$('[data-por]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.por === por); });
      if (!prvi && !mirno) v.forEach(function (id, i) { var e = kl[id], r = e.getBoundingClientRect(), s = staro[id]; e.classList.remove('ceka'); if (r.top > innerHeight + 100 || r.bottom < 0) return; e.animate(s ? [{ transform: 'translate3d(' + (s.left - r.left) + 'px,' + (s.top - r.top) + 'px,0)' }, { transform: 'none' }] : [{ opacity: 0, transform: 'translate3d(0,40px,0)' }, { opacity: 1, transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.16,1,.3,1)', delay: s ? 0 : Math.min(8, i) * 25, fill: 'backwards' }); });
      if (prvi) otkrij(mr); prvi = false;
    }
    function gore() { var y = $('.alati').getBoundingClientRect().top + scrollY - 80; if (scrollY > y) scrollTo({ top: y, behavior: 'instant' }); }
    $$('[data-pol]').forEach(function (b) { b.addEventListener('click', function () { pol = b.dataset.pol; gore(); primeni(); }); });
    $$('[data-por]').forEach(function (b) { b.addEventListener('click', function () { por = b.dataset.por; gore(); primeni(); }); });
    q.addEventListener('input', primeni); marka.addEventListener('change', function () { gore(); primeni(); }); red.addEventListener('change', primeni);
    $('[data-ponisti]').addEventListener('click', function () { pol = por = 'sve'; q.value = marka.value = red.value = ''; primeni(); });
    if (POR[p.get('porodica')]) por = p.get('porodica'); if (POL[p.get('za')]) pol = p.get('za'); if (BR.indexOf(p.get('marka')) >= 0) marka.value = p.get('marka');
    primeni();
    var ha = location.hash.slice(1); if (kl[ha]) location.replace('miris.html?id=' + ha);
  }

  /* --- Strana jednog parfema */
  function strana() {
    var k = $('[data-strana-mirisa]'); if (!k) return;
    var id = new URLSearchParams(location.search).get('id'); if (!MIR[id]) id = 'sauvage';
    var m = MIR[id], v = sr(id), i = ID.indexOf(id), pre = ID[(i + ID.length - 1) % ID.length], sle = ID[(i + 1) % ID.length], F = ['Na početku', 'Posle pola sata', 'Do večeri'];
    D.title = pun(id) + ' | Etar'; H.style.setProperty('--b', m.c);
    k.innerHTML = '<div class="mi-slika"><div class="mi-okvir" data-lupa>' + sl(id, '(max-width:820px) 100vw, 50vw', 'fetchpriority="high"') + '</div></div><div class="mi-t"><nav class="mrvice"><a href="mirisi.html">Mirisi</a><a href="mirisi.html?marka=' + encodeURIComponent(m.b) + '" data-ne-prevodi>' + m.b + '</a></nav><h1 data-ne-prevodi>' + m.n + '</h1><p class="mi-pod"><span data-ne-prevodi>' + m.k + '</span><span>' + POL[m.g] + '</span><a href="note.html#' + m.f + '">' + POR[m.f] + '</a>' + (m.y ? '<span data-ne-prevodi>' + m.y + '</span>' : '') + '</p>'
      + '<div class="mi-kup"><div class="ml" role="group" aria-label="Zapremina">' + m.v.map(function (x) { return '<button type="button" data-ml="' + x[0] + '" data-c="' + x[1] + '" aria-pressed="' + (x === v) + '"><b data-ne-prevodi>' + x[0] + ' ml</b><span class="cena">' + rsd(x[1]) + '</span></button>'; }).join('') + '</div><div class="dugmad"><button type="button" class="dugme puno" data-dodaj="' + id + '" data-ml="' + v[0] + '">' + ik('kor') + '<span>U korpu</span><span class="cena">' + rsd(v[1]) + '</span></button><a class="dugme" href="poklon.html?miris=' + id + '">' + ik('pok') + 'Kao poklon</a></div><p class="mi-pr"><a href="butici.html?miris=' + id + '">Prvo ga probajte u butiku</a></p></div>'
      + '<h2>Kako se menja na koži</h2><ol class="put-nota">' + m.p.map(function (n, j) { return '<li data-izron><h3>' + F[j] + '</h3><p>' + n.split(', ').map(function (q) { return '<span>' + q + '</span>'; }).join('') + '</p></li>'; }).join('') + '</ol>'
      + '<ul class="mi-ob"><li>' + ik('kur') + '<span>Beograd istog dana, Srbija za 1–2 dana</span></li><li>' + ik('kor') + '<span>Uz svaku porudžbinu uzorak od 2 ml</span></li><li>' + ik('kuca') + '<span>Bočicu čuvamo 48 sati za probu, bez avansa</span></li></ul></div>';
    if (id === 'etar-oud') $('.put-nota', k).insertAdjacentHTML('afterend', '<p class="sta-je"><b>Šta je oud?</b> <span>Tamna smola drveta agar. Miriše na staro drvo, kožu i dim.</span></p>');
    $('.ml', k).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', this).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); var d = $('[data-dodaj]', k); d.dataset.ml = b.dataset.ml; $('.cena', d).textContent = rsd(+b.dataset.c); });
    var s = slicni(id, 4); $('[data-slicni]').innerHTML = s.map(function (x) { return kartica(x.id); }).join('');
    $('[data-sused]').innerHTML = [pre, sle].map(function (x, j) { return '<a href="miris.html?id=' + x + '">' + sl(x, '120px') + '<span><small>' + (j ? 'Sledeći' : 'Prethodni') + '</small><b data-ne-prevodi>' + MIR[x].n + '</b></span>' + ik(j ? 'str' : 'stl') + '</a>'; }).join('');
    /* lupa: ista fotografija, dva puta bliže, prati miš */
    var l = $('[data-lupa]', k), im = $('img', l); if (matchMedia('(hover:hover)').matches && !mirno) { l.addEventListener('pointerenter', function () { im.sizes = '1500px'; l.classList.add('blizu'); }); l.addEventListener('pointermove', function (e) { var r = l.getBoundingClientRect(); im.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; }); l.addEventListener('pointerleave', function () { l.classList.remove('blizu'); }); }
  }
  /* fotografija sa kartice preraste u fotografiju na strani parfema (pregledači koji to umeju) */
  D.addEventListener('click', function (e) { var a = e.target.closest('a[href^="miris.html"]'), s = a && $('img', a); if (!s || e.ctrlKey || e.metaKey) return; $$('.mi-okvir').forEach(function (x) { x.style.viewTransitionName = 'none'; }); s.style.viewTransitionName = 'parfem'; setTimeout(function () { s.style.viewTransitionName = ''; }, 1500); });

  /* --- Biranje parfema iz celog kataloga: pretraga i polica koja se lista (zakazivanje, poklon) */
  function birac(k, visina, kad) {
    var q = $('input[type=search]', k), r = $('.b-polica', k), iz = [];
    r.innerHTML = ID.map(function (id) { return '<button type="button" data-b="' + id + '" aria-pressed="false">' + sl(id, '150px') + '<span><small data-ne-prevodi>' + MIR[id].b + '</small><b data-ne-prevodi>' + MIR[id].n + '</b></span><i>' + ik('ok') + '</i></button>'; }).join('');
    var B = $$('button', r), ni = $('.b-nista', k);
    q.addEventListener('input', function () { var t = bez(q.value.trim()), n = 0; B.forEach(function (b) { var m = MIR[b.dataset.b]; b.hidden = !!t && bez(m.b + ' ' + m.n + ' ' + m.p.join(' ')).indexOf(t) < 0; if (!b.hidden) n++; }); r.scrollLeft = 0; ni.hidden = !!n; });
    function crt() { B.forEach(function (b) { b.setAttribute('aria-pressed', iz.indexOf(b.dataset.b) >= 0); }); }
    function uzmi(id, tiho) { var i = iz.indexOf(id); if (visina === 1) iz = [id]; else if (i >= 0) iz.splice(i, 1); else { if (iz.length >= visina) iz.shift(); iz.push(id); } crt(); if (!tiho) kad(iz, id); }
    r.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) uzmi(b.dataset.b); });
    var l = $('[data-l]', k), d = $('[data-d]', k); function ko(z) { r.scrollBy({ left: z * r.clientWidth * .8, behavior: mirno ? 'auto' : 'smooth' }); } l.onclick = function () { ko(-1); }; d.onclick = function () { ko(1); };
    return { uzmi: function (id) { uzmi(id); var b = $('[data-b="' + id + '"]', r); if (b) r.scrollLeft = b.offsetLeft - r.clientWidth / 2 + b.offsetWidth / 2; }, daj: function () { return iz; } };
  }

  /* --- Zakazivanje: do tri mirisa, butik, dan i sat; pozivnica sa strane sve vreme pokazuje izbor */
  function zakazi() {
    var f = $('[data-zakazi]'); if (!f) return;
    var butik = 'Beograd', dan = null, sat = '', dani = $('.dani', f), sati = $('.sati-b', f), mes = $('.mesta', f), KRAJ = { 'Beograd': 22, 'Novi Sad': 21 };
    function kad(d, o) { return new Intl.DateTimeFormat(H.lang || 'sr-Latn', Object.assign({ timeZone: 'UTC' }, o)).format(d); }
    function listaDana() {
      var q = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (p) { q[p.type] = +p.value; });
      var prvi = sada().min >= (KRAJ[butik] - 1) * 60 - 20 ? 1 : 0, l = []; for (var i = 0; i < 7; i++) l.push(new Date(Date.UTC(q.year, q.month - 1, q.day + i + prvi, 12)));
      l.danas = Date.UTC(q.year, q.month - 1, q.day, 12); return l;
    }
    function upisi() { $('[data-l=butik]', f).textContent = butik; $('[data-l=vreme]', f).textContent = sat; $('[data-l=dan]', f).textContent = kad(dan, { weekday: 'long', day: 'numeric', month: 'long' }); }
    function crtajDane() {
      var l = listaDana(); if (!dan || !l.some(function (d) { return +d === +dan; })) dan = l[0];
      dani.innerHTML = l.map(function (d) { return '<button type="button" data-ne-prevodi data-d="' + +d + '" aria-pressed="' + (+d === +dan) + '"><span>' + kad(d, { weekday: 'short' }) + '</span><b>' + d.getUTCDate() + '</b><span>' + kad(d, { month: 'short' }) + '</span></button>'; }).join(''); crtajSate(+dan === l.danas);
    }
    function crtajSate(danas) {
      var m = danas ? sada().min : 0, h = [], slob; for (var i = 10; i < KRAJ[butik]; i++) h.push({ t: i + ':00', ima: i * 60 > m + 20 });
      slob = h.filter(function (x) { return x.ima; }); if (!slob.some(function (x) { return x.t === sat; })) sat = (slob.filter(function (x) { return x.t === '17:00'; })[0] || slob[0]).t;
      sati.innerHTML = h.map(function (x) { return '<button type="button" data-ne-prevodi data-t="' + x.t + '" aria-pressed="' + (x.t === sat) + '"' + (x.ima ? '' : ' disabled') + '>' + x.t + '</button>'; }).join(''); upisi();
    }
    function crtajMesta(iz, novo) { mes.innerHTML = iz.length ? iz.map(function (id, i) { return '<span style="--i:' + (i - (iz.length - 1) / 2) + '"' + (id === novo ? ' class="novo"' : '') + '>' + sl(id, '200px') + '</span>'; }).join('') : '<p>Još niste izabrali miris. Ako želite, izabraćemo zajedno u butiku.</p>'; $('[data-l=mirisi]', f).innerHTML = iz.length ? iz.map(function (id) { return '<span data-ne-prevodi>' + MIR[id].n + '</span>'; }).join('') : '<span>Još ne znam</span>'; }
    var bi = birac($('.birac', f), 3, crtajMesta);
    function uzmiButik(n) { butik = n; $$('[data-butik]', f).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.butik === n); }); crtajDane(); }
    f.addEventListener('click', function (e) {
      var b = e.target.closest('[data-butik],[data-d][aria-pressed],[data-t]'); if (!b) return;
      if (b.dataset.butik) uzmiButik(b.dataset.butik); else if (b.dataset.d) { var x = b.dataset.d; dan = new Date(+x); crtajDane(); $('[data-d="' + x + '"]', dani).focus(); }
      else { sat = b.dataset.t; $$('button', sati).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); upisi(); }
    });
    $$('[data-biraj]').forEach(function (a) { a.addEventListener('click', function () { uzmiButik(a.dataset.biraj); }); });
    D.addEventListener('jezik', crtajDane);
    polja(f); f.addEventListener('submit', function (e) { e.preventDefault(); if (!proveri(f)) return; var o = $('.pozivnica', f); o.classList.add('potvrdjena'); $('[data-ime-g]', o).textContent = f.elements.ime.value.trim(); $('.po-kraj', o).hidden = false; $('.po-dug', o).hidden = true; o.scrollIntoView({ block: 'center', behavior: mirno ? 'auto' : 'smooth' }); $('.po-kraj', o).focus({ preventScroll: true }); });
    crtajMesta([]); crtajDane(); var q = new URLSearchParams(location.search).get('miris'); if (MIR[q]) { bi.uzmi(q); addEventListener('load', function () { $('#proba').scrollIntoView(); }); }
  }
  /* polja forme: greška tek posle pokušaja, nestaje dok se kuca */
  var GR = { ime: 'Unesite ime i prezime.', tel: 'Upišite broj na koji možemo da vam se javimo.', adresa: 'Unesite grad i adresu.' };
  function lose(p) { var v = p.value.trim(); return p.type === 'tel' ? v.replace(/\D/g, '').length < 8 : !v; }
  function poruka(p, g) { var m = p.parentNode.querySelector('.greska'); if (g) { p.setAttribute('aria-invalid', 'true'); m.textContent = GR[p.name]; m.hidden = false; } else { p.removeAttribute('aria-invalid'); m.hidden = true; } }
  function polja(f) { f.addEventListener('input', function (e) { var p = e.target; if (p.hasAttribute && p.hasAttribute('aria-invalid') && !lose(p)) poruka(p, false); }); }
  function proveri(f) { var l = $$('input[required]', f).filter(function (p) { var g = lose(p); poruka(p, g); return g; }); if (l.length) l[0].focus(); return !l.length; }
  function polje(n, t, tip, ac, v) { return '<label class="fp"><input name="' + n + '" type="' + tip + '" autocomplete="' + ac + '" placeholder=" " required value="' + esc(v || '') + '"><span>' + t + '</span><small class="greska" role="alert" hidden></small></label>'; }

  /* --- Poklon: kutija, parfem i čestitka se vide dok se slažu */
  function poklon() {
    var k = $('[data-poklon]'); if (!k) return; var id = 'coco-mademoiselle', kut = 'plava', t = $('textarea', k), ce = $('.cestitka p', k), KP = 490, ml = 0;
    function cena() { var v = sr(id); if (!cenaZa(id, ml)) ml = v[0]; $('.pk-ime', k).textContent = MIR[id].b + ' ' + MIR[id].n; $('[data-zap]', k).innerHTML = MIR[id].v.map(function (x) { return '<button type="button" data-ml="' + x[0] + '" aria-pressed="' + (x[0] === ml) + '" data-ne-prevodi>' + x[0] + ' ml</button>'; }).join(''); $('.pk-cena', k).textContent = rsd(cenaZa(id, ml) + KP); }
    function slika() { var o = $('.pk-foto', k), n = D.createElement('div'); n.className = 'nova'; n.innerHTML = sl(id, '(max-width:820px) 44vw, 24vw'); o.appendChild(n); while (o.children.length > 2) o.firstChild.remove(); }
    var bi = birac($('.birac', k), 1, function (iz) { id = iz[0]; ml = 0; cena(); slika(); });
    $$('[data-kutija]', k).forEach(function (b) { b.addEventListener('click', function () { kut = b.dataset.kutija; $$('[data-kutija]', k).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $$('.kutije img', k).forEach(function (x) { x.classList.toggle('vidi', x.dataset.k === kut); }); }); });
    $('[data-zap]', k).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { ml = +b.dataset.ml; cena(); } });
    t.addEventListener('input', function () { ce.textContent = t.value || t.placeholder; ce.classList.toggle('dug', t.value.length > 70); $('.pk-br', k).textContent = t.value.length + ' / 140'; }); ce.textContent = t.placeholder;
    new MutationObserver(function () { if (!t.value) ce.textContent = t.placeholder; }).observe(t, { attributes: true, attributeFilter: ['placeholder'] });
    $('[data-u-korpu]', k).addEventListener('click', function () { dodaj(id, ml, { k: kut, t: t.value.trim() }); });
    var q = new URLSearchParams(location.search).get('miris'); bi.uzmi(MIR[q] ? q : id);
  }

  /* --- Korpa: tri koraka, pamti se u pregledaču, ista na svim stranama. Demo: ništa se ne šalje. */
  var korpa = [], nacin = 'kurir', unos = {}, dlg, korak = 0, uzorak = '', KUT = { plava: 'Tamnoplava kutija', bela: 'Bela kutija', bordo: 'Bordo kutija' }, LIM = 10000;
  try { korpa = JSON.parse(localStorage.getItem('etar-korpa') || '[]').filter(function (l) { return MIR[l.id] && cenaZa(l.id, l.ml) && l.k > 0; }); } catch (e) {}
  function broj() { return korpa.reduce(function (s, l) { return s + l.k; }, 0); }
  function svega() { return korpa.reduce(function (z, l) { return z + (cenaZa(l.id, l.ml) + (l.p ? 490 : 0)) * l.k; }, 0); }
  function sacuvaj() { try { localStorage.setItem('etar-korpa', JSON.stringify(korpa)); } catch (e) {} $$('[data-broj-k]').forEach(function (e) { e.textContent = broj(); e.hidden = !broj(); }); }
  function dodaj(id, ml, p) {
    var l = korpa.filter(function (x) { return x.id === id && x.ml === ml && !x.p && !p; })[0]; if (l) l.k++; else korpa.unshift({ id: id, ml: ml, k: 1, p: p }); sacuvaj(); korak = 0; otvori(id);
  }
  function dostava() { return nacin === 'butik' || svega() >= LIM ? 0 : nacin === 'kurir' ? 390 : 450; }
  function zbir() { var d = dostava(); return '<dl class="k-zbir"><div><dt>Proizvodi</dt><dd class="cena">' + rsd(svega()) + '</dd></div><div><dt>Dostava</dt><dd class="cena">' + (d ? rsd(d) : 'besplatno') + '</dd></div><div class="uk"><dt>Ukupno</dt><dd class="cena">' + rsd(svega() + d) + '</dd></div></dl>'; }
  function crtaj(novi) {
    var t = $('.k-telo', dlg), d = $('.k-dno', dlg), s = svega(), h;
    if (!korpa.length && korak < 2) korak = 0;
    $$('.k-kor li', dlg).forEach(function (e, i) { e.classList.toggle('bio', i < korak); if (i === korak) e.setAttribute('aria-current', 'step'); else e.removeAttribute('aria-current'); }); $('.k-kor', dlg).hidden = !korpa.length && korak < 2;
    if (korak === 2) {
      t.innerHTML = '<div class="k-gotovo" tabindex="-1"><span class="pecat"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36"/><path d="M25 41l10.500 10.500L56 30"/></svg></span><h3>Porudžbina je spremna</h3><p>' + (nacin === 'butik' ? 'Bočica vas čeka u butiku za 2 sata.' : nacin === 'kurir' ? 'Kurir bi vas pozvao sat vremena pre dolaska.' : 'Broj za praćenje bi stigao u poruci na vaš telefon.') + '</p><p class="k-demo">Ovo je demo sajt, pa se porudžbina ne šalje.</p></div>';
      d.innerHTML = '<button type="button" class="dugme puno" data-zatvori>Nastavite razgledanje</button>'; $('.k-gotovo', t).focus(); return;
    }
    if (!korpa.length) {
      t.innerHTML = '<div class="k-prazno"><h3>Korpa je prazna</h3><p>Ovo su tri parfema koja najčešće traže.</p><div class="k-pr">' + ['sauvage', 'coco-mademoiselle', 'one-million'].map(function (id) { return kartica(id, '160px'); }).join('') + '</div></div>'; d.innerHTML = '<a class="dugme puno" href="mirisi.html">Pogledajte mirise</a>'; return;
    }
    if (korak === 0) {
      var fali = LIM - s;
      h = '<div class="k-bes' + (fali <= 0 ? ' ima' : '') + '"><p>' + (fali > 0 ? '<span>Do besplatne dostave</span> <b class="cena">' + rsd(fali) + '</b>' : ik('ok') + '<span>Dostava je besplatna</span>') + '</p><i style="--p:' + Math.min(1, s / LIM) + '"></i></div><ul class="k-lista">' + korpa.map(function (l, i) {
        var m = MIR[l.id];
        return '<li' + (l.id === novi && !i ? ' class="nova"' : '') + '><a href="miris.html?id=' + l.id + '" tabindex="-1" aria-hidden="true">' + sl(l.id, '120px') + '</a><div class="k-op"><small data-ne-prevodi>' + m.b + '</small><b data-ne-prevodi>' + m.n + '</b><span data-ne-prevodi>' + m.k + ', ' + l.ml + ' ml</span>' + (l.p ? '<span class="k-pok">' + ik('pok') + '<span>' + KUT[l.p.k] + '</span></span>' + (l.p.t ? '<q data-ne-prevodi>' + esc(l.p.t) + '</q>' : '') : '') + '<div class="kol"><button type="button" data-kol="' + i + '" data-z="-1" aria-label="Manje">−</button><output>' + l.k + '</output><button type="button" data-kol="' + i + '" data-z="1" aria-label="Više">+</button></div></div><div class="k-des"><span class="cena">' + rsd((cenaZa(l.id, l.ml) + (l.p ? 490 : 0)) * l.k) + '</span><button type="button" class="ukl" data-ukl="' + i + '" aria-label="Ukloni">' + ik('kan') + '</button></div></li>';
      }).join('') + '</ul>';
      var uz = slicni(korpa[0].id, 3); if (!uz.some(function (x) { return x.id === uzorak; })) uzorak = uz[0].id;
      h += '<fieldset class="k-uz"><legend>Izaberite uzorak od 2 ml</legend><p>Dobijate ga uz porudžbinu, besplatno.</p><div>' + uz.map(function (x) { return '<label><input type="radio" name="uzorak" value="' + x.id + '"' + (x.id === uzorak ? ' checked' : '') + '>' + sl(x.id, '110px') + '<span data-ne-prevodi>' + MIR[x.id].n + '</span></label>'; }).join('') + '</div></fieldset>';
      t.innerHTML = h; d.innerHTML = zbir() + '<button type="button" class="dugme puno" data-korak="1">Dalje na dostavu' + ik('str') + '</button>'; return;
    }
    function opc(v, i, n, o, c) { return '<label class="nacin"><input type="radio" name="nacin" value="' + v + '"' + (nacin === v ? ' checked' : '') + '>' + ik(i) + '<span><b>' + n + '</b><small>' + o + '</small></span><span class="cena">' + (c ? rsd(c) : 'besplatno') + '</span></label>'; }
    var bes = s >= LIM;
    t.innerHTML = '<fieldset class="k-nac"><legend>Kako želite da preuzmete?</legend>' + opc('kurir', 'kur', 'Kurir po Beogradu', 'Istog dana, za porudžbine do 16 h', bes ? 0 : 390) + opc('posta', 'pok', 'Dostava po Srbiji', '1–2 dana na kućnu adresu', bes ? 0 : 450) + opc('butik', 'kuca', 'Preuzimanje u butiku', 'Spremno za 2 sata', 0) + '</fieldset><fieldset class="k-polja"><legend>Primalac</legend>' + polje('ime', 'Ime i prezime', 'text', 'name', unos.ime) + polje('tel', 'Telefon', 'tel', 'tel', unos.tel) + (nacin === 'butik' ? '<div class="k-but"><label><input type="radio" name="butik" value="bg" checked><span><b data-ne-prevodi>Beograd</b><small data-ne-prevodi>Knez Mihailova 21</small></span></label><label><input type="radio" name="butik" value="ns"><span><b data-ne-prevodi>Novi Sad</b><small data-ne-prevodi>Zmaj Jovina 12</small></span></label></div>' : polje('adresa', 'Grad i adresa', 'text', 'street-address', unos.adresa)) + '</fieldset>';
    d.innerHTML = zbir() + '<div class="k-dva"><button type="button" class="dugme" data-korak="0" aria-label="Nazad na korpu">' + ik('stl') + '</button><button class="dugme puno" type="submit">Poručite</button></div><p>Slanjem prihvatate <a href="privatnost.html">politiku privatnosti</a>.</p>';
  }
  function otvori(novi) { crtaj(novi); if (!dlg.open) { dlg.showModal(); H.style.overflow = 'hidden'; } $('.k-telo', dlg).scrollTop = 0; }
  function zatvori() { if (mirno) { dlg.close(); return; } dlg.classList.add('ide-van'); setTimeout(function () { dlg.classList.remove('ide-van'); dlg.close(); }, 280); }
  function korpaRadi() {
    dlg = D.createElement('dialog'); dlg.className = 'korpa'; dlg.setAttribute('aria-label', 'Korpa');
    dlg.innerHTML = '<form novalidate><div class="k-vrh"><h2>Korpa</h2><button type="button" class="k-x" data-zatvori aria-label="Zatvori">' + ik('x') + '</button></div><ol class="k-kor"><li>Izbor</li><li>Dostava</li><li>Potvrda</li></ol><div class="k-telo"></div><div class="k-dno"></div></form>';
    D.body.appendChild(dlg); sacuvaj();
    D.addEventListener('click', function (e) { var b = e.target.closest('[data-dodaj]'); if (b) { dodaj(b.dataset.dodaj, +b.dataset.ml || sr(b.dataset.dodaj)[0]); return; } if (e.target.closest('[data-korpa]')) { korak = 0; otvori(); } });
    dlg.addEventListener('close', function () { H.style.overflow = ''; if (korak === 2) korak = 0; }); dlg.addEventListener('cancel', function (e) { e.preventDefault(); zatvori(); });
    var f = $('form', dlg); polja(f);
    dlg.addEventListener('input', function (e) { if (/^(ime|tel|adresa)$/.test(e.target.name)) unos[e.target.name] = e.target.value; });
    dlg.addEventListener('change', function (e) { if (e.target.name === 'nacin') { nacin = e.target.value; crtaj(); $('[value=' + nacin + ']', dlg).focus(); } else if (e.target.name === 'uzorak') uzorak = e.target.value; });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-zatvori]')) { zatvori(); return; }
      var k = e.target.closest('[data-kol]'), u = e.target.closest('[data-ukl]'), g = e.target.closest('[data-korak]'), i;
      if (g) { korak = +g.dataset.korak; crtaj(); $('.k-telo', dlg).scrollTop = 0; $('.k-telo', dlg).classList.toggle('nazad', !korak); return; }
      if (k) { i = +k.dataset.kol; korpa[i].k += +k.dataset.z; if (korpa[i].k < 1) korpa.splice(i, 1); } else if (u) korpa.splice(+u.dataset.ukl, 1); else return;
      sacuvaj(); crtaj(); (k && $('[data-kol="' + k.dataset.kol + '"][data-z="' + k.dataset.z + '"]', dlg) || $('.k-x', dlg)).focus();
    });
    f.addEventListener('submit', function (e) { e.preventDefault(); if (korak !== 1 || !proveri(f)) return; korpa = []; sacuvaj(); korak = 2; crtaj(); });
  }
  $$('.po-b [data-id]').forEach(function (e) { var m = MIR[e.dataset.id]; e.innerHTML = '<small data-ne-prevodi>' + m.b + '</small><b data-ne-prevodi>' + m.n + '</b>'; });
  strana(); zaglavlje(); korpaRadi(); katalog(); uvod(); sine(); bine(); volite(); kuca(); podloga(); gradovi(); zakazi(); poklon(); dubina(); otkrij();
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
