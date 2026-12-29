/* Navigacija, galerija, upit i otkrivanje slika. Bez spoljnih biblioteka. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); };
  var MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* navigacija na telefonu */
  var dugme = $('.burger'), nav = $('#nav');
  if (dugme) {
    var stanje = function (o) { document.documentElement.classList.toggle('nav-da', o); dugme.setAttribute('aria-expanded', o); };
    dugme.addEventListener('click', function () { stanje(dugme.getAttribute('aria-expanded') !== 'true'); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && dugme.getAttribute('aria-expanded') === 'true') { stanje(false); dugme.focus(); } });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) stanje(false); });
    matchMedia('(min-width:1101px)').addEventListener('change', function () { stanje(false); });
  }

  /* visina natpisa na vrhu, da prva slika krene od same ivice ekrana */
  var nap = $('.napomena'); if (nap && window.ResizeObserver) new ResizeObserver(function () { document.documentElement.style.setProperty('--nap', nap.offsetHeight + 'px'); }).observe(nap);

  /* zaglavlje je providno preko prve slike, a puno čim se krene naniže */
  var vrh = $('.vrh'), prag = function () { vrh.classList.toggle('puno', scrollY > 40); }; if (vrh) { addEventListener('scroll', prag, { passive: true }); prag(); }

  /* delovi koji ožive kad uđu u ekran */
  if ('IntersectionObserver' in window) { var uz = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('zivo'); uz.unobserve(e.target); } }); }, { threshold: .3 }); $$('[data-uzivo]').forEach(function (e) { uz.observe(e); }); }

  /* slike se otkriju kad uđu u ekran; prelaz ide po vremenu, pa se uvek završi.
     Posmatra se roditelj, jer se skrivena (isečena) slika ne računa kao vidljiva. */
  if (!MIRNO && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { $$('[data-otkrij]', e.target).forEach(function (k) { k.classList.add('tu'); }); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('[data-otkrij]').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight * .9) { e.classList.add('krij'); io.observe(e.parentElement); } });
  }

  /* galerija */
  var sve = $$('[data-galerija] a'), slike = sve, okvir = $('.uvecano');
  if (slike.length && okvir) {
    var gde = 0, velika = $('img', okvir), opis = $('p', okvir);
    var prikazi = function (i) {
      gde = (i + slike.length) % slike.length; var m = $('img', slike[gde]);
      velika.src = slike[gde].href; velika.alt = m.alt; opis.textContent = m.alt;
    };
    sve.forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); prikazi(slike.indexOf(a)); okvir.showModal(); }); });
    var filt = $('[data-filter]'); if (filt) filt.addEventListener('change', function (e) {
      var v = e.target.value, zid = $('[data-galerija]'), primeni = function () { sve.forEach(function (a) { a.hidden = !!v && a.dataset.v !== v; }); slike = sve.filter(function (a) { return !a.hidden; }); };
      if (document.startViewTransition && !MIRNO) document.startViewTransition(primeni); else primeni();
    });
    $('[data-nazad]', okvir).addEventListener('click', function () { prikazi(gde - 1); });
    $('[data-napred]', okvir).addEventListener('click', function () { prikazi(gde + 1); });
    $('[data-zatvori]', okvir).addEventListener('click', function () { okvir.close(); });
    okvir.addEventListener('click', function (e) { if (e.target === okvir) okvir.close(); });
    okvir.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') prikazi(gde - 1); if (e.key === 'ArrowRight') prikazi(gde + 1); });
    var x0 = null;
    okvir.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    okvir.addEventListener('touchend', function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) prikazi(gde + (d < 0 ? 1 : -1)); });
  }

  /* upit: sastavi poruku na srpskom i otvori je u Viberu, SMS-u ili mejlu; ništa se ne čuva na sajtu */
  $$('form[data-upit]').forEach(function (f) {
    var danas = new Date(); danas = new Date(danas - danas.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    $$('input[type=date]', f).forEach(function (d) { d.min = danas; });
    var od = $('[data-od]', f), doo = $('[data-do]', f);
    if (od && doo) od.addEventListener('change', function () { if (!od.value) return; var s = new Date(od.value + 'T12:00'); s.setDate(s.getDate() + 1); doo.min = s.toISOString().slice(0, 10); if (doo.value && doo.value < doo.min) doo.value = doo.min; });
    function u(p) { var e = $('[name=' + p + ']', f); return e; }
    function proveri(e) {
      var ok = e.checkValidity() && (e.type !== 'tel' || !e.value.trim() || e.value.replace(/\D/g, '').length >= 6) && (!e.required || e.value.trim() !== '');
      var g = document.getElementById('g-' + e.id); if (g) g.hidden = ok; e.setAttribute('aria-invalid', !ok); if (g) ok ? e.removeAttribute('aria-describedby') : e.setAttribute('aria-describedby', g.id);
      return ok;
    }
    var polja = $$('input,select,textarea', f);
    polja.forEach(function (e) { e.addEventListener('input', function () { if (e.getAttribute('aria-invalid') === 'true') proveri(e); }); });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var lose = polja.filter(function (e) { return !proveri(e); }); if (lose.length) { (lose[0].dataset.fokus ? $(lose[0].dataset.fokus) : lose[0]).focus(); return; }
      var redovi = [f.dataset.upit];
      polja.forEach(function (e) {
        var v = e.type === 'checkbox' || e.type === 'radio' ? (e.checked ? e.dataset.sr : '') : e.tagName === 'SELECT' ? (e.selectedOptions[0].dataset.sr || '') : e.type === 'date' && e.value ? e.value.split('-').reverse().map(Number).join('.') + '.' : e.value.trim();
        if (!v || !e.dataset.p) return;
        var z = redovi[redovi.length - 1]; if (e.type === 'checkbox' && z.indexOf(e.dataset.p + ': ') === 0) redovi[redovi.length - 1] = z + ', ' + v; else redovi.push(e.dataset.p + ': ' + v);
      });
      var t = redovi.join('\n'), nacin = ev.submitter ? ev.submitter.value : 'viber', broj = f.dataset.tel, q = encodeURIComponent(t);
      var sp = $('[data-spremno]', f); $('pre', sp).textContent = t; sp.hidden = false; sp.focus(); if (nacin === 'tekst') return;
      if (nacin === 'whatsapp') { window.open('https://wa.me/' + broj.replace(/\D/g, '') + '?text=' + q, '_blank', 'noopener'); return; }
      location.href = nacin === 'sms' ? 'sms:' + broj + (/iPhone|iPad|Mac/.test(navigator.userAgent) ? '&' : '?') + 'body=' + q
        : nacin === 'mejl' ? 'mailto:' + f.dataset.mejl + '?subject=' + encodeURIComponent(f.dataset.upit) + '&body=' + q
        : 'viber://chat?number=' + encodeURIComponent(broj) + '&draft=' + q;
    });
    var k = $('[data-kopiraj]', f);
    k.addEventListener('click', function () {
      var pre = $('[data-spremno] pre', f), gotovo = function () { k.classList.add('jeste'); setTimeout(function () { k.classList.remove('jeste'); }, 1800); };
      var rucno = function () { var r = document.createRange(); r.selectNodeContents(pre); var s = getSelection(); s.removeAllRanges(); s.addRange(r); };
      if (navigator.clipboard) navigator.clipboard.writeText(pre.textContent).then(gotovo, rucno); else rucno();
    });
  });
})();
