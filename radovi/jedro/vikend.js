/* Vikend: jedro vozite po vremenu, a slika reke ide od jutra do noći. 27 gotovih slika se pretapa na platnu. */
(function () {
  var V = document.querySelector('[data-vikend]'); if (!V) return;
  var $ = function (s) { return V.querySelector(s); }, C = $('canvas'), X = C.getContext('2d'), R = $('input'), N = 27, S = [], mob = matchMedia('(max-width:820px)'), MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var sad = 19, cilj = 19, radi = false, dan = null, krenuo = false, sam = 0;
  function put(i) { return 'reka/' + (mob.matches ? 'm-' : '') + ('0' + i).slice(-2) + '.webp'; }
  function ucitaj() { var red = []; for (var i = 0; i < N; i++) red.push(i); red.sort(function (a, b) { return a % 4 - b % 4 || a - b; }); S = []; var moj = S; (function dalje() { if (moj !== S || !red.length) return; var i = red.shift(), s = new Image(); s.src = put(i); (s.decode ? s.decode() : new Promise(function (d) { s.onload = d; })).then(function () { moj[i] = s; kreni(); if (moj === S && !krenuo && spremno()) proba(); dalje(); }, dalje); })(); }
  function spremno() { for (var i = 0; i < N; i += 2) if (!S[i] && !S[i + 1]) return false; return true; }
  function crtaj(s, a) { if (!s) return; var w = C.width, h = C.height, z = Math.max(w / s.naturalWidth, h / s.naturalHeight), sw = w / z, sh = h / z; X.globalAlpha = a; X.drawImage(s, (s.naturalWidth - sw) / 2, s.naturalHeight - sh, sw, sh, 0, 0, w, h); }
  function najbliza(i, d) { for (; i >= 0 && i < N; i += d) if (S[i]) return i; return -1; }
  function slika() { var f = (sad - 9) / 11 * (N - 1), a = najbliza(Math.floor(f), -1), b = najbliza(Math.ceil(f), 1); if (a < 0) a = b; if (b < 0) b = a; if (a < 0) return; crtaj(S[a], 1); if (b > a) crtaj(S[b], (f - a) / (b - a)); X.globalAlpha = 1; V.classList.add('zivo'); }
  function sat(v) { return Math.floor(v) + ':' + (v % 1 ? '30' : '00'); }
  function tekst() {
    var v = Math.round(sad * 2) / 2; V.style.setProperty('--v', (sad - 9) / 11); V.classList.toggle('mrak', sad >= 16.2); V.classList.toggle('rano', sad < 12.2); $('[data-cas]').textContent = sat(v); R.setAttribute('aria-valuetext', sat(v)); if (document.activeElement !== R || sam) R.value = v;
    var nadjen = false; V.querySelectorAll('[data-do]').forEach(function (p) { var da = !nadjen && v <= +p.dataset.do; p.hidden = !da; nadjen = nadjen || da; });
    $('[data-cilj]').href = 'sto.html?' + (dan ? 'dan=' + dan + '&' : '') + 'vreme=' + sat(v) + '#rezervacija';
  }
  var pre = 0;
  function kadar(t) {
    radi = false; var dt = Math.min(.05, (t - pre) / 1000); pre = t;
    if (sam) { sam = Math.min(1, sam + dt / 5.2); var u = sam; u = u * u * (3 - 2 * u); sad = 9 + 10 * u; cilj = sad; if (sam === 1) { sam = 0; sad = cilj = 19; } }
    else { var k = cilj - sad; sad = Math.abs(k) < .01 || MIRNO ? cilj : sad + k * (1 - Math.exp(-dt * 7)); }
    slika(); tekst(); if (sam || sad !== cilj) kreni();
  }
  function kreni() { if (radi) return; radi = true; if (!sam && sad === cilj) pre = performance.now(); requestAnimationFrame(kadar); }
  /* jednom, kad deo uđe u ekran, jedro samo pređe dan; vaš dodir ga odmah preuzima */
  var naEkranu = false;
  function proba() { if (krenuo || !naEkranu || MIRNO || !spremno()) return; krenuo = true; pre = performance.now(); sam = .0001; sad = cilj = 9; kreni(); }
  R.addEventListener('input', function () { sam = 0; krenuo = true; cilj = +R.value; pre = performance.now(); kreni(); });
  R.addEventListener('pointerdown', function () { sam = 0; krenuo = true; });
  function mera() { var r = C.getBoundingClientRect(), w = Math.min(1600, Math.round(r.width * Math.min(1.5, devicePixelRatio || 1))); if (!r.width) return; C.width = w; C.height = Math.round(w * r.height / r.width); kreni(); }
  /* petak, subota i nedelja koji dolaze */
  var D = $('.vk-dani'), dani = [], d0 = new Date(); d0.setHours(12, 0, 0, 0); for (var i = 0; dani.length < 3; i++) { var d = new Date(d0); d.setDate(d.getDate() + i); if ([5, 6, 0].indexOf(d.getDay()) > -1) dani.push(d); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function ispis() {
    var j = document.documentElement.lang || 'sr-Latn'; if (j === 'sr') j = 'sr-Latn'; D.textContent = '';
    dani.forEach(function (d) { var b = document.createElement('button'), a = document.createElement('b'), c = document.createElement('span'); b.type = 'button'; a.textContent = new Intl.DateTimeFormat(j, { weekday: 'long' }).format(d); c.textContent = new Intl.DateTimeFormat(j, { day: 'numeric', month: 'short' }).format(d); b.append(a, c); b.setAttribute('aria-pressed', iso(d) === dan); b.addEventListener('click', function () { dan = iso(d); [].forEach.call(D.children, function (x) { x.setAttribute('aria-pressed', x === b); }); tekst(); }); D.append(b); });
  }
  dan = iso(dani.filter(function (d) { return d.getDay() === 6; })[0]); ispis(); tekst(); new MutationObserver(ispis).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  addEventListener('resize', mera); mob.addEventListener('change', function () { ucitaj(); mera(); });
  var u = false; new IntersectionObserver(function (l) { if (l[l.length - 1].isIntersecting && !u) { u = true; mera(); ucitaj(); } }, { rootMargin: '1200px 0px' }).observe(V);
  new IntersectionObserver(function (l) { naEkranu = l[l.length - 1].isIntersecting; if (naEkranu) proba(); }, { threshold: .55 }).observe(V);
})();
