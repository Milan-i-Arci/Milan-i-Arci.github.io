/* Nedeljni raspored od vežbi koje mogu da se rade na spravama iz sale. Slika pored pokazuje gde se vežba radi. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, F = $('[data-pitanja]'), P = Pogled($('[data-pogled]'), 'kardio'), dan = 0, plan = [];
  var GDE = { kardio: 'Kardio', sprave: 'Sprave', tegovi: 'Slobodni tegovi', bucice: 'Bučice', kablovi: 'Kablovi', sauna: 'Sauna' };
  /* [naziv, mesto, za iskusne umesto prethodnog] */
  var V = { legpress: ['Leg press', 'sprave'], cucanj: ['Čučanj sa šipkom', 'tegovi'], legext: ['Leg extension', 'sprave'], iskorak: ['Iskorak sa bučicama', 'bucice'], mrtvo: ['Mrtvo dizanje', 'tegovi'], ledja: ['Klupa za leđa', 'sprave'],
    benc: ['Benč', 'tegovi'], kosi: ['Kosi potisak bučicama', 'bucice'], ramena: ['Potisak za ramena', 'bucice'], odruc: ['Odručenje bučicama', 'bucice'], triceps: ['Triceps mašina', 'sprave'],
    lat: ['Lat mašina', 'sprave'], vesl: ['Veslanje na spravi', 'sprave'], zgib: ['Zgib uz pomoć sprave', 'sprave'], biceps: ['Biceps mašina', 'sprave'], kabl: ['Povlačenje kabla ka licu', 'kablovi'], trbuh: ['Trbušna mašina', 'sprave'] };
  var TESKE = ['legpress', 'cucanj', 'mrtvo', 'benc', 'kosi', 'ramena', 'lat', 'vesl', 'zgib']; /* za snagu: malo ponavljanja samo na velikim vežbama */
  var D = { A: ['Celo telo, prvi dan', ['noge', 'benc', 'lat', 'legext', 'ramena', 'trbuh', 'biceps']], B: ['Celo telo, drugi dan', ['iskorak', 'vesl', 'kosi', 'ledja', 'kabl', 'triceps', 'trbuh']], C: ['Celo telo, treći dan', ['snaga2', 'zgib', 'ramena', 'legext', 'odruc', 'biceps', 'trbuh']],
    G1: ['Gornji deo, prvi dan', ['benc', 'lat', 'ramena', 'vesl', 'triceps', 'biceps', 'kabl']], N1: ['Noge i trup', ['noge', 'iskorak', 'legext', 'ledja', 'trbuh', 'odruc', 'kabl']], G2: ['Gornji deo, drugi dan', ['kosi', 'vesl', 'zgib', 'odruc', 'kabl', 'biceps', 'triceps']], N2: ['Noge i leđa', ['snaga2', 'legpress', 'iskorak', 'ledja', 'trbuh', 'legext', 'kabl']],
    PU: ['Grudi, ramena i triceps', ['benc', 'ramena', 'kosi', 'odruc', 'triceps', 'trbuh', 'kabl']], PL: ['Leđa i biceps', ['lat', 'vesl', 'kabl', 'biceps', 'zgib', 'ledja', 'trbuh']] };
  var RED = { 2: ['A', 'B'], 3: ['A', 'B', 'C'], 4: ['G1', 'N1', 'G2', 'N2'], 5: ['PU', 'PL', 'N1', 'G2', 'N2'] }, KAD = { 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5] }, NED = ['Ponedeljak', 'Utorak', 'Sreda', 'Četvrtak', 'Petak', 'Subota'];
  var OBIM = { snaga: { poc: '4 × 6', isk: '5 × 5' }, masa: { poc: '3 × 10', isk: '4 × 10' }, mast: { poc: '3 × 12', isk: '3 × 12' }, kond: { poc: '2 × 15', isk: '3 × 15' } }, KRAJ = { snaga: 0, masa: 0, mast: 15, kond: 20 };
  function vr(n) { return F.querySelector('[name=' + n + ']:checked').value; }
  function slozi() {
    var c = vr('cilj'), d = +vr('dana'), m = +vr('min'), n = vr('nivo'), kr = m === 45 ? Math.round(KRAJ[c] * .6) : m === 90 ? KRAJ[c] * 1.5 | 0 : KRAJ[c], br = Math.max(3, Math.min(7, Math.round((m - 13 - kr) / (n === 'isk' ? 9.5 : 8.5))));
    plan = RED[d].map(function (k, i) {
      var v = D[k][1].slice(0, br).map(function (x) { return x === 'noge' ? (n === 'isk' ? 'cucanj' : 'legpress') : x === 'snaga2' ? (n === 'isk' ? 'mrtvo' : 'legpress') : x; }).filter(function (x, q, a) { return a.indexOf(x) === q; });
      var l = [{ n: 'Zagrevanje na traci', g: 'kardio', o: '8 min' }].concat(v.map(function (x) { return { n: V[x][0], g: V[x][1], o: c === 'snaga' && TESKE.indexOf(x) < 0 ? '3 × 10' : OBIM[c][n] }; }));
      if (kr) l.push({ n: c === 'kond' ? 'Kros trener ili stepenice' : 'Brz hod uz nagib', g: 'kardio', o: kr + ' min' }); l.push({ n: 'Sauna, ako ti prija', g: 'sauna', o: '5 min' });
      return { dan: NED[KAD[d][i]], ime: D[k][0], v: l, m: m };
    });
    if (dan >= plan.length) dan = 0; try { localStorage.setItem('mfg-plan', JSON.stringify([c, d, m, n])); } catch (e) { } dani(); pokazi();
  }
  function el(t, k, x) { var e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; return e; }
  function dani() { var T = $('[data-dani]'); T.textContent = ''; plan.forEach(function (p, i) { var b = el('button', '', p.dan); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', i === dan); b.tabIndex = i === dan ? 0 : -1; b.addEventListener('click', function () { dan = i; dani(); pokazi(); }); T.append(b); }); }
  $('[data-dani]').addEventListener('keydown', function (e) { var s = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!s) return; dan = (dan + s + plan.length) % plan.length; dani(); pokazi(); this.children[dan].focus(); });
  function gde(g, li) { P.idi(g); $('[data-gde]').textContent = GDE[g]; [].forEach.call($('[data-vezbe]').children, function (x) { x.classList.toggle('tu', x === li); }); }
  function pokazi() {
    var p = plan[dan], O = $('[data-vezbe]'); $('[data-ime-dana]').textContent = p.ime; $('[data-traje]').textContent = 'Oko ' + p.m + ' minuta u sali, sa pauzama'; O.textContent = '';
    p.v.forEach(function (v, i) { var li = el('li'), b = el('button'); b.type = 'button'; li.style.setProperty('--i', i); b.append(el('b', '', v.n), el('span', 'obim', v.o), el('small', '', GDE[v.g])); if (/×/.test(v.o)) b.children[1].setAttribute('data-ne-prevodi', ''); li.append(b); O.append(li); var f = function () { gde(v.g, li); }; b.addEventListener('click', f); b.addEventListener('focus', f); b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') f(); }); });
    gde(p.v[1].g, O.children[1]);
  }
  /* poruka za teretanu ostaje na srpskom */
  function tekst() { return 'Moj trening, Magic Fit Gym\n' + plan.map(function (p) { return '\n' + p.dan + ': ' + p.ime + '\n' + p.v.map(function (v) { return '- ' + v.n + ', ' + v.o; }).join('\n'); }).join('\n'); }
  $('[data-posalji]').addEventListener('click', function () { location.href = 'viber://chat?number=%2B381637336061&draft=' + encodeURIComponent(tekst()); });
  $('[data-kopiraj-plan]').addEventListener('click', function () { var b = this; navigator.clipboard.writeText(tekst()).then(function () { b.classList.add('jeste'); setTimeout(function () { b.classList.remove('jeste'); }, 1800); }, function () { }); });
  try { var z = JSON.parse(localStorage.getItem('mfg-plan')); if (z) ['cilj', 'dana', 'min', 'nivo'].forEach(function (n, i) { var e = F.querySelector('[name=' + n + '][value="' + z[i] + '"]'); if (e) e.checked = true; }); } catch (e) { }
  F.addEventListener('change', slozi); slozi();
})();
