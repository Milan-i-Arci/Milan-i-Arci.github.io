/* Podijum: dva para cipela na parketu.
   Cipele su iscrtane unapred (36 uglova, 7 položaja stopala), a ovde se samo slažu na običnom platnu,
   pa je slika ista i glatka i na računaru bez grafičke kartice. Pogled je bez perspektive,
   zato se parket i cipele uvek tačno poklapaju. Mere su u metrima, koraci u „dužinama“ od 40 cm. */
(function () {
  var U = .4, RAZ = 1.36, PI = Math.PI, RAD = PI / 180, MIRNO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var L = -.24, R = .24;
  /* korak: noga, x, y, trajanje u otkucajima, šta se broji, opis (n napred, z nazad, l levo, d desno, s sastavi, m težina, i iza, t dodir), okret stopala
     par: isto = partnerka prati u istom smeru, ogledalo = oboje isto nazad ili iza, okret = par se okreće oko svoje sredine */
  var PLES = {
    valcer: { tempo: 88, par: 'isto', k: [['L', L, 1, 1, '1', 'n'], ['R', 1.2, 1, 1, '2', 'd'], ['L', .72, 1, 1, '3', 's'], ['R', 1.2, 0, 1, '1', 'z'], ['L', L, 0, 1, '2', 'l'], ['R', R, 0, 1, '3', 's']], r: { n: 3, b: [0], h: [1, 2] } },
    /* okret: noga, x i y u odnosu na sredinu para, trajanje, broj, opis vodi, opis prati, ugao para, sredina x, y */
    becki: { tempo: 174, par: 'okret', k: [['R', .2, .26, 1, '1', 'n', 'z', -62, 0, 0], ['L', -.42, 0, 1, '2', 'l', 'd', -128, 0, 0], ['R', .24, 0, 1, '3', 's', 's', -180, 0, 0], ['L', -.2, -.22, 1, '4', 'z', 'n', -242, 0, 0], ['R', .42, 0, 1, '5', 'd', 'l', -308, 0, 0], ['L', -.24, 0, 1, '6', 's', 's', -360, 0, 0]], r: { n: 3, b: [0], h: [1, 2] } },
    tango: { tempo: 64, par: 'isto', k: [['L', L, .95, 1, 'S', 'n'], ['R', R, 1.9, 1, 'S', 'n'], ['L', L, 2.6, .5, 'Q', 'n'], ['R', .82, 2.6, .5, 'Q', 'd'], ['L', .34, 2.6, 1, 'S', 's']], r: { n: 2, b: [0, 1], c: [.5, 1.5, 1.75] } },
    foks: { tempo: 116, par: 'isto', k: [['L', L, .95, 2, 'S', 'n'], ['R', R, 1.9, 2, 'S', 'n'], ['L', -.86, 1.9, 1, 'Q', 'l'], ['R', -.38, 1.9, 1, 'Q', 's']], r: { n: 4, b: [0, 2], h: [1, 3], x: [1.66, 3.66] } },
    kvikstep: { tempo: 200, par: 'okret', k: [['R', .24, .2, 2, 'S', 'n', 'z', -62, .5, .5], ['L', -.4, 0, 1, 'Q', 'l', 'd', -112, .85, .85], ['R', .24, 0, 1, 'Q', 's', 's', -135, 1.05, 1.05], ['L', -.4, 0, 2, 'S', 'l', 'd', -135, 1.4, 1.4], ['R', .24, -.2, 2, 'S', 'z', 'n', -118, .95, 1.85], ['L', -.4, 0, 1, 'Q', 'l', 'd', -70, .55, 2.25], ['R', .24, 0, 1, 'Q', 's', 's', -45, .35, 2.45], ['L', -.4, .1, 2, 'S', 'l', 'd', -45, 0, 2.8]], poc: -45, r: { n: 4, b: [0, 2], h: [1, 3], x: [.5, 1.5, 2.5, 3.5] } },
    cacaca: { tempo: 124, par: 'isto', k: [['L', L, .85, 1, '2', 'n'], ['R', R, .04, 1, '3', 'm'], ['L', -.85, 0, .5, '4', 'l'], ['R', -.38, 0, .5, 'i', 's'], ['L', -1.3, 0, 1, '1', 'l'], ['R', -.82, -.85, 1, '2', 'z'], ['L', -1.3, .04, 1, '3', 'm'], ['R', -.2, 0, .5, '4', 'd'], ['L', -.68, 0, .5, 'i', 's'], ['R', R, 0, 1, '1', 'd']], r: { n: 4, o: 1, b: [0, 2.5], c: [0, 1, 2, 3], x: [.5, 1.5, 2.5, 3.5], s: [3, 3.5] } },
    rumba: { tempo: 104, par: 'isto', k: [['L', L, .85, 1, '2', 'n'], ['R', R, .03, 1, '3', 'm'], ['L', -.8, 0, 2, '4', 'l'], ['R', -.32, -.85, 1, '2', 'z'], ['L', -.8, .03, 1, '3', 'm'], ['R', R, 0, 2, '4', 'd']], r: { n: 4, o: 1, b: [0, 1.5, 3], c: [0, .75, 1.5, 2.5, 3], x: [.5, 1, 2, 3.5] } },
    samba: { tempo: 102, par: 'ogledalo', k: [['L', -.86, 0, .75, '1', 'l', -4], ['R', -1.08, -.34, .25, 'a', 'i', -34], ['L', -.84, .03, 1, '2', 'm', 0], ['R', R, 0, .75, '1', 'd', 4], ['L', .46, -.34, .25, 'a', 'i', 34], ['R', .22, .03, 1, '2', 'm', 0]], r: { n: 2, b: [0, .75, 1, 1.75], x: [0, .25, .5, .75, 1, 1.25, 1.5, 1.75], c: [0, .75, 1.5] } },
    paso: { tempo: 122, par: 'isto', k: [['R', .8, 0, 1, '1', 'd'], ['L', .32, 0, 1, '2', 's'], ['R', 1.36, 0, 1, '3', 'd'], ['L', .88, 0, 1, '4', 's'], ['R', 1.92, 0, 1, '5', 'd'], ['L', 1.44, 0, 1, '6', 's'], ['R', 2.48, 0, 1, '7', 'd'], ['L', 2, 0, 1, '8', 's']], r: { n: 2, b: [0], h: [1], s: [.5, .75, 1.5] } },
    dzajv: { tempo: 172, par: 'ogledalo', k: [['L', L, -.5, 1, '1', 'z'], ['R', R, .03, 1, '2', 'm'], ['L', -.66, 0, .75, '3', 'l'], ['R', -.22, 0, .25, 'i', 's'], ['L', -.94, 0, 1, '4', 'l'], ['R', .06, 0, .75, '3', 'd'], ['L', -.4, 0, .25, 'i', 's'], ['R', R, 0, 1, '4', 'd']], r: { n: 2, b: [0], h: [1], x: [0, .66, 1, 1.66] } },
    salsa: { tempo: 180, par: 'isto', k: [['L', L, .7, 1, '1', 'n'], ['R', R, .03, 1, '2', 'm'], ['L', L, 0, 2, '3', 's'], ['R', R, -.7, 1, '5', 'z'], ['L', L, .03, 1, '6', 'm'], ['R', R, 0, 2, '7', 's']], r: { n: 8, b: [3, 3.5, 7, 7.5], c: [1, 2, 4, 5.5, 7], x: [0, 1, 2, 3, 4, 5, 6, 7] } },
    bacata: { tempo: 126, par: 'isto', k: [['L', -.72, 0, 1, '1', 'l'], ['R', -.26, 0, 1, '2', 's'], ['L', -1.2, 0, 1, '3', 'l'], ['R', -.8, .06, 1, '4', 't'], ['R', -.24, 0, 1, '5', 'd'], ['L', -.7, 0, 1, '6', 's'], ['R', R, 0, 1, '7', 'd'], ['L', -.16, .06, 1, '8', 't']], r: { n: 4, b: [0, 2, 3], x: [0, .5, 1, 1.5, 2, 2.5], c: [3, 3.5] } },
    merenge: { tempo: 132, par: 'okret', k: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(function (i) { return [i % 2 ? 'R' : 'L', i % 2 ? .24 : -.24, i % 4 < 2 ? .05 : -.03, 1, String(i % 8 + 1), 'm', 'm', (i + 1) * 22.5, 0, 0]; }), r: { n: 2, b: [0, 1], x: [0, .25, .5, 1, 1.5, 1.75] } }
  };
  PLES.hod = { tempo: 92, par: 'isto', k: [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return [i % 2 ? 'L' : 'R', i % 2 ? L : R, i * .66, 1, String(i), i === 8 ? 's' : 'n']; }), r: { n: 1 } }; PLES.hod.k[7][2] = 4.62;
  var RASPON = { m: [-10, 0, 6, 12, 18, 24, 30], z: [-7, 0, 4, 8, 12, 16, 20] };

  /* ---------- cipele ---------- */
  var baza = (document.currentScript.src || '').replace(/[^\/]*$/, ''), list = {}, cekaju = new Set();
  function uzmi(k) {
    if (list[k]) return list[k]; var m = new Image(); list[k] = m; m.decoding = 'async';
    m.onload = function () { var p = m.decode ? m.decode().catch(function () { }) : Promise.resolve(); p.then(function () { m.ok = true; cekaju.forEach(function (f) { f(); }); }); }; m.src = baza + 'cipele/' + k + '.webp'; return m;
  }
  function spremne(k) { var m = uzmi(k); return m.ok ? m : null; }
  /* ako traženi ugao još nije stigao, uzmi najbliži koji jeste */
  function najblizi(v, i) { for (var d = 0; d < 19; d++) for (var z = 1; z > -2; z -= 2) { var j = ((i + z * d) % 36 + 36) % 36, m = list[v + '40-' + j * 10]; if (m && m.ok) return [m, i + z * d]; } return null; }
  var parket = {}; function pod(mali) { var k = mali ? 'parket-m' : 'parket'; if (!parket[k]) { var m = parket[k] = new Image(); m.onload = function () { m.ok = true; cekaju.forEach(function (f) { f(); }); }; m.src = baza + 'img/' + k + '.webp'; } return parket[k]; }
  var CEL = { 40: [352, 336, 800, 9.6], 90: [396, 396, 900, 0] };

  /* ---------- zvuk ritma ---------- */
  function Zvuk() {
    var A = new (window.AudioContext || window.webkitAudioContext)(), g = A.createGain(), sum = A.createBuffer(1, A.sampleRate * .4, A.sampleRate), d = sum.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; g.gain.value = .55; g.connect(A.destination);
    function ton(t, f0, f1, tr, j, vr) { var o = A.createOscillator(), q = A.createGain(); o.type = vr || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + tr * .7); q.gain.setValueAtTime(j, t); q.gain.exponentialRampToValueAtTime(.001, t + tr); o.connect(q); q.connect(g); o.start(t); o.stop(t + tr + .02); }
    function sus(t, f, tr, j, q0) { var s = A.createBufferSource(), F = A.createBiquadFilter(), q = A.createGain(); s.buffer = sum; F.type = q0 ? 'bandpass' : 'highpass'; F.frequency.value = f; if (q0) F.Q.value = q0; q.gain.setValueAtTime(j, t); q.gain.exponentialRampToValueAtTime(.001, t + tr); s.connect(F); F.connect(q); q.connect(g); s.start(t); s.stop(t + tr + .02); }
    this.A = A; this.svi = { b: function (t) { ton(t, 128, 46, .34, .9); }, h: function (t) { ton(t, 210, 150, .09, .16, 'triangle'); sus(t, 2600, .1, .3, .8); }, c: function (t) { ton(t, 2350, 2300, .07, .26, 'triangle'); }, x: function (t) { sus(t, 7200, .05, .13); }, s: function (t) { ton(t, 320, 190, .18, .34); } };
    this.gasi = function () { A.close(); };
  }
  /* raspored udaraca: sve što pada u [od, do) otkucaja, sa tačnim vremenom */
  function udarci(z, r, od, doo, t0, spb) { for (var v in z.svi) (r[v] || []).forEach(function (p) { var o = r.o || 0, k = Math.ceil((od + o - p) / r.n - 1e-9); for (var b = p + k * r.n - o; b < doo - 1e-9; b += r.n) z.svi[v](Math.max(z.A.currentTime, t0 + (b - od) * spb)); }); }

  function gladko(a) { a = Math.max(0, Math.min(1, a)); return a * a * (3 - 2 * a); }
  function obrni(x, y, a) { a *= RAD; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; }

  /* od zapisa plesa pravi spisak: za svaki korak meta za nogu koja vodi i nogu koja prati */
  function razradi(P) {
    var o = P.k.map(function (k) {
      var n = k[0], np = n === 'L' ? 'R' : 'L', tv = n === 'L' ? 5 : -5, tp = np === 'L' ? 5 : -5;
      if (P.par === 'okret') { var f = k[7], c = [k[8], k[9]], a = obrni(k[1], k[2] - RAZ / 2, f), b = obrni(-k[1], RAZ / 2 + k[2] * (k[5] === 'z' || k[5] === 'n' ? 1 : -1), f); return { n: n, np: np, v: [a[0] + c[0], a[1] + c[1], f + tv], p: [b[0] + c[0], b[1] + c[1], f + 180 + tp], t: k[3], b: k[4], o: k[5], op: k[6], f: f }; }
      var y = k[6] || 0; return { n: n, np: np, v: [k[1], k[2] - RAZ / 2, tv + y], p: [k[1], (P.par === 'ogledalo' ? -k[2] : k[2]) + RAZ / 2, 180 + tp + (P.par === 'ogledalo' ? -y : y)], t: k[3], b: k[4], o: k[5], op: P.par === 'ogledalo' ? { l: 'd', d: 'l' }[k[5]] || k[5] : { n: 'z', z: 'n', l: 'd', d: 'l' }[k[5]] || k[5] };
    });
    /* pomeraj celog para posle jednog kruga */
    var z = P.par === 'okret' ? [P.k[P.k.length - 1][8], P.k[P.k.length - 1][9]] : (function () { var kl = {}; P.k.forEach(function (k) { kl[k[0]] = k; }); return [Math.round((kl.L[1] + kl.R[1]) / 2 * 20) / 20, Math.round((kl.L[2] + kl.R[2]) / 2 * 20) / 20]; })();
    var ukupno = o.reduce(function (a, k) { return a + k.t; }, 0); return { k: o, D: Math.abs(z[0]) + Math.abs(z[1]) > .3 && (P.par === 'okret' || z[1] > .5 || z[0] > .5) ? z : [0, 0], uk: ukupno };
  }

  function Podijum(kut) {
    var self = this, platno = kut.querySelector('canvas'), x = platno.getContext('2d', { alpha: false }), sp = document.createElement('canvas'), sx = sp.getContext('2d', { alpha: false });
    var W = 0, H = 0, K = 1, ime = kut.dataset.podijum || 'valcer', P, Z, gde = 0, faza = 0, ide = false, jedan = false, tempo = +(kut.dataset.brzina || .7), uloga = 'oba', gore = false, preliv = 0, stara = null, zvuk = null, zak = 0;
    var STOJI = kut.dataset.stoji !== undefined, doKor = 0, az = STOJI ? -78 : 28, cilj = az, kam = [0, 0], kamC = [0, 0], B = [0, 0], noge, vidi = false, traje = false, zad = 0, podZnak = '', hvat = null, mera = 560;
    var S$ = function (s) { return kut.querySelector(s); }, broj = S$('[data-broji]'), opisi = [].slice.call(kut.querySelectorAll('[data-o]')), traka = S$('[data-traka]'), polja = [];
    function meta(k, i) { return k[i === 'v' ? 'v' : 'p']; }
    function pocetak() {
      P = PLES[ime]; Z = razradi(P); gde = 0; faza = 0; B = [0, 0]; noge = {};
      /* gde noge stoje pre prvog koraka: tamo gde ih ostavi poslednji krug */
      Z.k.forEach(function (k) { [['v', k.n], ['p', k.np]].forEach(function (a) { var m = meta(k, a[0]); noge[a[0] + a[1]] = { x: m[0] - Z.D[0], y: m[1] - Z.D[1], u: m[2] + (k.f !== undefined && P.poc === undefined ? (P.k[P.k.length - 1][7] < 0 ? 360 : -360) : 0), n: 0, c: 0 }; }); });
      for (var q in noge) { var n = noge[q]; n.ox = n.x; n.oy = n.y; n.ou = n.u; }
      if (traka) { traka.textContent = ''; polja = Z.k.map(function (k, i) { var s = document.createElement('i'); s.style.flexGrow = k.t; s.dataset.neP = ''; s.setAttribute('data-ne-prevodi', ''); s.textContent = k.b; s.addEventListener('click', function () { idi(i); }); traka.appendChild(s); return s; }); }
      if (STOJI) { for (var h in noge) { noge[h].x = noge[h].ox = h[1] === 'L' ? L : R; noge[h].y = noge[h].oy = h[0] === 'v' ? -RAZ / 2 : RAZ / 2; } Z.D = [0, 0]; kam = kamC = [0, 2.3 * U]; natpis(); return; }
      centar(true); natpis();
    }
    function centar(odmah) { var a = 1e9, b = 1e9, c = -1e9, d = -1e9; if (Z.D[0] || Z.D[1]) { a = b = 1e9; for (var q in noge) { a = Math.min(a, noge[q].x); c = Math.max(c, noge[q].x); b = Math.min(b, noge[q].y); d = Math.max(d, noge[q].y); } } else Z.k.forEach(function (k) { ['v', 'p'].forEach(function (i) { var m = meta(k, i); a = Math.min(a, m[0]); c = Math.max(c, m[0]); b = Math.min(b, m[1]); d = Math.max(d, m[1]); }); }); kamC = [(a + c) / 2 * U, (b + d) / 2 * U]; if (odmah) kam = kamC.slice(); }
    function natpis() { var k = Z.k[gde]; if (broj) broj.textContent = k.b; polja.forEach(function (s, i) { s.className = i === gde ? 'sad' : i < gde ? 'bio' : ''; }); opisi.forEach(function (e) { var o = e.dataset.o, p = o[0] === 'p', kod = p ? k.np + k.op : k.n + k.o; e.hidden = o.slice(1) !== kod || (uloga !== 'oba' && uloga !== o[0]); }); }
    function zavrsi() { var k = Z.k[gde]; [['v', k.n], ['p', k.np]].forEach(function (a) { var n = noge[a[0] + a[1]], m = meta(k, a[0]); n.x = n.ox = m[0] + B[0]; n.y = n.oy = m[1] + B[1]; n.u = n.ou = blizu(m[2], n.ou); }); gde++; if (gde >= Z.k.length) { gde = 0; B = [B[0] + Z.D[0], B[1] + Z.D[1]]; } }
    function blizu(a, b) { return a + Math.round((b - a) / 360) * 360; }
    function idi(i) { ide = false; jedan = false; stanje(); while (gde !== i) zavrsi(); faza = 0; jedan = true; for (var q in noge) noge[q].c = 0; natpis(); kreni(); }
    function polozaj(dt) {
      if (STOJI && !jedan && faza === 0) { for (var z0 in noge) noge[z0].c = noge[z0].n = 0; return; } var k = Z.k[gde], e = Math.min(1, faza / (k.t > 1 ? .58 : .82)), s = gladko(e), luk = Math.sin(PI * Math.min(1, e));
      for (var q in noge) noge[q].c = 0;
      [['v', k.n, k.o], ['p', k.np, k.op]].forEach(function (a) {
        var n = noge[a[0] + a[1]], st = noge[a[0] + (a[1] === 'L' ? 'R' : 'L')], m = meta(k, a[0]), cx = m[0] + B[0], cy = m[1] + B[1], cu = blizu(m[2], n.ou), put = Math.hypot(cx - n.ox, cy - n.oy);
        n.x = n.ox + (cx - n.ox) * s; n.y = n.oy + (cy - n.oy) * s; n.u = n.ou + (cu - n.ou) * s;
        /* noga koja ide napred spušta se na petu, unazad i u stranu na prste; na tempu bez puta samo se odigne peta */
        var jac = Math.min(1, .35 + put), o = a[2]; n.c = o === 'n' ? (e < .55 ? 22 * luk * jac : e < 1 ? -9 * gladko((e - .55) / .25) * (1 - gladko((e - .86) / .14)) : 0) : o === 'z' || o === 'i' ? 17 * (e < 1 ? Math.max(luk, e > .5 ? 1 - gladko((e - .8) / .2) * .3 : 0) * jac : 0) : o === 't' ? 20 * s : (o === 'm' ? 15 : 13) * luk * jac;
        /* druga noga: kad se telo prenese, peta počne da se odiže */
        var sl = Z.k[(gde + 1) % Z.k.length]; if (o === 'n' && put > .5 && sl[a[0] === 'v' ? 'n' : 'np'] !== a[1]) st.c = 11 * gladko((faza - .55) / .45);
        if (k.f !== undefined && Math.abs(cu - n.ou) > 20) { st.c = 8 * luk; st.u = st.ou + (blizu(k.f + (a[0] === 'p' ? 180 : 0) + (a[1] === 'L' ? -5 : 5), st.ou) - st.ou) * s * .55; }
      });
      var br = Math.min(1, dt * 26); for (var q2 in noge) { var n2 = noge[q2]; n2.n += (n2.c - n2.n) * br; }
      if (Z.D[0] || Z.D[1]) centar();
    }
    function cipela(q, n, c, s, sE) {
      var v = q[0] === 'v' ? 'm' : 'z', des = q[1] === 'R', E = gore ? 90 : 40, C = CEL[E], X = n.x * U - kam[0], Y = n.y * U - kam[1], px = (X * c - Y * s) * mera, py = -(X * s + Y * c) * sE * mera, rel = n.u + az, i, m, dl;
      if (gore) { m = spremne(v + '90-0'); dl = des ? rel : rel; i = 0; } else { var zel = Math.round((des ? -rel : rel) / 10); uzmi(v + '40-' + ((zel % 36 + 36) % 36) * 10); var nb = najblizi(v, zel); if (!nb) return false; m = nb[0]; i = nb[1]; dl = des ? rel + i * 10 : rel - i * 10; }
      if (!m) return false;
      var ra = RASPON[v], pz = v === 'z' ? n.n * .68 : n.n, b = 0, na = 1e9; ra.forEach(function (r, j) { var d = Math.abs(r - pz); if (d < na) { na = d; b = j; } });
      var d = dl * RAD, cd = Math.cos(d), sd = Math.sin(d), k = mera / C[2] * K;
      x.setTransform(1, 0, 0, 1, (W / 2 + px + pomX) * K, (H / 2 + py + pomY) * K); x.transform(cd, -sE * sd, sd / sE, cd, 0, 0); if (des) x.scale(-1, 1);
      x.drawImage(m, b * C[0], 0, C[0], C[1], -C[0] / 2 * k, (-C[1] / 2 - C[3]) * k, C[0] * k, C[1] * k); return true;
    }
    var pomX = 0, pomY = 0;
    function podloga(c, s, sE) {
      var zn = [az.toFixed(2), kam[0].toFixed(4), kam[1].toFixed(4), gore, W, H, mera].join(); if (zn === podZnak) return; var m = pod(W * K < 760), g = sx;
      g.setTransform(1, 0, 0, 1, 0, 0); if (!m.ok) { g.fillStyle = '#5d4128'; g.fillRect(0, 0, sp.width, sp.height); return; } podZnak = zn;
      if (!m.sara) m.sara = g.createPattern(m, 'repeat'); var k = 3.4 / m.width * mera * K, ox = (W / 2 + pomX) * K, oy = (H / 2 + pomY) * K;
      g.save(); g.setTransform(k * c, -k * s * sE, k * s, k * c * sE, ox, oy); var tx = -kam[0] * mera * K / k, ty = kam[1] * mera * K / k; g.translate(tx, ty); g.fillStyle = m.sara;
      /* pravougaonik koji sigurno pokriva ceo ekran u merama poda */
      var r = Math.hypot(sp.width, sp.height / sE) / k; g.fillRect(-tx - r, -ty - r, 2 * r, 2 * r); g.restore(); g.fillStyle = 'rgba(24,38,44,.16)'; g.fillRect(0, 0, sp.width, sp.height);
      var sv = g.createRadialGradient(ox, oy - sp.height * .06, 0, ox, oy, Math.hypot(sp.width, sp.height) * .56); sv.addColorStop(0, 'rgba(255,214,150,.20)'); sv.addColorStop(.34, 'rgba(120,60,20,.04)'); sv.addColorStop(1, 'rgba(10,8,10,.74)'); g.fillStyle = sv; g.fillRect(0, 0, sp.width, sp.height);
    }
    /* otisak: gde noga treba da stane */
    function otisak(m, v, des, a, c, s, sE, t) {
      var X = (m[0] + B[0]) * U - kam[0], Y = (m[1] + B[1]) * U - kam[1], u = (m[2] + az) * RAD, l = v === 'm' ? .148 : .122, w = v === 'm' ? .05 : .041, ox = (W / 2 + pomX + (X * c - Y * s) * mera) * K, oy = (H / 2 + pomY - (X * s + Y * c) * sE * mera) * K, k = mera * K;
      x.setTransform(k * Math.cos(u), -k * Math.sin(u) * sE, -k * Math.sin(u), -k * Math.cos(u) * sE, ox, oy); if (des) x.scale(-1, 1);
      x.beginPath(); x.moveTo(-w * .1, l); x.bezierCurveTo(w * .9, l, w * 1.05, l * .45, w * .8, l * .05); x.bezierCurveTo(w * .6, -l * .3, w * .8, -l * .6, w * .7, -l * .82); x.bezierCurveTo(w * .55, -l * 1.03, -w * .5, -l * 1.03, -w * .66, -l * .8); x.bezierCurveTo(-w * .75, -l * .5, -w * .7, -l * .2, -w * .95, l * .2); x.bezierCurveTo(-w * 1.2, l * .65, -w * .85, l, -w * .1, l); x.closePath();
      x.fillStyle = v === 'm' ? 'rgba(255,250,240,' + a * .5 + ')' : 'rgba(255,96,110,' + a * .6 + ')'; x.fill(); x.lineWidth = .006; x.strokeStyle = v === 'm' ? 'rgba(255,255,255,' + a + ')' : 'rgba(255,170,176,' + a + ')'; x.stroke();
      if (t) { x.setTransform(1, 0, 0, 1, ox, oy); x.fillStyle = '#fff'; x.font = Math.round(24 * K * mera / 560) + 'px Kurale,serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = 'rgba(0,0,0,.7)'; x.shadowBlur = 6 * K; x.fillText(t, 0, 2); x.shadowBlur = 0; }
    }
    function slika() {
      if (!W) return; var c = Math.cos(az * RAD), s = Math.sin(az * RAD), sE = gore ? 1 : Math.sin(40 * RAD); podloga(c, s, sE); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.drawImage(sp, 0, 0);
      var k = Z.k[gde], jed = uloga !== 'oba', gotovo = STOJI && gde === 0 && doKor === 8;
      if (jed && !(Z.D[0] || Z.D[1]) && P.par !== 'okret') { var bilo = {}; Z.k.forEach(function (q) { var m = meta(q, uloga), kl = m[0].toFixed(1) + m[1].toFixed(1); if (!bilo[kl]) bilo[kl] = [q, []]; bilo[kl][1].push(q.b); }); for (var kl in bilo) { var b = bilo[kl]; otisak(meta(b[0], uloga), uloga === 'v' ? 'm' : 'z', (uloga === 'v' ? b[0].n : b[0].np) === 'R', b[0] === k ? .9 : .38, c, s, sE, b[1].join(' ')); } }
      else { var a = .62 * (1 - gladko((faza - .55) / .3)) * (ide && tempo > .8 ? .5 : 1) * (Z.D[0] || Z.D[1] ? .8 : 1); if (a > .01 && !gotovo) ['v', 'p'].forEach(function (i) { if (!jed || uloga === i) otisak(meta(k, i), i === 'v' ? 'm' : 'z', (i === 'v' ? k.n : k.np) === 'R', a, c, s, sE); }); }
      var red = Object.keys(noge).filter(function (q) { return !jed || q[0] === uloga; }).sort(function (A, D) { var f = function (n) { return n.x * s + n.y * c; }; return f(noge[D]) - f(noge[A]); }), sve = true; red.forEach(function (q) { if (!cipela(q, noge[q], c, s, sE)) sve = false; });
      if (preliv > 0 && stara) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = gladko(preliv); x.drawImage(stara, 0, 0); x.globalAlpha = 1; }
      if (sve) kut.classList.add('spremno');
    }
    function kadar(t) {
      var dt = Math.max(0, Math.min(.08, (t - zad) / 1000)), jos = false; zad = t; if (!vidi) { traje = false; return; }
      if (Math.abs(cilj - az) > .02) { az += (cilj - az) * Math.min(1, dt * 9); jos = true; } else az = cilj;
      if (preliv > 0) { preliv -= dt * 2.6; jos = true; }
      if (ide || jedan) {
        jos = true; var k = Z.k[gde], br = P.tempo * (jedan ? .62 : tempo) / 60; faza += dt * br / k.t;
        while (faza >= 1) { var ost = (faza - 1) * k.t; zavrsi(); if (jedan) { faza = 0; natpis(); if (STOJI && gde && gde < doKor) break; jedan = false; break; } k = Z.k[gde]; faza = ost / k.t; natpis(); }
        if (zvuk && ide) { var sada = Z.k.slice(0, gde).reduce(function (a, q) { return a + q.t; }, 0) + faza * Z.k[gde].t + krugT(), kraj = sada + .16 * br; if (zak < sada || zak > kraj + 1) zak = sada; if (kraj > zak) { udarci(zvuk, P.r, zak, kraj, zvuk.A.currentTime + (zak - sada) / br, 1 / br); zak = kraj; } }
      }
      var q3; for (q3 in noge) if (Math.abs(noge[q3].n - noge[q3].c) > .1) jos = true; polozaj(dt);
      for (var i = 0; i < 2; i++) { var d = kamC[i] - kam[i]; if (Math.abs(d) > .0004) { kam[i] += d * Math.min(1, dt * 3.2); jos = true; } }
      slika(); traje = jos; if (jos) requestAnimationFrame(kadar);
    }
    var krug = 0, krugGde = 0; function krugT() { if (gde < krugGde) krug += Z.uk; krugGde = gde; return krug; }
    function kreni() { if (!traje && W && vidi) { traje = true; zad = performance.now(); requestAnimationFrame(kadar); } }
    /* u prijavi: napravi korake do n-tog; na kraju staze cipele ostaju gde su stigle */
    self.do = function (n) { if (STOJI && gde === 0 && doKor === 8) return; doKor = Math.max(doKor, n); if (gde < doKor && !jedan) { jedan = true; kreni(); } };
    self.kreni = kreni; cekaju.add(kreni);
    function velicina() { var r = platno.parentElement.getBoundingClientRect(); if (!r.width) return; W = Math.round(r.width); H = Math.round(r.height); K = Math.min(2, devicePixelRatio || 1); platno.width = sp.width = Math.round(W * K); platno.height = sp.height = Math.round(H * K); var u = +(kut.dataset.sirina || 1.62), v = 1.18; mera = Math.min(W * (1 - pomak()[0]) / u, H * (1 - pomak()[1]) / v, 760); mera = Math.max(mera, W < 700 ? 250 : 380); if (STOJI) mera = Math.min(W / 3.5, H / .62); if (gore) mera *= .76; pomX = W * pomak()[2]; pomY = H * pomak()[3]; podZnak = ''; vidi = vidi || false; kreni(); }
    /* koliko mesta uzima tekst preko poda: širina, visina, pomeraj sredine */
    function pomak() { return W < 821 ? [0, .2, 0, .0] : (kut.dataset.pomak ? kut.dataset.pomak.split(',').map(Number) : [0, .16, .02, 0]); }
    new ResizeObserver(velicina).observe(platno.parentElement);
    new IntersectionObserver(function (l) { vidi = l[l.length - 1].isIntersecting; if (vidi) { ucitaj(); kreni(); } }, { rootMargin: '120px' }).observe(platno.parentElement);
    var ucit = false; function ucitaj() { if (ucit) return; ucit = true; pod(W * K < 760);
      /* posle potrebnih stižu i ostali uglovi, da okretanje bude glatko */
      var svi = []; for (var i = 0; i < 36; i += 1) ['m', 'z'].forEach(function (v) { svi.push(v + '40-' + i * 10); }); svi.sort(function (a, b) { return (+a.split('-')[1] / 10 % 3) - (+b.split('-')[1] / 10 % 3); }); var n = 0; function po() { if (n < svi.length) { var m = uzmi(svi[n++]); if (m.ok) po(); else { m.addEventListener('load', po); m.addEventListener('error', po); } } } if (kut.dataset.adresa !== undefined && !(navigator.connection && navigator.connection.saveData)) setTimeout(function () { po(); po(); }, 900); else platno.addEventListener('pointerdown', function () { if (n) return; po(); po(); }); }

    /* ---------- dugmad ---------- */
    var igraj = S$('[data-igraj]'); function stanje() { if (!igraj) return; igraj.classList.toggle('ide', ide); igraj.setAttribute('aria-pressed', ide); }
    self.pusti = function (d) { ide = d; jedan = false; zak = -1; stanje(); natpis(); kreni(); };
    self.ples = function (i, bez) { if (!PLES[i]) return; ime = i; pocetak(); var r = S$('[name][value="' + i + '"]'); if (r && !r.checked) r.checked = true; kut.dispatchEvent(new CustomEvent('ples', { detail: i })); if (!bez) kreni(); };
    if (igraj) igraj.addEventListener('click', function () { self.pusti(!ide); });
    var b; if (b = S$('[data-jedan]')) b.addEventListener('click', function () { ide = false; stanje(); if (jedan) { zavrsi(); faza = 0; } jedan = true; natpis(); kreni(); });
    if (b = S$('[data-pogled]')) b.addEventListener('click', function () { stara = stara || document.createElement('canvas'); stara.width = platno.width; stara.height = platno.height; stara.getContext('2d').drawImage(platno, 0, 0); preliv = MIRNO ? 0 : 1; gore = !gore; this.setAttribute('aria-pressed', gore); if (gore) { spremne('m90-0'); spremne('z90-0'); } velicina(); });
    if (b = S$('[data-zvuk]')) b.addEventListener('click', function () { if (zvuk) { zvuk.gasi(); zvuk = null; } else { zvuk = new Zvuk(); zak = -1; if (!ide) self.pusti(true); } this.setAttribute('aria-pressed', !!zvuk); });
    if (b = S$('[data-tempo]')) b.addEventListener('input', function () { tempo = this.value / 100; });
    kut.addEventListener('change', function (e) { var n = e.target.name || ''; if (/^ples/.test(n)) { var bio = ide; self.ples(e.target.value); if (bio || !MIRNO) self.pusti(true); } if (/^uloga/.test(n)) { uloga = e.target.value; natpis(); kreni(); } });
    platno.addEventListener('pointerdown', function (e) { hvat = e.clientX; platno.setPointerCapture(e.pointerId); platno.classList.add('drzi'); });
    platno.addEventListener('pointermove', function (e) { if (hvat === null || STOJI) return; cilj += (e.clientX - hvat) * .42; hvat = e.clientX; kreni(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { platno.addEventListener(n, function () { hvat = null; platno.classList.remove('drzi'); }); });
    if (S$('[data-okreni]')) [].forEach.call(kut.querySelectorAll('[data-okreni]'), function (d) { d.addEventListener('click', function () { cilj += +d.dataset.okreni; kreni(); }); });
    pocetak(); self.az = function (a) { az = cilj = a; kreni(); }; self.stani = function (i, f) { ide = false; jedan = false; stanje(); pocetak(); for (var j = 0; j < i; j++) zavrsi(); faza = f; for (var q = 0; q < 40; q++) polozaj(.1); kam = kamC.slice(); natpis(); vidi = true; slika(); };
    if (!MIRNO && kut.dataset.sam !== undefined) { ide = true; stanje(); }
  }
  window.Podijum = { PLES: PLES, Zvuk: Zvuk, udarci: udarci, uzmi: uzmi };
  [].forEach.call(document.querySelectorAll('[data-podijum]'), function (k) { var q = new URLSearchParams(location.search).get('ples'); if (q && PLES[q] && k.dataset.adresa !== undefined) k.dataset.podijum = q; k.podijum = new Podijum(k); if (q && PLES[q] && k.dataset.adresa !== undefined) k.podijum.ples(q); });
})();
