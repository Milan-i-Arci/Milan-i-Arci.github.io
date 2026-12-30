/* Film: između mirnih slika ide unapred iscrtan snimak, napred ili unazad, pa je gladak i bez grafičke kartice.
   Skrol samo bira mesto; prelaz koji krene uvek dođe do kraja. Nova mirna slika se dekodira i uključi ISPOD snimka,
   a snimak se sklanja tek kad je ona spremna, pa nema treptaja. Ako snimak ne može da krene, slike se pretope. */
(function () {
  var H = document.documentElement; if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; H.classList.add('js-film');
  var V = navigator.connection || {}, STEDI = V.saveData || /2g/.test(V.effectiveType || '');
  function usko() { return matchMedia('(max-width:820px),(max-aspect-ratio:9/10)').matches; }
  function sad(f) { requestAnimationFrame(function () { requestAnimationFrame(f); }); }
  [].forEach.call(document.querySelectorAll('[data-film]'), function (F) {
    var $$ = function (s) { return [].slice.call(F.querySelectorAll(s)); }, del = F.dataset.film.split(','), N = del.length + 1, jedan = 'jedan' in F.dataset, sl = $$('picture'), kor = $$('[data-korak]'), vid = $$('.prelaz'), pet = F.querySelector('.petlja'), kaz = F.querySelector('[data-kazaljka]');
    var na = 0, ide = false, blizu = false, vidi = false, uz = usko(), blob = {}, red = 0;
    function ime(i, nazad) { return 'film/' + del[i] + (uz && !jedan ? '-m' : '') + (nazad ? '-r' : '') + '.mp4'; }
    function cilj() { var r = F.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight))) * N, n = Math.min(N - 1, Math.floor(p)); if (n !== na && Math.abs(p - (n > na ? n : n + 1)) < .08) return na; return n; }
    /* snimci se skinu unapred, redom, čim strana bude mirna */
    function skini() {
      if (STEDI || !window.fetch) return; var u = []; del.forEach(function (d, i) { u.push(ime(i, 0)); }); del.forEach(function (d, i) { u.push(ime(i, 1)); });
      (function dalje() { var a = u.shift(); if (!a) return; if (blob[a]) return dalje(); fetch(a, { priority: 'low' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { blob[a] = URL.createObjectURL(b); if (!ide) spremi(); }).catch(function () { }).then(dalje); })();
    }
    /* sledeći i prethodni snimak uvek stoje učitani i premotani na početak */
    function nadji(u) { return vid.filter(function (v) { return v._u === u; })[0]; }
    function spremi() {
      var t = []; if (na < N - 1) t.push(ime(na, 0)); if (na > 0) t.push(ime(na - 1, 1));
      t.forEach(function (u) { if (!blob[u]) return; var v = nadji(u); if (!v) { v = vid.filter(function (x) { return t.indexOf(x._u) < 0 && !x.classList.contains('tu'); }).sort(function (a, b) { return (a._t || 0) - (b._t || 0); })[0]; if (!v) return; v._u = u; v.src = blob[u]; v.preload = 'auto'; v.load(); } else if (v.paused && v.currentTime > 0) v.currentTime = 0; v._t = ++red; });
    }
    function slika(n, odmah) { sl.forEach(function (p, i) { p.classList.toggle('odmah', !!odmah); p.classList.toggle('tu', i === n); }); }
    function gotova(n) { var i = sl[n].querySelector('img'); i.loading = 'eager'; return Promise.race([i.decode ? i.decode().catch(function () { }) : Promise.resolve(), new Promise(function (r) { setTimeout(r, 1200); })]); }
    function tekst(n) { kor.forEach(function (k, i) { var t = i === n; k.classList.toggle('tu', t); k.inert = !t; }); F.dataset.na = n < 0 ? 'x' : n; }
    function meta(n) {
      F.dataset.ka = n; F.dispatchEvent(new CustomEvent('korak', { detail: n }));
      if (!kaz) return; var v = +kor[n].dataset.visina; kaz.style.setProperty('--y', (1565 - v) / 1065 * 100 + '%'); kaz.firstElementChild.textContent = (v > 999 ? '1.' + String(v % 1000).padStart(3, '0') : v) + ' m';
    }
    function petlja() { if (!pet) return; if (na || ide || !vidi || STEDI || document.hidden) { if (na || !vidi) pet.pause(); return; } if (!pet.getAttribute('src')) { pet.src = uz ? pet.dataset.mob : pet.dataset.src; } var q = pet.play(); if (q) q.then(function () { if (!na && !ide) pet.classList.add('tu'); }).catch(function () { }); }
    function kreni() {
      if (ide || !vidi && !blizu) return; var c = cilj(); if (c === na) return; var s = c > na ? 1 : -1, n = na + s, v = nadji(ime(s > 0 ? na : n, s < 0)), krenuo = false, gotov = false, zamena = false;
      ide = true; tekst(-1);
      function kraj() { if (gotov) return; gotov = true; na = n; ide = false; petlja(); spremi(); if (cilj() !== na) kreni(); else tekst(na); }
      function pretopi() { if (gotov) return; if (v) { v.pause(); v.classList.remove('tu'); } gotova(n).then(function () { if (pet) pet.classList.remove('tu'); slika(n); setTimeout(kraj, 480); }); }
      if (!vidi || !v || Math.abs(c - na) > 1) { n = c; meta(n); return pretopi(); }
      meta(n); var spremna = gotova(n);
      /* pri kraju snimka mirna slika se uključi ispod njega */
      function ispod() { if (zamena) return; zamena = true; spremna.then(function () { slika(n, true); }); if (cilj() === n) tekst(n); }
      function zavrsi() { ispod(); spremna.then(function () { sad(function () { v.classList.remove('tu'); setTimeout(kraj, 170); }); }); }
      function prvi() { if (krenuo || gotov) return; krenuo = true; v.classList.add('tu'); if (pet) setTimeout(function () { pet.classList.remove('tu'); pet.pause(); }, 320); }
      function pusti() { if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(prvi); else v.addEventListener('timeupdate', prvi, { once: true }); var q = v.play(); if (q) q.catch(function () { if (!krenuo) { krenuo = true; pretopi(); } }); }
      v._t = ++red; v.onended = zavrsi; v.ontimeupdate = function () { if (!gotov && v.duration && v.currentTime > v.duration * .72) ispod(); };
      if (v.currentTime > .01 || v.seeking) { v.addEventListener('seeked', pusti, { once: true }); if (!v.seeking) v.currentTime = 0; } else pusti();
      setTimeout(function () { if (!krenuo) { krenuo = true; pretopi(); } }, 1500); setTimeout(function () { if (!gotov && v.classList.contains('tu')) { v.pause(); zavrsi(); } }, 8000);
    }
    na = cilj(); slika(na, true); tekst(na); meta(na);
    new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; petlja(); if (vidi) kreni(); }).observe(F);
    new IntersectionObserver(function (l, o) { if (l[l.length - 1].isIntersecting) { blizu = true; o.disconnect(); sl.forEach(function (p) { p.querySelector('img').loading = 'eager'; }); if (document.readyState === 'complete') skini(); else addEventListener('load', skini); } }, { rootMargin: '150% 0px' }).observe(F);
    addEventListener('scroll', kreni, { passive: true }); document.addEventListener('visibilitychange', petlja);
    addEventListener('resize', function () { if (usko() !== uz) { uz = usko(); if (!ide) vid.forEach(function (v) { v._u = ''; }); if (pet) { pet.removeAttribute('src'); pet.classList.remove('tu'); } skini(); petlja(); } kreni(); });
  });
})();
