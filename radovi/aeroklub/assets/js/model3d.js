/* =====================================================================
   3D modeli letelica, crtani direktno na <canvas> (bez dodatnih biblioteka).
   Svaki model je skup brojeva: raspon, tetiva, dužina trupa, boje...
   Zato jedan model može glatko da pređe u drugi, da se rastavi na delove
   i da se posmatra iz bilo kog ugla.

   Lokalne ose modela:  x = desno krilo,  y = napred,  z = gore
   Ose pogleda:         x = desno,        y = gore,    z = ka posmatraču
   ===================================================================== */
window.AKS3D = (() => {
  const { sin, cos, sqrt, PI, max, min, abs, hypot, round } = Math;
  const clamp = (v, a = 0, b = 1) => max(a, min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = a => { const l = hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

  /* ---------- rotacije ---------- */
  // matrica 3x3 po kolonama: [desno, napred, gore] izraženo u osama pogleda
  const apply = (m, p) => [
    m[0][0] * p[0] + m[1][0] * p[1] + m[2][0] * p[2],
    m[0][1] * p[0] + m[1][1] * p[1] + m[2][1] * p[2],
    m[0][2] * p[0] + m[1][2] * p[1] + m[2][2] * p[2]];
  const rotX = (v, a) => [v[0], v[1] * cos(a) - v[2] * sin(a), v[1] * sin(a) + v[2] * cos(a)];
  const rotY = (v, a) => [v[0] * cos(a) + v[2] * sin(a), v[1], -v[0] * sin(a) + v[2] * cos(a)];
  const rotZ = (v, a) => [v[0] * cos(a) - v[1] * sin(a), v[0] * sin(a) + v[1] * cos(a), v[2]];
  const about = (v, k, a) => { const c = cos(a), s = sin(a), d = v[0] * k[0] + v[1] * k[1] + v[2] * k[2], x = cross(k, v); return [0, 1, 2].map(i => v[i] * c + x[i] * s + k[i] * d * (1 - c)); };
  // pogled odozgo je nula; yaw okreće nos, tilt naginje sto, roll je nagib krila
  function view(yaw = 0, tilt = 0, roll = 0) {
    return [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(v => rotX(rotZ(rotY(v, roll), yaw), tilt));
  }
  // iz pravca leta u svetu (y je gore), nagiba i nagiba kamere
  function fromFlight(dir, bank, camPitch) {
    const f = norm(dir), r0 = norm(cross(f, [0, 1, 0])), r = about(r0, f, bank), u = cross(r, f);
    return [r, f, u].map(v => rotX(v, camPitch));
  }
  function toQ(m) {
    const [a, b, c] = m, t = a[0] + b[1] + c[2];
    let q;
    if (t > 0) { const s = sqrt(t + 1) * 2; q = [s / 4, (b[2] - c[1]) / s, (c[0] - a[2]) / s, (a[1] - b[0]) / s]; }
    else if (a[0] > b[1] && a[0] > c[2]) { const s = sqrt(1 + a[0] - b[1] - c[2]) * 2; q = [(b[2] - c[1]) / s, s / 4, (b[0] + a[1]) / s, (c[0] + a[2]) / s]; }
    else if (b[1] > c[2]) { const s = sqrt(1 + b[1] - a[0] - c[2]) * 2; q = [(c[0] - a[2]) / s, (b[0] + a[1]) / s, s / 4, (c[1] + b[2]) / s]; }
    else { const s = sqrt(1 + c[2] - a[0] - b[1]) * 2; q = [(a[1] - b[0]) / s, (c[0] + a[2]) / s, (c[1] + b[2]) / s, s / 4]; }
    return q;
  }
  function toM([w, x, y, z]) {
    return [[1 - 2 * (y * y + z * z), 2 * (x * y + w * z), 2 * (x * z - w * y)],
            [2 * (x * y - w * z), 1 - 2 * (x * x + z * z), 2 * (y * z + w * x)],
            [2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y)]];
  }
  function mix(m1, m2, t) {
    if (t <= 0) return m1; if (t >= 1) return m2;
    const a = toQ(m1); let b = toQ(m2), d = a.reduce((s, v, i) => s + v * b[i], 0);
    if (d < 0) { b = b.map(v => -v); d = -d; }
    let k0 = 1 - t, k1 = t;
    if (d < .9995) { const th = Math.acos(d), s = sin(th); k0 = sin((1 - t) * th) / s; k1 = sin(t * th) / s; }
    const q = a.map((v, i) => v * k0 + b[i] * k1), l = hypot(...q);
    return toM(q.map(v => v / l));
  }

  /* ---------- modeli ---------- */
  const RED = [232, 58, 30], YEL = [255, 200, 30], WHT = [250, 250, 246], INK = [22, 38, 36], BAL = [232, 203, 152], PET = [18, 92, 90], CAR = [48, 54, 56], BLU = [36, 98, 176];
  const D0 = { span: 2.2, cr: .19, ct: .12, sweep: .02, d1: 3, d2: 15, brk: .58, nose: .4, tail: .95, pod: .024, boom: .009, wz: .045, stab: .5, stc: .1, fin: .13, finc: .1, ff: 0, prop: 0, gap: 0, wheel: 0, box: 0, struct: 1, arms: 0, alpha: .84, colA: RED, colB: YEL, colF: CAR };
  const M = {
    F1A: {},
    F1B: { span: 1.62, cr: .145, ct: .09, d1: 4, d2: 18, nose: .56, tail: .8, pod: .021, boom: .008, wz: .1, stab: .42, stc: .085, fin: .12, prop: .3, colA: WHT, colB: RED, colF: CAR },
    F1C: { span: 2.1, cr: .165, ct: .1, d1: 3, d2: 16, nose: .42, tail: .95, pod: .034, boom: .011, wz: .13, stab: .5, stc: .1, fin: .15, prop: .1, colA: PET, colB: WHT, colF: [196, 200, 200] },
    F1H: { span: 1.25, cr: .15, ct: .11, d1: 4, d2: 14, nose: .3, tail: .62, pod: .02, boom: .008, stab: .34, stc: .085, fin: .1, colA: BLU, colB: WHT, colF: BAL },
    F1E: { span: 2.2, cr: .2, ct: .15, d1: 4, d2: 11, nose: .34, tail: .8, pod: .026, boom: .012, stab: .56, stc: .12, fin: .06, ff: .17, colA: WHT, colB: PET, colF: BAL },
    F1N: { span: .56, cr: .13, ct: .075, d1: 7, d2: 20, nose: .17, tail: .32, pod: .007, boom: .005, wz: .01, stab: .17, stc: .055, fin: .055, finc: .055, struct: 0, alpha: 1, colA: BAL, colB: [240, 218, 176], colF: [170, 120, 66] },
    F1T: { span: .15, cr: .042, ct: .024, d1: 8, d2: 18, nose: .055, tail: .09, pod: .0024, boom: .0018, wz: .003, stab: .052, stc: .019, fin: .02, finc: .02, struct: 0, alpha: 1, colA: BAL, colB: RED, colF: [170, 120, 66] },
    F3K: { span: 1.5, cr: .2, ct: .07, sweep: .05, d1: 4, d2: 7, brk: .5, nose: .3, tail: .72, pod: .026, boom: .008, wz: .03, stab: .32, stc: .075, fin: .2, finc: .11, struct: 0, alpha: 1, colA: CAR, colB: [226, 214, 60], colF: CAR },
    RC: { span: 1.5, cr: .27, ct: .25, sweep: 0, d1: 3, d2: 3, nose: .36, tail: .82, pod: .062, boom: .03, wz: .1, stab: .55, stc: .17, fin: .2, finc: .18, prop: .15, wheel: .055, box: 1, colA: BLU, colB: WHT, colF: WHT },
    DRON: { span: .02, cr: .02, ct: .02, nose: .02, tail: .02, pod: .002, boom: .002, stab: .01, stc: .01, fin: .01, finc: .01, struct: 0, arms: .55, alpha: 0 },
    MAKETA: { span: 1.35, cr: .23, ct: .19, sweep: .02, d1: 2, d2: 2, nose: .4, tail: .72, pod: .06, boom: .028, wz: .2, stab: .46, stc: .15, fin: .18, finc: .16, prop: .15, wheel: .06, gap: .26, box: 1, colA: RED, colB: RED, colF: WHT },
    SKOLSKI: { span: .5, cr: .1, ct: .085, d1: 8, d2: 8, nose: .17, tail: .3, pod: .007, boom: .006, wz: .012, stab: .19, stc: .06, fin: .06, finc: .06, struct: 0, alpha: 1, colA: BAL, colB: RED, colF: [170, 120, 66] }
  };
  const model = k => ({ ...D0, ...(M[k] || {}) });
  function blend(a, b, t) {
    const o = {};
    for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => lerp(v, b[k][i], t)) : lerp(a[k], b[k], t);
    return o;
  }

  /* ---------- krilo ---------- */
  const NC = 7;                                             // tačaka po tetivi
  const XI = Array.from({ length: NC }, (_, i) => (1 - cos(PI * i / (NC - 1))) / 2);
  function foil(c) {
    const up = [], lo = [];
    for (const x of XI) { const cam = .05 * sin(PI * x); up.push([-x * c, c * (cam + .15 * sqrt(x) * (1 - x))]); lo.push([-x * c, c * (cam * .8 - .012 * sqrt(x) * (1 - x))]); }
    return { up, lo };
  }
  function station(P, t, span, cr, ct, d1, d2, brk) {       // t: -1..1
    const a = abs(t), s = t < 0 ? -1 : 1, h = span / 2, k = PI / 180;
    const xa = min(a, brk) * h, xb = max(0, a - brk) * h;
    const x = xa * cos(d1 * k) + xb * cos(d2 * k), z = xa * sin(d1 * k) + xb * sin(d2 * k);
    let c = a < brk ? cr : lerp(cr, ct, (a - brk) / (1 - brk));
    if (a > .93) c *= sqrt(max(.05, 1 - ((a - .93) / .07) ** 2 * .95));
    const c0 = lerp(cr, ct, clamp((a - brk) / (1 - brk)));
    const le = cr * .32 - (c0 - c) * .42 - (a > brk ? (a - brk) / (1 - brk) * (P.sweep + (cr - ct) * .3) : 0);
    return { x: x * s, z, c, le, a };
  }
  function wing(P, o) {
    const st = [], ts = [];
    for (let i = 1; i < o.n; i++) ts.push(i / o.n * 2 - 1);
    const tips = [.955, .975, .99, 1]; ts.unshift(...tips.map(v => -v).reverse()); ts.push(...tips);
    for (const t of ts) {
      const e = station(P, t, o.span, o.cr, o.ct, o.d1, o.d2, o.brk), f = foil(e.c);
      st.push({ a: e.a, x: e.x, up: f.up.map(q => [e.x, o.y + e.le + q[0], o.z + e.z + q[1]]), lo: f.lo.map(q => [e.x, o.y + e.le + q[0], o.z + e.z + q[1]]) });
    }
    return st;
  }

  /* ---------- crtanje ---------- */
  const rgb = (c, a = 1) => `rgba(${round(clamp(c[0], 0, 255))},${round(clamp(c[1], 0, 255))},${round(clamp(c[2], 0, 255))},${a})`;
  const tint = (c, k) => k >= 1 ? c.map(v => v + (255 - v) * (k - 1)) : c.map(v => v * k);
  const LIGHT = norm([-.35, .75, .55]);

  /* opt: { P, m (matrica), x, y (piksela), s (piksela po metru), dist, explode, skin, spin, mark, line } */
  function draw(cx, o) {
    const P = o.P, m = o.m, S = o.s, dist = o.dist || 7, e = o.explode || 0, skin = o.skin ?? 1, ga = o.alpha ?? 1;
    if (ga <= .002) return null;
    const oz = o.z || 0, ink = o.ink || [18, 33, 32];
    const pr = p => { const v = apply(m, p), k = S * dist / max(.4, dist - v[2] - oz); return [o.x + v[0] * k, o.y - v[1] * k, v[2], k / S]; };
    const poly = pts => { cx.beginPath(); pts.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); cx.closePath(); };
    const off = (p, dx, dy, dz) => [p[0] + dx, p[1] + dy, p[2] + dz];
    const above = apply(m, [0, 0, 1])[2] > 0;
    const lw = max(.6, S * .0032);
    cx.save(); cx.globalAlpha = ga; cx.lineJoin = cx.lineCap = "round";
    const hooks = {};

    function tube(a, ra, b, rb, col) {
      const A = pr(a), B = pr(b), dx = B[0] - A[0], dy = B[1] - A[1], l = hypot(dx, dy) || 1, wa = ra * S * A[3], wb = rb * S * B[3];
      const nx = -dy / l, ny = dx / l;
      const g = cx.createLinearGradient(A[0] + nx * max(wa, wb), A[1] + ny * max(wa, wb), A[0] - nx * max(wa, wb), A[1] - ny * max(wa, wb));
      const hi = ny > 0 ? [.55, 1.35] : [1.35, .55];
      g.addColorStop(0, rgb(tint(col, hi[0]))); g.addColorStop(.5, rgb(col)); g.addColorStop(1, rgb(tint(col, hi[1])));
      cx.fillStyle = g; cx.beginPath();
      cx.moveTo(A[0] + nx * wa, A[1] + ny * wa); cx.lineTo(B[0] + nx * wb, B[1] + ny * wb);
      cx.arc(B[0], B[1], max(.3, wb), Math.atan2(ny, nx), Math.atan2(-ny, -nx), true);
      cx.lineTo(A[0] - nx * wa, A[1] - ny * wa); cx.arc(A[0], A[1], max(.3, wa), Math.atan2(-ny, -nx), Math.atan2(ny, nx), true); cx.fill();
    }

    function surface(st, w) {
      const n = st.length - 1, dz = e * w.lift, struct = P.struct;
      const front = above ? "up" : "lo", back = above ? "lo" : "up";
      const bay = (i, side, a) => {
        const A = st[i], B = st[i + 1], zoff = side === "up" ? dz : -dz * .25;
        const mid = (A.a + B.a) / 2, cov = clamp(skin * 1.25 - mid * .25); if (cov * a <= .004) return;
        const pa = A[side].map(q => pr(off(q, 0, 0, zoff))), pb = B[side].map(q => pr(off(q, 0, 0, zoff)));
        const nn = norm(cross([B[side][3][0] - A[side][3][0], 0, B[side][3][2] - A[side][3][2]], [0, A[side][0][1] - A[side][5][1], A[side][1][2] - A[side][5][2]]));
        let nv = apply(m, nn); if (nv[2] < 0 === (side === "up") === above) nv = nv.map(v => -v);
        const lit = nv[0] * LIGHT[0] + nv[1] * LIGHT[1] + nv[2] * LIGHT[2];
        const col = mid > w.tip ? P.colB : P.colA;
        const under = !above;                                // svetlost prolazi kroz presvlaku
        const k = under && struct > .5 ? 1.1 + .12 * abs(lit) : .84 + .36 * clamp(lit * .5 + .5) ** 1.4;
        // gradijent ide upravno na raspon, da se polja uklapaju bez stepenika
        const ex = pb[0][0] - pa[0][0], ey = pb[0][1] - pa[0][1], el = hypot(ex, ey) || 1, qx = -ey / el, qy = ex / el;
        const dd = (pa[NC - 1][0] - pa[0][0]) * qx + (pa[NC - 1][1] - pa[0][1]) * qy;
        const g = cx.createLinearGradient(pa[0][0], pa[0][1], pa[0][0] + qx * dd, pa[0][1] + qy * dd);
        const al = a * cov;
        g.addColorStop(0, rgb(tint(col, k * .92), al)); g.addColorStop(.22, rgb(tint(col, k * 1.1), al)); g.addColorStop(.6, rgb(tint(col, k * .98), al)); g.addColorStop(1, rgb(tint(col, k * .8), al));
        poly([...pa, ...pb.slice().reverse()]); cx.fillStyle = g; cx.fill();
        if (struct < .5 || al > .9) { cx.strokeStyle = g; cx.lineWidth = .7; cx.stroke(); }
      };
      const bays = [...Array(n).keys()].sort((a, b) => abs(b - n / 2) - abs(a - n / 2));
      for (const i of bays) bay(i, back, P.alpha * (struct > .5 ? .5 : 1));
      // kostur: rebra i ramenjače
      if (struct > .02) {
        const shade = above ? .92 : .8, vis = (1 - skin * .55) * struct;
        cx.lineWidth = lw;
        for (let i = 0; i <= n; i++) {
          const q = st[i]; if (q.a > .96) continue;
          const thick = 1 + e * 1.1, r = [...q.up, ...q.lo.slice().reverse()].map(p => pr([p[0], p[1], q.lo[0][2] + (p[2] - q.lo[0][2]) * thick]));
          poly(r); cx.fillStyle = rgb(tint(BAL, shade), vis); cx.fill();
          cx.strokeStyle = rgb([120, 84, 46], (.35 + .4 * e) * struct); cx.stroke();
        }
        const bar = (pick, dy, dzz, wd, col) => {
          const L = st.map(q => pr(off(pick(q), 0, dy, dzz)));
          cx.beginPath(); L.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]));
          cx.lineWidth = max(1, wd * S); cx.strokeStyle = rgb(tint(col, .62), vis * .9 + .1 * struct); cx.stroke();
          cx.lineWidth = max(.6, wd * S * .55); cx.strokeStyle = rgb(col, vis * .9 + .1 * struct); cx.stroke();
          return L;
        };
        const l1 = bar(q => q.up[0], e * w.spread, 0, .009, BAL);
        const l2 = bar(q => q.up[NC - 1], -e * w.spread, 0, .008, BAL);
        const l3 = bar(q => q.up[2].map((v, i) => (v + q.lo[2][i]) / 2), 0, -e * w.lift * .55, .011, [205, 160, 96]);
        if (w.main) { hooks.rebro = pr(st[round(n * .8)].up[3]); hooks.ramenjaca = l3[round(n * .22)]; hooks.letvica = l1[round(n * .12)]; }
        void l2;
      }
      for (const i of bays) bay(i, front, P.alpha * (struct > .5 ? .9 : 1));
      // rebra se naziru kroz presvlaku
      if (struct > .02 && skin > .05) {
        const zz = above ? dz : -dz * .25;
        for (let i = 1; i < n; i++) {
          if (st[i].a > .96) continue; const cov = clamp(skin * 1.25 - st[i].a * .25);
          cx.beginPath(); st[i][front].forEach((q, j) => { const p = pr(off(q, 0, 0, zz)); j ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]); });
          cx.lineWidth = lw * 1.5; cx.strokeStyle = rgb([70, 28, 12], .26 * struct * cov); cx.stroke();
        }
        cx.beginPath(); st.forEach((q, i) => { const p = pr(off(q[front][2], 0, 0, zz)); i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]); });
        cx.lineWidth = lw * 1.8; cx.strokeStyle = rgb([70, 28, 12], .2 * struct * skin); cx.stroke();
      }
      if (w.main) hooks.presvlaka = pr(off(st[round(n * .64)].up[2], 0, 0, dz));
      // ivica
      if (skin > .3) {
        cx.lineWidth = lw; cx.strokeStyle = rgb(ink, .55 * clamp((skin - .3) * 2));
        const zz = above ? dz : -dz * .25;
        for (const j of [0, NC - 1]) { cx.beginPath(); st.forEach((q, i) => { const p = pr(off(q[front][j], 0, 0, zz)); i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]); }); cx.stroke(); }
        for (const q of [st[0], st[n]]) { cx.beginPath(); q[front].forEach((v, i) => { const p = pr(off(v, 0, 0, zz)); i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]); }); cx.stroke(); }
      }
      // natpis na krilu
      if (w.main && o.mark && skin > .6) {
        const side = above ? -1 : 1, i0 = round(n / 2 + side * n * .13), h = .62;
        const q0 = st[i0][front], q1 = st[i0 + (above ? 2 : -2)][front], zz = above ? dz : -dz * .25;
        const O = pr(off(q0[4], 0, 0, zz)), X = pr(off(q1[4], 0, 0, zz)), Y = pr(off(q0[1], 0, 0, zz));
        const len = abs(q1[4][0] - q0[4][0]), ch = abs(q0[1][1] - q0[4][1]) / h * .62;
        cx.save();
        cx.transform((X[0] - O[0]) / (len * 1000), (X[1] - O[1]) / (len * 1000), -(Y[0] - O[0]) / (ch * 1000), -(Y[1] - O[1]) / (ch * 1000), O[0], O[1]);
        cx.globalAlpha = ga * clamp((skin - .6) * 3) * .88; cx.fillStyle = rgb(o.markCol || [255, 255, 255]);
        cx.font = `700 ${round(ch * 780)}px Commissioner, sans-serif`; cx.textAlign = "center"; cx.fillText(o.mark, 0, 0); cx.restore();
      }
    }

    function finShape(y0, h, c, z0, col, fz) {
      if (h < .004) return;
      const q = [[0, y0, z0], [0, y0 - c * .35, z0 + h], [0, y0 - c * .92, z0 + h], [0, y0 - c * 1.05, z0]].map(p => pr(off(p, 0, 0, fz)));
      poly(q); cx.fillStyle = rgb(tint(col, .94), P.struct > .5 ? .9 : 1); cx.fill(); cx.strokeStyle = rgb(ink, .5); cx.lineWidth = lw; cx.stroke();
    }

    const wn = round(lerp(12, 30, clamp(P.span / 2.2))) & ~1;
    const W = wing(P, { n: wn, span: P.span, cr: P.cr, ct: P.ct, d1: P.d1, d2: P.d2, brk: P.brk, y: 0, z: P.wz });
    const ty = -P.tail + P.stc * .5, fz = -e * .34, tz = e * .1;
    const T = wing(P, { n: 10, span: P.stab, cr: P.stc, ct: P.stc * .72, d1: 0, d2: 0, brk: .5, y: ty - e * .22, z: P.boom + tz });
    const W2 = P.gap > .01 ? wing(P, { n: wn, span: P.span * .94, cr: P.cr * .92, ct: P.ct * .92, d1: P.d1, d2: P.d2, brk: P.brk, y: -.05, z: P.wz - P.gap }) : null;

    function fuselage() {
      const c = P.colF, r = P.pod, b = P.boom, N = P.nose, y1 = -P.cr * .7, f = (y, z = 0) => [0, y, z + fz];
      if (P.wheel > .004) {
        const wy = N * .35;
        for (const s of [-1, 1]) {
          const h = [s * P.wheel * 2.6, wy, -r - P.wheel * 1.7 + fz], q = pr(h), a = pr(f(wy, -r * .6));
          cx.strokeStyle = rgb([110, 116, 116]); cx.lineWidth = max(1, .011 * S); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(q[0], q[1]); cx.stroke();
          const ax = apply(m, [1, 0, 0]), R = P.wheel * S * q[3];
          cx.save(); cx.translate(q[0], q[1]); cx.rotate(Math.atan2(-ax[1], ax[0])); cx.beginPath(); cx.ellipse(0, 0, max(R * .24, R * abs(ax[2])), R, 0, 0, 7); cx.fillStyle = rgb(INK); cx.fill();
          cx.beginPath(); cx.ellipse(0, 0, max(R * .1, R * .45 * abs(ax[2])), R * .45, 0, 0, 7); cx.fillStyle = rgb([190, 194, 192]); cx.fill(); cx.restore();
        }
      }
      if (P.wz > .03) {                                      // pilon ili kabina ispod krila
        const h = P.wz - r * .3, q = [[0, P.cr * .3, r * .5], [0, P.cr * .24, h], [0, -P.cr * .5, h], [0, -P.cr * .62, r * .4]].map(p => pr(off(p, 0, 0, fz)));
        poly(q); cx.fillStyle = rgb(tint(c, .82)); cx.fill();
      }
      tube(f(-P.tail), b * .75, f(y1), lerp(b, r * .8, P.box), c);
      tube(f(y1), lerp(b, r * .8, P.box), f(P.cr * .1), r * .92, c);
      tube(f(P.cr * .1), r * .92, f(N * .72), r, tint(c, 1.02));
      tube(f(N * .72), r, f(N), r * .55, P.prop > .02 ? tint(c, .8) : P.colA);
      hooks.trup = pr(f(N * .5));
      if (P.prop > .02) {
        const y = N + r * .4, a0 = o.spin || 0, R = P.prop;
        const blur = clamp((o.rpm || 0));
        if (blur > .05) { const disc = []; for (let i = 0; i < 28; i++) { const a = i / 28 * 2 * PI; disc.push(pr(f(y).map((v, j) => v + [cos(a) * R, 0, sin(a) * R][j]))); } poly(disc); cx.fillStyle = rgb(ink, .1 * blur); cx.fill(); }
        for (const s of [0, PI]) {
          const a = a0 + s, u = [cos(a), 0, sin(a)], v = [-sin(a) * .8, .6, cos(a) * .8], B = [];
          for (const [q, w] of [[.06, .12], [.35, .16], [.7, .12], [1, .02]]) B.push([q, w]);
          const pt = (q, w) => pr([u[0] * q * R + v[0] * w * R * .5, y + v[1] * w * R * .5, u[2] * q * R + v[2] * w * R * .5 + fz]);
          poly([...B.map(([q, w]) => pt(q, w)), ...B.reverse().map(([q, w]) => pt(q, -w))]); cx.fillStyle = rgb([196, 150, 90], 1 - blur * .5); cx.fill(); cx.strokeStyle = rgb(ink, .5 * (1 - blur * .6)); cx.lineWidth = lw; cx.stroke();
        }
        tube(f(y - r * .4), r * .5, f(y + r * .9), r * .12, P.colA);
      }
      finShape(P.nose * .98, P.ff, .1, 0, P.colA, fz);
    }
    const tailp = () => { surface(T, { lift: .16, spread: .06, tip: 2 }); finShape(-P.tail + P.finc * .9 - e * .22, P.fin, P.finc, P.boom, P.colB, tz + e * .06); hooks.rep = pr([P.stab * .38, ty - e * .22 - P.stc * .2, tz]); };
    const main = () => surface(W, { lift: .3, spread: .13, tip: P.brk, main: 1 });
    const second = () => {
      if (!W2) return;
      const n = W2.length - 1, op = clamp(P.gap / .2);
      cx.globalAlpha = ga * op; 
      const struts = () => { cx.strokeStyle = rgb([120, 84, 46]); cx.lineWidth = max(1, .012 * S); for (const k of [.16, .84]) for (const j of [1, 4]) { const a = pr(W[round(n * k)].lo[j]), b = pr(W2[round(n * k)].up[j]); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke(); } };
      if (above) { surface(W2, { lift: .1, spread: .05, tip: 2 }); struts(); } else { struts(); surface(W2, { lift: .1, spread: .05, tip: 2 }); }
      cx.globalAlpha = ga;
    };
    if (P.alpha > .02) { if (above) { second(); fuselage(); tailp(); main(); } else { main(); tailp(); fuselage(); second(); } }
    if (P.arms > .02) {
      const a = P.arms * .5, k = clamp(P.arms / .5); cx.globalAlpha = ga * k;
      const ends = [[a, a], [-a, a], [a, -a], [-a, -a]].map(([x, y]) => [x, y, 0]).sort((p, q) => apply(m, p)[2] - apply(m, q)[2]);
      const body = () => { tube([0, .14, .01], .05, [0, -.14, .01], .06, CAR); tube([0, .17, -.02], .022, [0, .2, -.025], .018, INK); tube([0, -.05, .062], .03, [0, -.13, .062], .03, RED); };
      ends.forEach((q, i) => {
        if (i === 2) body();
        tube([q[0] * .08, q[1] * .2, 0], .02, q, .016, CAR); tube(q, .03, [q[0], q[1], .05], .026, [120, 126, 126]);
        const disc = []; for (let j = 0; j < 32; j++) { const t = j / 32 * 2 * PI; disc.push(pr([q[0] + cos(t) * .17, q[1] + sin(t) * .17, .058])); }
        poly(disc); cx.fillStyle = rgb(INK, .1); cx.fill(); cx.strokeStyle = rgb(INK, .3); cx.lineWidth = lw; cx.stroke();
        const t = (o.spin || 0) * (i % 2 ? 1 : -1) + i; for (const s of [0, PI]) { const p1 = pr([q[0], q[1], .058]), p2 = pr([q[0] + cos(t + s) * .165, q[1] + sin(t + s) * .165, .058]); cx.strokeStyle = rgb(YEL); cx.lineWidth = max(1.5, .018 * S); cx.beginPath(); cx.moveTo(p1[0], p1[1]); cx.lineTo(p2[0], p2[1]); cx.stroke(); }
      });
    }
    cx.restore();
    hooks.tipL = pr(W[0].up[NC - 1]); hooks.tipR = pr(W[W.length - 1].up[NC - 1]); hooks.nos = pr([0, P.nose, fz]); hooks.pr = pr;
    return hooks;
  }

  /* platno koje prati veličinu elementa; vraća true ako se veličina promenila */
  function fit(cv, cap = 2) {
    const r = cv.getBoundingClientRect(), d = min(cap, window.devicePixelRatio || 1), w = round(r.width * d), h = round(r.height * d);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; cv._d = d; return true; }
    cv._d = d; return false;
  }
  return { model, blend, draw, view, fromFlight, mix, fit, rotX, clamp, lerp, norm, cross, about };
})();
