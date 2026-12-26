/* Navigacija, veličina naslova i upit. Bez spoljnih biblioteka. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); };

  /* navigacija na telefonu */
  var dugme = $('.burger'), nav = $('#nav');
  if (dugme) {
    var stanje = function (o) { document.documentElement.classList.toggle('nav-da', o); dugme.setAttribute('aria-expanded', o); };
    dugme.addEventListener('click', function () { stanje(dugme.getAttribute('aria-expanded') !== 'true'); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && dugme.getAttribute('aria-expanded') === 'true') { stanje(false); dugme.focus(); } });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) stanje(false); });
    matchMedia('(min-width:1121px)').addEventListener('change', function () { stanje(false); });
  }

  /* naslovi: ako je najduža reč u prevodu šira od mesta, slova se smanje da se reč ne prelomi */
  var N = $$('h1:not(.skriven),h2'), X = document.createElement('canvas').getContext('2d');
  function mera(h) {
    var c = getComputedStyle(h), sir = h.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), f = parseFloat(c.fontSize);
    if (sir < 40) return 0;
    X.font = c.fontWeight + ' ' + f + 'px ' + c.fontFamily;
    var m = Math.max.apply(0, h.textContent.trim().split(/\s+/).map(function (r) { return X.measureText(r).width; }));
    return m > sir ? Math.floor(f * sir / m * .985) : 0;
  }
  function naslovi() {
    N.forEach(function (h) { h.style.fontSize = ''; });
    N.map(mera).forEach(function (f, i) { if (f) N[i].style.fontSize = f + 'px'; });
  }
  var cek = 0;
  function uskoro() { clearTimeout(cek); cek = setTimeout(naslovi, 60); }
  document.fonts.ready.then(uskoro); addEventListener('load', uskoro); addEventListener('resize', uskoro);
  new MutationObserver(uskoro).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  if ($('[data-ime-dana]')) new MutationObserver(uskoro).observe($('[data-ime-dana]'), { childList: true });

  /* upit: sastavi poruku na srpskom i otvori je u Viberu, SMS-u ili mejlu; ništa se ne čuva na sajtu */
  $$('form[data-upit]').forEach(function (f) {
    var danas = new Date(); danas = new Date(danas - danas.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    $$('input[type=date]', f).forEach(function (d) { d.min = danas; });
    var od = $('[data-od]', f), doo = $('[data-do]', f);
    if (od && doo) od.addEventListener('change', function () { if (!od.value) return; var s = new Date(od.value + 'T12:00'); s.setDate(s.getDate() + 1); doo.min = s.toISOString().slice(0, 10); if (doo.value && doo.value < doo.min) doo.value = doo.min; });
    function u(p) { var e = $('[name=' + p + ']', f); return e; }
    function proveri(e) {
      var ok = e.checkValidity() && (e.type !== 'tel' || !e.value.trim() || e.value.replace(/\D/g, '').length >= 6) && (!e.required || e.value.trim() !== '');
      var g = document.getElementById('g-' + e.name); if (g) g.hidden = ok; e.setAttribute('aria-invalid', !ok); if (g) ok ? e.removeAttribute('aria-describedby') : e.setAttribute('aria-describedby', g.id);
      return ok;
    }
    var polja = $$('input,select,textarea', f);
    polja.forEach(function (e) { e.addEventListener('input', function () { if (e.getAttribute('aria-invalid') === 'true') proveri(e); }); });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var lose = polja.filter(function (e) { return !proveri(e); }); if (lose.length) { lose[0].focus(); return; }
      var redovi = [f.dataset.upit];
      polja.forEach(function (e) {
        var v = e.tagName === 'SELECT' ? (e.selectedOptions[0].dataset.sr || '') : e.type === 'date' && e.value ? e.value.split('-').reverse().map(Number).join('.') + '.' : e.value.trim();
        if (v) redovi.push(e.dataset.p + ': ' + v);
      });
      var t = redovi.join('\n'), nacin = ev.submitter ? ev.submitter.value : 'viber', broj = f.dataset.tel, q = encodeURIComponent(t);
      var sp = $('[data-spremno]', f); $('pre', sp).textContent = t; sp.hidden = false; sp.focus();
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
