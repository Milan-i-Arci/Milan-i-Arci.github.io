/* Prvih 30 dana: klizač vodi dan, a akvarijum, krive i zadatak ga prate. Datumi se računaju od dana kad se sipa voda. */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); }, A = AKVARIJUM($('[data-akv]'), { opis: 'Akvarijum kako izgleda izabranog dana' }), kl = $('[data-dan]'), faze = $$('[data-faza]'), pre = -1, W = 640, H = 220;
  function zvono(d, m, s) { return Math.exp(-Math.pow((d - m) / s, 2)); }
  function am(d) { return d < 1 ? 0 : 3.2 * zvono(d, 8, d < 8 ? 3.6 : 4.4); } function ni(d) { return 3.6 * zvono(d, 16, d < 16 ? 4.2 : 3.4); } function na(d) { return 4.2 / (1 + Math.exp(-(d - 20) / 3.1)); }
  [['am', am], ['ni', ni], ['na', na]].forEach(function (k) { var p = ''; for (var d = 1; d <= 30; d += .5) p += (p ? 'L' : 'M') + ((d - 1) / 29 * W).toFixed(1) + ' ' + (H - 14 - k[1](d) / 4.4 * (H - 34)).toFixed(1); $('[data-k=' + k[0] + ']').setAttribute('d', p); });
  function nivo(v) { return v < .35 ? 'nema' : v < 1.4 ? 'malo' : 'mnogo'; }
  function crtaj() {
    var d = +kl.value, f = 0; faze.forEach(function (x, i) { if (d >= +x.dataset.faza) f = i; }); faze.forEach(function (x, i) { x.classList.toggle('tu', i === f); }); $('[data-broj-dana]').textContent = d; kl.style.setProperty('--p', (d - 1) / 29); $('.kazalo').style.transform = 'translateX(' + (d - 1) / 29 * 100 + '%)'; kl.setAttribute('aria-valuetext', 'Dan ' + d);
    [['am', am, 0], ['ni', ni, 0], ['na', na, 1]].forEach(function (k) { var e = $('[data-n=' + k[0] + ']'), v = k[1](d), t = nivo(v); if (e.textContent !== t) e.textContent = t; e.className = !k[2] && t !== 'nema' ? t : 'ok'; });
    A.mutno = d < 2 ? .1 : d < 7 ? .1 + .46 * Math.sin((d - 1) / 6 * Math.PI) : 0; var r = d < 22 ? {} : d < 29 ? { neon: 8 } : { neon: 8, kori: 6 }, h = JSON.stringify(r); if (h !== pre) { A.ribe(r); pre = h; } A.crtaj();
  }
  kl.addEventListener('input', crtaj); $$('[data-na]').forEach(function (b) { b.addEventListener('click', function () { var c = +b.dataset.na, o = +kl.value, t0 = 0; if (matchMedia('(prefers-reduced-motion:reduce)').matches) { kl.value = c; return crtaj(); } requestAnimationFrame(function k(t) { t0 = t0 || t; var p = Math.min(1, (t - t0) / 700), q = 1 - Math.pow(1 - p, 3); kl.value = Math.round(o + (c - o) * q); crtaj(); if (p < 1) requestAnimationFrame(k); }); }); });
  A.postavi('koren').then(crtaj); crtaj();

  /* datumi */
  var dat = $('#voda'), sada = new Date(), iso = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }; dat.value = iso(sada);
  function dan(n) { var p = dat.value.split('-'); return new Date(+p[0], p[1] - 1, +p[2] + n - 1); }
  function datumi() { if (!dat.value) return; faze.forEach(function (x) { var d = dan(+x.dataset.faza); $('time', x).textContent = d.getDate() + '.' + (d.getMonth() + 1) + '.'; $('time', x).dateTime = iso(d); }); } dat.addEventListener('input', datumi); datumi();
  $('[data-ics]').addEventListener('click', function () { if (!dat.value) return dat.focus(); var o = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Tiha voda//SR']; faze.forEach(function (x, i) { var a = iso(dan(+x.dataset.faza)).replace(/-/g, ''), b = iso(dan(+x.dataset.faza + 1)).replace(/-/g, ''); o.push('BEGIN:VEVENT', 'UID:tv' + a + i + '@tihavoda', 'DTSTAMP:' + a + 'T080000Z', 'DTSTART;VALUE=DATE:' + a, 'DTEND;VALUE=DATE:' + b, 'SUMMARY:' + $('h3', x).textContent.replace(/,/g, '\\,'), 'DESCRIPTION:' + $('p', x).textContent.replace(/,/g, '\\,'), 'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:Tiha voda', 'END:VALARM', 'END:VEVENT'); }); o.push('END:VCALENDAR'); var u = document.createElement('a'); u.href = URL.createObjectURL(new Blob([o.join('\r\n')], { type: 'text/calendar' })); u.download = 'akvarijum-30-dana.ics'; u.click(); });
})();
