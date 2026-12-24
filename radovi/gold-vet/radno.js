/* „Otvoreno sada“ po vremenu u Srbiji. data-radno='{"1":[[9,12],[15,20]],…}', 0 = nedelja */
(function () {
  var D = ['nedelju', 'ponedeljak', 'utorak', 'sredu', 'četvrtak', 'petak', 'subotu'];
  function sada() {
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Belgrade', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), h: +p.hour + p.minute / 60 };
  }
  [].forEach.call(document.querySelectorAll('[data-radno]'), function (e) {
    var R = JSON.parse(e.getAttribute('data-radno'));
    function osvezi() {
      var s = sada(), t = '', o = false;
      (R[s.d] || []).forEach(function (r) { if (s.h >= r[0] && s.h < r[1]) { o = true; t = 'Otvoreno sada, do ' + r[1] + ' h'; } });
      if (!o) for (var i = 0; i < 8 && !t; i++) (R[(s.d + i) % 7] || []).some(function (r) {
        if (i || r[0] > s.h) { t = i === 0 ? 'Zatvoreno, otvara se danas u ' + r[0] + ' h' : i === 1 ? 'Zatvoreno, otvara se sutra u ' + r[0] + ' h' : 'Zatvoreno, otvara se u ' + D[(s.d + i) % 7] + ' u ' + r[0] + ' h'; return true; }
      });
      if (e.textContent !== t && e.getAttribute('data-t') !== t) { e.textContent = t; e.setAttribute('data-t', t); }
      e.classList.toggle('otv', o); document.documentElement.classList.toggle('otvoreno', o);
    }
    osvezi(); setInterval(osvezi, 60000);
  });
})();
