/* Uvod: tri prava snimka, a između njih zid mehurića. Prelazi su unapred pripremljeni, pa ih pušta sam pregledač.
   Poslednja sličica prelaza je prva sličica sledećeg snimka, zato se spoj ne vidi. Skrol samo bira scenu; prelaz koji krene uvek dođe do kraja. */
(function () {
  var F = document.querySelector('[data-film]'), H = document.documentElement; if (!F || matchMedia('(prefers-reduced-motion:reduce)').matches) return; H.classList.add('js-film');
  var $$ = function (s) { return [].slice.call(F.querySelectorAll(s)); }, S = ['a', 'b', 'c'], n = S.length, pet = $$('.petlja'), kor = $$('[data-korak]'), okv = F.querySelector('.okvir'), V = navigator.connection || {}, STEDI = V.saveData || /2g/.test(V.effectiveType || '');
  var usko = u(), na = 0, x = null, vidi = true, blob = {}, pr = {}, krug = 0;
  function u() { return matchMedia('(max-width:820px),(max-aspect-ratio:9/10)').matches; }
  function ime(i) { return 'film/' + i + (usko ? '-m' : '') + '.mp4'; }
  function cilj() { var r = F.getBoundingClientRect(), p = Math.max(0, Math.min(.999, -r.top / Math.max(1, r.height - innerHeight))) * n, c = Math.floor(p); return c !== na && Math.abs(p - (c > na ? c : c + 1)) < .06 ? na : c; }
  function tekst(i) { kor.forEach(function (k, j) { k.classList.toggle('tu', i === j); k.inert = i !== j; }); }
  function pusti(v) { if (!v.src || STEDI) return; var q = v.play(); if (q) q.catch(function () { }); }
  function scena(i) { pet.forEach(function (v, j) { v.parentNode.classList.toggle('tu', i === j); if (i === j) { if (vidi) pusti(v); } else { v.pause(); if (v.src && v.currentTime) v.currentTime = 0; } }); }
  function izvori() {
    var moj = ++krug; pet.forEach(function (v, i) { v.onloadeddata = function () { v.classList.add('spremna'); if (i === na && vidi && !x) pusti(v); }; if (i === 0 && v.getAttribute('src') === ime(S[0])) { if (v.readyState > 1) v.onloadeddata(); return; } v.classList.remove('spremna'); if (!STEDI && i === 0) { v.src = ime(S[0]); v.load(); } }); if (STEDI) return;
    var red = ['ab', 'b', 'ba', 'bc', 'c', 'cb'];
    (function dalje() { var k = red.shift(); if (!k || moj !== krug) return; fetch(ime(k), { priority: 'low' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { if (moj !== krug) return; var a = URL.createObjectURL(b);
      if (k.length === 1) { var v = pet[S.indexOf(k)]; v.src = a; v.preload = 'auto'; v.load(); if (na === S.indexOf(k) && !x) pusti(v); }
      else { var e = pr[k]; if (!e) { e = pr[k] = document.createElement('video'); e.className = 'prelaz'; e.muted = e.playsInline = true; e.setAttribute('playsinline', ''); e.preload = 'auto'; okv.append(e); } e.src = a; e.load(); } }).catch(function () { }).then(dalje); })();
  }
  function kreni() {
    if (x || !vidi) return; var c = cilj(); if (c === na) return; var i = na + (c > na ? 1 : -1), v = pr[S[na] + S[i]], moj = x = {}; tekst(-1);
    function kraj() { if (x !== moj) return; na = i; scena(i); tekst(i); setTimeout(function () { if (v) { v.classList.remove('tu'); v.pause(); setTimeout(function () { v.currentTime = 0; }, 260); } x = null; kreni(); }, v ? 90 : 500); }
    if (!v || v.readyState < 3) { v = null; return kraj(); }
    v.playbackRate = Math.abs(c - na) > 1 ? 1.6 : 1; v.classList.add('tu'); var q = v.play(); if (q) q.catch(kraj);
    v.onended = kraj; setTimeout(function () { if (x === moj) kraj(); }, 4200);
  }
  na = cilj(); scena(na); tekst(na); if (document.readyState === 'complete') izvori(); else { pet[0].src = ime('a'); addEventListener('load', izvori); }
  pet[0].addEventListener('loadeddata', function () { pet[0].classList.add('spremna'); if (!na) pusti(pet[0]); }, { once: true });
  new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; if (vidi) { if (!x) pusti(pet[na]); kreni(); } else pet[na].pause(); }).observe(F);
  addEventListener('scroll', kreni, { passive: true }); addEventListener('resize', function () { if (u() !== usko) { usko = !usko; izvori(); } kreni(); });
})();
