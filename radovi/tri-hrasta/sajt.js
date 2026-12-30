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
    matchMedia('(min-width:1061px)').addEventListener('change', function () { stanje(false); });
  }

  /* delovi se otkriju kad uđu u ekran; prelaz ide po vremenu, pa se uvek završi */
  var vidi = function (e, f, m) { new IntersectionObserver(function (l, o) { l.forEach(function (x) { f(x.isIntersecting, x, o); }); }, m || {}).observe(e); };
  if (!MIRNO) $$('[data-otkrij]').forEach(function (e) {
    if (e.getBoundingClientRect().top < innerHeight * .92) return;
    e.classList.add('krij'); vidi(e, function (da, x, o) { if (da) { e.classList.add('tu'); o.disconnect(); setTimeout(function () { e.classList.remove('krij', 'tu'); }, 1200); } }, { rootMargin: '0px 0px 30px 0px' });
  });
  $$('.dn-mapa').forEach(function (e) { vidi(e, function (da, x, o) { if (da) { e.classList.add('tu'); o.disconnect(); } }, { threshold: .35 }); });

  /* snimci: na telefonu uspravni, na velikom ekranu oštriji; kad je uključeno „manje pokreta“ ostaje slika */
  var STEDI = MIRNO || (navigator.connection && navigator.connection.saveData), TEL = innerWidth < 700;
  $$('video[data-src]').forEach(function (v) { if (TEL && v.dataset.posterM) v.poster = v.dataset.posterM; });
  function pusti(v) {
    if (STEDI) return;
    if (!v.src) v.src = TEL ? v.dataset.mob : v.dataset.v && innerWidth * devicePixelRatio > 2100 ? v.dataset.v : v.dataset.src;
    v.play().catch(function () { });
  }

  /* uvodni film i kadrovi */
  var uvod = $('[data-film]');
  if (uvod) {
    var film = $('video', uvod), kad = $$('[data-kadar]', uvod), poc = kad.map(function (k) { return +k.dataset.kadar; }).concat(19.04);
    vidi(uvod, function (da) { if (da) pusti(film); else film.pause(); });
    var kazi = function () { var t = film.currentTime; kad.forEach(function (k, i) { var d = Math.max(0, Math.min(1, (t - poc[i]) / (poc[i + 1] - poc[i]))); k.classList.toggle('sad', t >= poc[i] && t < poc[i + 1]); k.style.setProperty('--p', d); }); };
    film.addEventListener('timeupdate', kazi);
    kad.forEach(function (k) { k.addEventListener('click', function () { if (!film.src) { STEDI = false; pusti(film); if (MIRNO) film.addEventListener('playing', function () { film.pause(); }, { once: true }); } film.currentTime = +k.dataset.kadar + .95; kazi(); }); });
    if (STEDI) $('.kadrovi', uvod).hidden = true;
  }

  /* zamena slike klizanjem: nova ulazi, stara se skloni tek kad je nova cela preko nje */
  function klizac(svi, atr, napred, nazad) {
    var sad = null, red = 0;
    return function (kljuc, bez) {
      var n = svi.filter(function (e) { return e.dataset[atr] === kljuc; })[0]; if (!n || n === sad) return;
      var s = sad, moj = ++red; sad = n;
      svi.forEach(function (e) { if (e !== n && e !== s) e.classList.remove('sad', 'ide', napred, nazad); });
      if (s) { s.classList.remove('ide', napred, nazad); s.classList.add('sad'); }
      n.classList.remove('ide', napred, nazad);
      if (!s || bez || MIRNO) { if (s) s.classList.remove('sad'); n.classList.add('sad'); return; }
      void n.offsetWidth; n.classList.add('ide', svi.indexOf(n) > svi.indexOf(s) ? napred : nazad);
      n.addEventListener('animationend', function kraj(e) { if (e.target !== n) return; n.removeEventListener('animationend', kraj); if (moj !== red) return; n.classList.add('sad'); s.classList.remove('sad'); n.classList.remove('ide', napred, nazad); });
    };
  }

  /* godišnja doba: počinje od onog koje je sada */
  var SEZONA = function (d) { var m = d.getMonth(); return m > 1 && m < 5 ? 'prolece' : m > 4 && m < 8 ? 'leto' : m > 7 && m < 11 ? 'jesen' : 'zima'; };
  window.THSEZONA = SEZONA;
  var doba = $('[data-doba]');
  if (doba) {
    var filmovi = $$('.d-film', doba), jez = $$('[role=tab]', doba), opisi = $$('.d-opisi p', doba), ide = klizac(filmovi, 'd', 'desno', 'levo'), koje = '', uEkranu = false;
    var video = function (k) { return $('.d-film[data-d=' + k + '] video', doba); };
    var stavi = function (k, bez) {
      if (k === koje) return; koje = k; ide(k, bez);
      jez.forEach(function (b) { var da = b.dataset.d === k; b.setAttribute('aria-selected', da); b.tabIndex = da ? 0 : -1; });
      opisi.forEach(function (p) { p.hidden = p.dataset.d !== k; });
      if (uEkranu) { pusti(video(k)); setTimeout(function () { filmovi.forEach(function (f) { if (f.dataset.d !== koje) $('video', f).pause(); }); }, 1000); }
    };
    jez.forEach(function (b, i) {
      b.addEventListener('click', function () { stavi(b.dataset.d); });
      b.addEventListener('keydown', function (e) { var s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!s) return; var n = jez[(i + s + 4) % 4]; n.focus(); stavi(n.dataset.d); });
    });
    stavi(SEZONA(new Date()), true);
    vidi(doba, function (da) { uEkranu = da; if (da) pusti(video(koje)); else filmovi.forEach(function (f) { $('video', f).pause(); }); }, { rootMargin: '200px 0px' });
    var dx = null; doba.addEventListener('touchstart', function (e) { dx = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
    doba.addEventListener('touchend', function (e) { if (!dx) return; var t = e.changedTouches[0], x = t.clientX - dx[0], y = t.clientY - dx[1]; dx = null; if (Math.abs(x) < 50 || Math.abs(x) < Math.abs(y) * 1.5) return; var i = jez.findIndex(function (b) { return b.dataset.d === koje; }) + (x < 0 ? 1 : -1); if (jez[i]) stavi(jez[i].dataset.d); });
  }

  /* svetla: mračna slika plus po jedan sloj svetla za svakog gosta */
  var sv = $('[data-svetla]');
  if (sv) {
    var P = [[0,427],[0,409],[0,361],[0,324],[31,290],[296,276],[310,272],[352,269],[374,263],[398,259],[398,264],[398,276],[398,320],[414,348],[430,377],[453,405],[469,441],[498,475],[557,495],[604,495],[671,494],[716,491],[0,427],[0,510],[0,486],[0,464],[0,406],[284,419],[694,498]], pl = $('canvas', sv), c = pl.getContext('2d', { alpha: false }), kl = $('input', sv), izlaz = $('[data-sv-n]', sv), sl = [], mrak = new Image(), jac = P.map(function () { return 0; }), cilj = 0, radi = false, zadnje = 0, spremno = false;
    var podloga = document.createElement('canvas'), kes = ''; podloga.width = pl.width; podloga.height = pl.height; var pc = podloga.getContext('2d', { alpha: false });
    var red2 = [26,9,13,3,27,16,0,25,18,6,11,22,1,20,24,8,14,4,28,2,12,17,23,10,19,5,15,7,21];
    var crtaj = function (t) {
      var dt = Math.min(60, t - zadnje || 16); zadnje = t; var jos = false;
      var uToku = 0; red2.forEach(function (i, r) { var h = r < cilj ? 1 : 0; if (jac[i] !== h) { if (!MIRNO && ++uToku > 5) { jos = true; return; } jac[i] = MIRNO ? h : h ? Math.min(1, jac[i] + dt / 300) : Math.max(0, jac[i] - dt / 200); if (jac[i] !== h) jos = true; } });
      /* svetla koja su već upaljena stoje u jednoj slici, pa se u svakoj sličici crtaju samo ona koja se menjaju */
      var puna = P.map(function (p, i) { return jac[i] === 1 && sl[i] ? 1 : 0; });
      if (puna.join('') !== kes) {
        kes = puna.join(''); pc.globalCompositeOperation = 'source-over'; pc.drawImage(mrak, 0, 0); pc.globalCompositeOperation = 'lighter';
        P.forEach(function (p, i) { if (puna[i]) pc.drawImage(sl[i], p[0], p[1]); });
      }
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.drawImage(podloga, 0, 0); c.globalCompositeOperation = 'lighter';
      P.forEach(function (p, i) { if (jac[i] > 0 && jac[i] < 1 && sl[i]) { c.globalAlpha = jac[i] * jac[i] * (3 - 2 * jac[i]); c.drawImage(sl[i], p[0], p[1]); } });
      radi = jos; if (jos) requestAnimationFrame(crtaj);
    };
    var brojSv = function (n) {
      n = Math.max(1, Math.min(29, n)); cilj = n; kl.value = n; kl.style.setProperty('--p', (n - 1) / 28 * 100 + '%'); izlaz.textContent = n;
      $('[data-manje]', sv).disabled = n === 1; $('[data-vise]', sv).disabled = n === 29;
      var nadjen = false; $$('.sv-predlog p', sv).forEach(function (p) { p.hidden = nadjen || n > +p.dataset.do; if (!p.hidden) nadjen = true; });
      $('[data-sv-link]', sv).href = 'rezervacija.html?osoba=' + n + '&s=' + (n <= 4 ? 2 : n <= 20 ? 1 : 3);
      if (spremno && !radi) { radi = true; zadnje = performance.now(); requestAnimationFrame(crtaj); }
    };
    var dirao = false, rukom = function (n) { dirao = true; brojSv(n); };
    kl.addEventListener('input', function () { rukom(+kl.value); });
    $('[data-manje]', sv).addEventListener('click', function () { rukom(cilj - 1); }); $('[data-vise]', sv).addEventListener('click', function () { rukom(cilj + 1); });
    brojSv(1);
    vidi(sv, function (da, x, o) {
      if (!da) return; o.disconnect(); mrak.src = 'img/svetla/mrak.webp';
      Promise.all([mrak.decode()].concat(P.map(function (p, i) { var m = new Image(); m.src = 'img/svetla/' + i + '.webp'; return m.decode().then(function () { sl[i] = m; }); }))).then(function () { spremno = true; brojSv(cilj); }).catch(function () { });
    }, { rootMargin: '900px 0px' });
    vidi(sv, function (da, x, o) { if (!da) return; o.disconnect(); var n = 1, t = setInterval(function () { if (dirao || n >= 6) return clearInterval(t); if (spremno) brojSv(++n); }, 380); }, { threshold: .45 });
  }

  /* traka sa slikama dvorišta */
  var sina = $('[data-sina]');
  if (sina) {
    var str = $$('[data-klizi]'), osvezi = function () { str[0].disabled = sina.scrollLeft < 8; str[1].disabled = sina.scrollLeft > sina.scrollWidth - sina.clientWidth - 8; };
    str.forEach(function (b) { b.addEventListener('click', function () { sina.scrollBy({ left: +b.dataset.klizi * innerWidth * .5, behavior: MIRNO ? 'auto' : 'smooth' }); }); });
    sina.addEventListener('scroll', osvezi, { passive: true }); osvezi();
  }

  /* obilazak imanja: slika prati tekst */
  var ob = $('[data-obilazak]');
  if (ob) {
    var pk = klizac($$('.o-sl', ob), 'o', 'dole', 'gore'), cl = $$('article', ob); pk(cl[0].dataset.o, true);
    cl.forEach(function (a) { vidi(a, function (da) { if (da) pk(a.dataset.o); }, { rootMargin: '-50% 0px -50% 0px' }); });
    vidi(ob, function (da, x, o) { if (da) { $$('.o-sl img', ob).forEach(function (i) { i.loading = 'eager'; }); o.disconnect(); } }, { rootMargin: '600px 0px' });
  }

  /* mapa okoline: izabrano mesto iscrta put od kuće */
  var mp = $('[data-mapa]');
  if (mp) {
    var mesto = function (k) {
      $$('li>button', mp).forEach(function (b) { b.setAttribute('aria-expanded', b.dataset.m === k); });
      $$('.oz', mp).forEach(function (g) { g.classList.toggle('sad', g.dataset.m === k); });
      $$('.put', mp).forEach(function (p) { p.classList.remove('ide'); if (p.dataset.m === k) { p.getBoundingClientRect(); p.classList.add('ide'); } });
    };
    $$('li>button', mp).forEach(function (b) { b.addEventListener('click', function () { mesto(b.dataset.m); if (innerWidth <= 820) setTimeout(function () { b.parentElement.scrollIntoView({ block: 'start', behavior: MIRNO ? 'auto' : 'smooth' }); }, MIRNO ? 0 : 520); }); });
    $$('.oz', mp).forEach(function (g) { g.addEventListener('click', function () { mesto(g.dataset.m); }); });
    vidi($('.mp-sl', mp), function (da, x, o) { if (da) { o.disconnect(); mesto('takovo'); } }, { threshold: .3 });
  }

  /* galerija i filteri */
  var okvir = $('.uvecano');
  if (okvir) {
    var sve = $$('a.sl'), slike = sve, gde = 0, velika = $('img', okvir), opis = $('figcaption', okvir);
    var prikazi = function (i) {
      gde = (i + slike.length) % slike.length; var m = $('img', slike[gde]), n = new Image(), moj = gde; n.src = slike[gde].href;
      n.decode().catch(function () { }).then(function () { if (moj !== gde) return; velika.classList.remove('novo'); void velika.offsetWidth; velika.src = n.src; velika.alt = m.alt; opis.textContent = m.alt; velika.classList.add('novo'); });
      new Image().src = slike[(gde + 1) % slike.length].href;
    };
    sve.forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); slike = sve.filter(function (x) { return !x.hidden; }); velika.removeAttribute('src'); prikazi(slike.indexOf(a)); okvir.showModal(); }); });
    $('[data-nazad]', okvir).addEventListener('click', function () { prikazi(gde - 1); });
    $('[data-napred]', okvir).addEventListener('click', function () { prikazi(gde + 1); });
    $('[data-zatvori]', okvir).addEventListener('click', function () { okvir.close(); });
    okvir.addEventListener('click', function (e) { if (e.target === okvir || e.target.tagName === 'FIGURE') okvir.close(); });
    okvir.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') prikazi(gde - 1); if (e.key === 'ArrowRight') prikazi(gde + 1); });
    var x0 = null;
    okvir.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    okvir.addEventListener('touchend', function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) prikazi(gde + (d < 0 ? 1 : -1)); });
    var ft = $$('.filteri button');
    ft.forEach(function (b) { b.addEventListener('click', function () {
      var uradi = function () { ft.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $$('.ga-m .sl').forEach(function (a) { a.hidden = !!b.dataset.f && a.dataset.f !== b.dataset.f; }); };
      if (document.startViewTransition && !MIRNO) document.startViewTransition(uradi); else uradi();
    }); });
  }

  /* upit: sastavi poruku na srpskom i otvori je u WhatsAppu, SMS-u ili mejlu; ništa se ne čuva na sajtu */
  $$('form[data-upit]').forEach(function (f) {
    function u(p) { var e = $('[name=' + p + ']', f); return e; }
    function proveri(e) {
      var ok = e.checkValidity() && (e.type !== 'tel' || !e.value.trim() || e.value.replace(/\D/g, '').length >= 6) && (!e.required || e.value.trim() !== '') && (e.name !== 'dece' || +e.value <= +u('osoba').value);
      var g = document.getElementById('g-' + e.name); if (g) g.hidden = ok; e.setAttribute('aria-invalid', !ok); if (g) ok ? e.removeAttribute('aria-describedby') : e.setAttribute('aria-describedby', g.id);
      return ok;
    }
    var polja = $$('input,select,textarea', f);
    polja.forEach(function (e) { e.addEventListener('input', function () { if (e.getAttribute('aria-invalid') === 'true') proveri(e); }); });
    $$('[type=checkbox]', f).forEach(function (e) { var z = function () { $('[data-za=' + e.name + ']').hidden = !e.checked; }; e.addEventListener('change', z); e.zapis = z; });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var lose = polja.filter(function (e) { return !proveri(e); }); if (lose.length) { (lose[0].dataset.fokus ? $(lose[0].dataset.fokus) : lose[0]).focus(); return; }
      var redovi = [f.dataset.upit];
      polja.forEach(function (e) {
        var v = e.type === 'checkbox' ? (e.checked ? e.dataset.sr : '') : e.tagName === 'SELECT' ? (e.selectedOptions[0].dataset.sr || '') : e.type === 'date' && e.value ? e.value.split('-').reverse().map(Number).join('.') + '.' : e.value.trim();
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
