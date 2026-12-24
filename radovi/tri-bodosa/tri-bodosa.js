/* Radno vreme po satu u Somboru. Dani: 0 = nedelja. Vreme je u satima; 24 = ponoć. */
(function () {
  var SATI = { 0: [10, 22], 1: [9, 23], 2: [9, 23], 3: [9, 23], 4: [9, 23], 5: [9, 24], 6: [9, 24] };

  function sada() {
    var d = {};
    new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Belgrade', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (p) { d[p.type] = p.value; });
    return { dan: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(d.weekday), sat: +d.hour + d.minute / 60 };
  }

  function osvezi() {
    var t = sada(), danas = SATI[t.dan], sutra = SATI[(t.dan + 1) % 7];
    var otvoreno = t.sat >= danas[0] && t.sat < danas[1];
    var tekst = otvoreno ? 'Otvoreno sada, do ' + (danas[1] === 24 ? 'ponoći' : danas[1] + ' h')
      : t.sat < danas[0] ? 'Zatvoreno, otvaramo danas u ' + danas[0] + ' h'
      : 'Zatvoreno, otvaramo sutra u ' + sutra[0] + ' h';
    document.documentElement.classList.toggle('zatvoreno', !otvoreno);
    document.querySelectorAll('[data-radi]').forEach(function (e) { if (e.textContent !== tekst) e.textContent = tekst; });
    document.querySelectorAll('[data-dani]').forEach(function (e) {
      e.classList.toggle('danas', e.dataset.dani.split(',').indexOf(String(t.dan)) >= 0);
    });
  }

  osvezi();
  setInterval(osvezi, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) osvezi(); });
})();
