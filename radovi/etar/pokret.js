/* Etar: animacije pri skrolovanju i bočica koja odleti u korpu. Učitava se posle etar.js */
(function () {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !window.IntersectionObserver) return;
  var D = document;
  function $$(s, k) { return [].slice.call((k || D).querySelectorAll(s)); }

  /* --- Otkrivanje: jednom, i uvek do kraja */
  var o = new IntersectionObserver(function (z) { z.forEach(function (x) {
    if (!x.isIntersecting) return; var e = x.target; o.unobserve(e); e.classList.add('ide'); e.classList.remove('ceka');
    setTimeout(function () { e.classList.remove('ide'); e.style.removeProperty('--k-d'); }, 1900);
  }); }, { rootMargin: '0px 0px -8% 0px' });
  var grupe = $$('.miris,.trake a,.nota .okvir,.redovi li,.dva dl div,.butici article').filter(function (e) { return e.offsetParent && e.getBoundingClientRect().top > innerHeight * .92; });
  grupe.forEach(function (e) {
    var r = e.getBoundingClientRect(), red = [].filter.call(e.parentNode.children, function (x) { return x.offsetParent && Math.abs(x.getBoundingClientRect().top - r.top) < 4; });
    var i = red.length > 1 ? red.indexOf(e) : e.tagName === 'LI' || e.parentNode.tagName === 'DL' ? [].indexOf.call(e.parentNode.children, e) % 5 : 0;
    e.style.setProperty('--k-d', i * .09 + 's'); e.classList.add('ceka'); o.observe(e);
  });
  /* filter i pretraga premeštaju kartice: što je tada sakriveno ne sme da ostane prazno */
  $$('#q,#nota,#red,[data-f],[data-ponisti]').forEach(function (e) { ['input', 'change', 'click'].forEach(function (v) { e.addEventListener(v, function () { $$('.miris.ceka').forEach(function (m) { o.unobserve(m); m.classList.remove('ceka'); m.style.removeProperty('--k-d'); }); }); }); });

  /* --- Dubina: slike nota kasne za okvirom */
  var dub = $$('.trake a,.nota .okvir'), vid = [], c = 0;
  dub.forEach(function (e) { e.setAttribute('data-dubina', ''); });
  var od = new IntersectionObserver(function (z) { z.forEach(function (x) { var i = vid.indexOf(x.target); if (x.isIntersecting) { if (i < 0) vid.push(x.target); } else if (i >= 0) vid.splice(i, 1); }); crtaj(); }, { rootMargin: '10% 0px' });
  dub.forEach(function (e) { od.observe(e); });

  /* --- Osam sati: skrol pomera sate; klizač i dalje radi prstom ili mišem */
  var v = D.querySelector('[data-vreme]'), put, kl, zad = -1;
  if (v) { kl = v.querySelector('input'); put = D.createElement('div'); put.className = 'vreme-put'; v.parentNode.insertBefore(put, v); put.appendChild(v); put.classList.add('drzi'); }
  function sati() {
    if (!put) return; var r = put.getBoundingClientRect(), q;
    if (r.bottom < 0 || r.top > innerHeight) return;
    if (r.height > innerHeight * 1.6) q = (68 - r.top) / (r.height - innerHeight); /* laptop: strana stoji */
    else q = (innerHeight * .45 - r.top) / (r.height * .8); /* telefon: dok prolazi kroz ekran */
    q = Math.max(0, Math.min(1, q * 1.08 - .04));
    var m = Math.round((q < .24 ? q / .24 * 15 : q < .62 ? 15 + (q - .24) / .38 * 165 : 180 + (q - .62) / .38 * 300) / 5) * 5; /* svaka faza dobija otprilike trećinu puta */ if (m === zad) return; zad = m;
    kl.value = m; kl.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function crtaj() {
    c = 0; sati(); var V = innerHeight;
    vid.forEach(function (e) { var r = e.getBoundingClientRect(), q = ((r.top + r.height / 2) / V - .5) * -1, y = Math.round(Math.max(-.6, Math.min(.6, q)) * r.height * .12), s = e.querySelector('img'); s.style.transform = 'translate3d(0,' + y + 'px,0)'; e.style.setProperty('--y', y + 'px'); });
  }
  function kasnije() { if (!c) c = requestAnimationFrame(crtaj); }
  addEventListener('scroll', kasnije, { passive: true }); addEventListener('resize', kasnije); crtaj();

  /* --- Bočica odleti u korpu */
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dodaj]'); if (!b) return;
    var k = b.closest('.miris,li'), s = k && k.querySelector('img'), cilj = D.querySelector('.korpa-dug'), br = cilj && cilj.querySelector('[data-broj-k]'); if (!s || !cilj || !s.animate) return;
    var a = s.getBoundingClientRect(), z = cilj.getBoundingClientRect(), n = s.cloneNode(); n.className = 'leti'; n.alt = ''; n.removeAttribute('id'); n.style.cssText = 'width:' + a.width + 'px;height:' + a.height + 'px';
    D.body.appendChild(n);
    var x1 = z.left + z.width / 2 - a.width / 2, y1 = z.top + z.height / 2 - a.height / 2, m = 34 / Math.max(a.height, 1);
    n.animate([{ transform: 'translate3d(' + a.left + 'px,' + a.top + 'px,0) scale(1)', opacity: 1 }, { transform: 'translate3d(' + (a.left + (x1 - a.left) * .35) + 'px,' + (a.top + (y1 - a.top) * .62 - 40) + 'px,0) scale(' + (.35 + .65 * .3) + ') rotate(-10deg)', opacity: 1, offset: .5 }, { transform: 'translate3d(' + x1 + 'px,' + y1 + 'px,0) scale(' + m + ') rotate(6deg)', opacity: .2 }], { duration: 780, easing: 'cubic-bezier(.45,0,.3,1)' }).onfinish = function () { n.remove(); br.classList.remove('skoci'); void br.offsetWidth; br.classList.add('skoci'); };
  });
})();
