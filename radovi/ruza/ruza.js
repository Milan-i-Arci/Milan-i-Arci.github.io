/* Bio šop Ruža: „otvoreno sada“ po satu u Somboru. 0 = nedelja */
(function () {
  var SATI = { 0: null, 1: [8, 15], 2: [8, 15], 3: [8, 15], 4: [8, 15], 5: [8, 15], 6: [8, 12] };
  var DANI = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'], bilo = '';
  function osvezi() {
    var d = {}, s;
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { d[x.type] = x.value; });
    var dan = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(d.weekday), sat = +d.hour + d.minute / 60, h = SATI[dan], otv = h && sat >= h[0] && sat < h[1];
    if (otv) s = 'Sada otvoreno · radimo do ' + h[1] + 'h';
    else if (h && sat < h[0]) s = 'Sada zatvoreno · otvaramo danas od ' + h[0] + 'h';
    else for (var i = 1; i < 8; i++) { var n = (dan + i) % 7; if (SATI[n]) { s = 'Sada zatvoreno · otvaramo ' + (i === 1 ? 'sutra' : DANI[n]) + ' od ' + SATI[n][0] + 'h'; break; } }
    document.documentElement.classList.toggle('zatvoreno', !otv);
    if (s !== bilo) { bilo = s; document.querySelectorAll('[data-radi]').forEach(function (e) { e.textContent = s; }); }
    document.querySelectorAll('[data-dani]').forEach(function (e) { e.classList.toggle('danas', e.dataset.dani.split(',').indexOf(String(dan)) >= 0); });
  }
  osvezi(); setInterval(osvezi, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) osvezi(); });
})();
