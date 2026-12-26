/* Film: između mirnih slika ide unapred iscrtan snimak, napred ili unazad, pa je gladak i bez grafičke kartice.
   Skrol samo bira mesto; prelaz koji krene uvek dođe do kraja. Ako snimak ne može da krene, slike se pretope. */
(function () {
  var H = document.documentElement; if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; H.classList.add('js-film');
  var V = navigator.connection || {}, STEDI = V.saveData || /2g/.test(V.effectiveType || '');
  function usko() { return matchMedia('(max-width:820px),(max-aspect-ratio:9/10)').matches; }
  [].forEach.call(document.querySelectorAll('[data-film]'), function (F) {
    var $$ = function (s) { return [].slice.call(F.querySelectorAll(s)); }, del = F.dataset.film.split(','), N = del.length + 1, sl = $$('picture'), kor = $$('[data-korak]'), vid = $$('.prelaz'), pet = F.querySelector('.petlja'), pau = F.querySelector('[data-pauza]'), kaz = F.querySelector('[data-kazaljka]');
    var na = 0, ide = false, blizu = false, vidi = false, uz = usko(), blob = {}, stao = false, broj = 0;
    function ime(i, nazad) { return 'film/' + del[i] + (uz ? '-m' : '') + (nazad ? '-r' : '') + '.mp4'; }
    function cilj() { var r = F.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight))) * N, n = Math.min(N - 1, Math.floor(p)); if (n !== na && Math.abs(p - (n > na ? n : n + 1)) < .08) return na; return n; }
    /* snimci se skinu unapred, redom, čim strana bude mirna */
    function skini() {
      if (STEDI || !window.fetch) return; var red = []; del.forEach(function (d, i) { red.push(ime(i, 0)); }); del.forEach(function (d, i) { red.push(ime(i, 1)); });
      (function dalje() { var u = red.shift(); if (!u) return; if (blob[u]) return dalje(); fetch(u, { priority: 'low' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { blob[u] = URL.createObjectURL(b); if (!ide) spremi(); }).catch(function () { }).then(dalje); })();
    }
    function stavi(v, u) { if (!blob[u]) { v._u = ''; return; } if (v._u !== u) { v._u = u; v.src = blob[u]; v.preload = 'auto'; v.load(); } }
    function spremi() { if (na < N - 1) stavi(vid[0], ime(na, 0)); if (na > 0) stavi(vid[1], ime(na - 1, 1)); }
    function slika(n, odmah) { sl.forEach(function (p, i) { p.classList.toggle('odmah', !!odmah); p.classList.toggle('tu', i === n); }); }
    function tekst(n) { kor.forEach(function (k, i) { var t = i === n; k.classList.toggle('tu', t); k.inert = !t; }); F.dataset.na = n < 0 ? 'x' : n; }
    function visina(n) { if (!kaz) return; var v = +kor[n].dataset.visina; kaz.style.setProperty('--y', (1565 - v) / 1065 * 100 + '%'); kaz.firstElementChild.textContent = (v > 999 ? '1.' + String(v % 1000).padStart(3, '0') : v) + ' m'; }
    function petlja() { if (!pet) return; var t = na === 0 && !ide && vidi && !stao && !STEDI && !document.hidden; if (!t) { if (na || stao || !vidi) pet.pause(); return; } if (!pet.src) { pet.src = uz ? pet.dataset.mob : pet.dataset.src; pet.addEventListener('playing', function () { pet.classList.add('tu'); if (pau) pau.hidden = false; }, { once: true }); } var q = pet.play(); if (q) q.catch(function () { }); }
    function kreni() {
      if (ide || !vidi && !blizu) return; var c = cilj(); if (c === na) return; var s = c > na ? 1 : -1, n = na + s, v = vid[s > 0 ? 0 : 1], u = ime(s > 0 ? na : n, s < 0), dalje = Math.abs(c - na), id = ++broj, gotov = false;
      ide = true; tekst(-1); visina(n);
      function kraj() { if (gotov) return; gotov = true; na = n; slika(n, true); if (pet && n === 0) { pet.classList.add('tu'); } requestAnimationFrame(function () { requestAnimationFrame(function () { vid.forEach(function (x) { x.classList.remove('tu'); }); ide = false; spremi(); petlja(); if (cilj() !== na) kreni(); else tekst(na); }); }); }
      function pretopi() { if (gotov || id !== broj) return; if (pet && n) pet.classList.remove('tu'); slika(n); setTimeout(kraj, 460); }
      if (!vidi || !blob[u] || dalje > 2) { if (dalje > 2 || !vidi) { n = c; visina(n); } return pretopi(); }
      stavi(v, u); v.playbackRate = dalje > 1 ? 1.9 : 1; var krenuo = false;
      function prvi() { if (krenuo || gotov) return; krenuo = true; v.classList.add('tu'); if (pet) setTimeout(function () { pet.classList.remove('tu'); pet.pause(); }, 300); }
      if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(prvi); else v.addEventListener('timeupdate', prvi, { once: true });
      v.onended = kraj; v.ontimeupdate = function () { if (!gotov && v.duration && v.currentTime > v.duration * .74 && cilj() === n) tekst(n); };
      try { v.currentTime = 0; } catch (e) { } var q = v.play(); if (q) q.catch(function () { v.classList.remove('tu'); pretopi(); });
      setTimeout(function () { if (!krenuo) { v.pause(); pretopi(); } }, 1500); setTimeout(function () { if (!gotov && id === broj) { v.pause(); kraj(); } }, 9000);
    }
    if (pau) pau.addEventListener('click', function () { stao = !stao; pau.classList.toggle('stoji', stao); if (stao) pet.pause(); else petlja(); });
    na = cilj(); slika(na, true); tekst(na); visina(na);
    new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; petlja(); if (vidi) kreni(); }).observe(F);
    new IntersectionObserver(function (l, o) { if (l[l.length - 1].isIntersecting) { blizu = true; o.disconnect(); sl.forEach(function (p) { p.querySelector('img').loading = 'eager'; }); if (document.readyState === 'complete') skini(); else addEventListener('load', skini); } }, { rootMargin: '150% 0px' }).observe(F);
    addEventListener('scroll', kreni, { passive: true }); document.addEventListener('visibilitychange', petlja);
    addEventListener('resize', function () { if (usko() !== uz) { uz = usko(); vid.forEach(function (v) { v._u = ''; }); if (pet) { pet.removeAttribute('src'); pet.classList.remove('tu'); } skini(); petlja(); } kreni(); });
  });
})();
