/* Ime na pločici prati posetioca kroz strane dok ne zatvori karticu. Noću (van radnog vremena) sajt je tamnoplav. */
(function () {
  var K = 'goldvet', s = {}; try { s = JSON.parse(sessionStorage.getItem(K)) || {}; } catch (e) {}
  function javi() { try { sessionStorage.setItem(K, JSON.stringify(s)); } catch (e) {} dispatchEvent(new CustomEvent('plocica', { detail: s })); }
  window.GV = { s: s, javi: javi };
  var polje = document.querySelector('[data-ime]');
  if (polje) {
    polje.value = s.ime || '';
    polje.addEventListener('input', function () { s.ime = polje.value.trim().slice(0, 14); javi(); });
    polje.form && !polje.form.dataset.upit && polje.form.addEventListener('submit', function (e) { e.preventDefault(); location.href = 'termin.html'; });
  }
  /* ime na pločici: slova se smanje da stanu, a pločica se zaljulja */
  var pl = [].slice.call(document.querySelectorAll('[data-plocica]'));
  function ime(skok) { pl.forEach(function (p) { var b = p.querySelector('b'), t = (s.ime || p.dataset.plocica).toUpperCase(); b.textContent = t; b.style.setProperty('--sl', Math.min(1, 6 / t.length)); if (skok) { p.classList.remove('njih'); void p.offsetWidth; p.classList.add('njih'); } }); }
  ime(); addEventListener('plocica', function () { ime(true); });
  document.querySelectorAll('[data-vrsta]').forEach(function (b, i, l) {
    function o() { l.forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.vrsta === (s.vrsta || 'pas')); }); }
    b.addEventListener('click', function () { s.vrsta = b.dataset.vrsta; o(); javi(); }); o();
  });

  var H = document.documentElement, MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* dan i noć na početnoj: krug krene od sunca i pređe preko cele strane */
  var dn = document.querySelector('[data-dannoc]');
  if (dn) {
    var oz = function () { dn.setAttribute('aria-pressed', H.classList.contains('noc')); }; oz();
    dn.addEventListener('click', function () {
      function menjaj() { H.classList.toggle('noc'); oz(); }
      if (!document.startViewTransition || MIRNO) return menjaj();
      var r = dn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; H.classList.add('krug');
      var t = document.startViewTransition(menjaj); t.ready.then(function () { H.animate({ clipPath: ['circle(0 at ' + x + 'px ' + y + 'px)', 'circle(' + Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 'px at ' + x + 'px ' + y + 'px)'] }, { duration: 900, easing: 'cubic-bezier(.5,0,.15,1)', pseudoElement: '::view-transition-new(root)' }); }).catch(function () { }); t.finished.then(function () { H.classList.remove('krug'); });
    });
  }
  /* pregled u četiri koraka: slika prati tekst */
  var ko = document.querySelector('[data-koraci]');
  if (ko && !MIRNO) {
    H.classList.add('js-kor'); var li = [].slice.call(ko.querySelectorAll('li')), sl = [].slice.call(ko.querySelectorAll('.k-slike img')), sad = 0;
    var gde = function () { var r = ko.getBoundingClientRect(), n = Math.max(0, Math.min(li.length - 1, Math.floor((innerHeight * .15 - r.top) / (r.height - innerHeight) * li.length))); if (n === sad) return; sad = n; li.forEach(function (l, i) { l.classList.toggle('tu', i === n); }); sl.forEach(function (l, i) { l.classList.toggle('tu', i <= n); }); };
    addEventListener('scroll', gde, { passive: true }); addEventListener('resize', gde); gde();
    new IntersectionObserver(function (l, o) { if (l[0].isIntersecting) { o.disconnect(); sl.forEach(function (i) { i.loading = 'eager'; if (i.decode) i.decode().catch(function () { }); }); } }, { rootMargin: '900px' }).observe(ko);
  }
  /* delovi strane uđu kad stignu u ekran; prelaz ide po vremenu, pa se uvek završi */
  if (!MIRNO) { var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('udji'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -14% 0px' }); [].forEach.call(document.querySelectorAll('.ogrlica ul,.kad,.hitno,.gde,.usl section,.cene,.plan'), function (e) { if (e.getBoundingClientRect().top > innerHeight * .9) { e.classList.add('ceka'); io.observe(e); } }); }
})();
