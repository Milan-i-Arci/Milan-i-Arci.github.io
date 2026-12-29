/* Delovi po stranama: ritam plesova, istorija na ploči, taktomer za svadbu, izbor plesa, broj na leđima. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); }, MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches, PO = window.Podijum;

  /* red kartica na početnoj */
  var red = $('[data-red]'); $$('[data-klizi]').forEach(function (b) { b.addEventListener('click', function () { red.scrollBy({ left: b.dataset.klizi * red.clientWidth * .8, behavior: MIRNO ? 'auto' : 'smooth' }); }); });

  /* plesovi: traka udaraca i zvuk */
  var zv = null, svira = null, od = 0, zak = 0;
  $$('[data-ritam]').forEach(function (t) {
    var P = PO.PLES[t.dataset.ritam], r = P.r, n = r.n, h = ''; ['b', 'c', 's', 'h', 'x'].forEach(function (v) { if (!r[v]) return; var dva = n < 4 && n !== 3 ? 2 : 1, s = ''; for (var k = 0; k < dva; k++) r[v].forEach(function (p) { s += '<i class="u-' + v + '" style="left:' + (p + k * n) / (n * dva) * 100 + '%"></i>'; }); h += '<div>' + s + '</div>'; }); t.innerHTML = h + '<u></u>';
  });
  function takt() {
    if (!svira) return; var P = PO.PLES[svira.dataset.cuj], br = P.tempo / 60, sada = (zv.A.currentTime - od) * br, kraj = sada + .2 * br; if (kraj > zak) { PO.udarci(zv, P.r, zak, kraj, zv.A.currentTime + (zak - sada) / br, 1 / br); zak = kraj; }
    var t = $('[data-ritam="' + svira.dataset.cuj + '"]'), n = P.r.n, d = n < 4 && n !== 3 ? 2 : 1; $('u', t).style.transform = 'translateX(' + ((sada + (P.r.o || 0)) % (n * d)) / (n * d) * t.clientWidth + 'px)'; requestAnimationFrame(takt);
  }
  function dosta() { if (svira) { svira.setAttribute('aria-pressed', false); svira.classList.remove('ide'); svira.closest('li').classList.remove('svira'); svira = null; } if (zv) { zv.gasi(); zv = null; } }
  $$('[data-cuj]').forEach(function (b) { b.addEventListener('click', function () { var isti = svira === b; dosta(); if (isti) return; zv = new PO.Zvuk(); svira = b; od = zv.A.currentTime + .08; zak = 0; b.setAttribute('aria-pressed', true); b.classList.add('ide'); b.closest('li').classList.add('svira'); takt(); }); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) dosta(); });

  /* plesovi: velika slika prati ples koji se čita */
  $$('[data-vrsta]').forEach(function (v) {
    var sl = $$('[data-s]', v), tk = $('.v-t', v), sad = sl[0], z = 1;
    var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (!e.isIntersecting) return; var n = sl.filter(function (s) { return s.dataset.s === e.target.dataset.p; })[0]; $$('li', v).forEach(function (k) { k.classList.toggle('sad', k === e.target); }); if (n === sad) return; n.loading = 'eager'; n.style.zIndex = ++z; n.classList.remove('ima'); void n.offsetWidth; n.classList.add('ima'); sad = n; tk.textContent = e.target.dataset.takt; tk.style.zIndex = z + 1; }); }, { rootMargin: '-45% 0px -45% 0px' });
    $$('li', v).forEach(function (k) { io.observe(k); });
  });

  /* istorija: ploča se okreće dok se čita, a na njoj piše godina */
  var ist = $('[data-istorija]'); if (ist) {
    var pl = $('.vrti-se', ist), god = $('[data-godina]', ist), li = $$('li', ist), cilj = 0, ugao = 0, ide = false;
    var okr = function () { var d = cilj - ugao; ugao += d * .12; pl.style.transform = 'rotate(' + ugao.toFixed(2) + 'deg)'; if (Math.abs(d) > .05) requestAnimationFrame(okr); else ide = false; };
    addEventListener('scroll', function () { cilj = -ist.getBoundingClientRect().top * .16; if (!ide && !MIRNO) { ide = true; requestAnimationFrame(okr); } }, { passive: true });
    var io2 = new IntersectionObserver(function (l) { l.forEach(function (e) { if (!e.isIntersecting) return; li.forEach(function (k) { k.classList.toggle('sad', k === e.target); }); var h = $('h2', e.target); god.textContent = h.textContent; god.classList.remove('novo'); void god.offsetWidth; god.classList.add('novo'); }); }, { rootMargin: '-48% 0px -48% 0px' }); li.forEach(function (k) { io2.observe(k); });
  }

  /* taktomer: iz razmaka između dodira računa otkucaje, pa bira ples po meri i brzini */
  var kuc = $('[data-kuc]'); if (kuc) {
    var tap = $('[data-tap]', kuc), v = [], met = 3, otk = 0, OP3 = [['valcer', 84, 110], ['becki', 150, 200]], OP4 = [['rumba', 84, 110], ['foks', 110, 122], ['bacata', 122, 138], ['cacaca', 112, 128], ['merenge', 138, 160], ['dzajv', 156, 184], ['salsa', 176, 224]];
    var izbor = function () { if (!otk) return; var b = otk, L = met === 3 ? OP3 : OP4, naj = null, m = 1e9; if (met === 3 && b < 72) b *= 2; L.forEach(function (o) { var s = (o[1] + o[2]) / 2, d = Math.abs(b - s) / s; if (d < m) { m = d; naj = o[0]; } }); $$('[data-ples]', kuc).forEach(function (a) { a.hidden = a.dataset.ples !== naj; }); $('[data-nista]', kuc).hidden = true; var iz = document.querySelector('#svadba-ples option[data-k="' + naj + '"]'); if (iz) { iz.selected = true; iz.parentElement.dispatchEvent(new Event('input', { bubbles: true })); } };
    var udri = function () { var t = performance.now(); if (v.length && t - v[v.length - 1] > 2400) v = []; v.push(t); if (v.length > 12) v.shift(); tap.classList.remove('udar'); void tap.offsetWidth; tap.classList.add('udar'); if (v.length > 3) { var r = []; for (var i = 1; i < v.length; i++) r.push(v[i] - v[i - 1]); r.sort(function (a, b) { return a - b; }); var q = r.slice(Math.floor(r.length * .2), Math.ceil(r.length * .8)); otk = Math.round(6e4 / (q.reduce(function (a, b) { return a + b; }, 0) / q.length)); $('[data-otk]', kuc).textContent = otk; if (v.length >= 8) izbor(); } };
    tap.addEventListener('pointerdown', udri); tap.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); udri(); } });
    $$('[data-metar]', kuc).forEach(function (b) { b.addEventListener('click', function () { met = +b.dataset.metar; $$('[data-metar]', kuc).forEach(function (k) { k.setAttribute('aria-pressed', k === b); }); izbor(); }); });
  }

  /* plan do svadbe; isti datum ide i u prijavu */
  var plan = $('[data-plan]'); if (plan) {
    var pd = $('[data-plan-datum]', plan), fd = document.getElementById('svadba-datum'); pd.min = new Date().toISOString().slice(0, 10);
    var rac = function () { var n = pd.value ? Math.max(0, Math.floor((new Date(pd.value + 'T12:00') - Date.now()) / 6048e5)) : null; $('[data-plan-n]', plan).textContent = n === null ? '–' : n; $$('[data-od]', plan).forEach(function (l) { l.classList.toggle('staje', n !== null && n >= +l.dataset.od); }); };
    pd.addEventListener('input', function () { rac(); if (fd && fd.value !== pd.value) { fd.value = pd.value; fd.dispatchEvent(new Event('input', { bubbles: true })); } }); if (fd) fd.addEventListener('input', function () { if (pd.value !== fd.value) { pd.value = fd.value; rac(); } });
  }

  /* koji ples vam leži: brzina, blizina, prostor od 0 do 10 */
  var lezi = $('[data-lezi]'); if (lezi) {
    var O = { valcer: [3, 8, 7], becki: [8, 8, 10], tango: [5, 9, 8], foks: [2, 7, 9], kvikstep: [10, 6, 10], cacaca: [6, 3, 2], rumba: [1, 6, 1], samba: [8, 3, 6], paso: [8, 5, 7], dzajv: [10, 1, 2], salsa: [7, 4, 1], bacata: [3, 10, 1], merenge: [5, 7, 0] }, sj = $$('[data-ples]', lezi), kl = $$('[data-l]', lezi), bio = null, zz = 1;
    var bir = function () { var q = kl.map(function (k) { return +k.value; }), naj = null, m = 1e9; for (var p in O) { var d = O[p].reduce(function (a, b, i) { return a + (b - q[i]) * (b - q[i]); }, 0); if (d < m) { m = d; naj = p; } } if (naj === bio) return; bio = naj; sj.forEach(function (a) { var on = a.dataset.ples === naj; a.tabIndex = on ? 0 : -1; a.setAttribute('aria-hidden', !on); if (on) { var im = $('img', a); im.loading = 'eager'; a.style.zIndex = ++zz; a.classList.remove('ima'); void a.offsetWidth; a.classList.add('ima'); } }); };
    kl.forEach(function (k) { k.addEventListener('input', bir); }); bir();
  }

  /* broj na leđima */
  var nb = $('[data-nb]'); if (nb) nb.addEventListener('input', function () { nb.value = nb.value.replace(/\D/g, ''); var b = $('[data-nb-b]'); b.textContent = nb.value || '?'; var p = b.parentElement; p.classList.remove('nov'); void p.offsetWidth; p.classList.add('nov'); });
})();
