/* Šetnja kroz dvorište (doba dana, sedam priča), zgrade, sijalice i snimak peći. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, H = document.documentElement, D = $('[data-dvor]'), rucno = false, sad = 0, izbor = $('[name=dud]');
  function o01(a) { return a < 0 ? 0 : a > 1 ? 1 : a; }
  /* doba dana na pogledu iz kapije */
  function doba(i) { if (i === sad) return; sad = i; D.dataset.sat = i; $$('[data-doba]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.doba === i); }); }
  $$('[data-doba]').forEach(function (b) { b.addEventListener('click', function () { rucno = true; doba(+b.dataset.doba); }); });

  /* šetnja: skrol bira stanicu (0 kapija, 1 do 7 dudovi, 8 kapija uveče). Prelaz kroz krošnju ide po vremenu i uvek se završi. */
  var BR = 9, TRAJE = 1.15, CAS = ['', '12 h', '12 h', '15 h', '15 h', '18 h', '20 h', '21 h', ''], lep = $('.lep'), GR = $$('.grana'), grana = GR[0], P = $$('[data-prica]'), pogled = $('.pogled'), na = 0, x = null, petlja = 0, pre = 0, blizu = false;
  function sloj(i) { return i > 0 && i < 8 ? P[i - 1] : pogled; }
  function cilj() { var r = D.getBoundingClientRect(), p = o01(-r.top / Math.max(1, r.height - innerHeight)) * (BR - 1), n = Math.round(p); return Math.abs(p - na) < .62 ? na : n; }
  function obelezi(n) { $$('.staza7 [data-dud]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.dud === n); }); if (CAS[n]) $('[data-cas]').textContent = CAS[n]; D.dataset.stanica = n; D.classList.toggle('u-hladu', n > 0 && n < 8); D.classList.toggle('mrak', n > 5); }
  function stani(n) { na = n; [pogled].concat(P).forEach(function (e) { var t = e === sloj(n); e.classList.toggle('vidi', t); e.classList.toggle('tu', t); e.inert = !t; e.style.clipPath = e.style.zIndex = ''; var i = e.querySelector('picture'); if (i && e !== pogled) i.style.transform = ''; }); GR.forEach(function (g) { g.style.visibility = 'hidden'; }); }
  function kadar(t) {
    petlja = 0; var dt = Math.min(.05, pre ? (t - pre) / 1000 : .016); pre = t;
    if (!x) {
      var c = cilj(); if (c === na) { pre = 0; return; }
      if (sloj(c) === sloj(na)) { doba(c === 8 ? 4 : 0); stani(c); obelezi(c); return vrti(); }
      x = { od: sloj(na), u: sloj(c), n: c, s: c > na ? 1 : -1, t: 0 };
      if (x.u === pogled) { rucno = false; doba(c === 8 ? 4 : 0); } x.od.classList.remove('tu'); x.od.inert = true; x.u.classList.add('vidi'); x.u.style.zIndex = 3; grana = GR[Math.max(c, na) > 5 ? 1 : 0]; grana.style.visibility = 'visible'; obelezi(c);
    }
    x.t = Math.min(1, x.t + dt / TRAJE); var e = x.t < .5 ? 2 * x.t * x.t : 1 - Math.pow(2 - 2 * x.t, 2) / 2, W = lep.clientWidth, g = grana.offsetWidth, m = x.s > 0 ? W + g / 2 - e * (W + g) : -g / 2 + e * (W + g), r = Math.max(0, Math.min(W, m));
    grana.style.transform = 'translate3d(' + (m - g / 2).toFixed(1) + 'px,0,0) rotate(' + ((.5 - e) * 7 * x.s).toFixed(2) + 'deg)';
    x.u.style.clipPath = x.s > 0 ? 'inset(0 0 0 ' + r.toFixed(1) + 'px)' : 'inset(0 ' + (W - r).toFixed(1) + 'px 0 0)';
    if (x.t >= 1) { var n = x.n; x = null; stani(n); } vrti();
  }
  function vrti() { if (!petlja && blizu) petlja = requestAnimationFrame(kadar); }
  function idiNa(n, brzo) { var r = D.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * n / (BR - 1), behavior: brzo ? 'instant' : 'smooth' }); }
  if (!MIRNO) {
    H.classList.add('uz-setnju'); stani(0); obelezi(0); addEventListener('scroll', vrti, { passive: true }); addEventListener('resize', vrti);
    new IntersectionObserver(function (l) { blizu = l[l.length - 1].isIntersecting; if (blizu) { var c = cilj(); if (Math.abs(c - na) > 1 && !x) { doba(c === 8 ? 4 : 0); stani(c); obelezi(c); } vrti(); } }).observe(D);
  }
  new IntersectionObserver(function (l, o) { if (l[0].isIntersecting) { o.disconnect(); D.querySelectorAll('img').forEach(function (m) { m.loading = 'eager'; if (m.decode) m.decode().catch(function () { }); }); } }, { rootMargin: '1200px' }).observe(D);
  $$('[data-dud]').forEach(function (b) { b.addEventListener('click', function () { var n = +b.dataset.dud; if (MIRNO) return P[n - 1].scrollIntoView(); idiNa(n, true); }); });
  $$('[data-sedi]').forEach(function (b) { b.addEventListener('click', function () { izbor.value = b.dataset.sedi; izbor.dispatchEvent(new Event('change', { bubbles: true })); $('#najava').scrollIntoView({ behavior: 'instant' }); var t = document.querySelector('[data-izbor="' + b.dataset.sedi + '"]'); if (t) t.focus({ preventScroll: true }); }); });

  /* jelovnik: gore se pali grupa koja se gleda */
  var GRU = $$('[data-grupe] a'), traka = $('[data-grupe]'), ziva = null;
  function pali(id) { GRU.forEach(function (a) { var t = a.hash === '#' + id; if (t && a !== ziva) { ziva = a; traka.scrollTo({ left: a.offsetLeft - traka.clientWidth / 2 + a.offsetWidth / 2, behavior: MIRNO ? 'auto' : 'smooth' }); } a.classList.toggle('tu', t); }); }
  var go = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) pali(e.target.id); }); }, { rootMargin: '-28% 0px -70% 0px' });
  $$('.karta section').forEach(function (s) { go.observe(s); });

  /* zgrade: svaka slika se razlije kao sok od duda preko prethodne; niz sam prođe jednom, dok ga gost ne dodirne */
  var Z = $('[data-zgrade]'), zd = $$('[data-z]'), zs = $$('[data-z-slika]'), zn = 0, sat = 0, dirnuto = MIRNO;
  function zgrada(n) { if (n === zn) return; zd.forEach(function (b, i) { b.setAttribute('aria-expanded', i === n); }); zs.forEach(function (f, i) { f.classList.remove('tu'); }); zs[zn].classList.add('stoji'); zs.forEach(function (f, i) { if (i !== zn) f.classList.remove('stoji'); }); void zs[n].offsetWidth; zs[n].classList.add('tu'); zn = n; }
  zd.forEach(function (b, i) { b.addEventListener('click', function () { dirnuto = true; clearInterval(sat); zgrada(i); }); });
  var krug = 0; new IntersectionObserver(function (l) { clearInterval(sat); if (dirnuto || !l[l.length - 1].isIntersecting) return; sat = setInterval(function () { if (++krug > 4) { dirnuto = true; clearInterval(sat); return zgrada(0); } zgrada(krug); }, 3400); }, { threshold: .45 }).observe(Z);

  /* pokreće se kad se vidi: mrlje, sijalice za slavlje, put od Sombora */
  if (!MIRNO) { H.classList.add('uz-pokret'); [['.zgrade', .3], ['[data-slavlje]', .45], ['[data-put]', .8]].forEach(function (q) { var e = $(q[0]); new IntersectionObserver(function (l, o) { if (l[l.length - 1].isIntersecting) { e.classList.add('krece'); o.disconnect(); } }, { threshold: q[1] }).observe(e); }); $$('.svici,.iskre').forEach(function (e) { new IntersectionObserver(function (l) { e.classList.toggle('zive', l[l.length - 1].isIntersecting); }).observe(e); }); }

  /* snimak peći radi samo dok se vidi */
  $$('[data-film]').forEach(function (v) { if (MIRNO || navigator.connection && navigator.connection.saveData) return; new IntersectionObserver(function (l) { if (!l[l.length - 1].isIntersecting) return v.pause(); if (!v.src) { v.src = matchMedia('(max-width:820px)').matches ? v.dataset.mob : v.dataset.src; v.addEventListener('playing', function () { v.classList.add('ide'); }, { once: true }); } var p = v.play(); if (p) p.catch(function () { }); }, { rootMargin: '200px' }).observe(v); });
})();
