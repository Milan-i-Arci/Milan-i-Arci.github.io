/* Kalendar vakcina po datumu rođenja. Okvirni razmaci; tačan plan određuje veterinar. */
(function () {
  var f = document.querySelector('[data-kalendar]'); if (!f) return;
  var d = f.querySelector('input[type=date]'), g = f.querySelector('.greska'), k = document.querySelector('[data-plan]');
  var sad = new Date(); sad = new Date(sad.getFullYear(), sad.getMonth(), sad.getDate(), 12); d.max = iso(sad);
  function iso(x) { return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
  function plus(x, n) { var y = new Date(x); y.setDate(y.getDate() + n); return y; }
  function mes(x, n) { var y = new Date(x), dn = y.getDate(); y.setDate(1); y.setMonth(y.getMonth() + n); y.setDate(Math.min(dn, new Date(y.getFullYear(), y.getMonth() + 1, 0).getDate())); return y; }
  function pis(x) { return x.getDate() + '.' + (x.getMonth() + 1) + '.' + x.getFullYear() + '.'; }
  var plan = [];
  function napravi(r) {
    var god = 12; while (mes(plus(r, 112), god) < sad) god += 12;
    var p = [
      { n: 'Prva vakcina', o: 'Između šeste i osme nedelje. Pre nje ljubimac dobija i sredstvo protiv parazita.', a: plus(r, 42), b: plus(r, 56) },
      { n: 'Druga vakcina', o: 'Tri do četiri nedelje posle prve. Do tada ga ne vodite među nepoznate životinje.', a: plus(r, 70), b: plus(r, 84) },
      { n: 'Vakcina protiv besnila', o: 'Obavezna je za pse i mačke starije od tri meseca.', a: mes(r, 3), b: mes(r, 4) },
      { n: 'Treća vakcina', o: 'Oko šesnaeste nedelje. Njome se završava prva serija.', a: plus(r, 98), b: plus(r, 112) },
      { n: 'Godišnja vakcinacija', o: 'Jednom godišnje, uz pregled. Tada se ponavlja i vakcina protiv besnila.', a: plus(mes(plus(r, 112), god), -14), b: plus(mes(plus(r, 112), god), 14) }];
    return p;
  }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function crtaj() {
    if (!d.value || d.value > d.max || d.value < '1995') { g.hidden = false; k.hidden = true; return false; } g.hidden = true;
    plan = napravi(new Date(d.value + 'T12:00')); var ol = k.querySelector('ol'), nadjen = false; ol.textContent = '';
    plan.forEach(function (p) {
      var pro = p.b < sad, li = el('li', pro ? 'proslo' : nadjen ? '' : 'sledece'), dt = el('p', 'datum', pis(p.a) + ' – ' + pis(p.b)); dt.setAttribute('data-ne-prevodi', '');
      li.append(dt); var t = el('div'); t.append(el('h3', '', p.n), el('p', '', p.o)); li.append(t); li.append(el('p', 'oznaka', pro ? 'Proverite u knjižici' : nadjen ? 'Kasnije' : p.a <= sad ? 'Sada je vreme' : 'Sledeće'));
      if (!pro) nadjen = true; ol.append(li);
    });
    k.hidden = false; return true;
  }
  if (GV.s.rodjen) { d.value = GV.s.rodjen; if (k) crtaj(); }
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (d.value) { GV.s.rodjen = d.value; GV.javi(); }
    if (!k) { if (!d.value || d.value > d.max) { g.hidden = false; d.focus(); return; } location.href = 'kalendar.html'; return; }
    if (crtaj()) k.scrollIntoView({ block: 'start' }); else d.focus();
  });
  var b = document.querySelector('[data-ics]');
  if (b) b.addEventListener('click', function () {
    var ime = (GV.s.ime || '').replace(/[\\;,\n]/g, ' '), u = function (x) { return iso(x).replace(/-/g, ''); }, r = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Gold Vet//Kalendar vakcina//SR'];
    plan.filter(function (p) { return p.b >= sad; }).forEach(function (p, i) { var od = p.a < sad ? sad : p.a; r.push('BEGIN:VEVENT', 'UID:' + u(p.a) + '-' + i + '@goldvet', 'DTSTAMP:' + u(sad) + 'T100000Z', 'DTSTART;VALUE=DATE:' + u(od), 'DTEND;VALUE=DATE:' + u(plus(od, 1)), 'SUMMARY:' + p.n + (ime ? ' (' + ime + ')' : ''), 'DESCRIPTION:Okvirno od ' + pis(p.a) + ' do ' + pis(p.b) + ' Gold Vet 065 399 3444', 'BEGIN:VALARM', 'TRIGGER:-P2D', 'ACTION:DISPLAY', 'DESCRIPTION:' + p.n, 'END:VALARM', 'END:VEVENT'); });
    r.push('END:VCALENDAR'); var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([r.join('\r\n')], { type: 'text/calendar' })); a.download = 'vakcine.ics'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
  });
})();
