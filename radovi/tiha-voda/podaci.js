/* Podaci: ribe, biljke, akvarijumi i pravila po kojima ribe idu zajedno. Cene su primer. */
window.TV = {
  AK: [
    { id: 'kocka', ime: 'Kocka 50', litara: 50, cm: 35, mere: '35 × 35 × 40 cm', cena: 24900, o: 1400 / 1527, dno: .93, x: [.05, .95], y: [.14, .84] },
    { id: 'kamen', ime: 'Kamen 140', litara: 140, cm: 90, mere: '90 × 40 × 40 cm', cena: 64900, o: 1920 / 1060, dno: .86, x: [.03, .97], y: [.16, .74] },
    { id: 'koren', ime: 'Koren 300', litara: 300, cm: 120, mere: '120 × 50 × 50 cm', cena: 149000, o: 1904 / 1068, dno: .95, x: [.03, .97], y: [.13, .8] }
  ],
  /* cm: dužina odrasle ribe; grupa: najmanje jedinki; l: litara po ribi; t: temperatura; b: brzina; r: odnos stranica slike */
  R: [
    { id: 'neon', ime: 'Neonka', lat: 'Paracheirodon innesi', cm: 4, grupa: 8, min: 50, l: 3, t: [21, 26], cena: 150, r: 3.21, b: 1, v: 'jato', p: 1, o: 'Plava pruga svetli i u senci, zato je najlepša uz tamno korenje.' },
    { id: 'rasbora', ime: 'Klinasta razbora', lat: 'Trigonostigma heteromorpha', cm: 4.5, grupa: 8, min: 50, l: 3.5, t: [22, 27], cena: 220, r: 2.05, b: 1, v: 'jato', p: 1, o: 'Mirna i otporna. Pliva u sredini, uvek blizu ostalih.' },
    { id: 'pristela', ime: 'Rendgenska tetra', lat: 'Pristella maxillaris', cm: 4.5, grupa: 8, min: 60, l: 3.5, t: [22, 27], cena: 200, r: 1.99, b: 1, v: 'jato', p: 1, o: 'Telo joj je providno, pa se pod svetlom vidi kičma.' },
    { id: 'gupi', ime: 'Gupi', lat: 'Poecilia reticulata', cm: 4, grupa: 4, min: 40, l: 4, t: [22, 27], cena: 250, r: 2.81, b: .9, v: 'jato', p: 1, o: 'Živahan i radoznao. Lako dobija mlade, pa računajte na još riba.' },
    { id: 'kori', ime: 'Zlatni koridoras', lat: 'Corydoras aeneus', cm: 6.5, grupa: 6, min: 80, l: 6, t: [22, 26], cena: 450, r: 2.33, b: .6, v: 'jato', p: 1, z: 'dno', o: 'Po ceo dan pretražuje dno. Voli sitan pesak i društvo.' },
    { id: 'moss', ime: 'Zeleni barbus', lat: 'Puntigrus tetrazona', cm: 6, grupa: 8, min: 100, l: 6, t: [22, 26], cena: 350, r: 1.72, b: 1.5, v: 'jato', o: 'Brz i nestašan. U većem jatu zadirkuje svoje, a ne druge.' },
    { id: 'kongo', ime: 'Kongo tetra', lat: 'Phenacogrammus interruptus', cm: 8.5, grupa: 6, min: 200, l: 13, t: [23, 27], cena: 900, r: 2.06, b: 1.1, v: 'jato', o: 'Boje se menjaju kako se riba okreće prema svetlu.' },
    { id: 'ram', ime: 'Električni plavi ram', lat: 'Mikrogeophagus ramirezi', cm: 5, grupa: 2, min: 80, l: 12, t: [26, 30], cena: 1200, r: .77, b: .5, v: 'krupne', o: 'Mali ciklid koji živi u paru i čuva svoj kutak.' },
    { id: 'beta-plava', ime: 'Plava beta', lat: 'Betta splendens', cm: 6.5, grupa: 1, max: 1, min: 20, l: 14, t: [24, 28], cena: 1800, r: 1.17, b: .45, v: 'soliter', p: 1, o: 'Mužjak živi bez drugih beta. Voli mirnu vodu i lišće pri vrhu.' },
    { id: 'beta-crvena', ime: 'Crvena beta', lat: 'Betta splendens', cm: 6.5, grupa: 1, max: 1, min: 20, l: 14, t: [24, 28], cena: 2000, r: .91, b: .45, v: 'soliter', p: 1, o: 'Peraja otvori kao lepezu kad ugleda svoj odraz.' },
    { id: 'beta-bela', ime: 'Bela beta', lat: 'Betta splendens', cm: 6.5, grupa: 1, max: 1, min: 20, l: 14, t: [24, 28], cena: 2200, r: 1.11, b: .45, v: 'soliter', p: 1, o: 'Najlepše izgleda uz tamnozelene biljke i slabije svetlo.' },
    { id: 'skalar', ime: 'Koi skalar', lat: 'Pterophyllum scalare', cm: 12, grupa: 2, min: 180, l: 32, t: [24, 28], cena: 1200, r: 1.29, b: .55, v: 'krupne', o: 'Šare su kod svakog drugačije. Treba mu visok akvarijum.' },
    { id: 'skalar2', ime: 'Plavi skalar', lat: 'Pterophyllum scalare', cm: 12, grupa: 2, min: 180, l: 32, t: [24, 28], cena: 1500, r: .95, b: .55, v: 'krupne', o: 'Duga peraja vuče za sobom kao trake.' },
    { id: 'skalar3', ime: 'Biserni skalar', lat: 'Pterophyllum scalare', cm: 12, grupa: 2, min: 180, l: 32, t: [24, 28], cena: 1300, r: 1.01, b: .55, v: 'krupne', o: 'Svetao i miran, lepo se vidi i iz drugog kraja sobe.' },
    { id: 'diskus', ime: 'Crveni diskus', lat: 'Symphysodon', cm: 15, grupa: 5, min: 250, l: 48, t: [28, 30], cena: 7500, r: 1.17, b: .4, v: 'krupne', o: 'Traži toplu, meku i vrlo čistu vodu. Riba za strpljive.' },
    { id: 'diskus2', ime: 'Golub diskus', lat: 'Symphysodon', cm: 15, grupa: 5, min: 250, l: 48, t: [28, 30], cena: 8000, r: 1.02, b: .4, v: 'krupne', o: 'Šara mu se razvija do druge godine.' },
    { id: 'zebra', ime: 'Narandžasta zebra', lat: 'Maylandia estherae', cm: 12, grupa: 6, min: 200, l: 24, t: [24, 28], cena: 900, r: 2.99, b: 1.2, v: 'krupne', o: 'Iz jezera Malavi. Hoće stene, tvrdu vodu i svoje društvo.' },
    { id: 'geofag', ime: 'Geofagus', lat: 'Geophagus', cm: 20, grupa: 5, min: 400, l: 60, t: [26, 29], cena: 3200, r: 2.82, b: .6, v: 'krupne', o: 'Uzima pesak ustima i prosejava ga kroz škrge.' },
    { id: 'zlatna', ime: 'Kometa', lat: 'Carassius auratus', cm: 20, grupa: 3, min: 300, l: 80, t: [10, 22], cena: 400, r: 2.57, b: .9, v: 'krupne', o: 'Zlatna ribica nije za kuglu: naraste dvadeset centimetara.' }
  ],
  B: [
    { id: 'anubijas', ime: 'Anubijas', lat: 'Anubias barteri var. nana', cena: 650, o: 'Veže se za korenje i ne sadi se u pesak. Raste sporo i traži malo svetla.' },
    { id: 'rotala', ime: 'Rotala', lat: 'Rotala rotundifolia', cena: 350, o: 'Pod jakim svetlom pocrveni. Orezuje se makazama kao živa ograda.' },
    { id: 'limnofila', ime: 'Limnofila', lat: 'Limnophila sessiliflora', cena: 300, o: 'Brzo raste i troši višak hraniva, pa pomaže novom akvarijumu.' },
    { id: 'kriptokorina', ime: 'Kriptokorina', lat: 'Cryptocoryne wendtii', cena: 450, o: 'Posle sadnje ume da odbaci lišće, pa krene ispočetka.' },
    { id: 'mahovina', ime: 'Akvarijumska mahovina', lat: 'Taxiphyllum barbieri', cena: 500, o: 'Obraste kamen i koren. Mladunci riba se u njoj kriju.' }
  ],
  din: function (n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.') + ' din'; },
  riba: function (id) { return this.R.filter(function (r) { return r.id === id; })[0]; },
  akv: function (id) { return this.AK.filter(function (r) { return r.id === id; })[0]; },
  beta: function (r) { return r.id.indexOf('beta') === 0; },
  /* zašto dve vrste ne idu zajedno; null ako idu */
  par: function (a, b) {
    if (a.id === b.id) return null; var T = this, dva = [a, b], x = function (f) { return dva.some(f); }, je = function (n) { return x(function (r) { return r.id.indexOf(n) === 0; }); };
    if (T.beta(a) && T.beta(b)) return 'napadaju jedna drugu';
    if (je('zebra')) return 'ne odgovara im ista voda';
    if (a.t[0] > b.t[1] - 1 || b.t[0] > a.t[1] - 1) return 'ne odgovara im ista temperatura';
    var v = a.cm > b.cm ? a : b, m = v === a ? b : a; if (/^(skalar|geofag|zlatna)/.test(v.id) && m.cm <= 4) return 'veća riba vremenom pojede manju';
    if (je('moss') && x(function (r) { return /^(beta|skalar|gupi|ram)/.test(r.id); })) return 'barbusi grickaju duga peraja';
    if (je('beta') && x(function (r) { return /^(gupi|skalar|kongo|diskus|geofag)/.test(r.id); })) return 'smetaju jedna drugoj';
    if (je('diskus') && je('geofag')) return 'diskus ne podnosi živo društvo';
    return null;
  },
  /* stanje akvarijuma: popunjenost, zajednička temperatura, poruke */
  stanje: function (ak, s) {
    var T = this, ids = Object.keys(s).filter(function (i) { return s[i] > 0; }), R = ids.map(function (i) { return T.riba(i); }), l = 0, p = [], t = [0, 40], cena = ak.cena, n = 0;
    R.forEach(function (r) { var k = s[r.id]; n += k; l += k * r.l; cena += k * r.cena; t = [Math.max(t[0], r.t[0]), Math.min(t[1], r.t[1])];
      if (r.min > ak.litara) p.push(['lose', r.ime + ': potrebno je najmanje ' + r.min + ' litara']);
      if (k < r.grupa) p.push(['paznja', r.ime + (r.grupa === 2 ? ': živi u paru, dodajte još ' : ': živi u jatu, dodajte još ') + (r.grupa - k)]); });
    for (var i = 0; i < R.length; i++) for (var j = i + 1; j < R.length; j++) { var z = T.par(R[i], R[j]); if (z) p.unshift(['lose', R[i].ime + ' i ' + R[j].ime + ': ' + z]); }
    return { n: n, pun: l / ak.litara, t: ids.length && t[0] <= t[1] ? t : null, poruke: p, cena: cena, lose: p.some(function (x) { return x[0] === 'lose'; }) };
  }
};
