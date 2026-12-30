/* Podstrane: točak godine, ostava, planer za slavlja, priča kroz godine i galerija. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); }, H = document.documentElement;
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches; if (!MIRNO) H.classList.add('uz-pokret');
  function jez() { var j = H.lang || 'sr-Latn'; return j === 'sr-Latn' || j === 'sr' ? 'sr-Latn-RS' : j; }
  function spremna(i) { i.loading = 'eager'; return i.decode ? i.decode().catch(function () { }) : Promise.resolve(); }

  /* točak: prvo se dekodira slika, pa se tek onda otvori krug iz središta točka */
  var G = $('[data-godina]');
  if (G) {
    var sl = $$('[data-g-sl]', G), tx = $$('[data-g-t]', G), dg = $$('[data-mes]', G), T = $('[data-tocak]', G), tk = $('.tocak-k', G), ug = 0, na = -1, red = 0;
    var idi = function (n, odmah) {
      var k = odmah ? n : ((n - ug) % 12 + 18) % 12 - 6; if (!odmah && !k) return; ug = odmah ? n : ug + k; n = ((ug % 12) + 12) % 12; tk.style.setProperty('--ug', ug);
      dg.forEach(function (b, i) { b.setAttribute('aria-pressed', i === n); }); tx.forEach(function (a, i) { a.classList.toggle('tu', i === n); a.inert = i !== n; });
      var ovo = ++red, pre = na; na = n;
      spremna($('img', sl[n])).then(function () {
        if (ovo !== red) return; var o = T.getBoundingClientRect(), g = G.getBoundingClientRect(); G.style.setProperty('--cx', o.left + o.width / 2 - g.left + 'px'); G.style.setProperty('--cy', o.top + o.height / 2 - g.top + 'px');
        sl.forEach(function (s) { s.classList.remove('bio', 'ide'); if (s.classList.contains('tu')) { s.classList.remove('tu'); s.classList.add('bio'); } }); sl[n].classList.remove('bio'); sl[n].classList.add('tu'); if (pre > -1) sl[n].classList.add('ide');
        [1, 11].forEach(function (d) { spremna($('img', sl[(n + d) % 12])); });
      });
    };
    dg.forEach(function (b, i) { b.addEventListener('click', function () { idi(i); }); });
    $$('[data-g-za]', G).forEach(function (b) { b.addEventListener('click', function () { idi(ug + +b.dataset.gZa); }); });
    G.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') idi(ug - 1); if (e.key === 'ArrowRight') idi(ug + 1); });
    var x0 = null; G.addEventListener('touchstart', function (e) { x0 = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true }); G.addEventListener('touchend', function (e) { if (!x0) return; var d = e.changedTouches[0].clientX - x0[0], y = e.changedTouches[0].clientY - x0[1]; x0 = null; if (Math.abs(d) > 45 && Math.abs(d) > Math.abs(y) * 1.4) idi(ug + (d < 0 ? 1 : -1)); });
    var imena = function () { for (var i = 0; i < 12; i++) { var d = new Date(2026, i, 1), c = '', p = ''; try { c = d.toLocaleDateString(jez(), { month: 'long' }); p = d.toLocaleDateString(jez(), { month: 'short' }).replace('.', ''); } catch (e) { continue; } $('[data-mesec-ime="' + i + '"]').textContent = c; $('span', dg[i]).textContent = p.slice(0, 4); dg[i].setAttribute('aria-label', c); } };
    imena(); document.addEventListener('jezik', imena); idi(new Date().getMonth(), true);
  }

  /* ostava */
  var O = $$('[data-ost]'); O.forEach(function (b) { b.addEventListener('click', function () { O.forEach(function (x) { x.setAttribute('aria-expanded', x === b); }); }); if (matchMedia('(hover:hover)').matches) b.addEventListener('mouseenter', function () { b.click(); }); });

  /* slavlja: osam gostiju po stolu, kad popune sedam dudova ostali idu u kuću */
  var N = $('[data-noc]');
  if (N) {
    var gs = $('#gosti'), st = $$('[data-st]', N), po = $('#povod');
    var racun = function () { var n = +gs.value; $('[data-gosti]').textContent = n; st.forEach(function (e, i) { var k = Math.max(0, Math.min(8, n - i * 8)); $('b', e).textContent = k; e.classList.toggle('pali', k > 0); }); $('[data-pod]').hidden = n > 56; $('[data-kuca]').hidden = n < 57; };
    gs.addEventListener('input', racun); addEventListener('pageshow', racun); racun();
    $$('[data-povod]').forEach(function (b) { b.addEventListener('click', function () { po.value = b.dataset.povod; $$('[data-povod]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }); });
  }
  if (!MIRNO) { var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('krece'); io.unobserve(e.target); } }); }, { threshold: .2 }); $$('.tipovi article').forEach(function (a) { io.observe(a); }); }

  /* godine se okreću dok se skroluje, a slika se razlije kao sok od duda */
  var V = $('[data-vremeplov]');
  if (V && !MIRNO) {
    var li = $$('li', V), cr = $$('.vp-c i', V), cf = $$('.brojac u', V), sad = -1, ceka = 0;
    var stani = function (n) { if (n === sad) return; var pre = sad; sad = n; var ovo = ++ceka; li[n].dataset.god.split('').forEach(function (c, i) { cf[i].style.setProperty('--n', c); }); cr.forEach(function (c, i) { c.classList.toggle('tu', i <= n); }); spremna($('img', li[n])).then(function () { if (ovo !== ceka) return; li.forEach(function (l) { if (l.classList.contains('tu')) { l.classList.remove('tu'); l.classList.add('stoji'); } else l.classList.remove('stoji'); }); li[n].classList.remove('stoji'); void li[n].offsetWidth; li[n].classList.add('tu'); if (li[n + 1]) spremna($('img', li[n + 1])); }); };
    var gde = function () { var r = V.getBoundingClientRect(), p = Math.max(0, Math.min(.999, -r.top / Math.max(1, r.height - innerHeight))); stani(Math.floor(p * li.length)); };
    addEventListener('scroll', gde, { passive: true }); addEventListener('resize', gde); gde();
  }

  /* galerija: stubovi se slažu po visini, izbor premešta slike */
  var Z = $('.zid');
  if (Z) {
    var sve = $$('a', Z), f = '', br = 0;
    var slozi = function (anim) {
      br = innerWidth < 700 ? 2 : innerWidth < 1200 ? 3 : 4; var S = [], vis = []; for (var i = 0; i < br; i++) { S.push(document.createElement('div')); vis.push(0); }
      var k = 0; sve.forEach(function (a) { var t = !f || a.dataset.v === f; a.hidden = !t; a.classList.remove('ulazi'); if (!t) { S[0].append(a); return; } var m = $('img', a), j = vis.indexOf(Math.min.apply(0, vis)); vis[j] += m.getAttribute('height') / m.getAttribute('width') + .03; S[j].append(a); if (anim) { a.style.animationDelay = Math.min(k++, 11) * 45 + 'ms'; a.classList.add('ulazi'); } });
      Z.textContent = ''; S.forEach(function (s) { Z.append(s); });
    };
    $$('[data-f]').forEach(function (b) { b.addEventListener('click', function () { f = b.dataset.f; $$('[data-f]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); slozi(true); }); });
    addEventListener('resize', function () { if ((innerWidth < 700 ? 2 : innerWidth < 1200 ? 3 : 4) !== br) slozi(); }); slozi(true);
  }
})();
