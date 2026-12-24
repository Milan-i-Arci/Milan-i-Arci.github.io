/* =====================================================================
   „Lansiraj F1T” – sobna jedrilica u trodimenzionalnoj hali.
   Povlačenje gume daje brzinu i ugao. Model se penje, prelazi u klizanje
   i kruži do poda. Trag svakog leta ostaje iscrtan do kraja serije.
   Mere su u metrima: hala 40 × 24 m, plafon na 12 m.
   ===================================================================== */
{
const cv = document.getElementById("game"), A = window.AKS3D;
if (cv && A) {
  const cx = cv.getContext("2d"), { sin, cos, PI, hypot, min, max, abs } = Math;
  const HX = 20, HZ = 12, CEIL = 12, L = [-15.5, 1.7, 3];      // mesto lansiranja
  const PULL = 3.4;                                            // najduže povlačenje gume (m, uvećano radi igre)
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const $ = id => document.getElementById(id);
  const fmt = s => s.toFixed(1).replace(".", ",");
  const P = { ...A.model("F1T"), colA: [255, 200, 30], colB: [250, 250, 246], colF: [250, 250, 246] };
  let T = null, rec = +(store.get("aks-f1t-5") || 0), best = 0, flights = [], st = "ready", m, pull = null, msg = ["gReady"], vis = false, raf = 0, last = 0, clock = 0, W = 1, H = 1, cam, rate = 1;

  function say(k, v) { msg = [k, v]; if (T) $("gMsg").textContent = T(k).replace(/\{(\w+)\}/g, (_, x) => (v || {})[x]); }
  function hud() { $("gBest").textContent = fmt(best) + " s"; $("gRec").textContent = fmt(rec) + " s"; $("gLeft").textContent = flights.length + " / 3"; }
  /* ubrzavanje leta: 1×, 2×, 4×, pa ponovo 1×; svaki novi let kreće normalnom brzinom */
  const flies = () => st === "climb" || st === "glide";
  function speed(v) { rate = v; $("gRate").textContent = v + "×"; $("gFast").classList.toggle("on", v > 1); }
  function ready(full) {
    if (full) { flights = []; best = 0; }
    st = "ready"; pull = null; m = { p: [...L], v: [0, 0, 0], t: 0, bank: 0, trail: [], sink: .3, hit: 0 };
    say(flights.length >= 3 ? "gDone" : "gReady", { t: fmt(best) }); hud(); wake();
  }

  /* ---------- kamera ---------- */
  function setCam() {
    const narrow = W < H * 1.05, sway = reduce ? 0 : sin(clock * .12) * .035;
    const yaw = (narrow ? .3 : .05) + sway, pitch = -.13, dist = narrow ? 34 : 27, f = narrow ? H * .86 : max(W * .62, H * 1.02);
    cam = { yaw, pitch, dist, f, cx: W / 2, cy: H * (narrow ? .54 : .56), tx: narrow ? -5 : 0 };
  }
  function toCam(p) {
    const x = p[0] - cam.tx, y = p[1] - 4.6, z = p[2], c = cos(cam.yaw), s = sin(cam.yaw), x1 = x * c - z * s, z1 = x * s + z * c;
    return A.rotX([x1, y, z1], -cam.pitch);
  }
  function pr(p) { const v = toCam(p), k = cam.f / max(1, cam.dist - v[2]); return [cam.cx + v[0] * k, cam.cy - v[1] * k, k]; }

  /* ---------- fizika ---------- */
  function launch() {
    const [dx, dy] = pull, d = hypot(dx, dy), k = d / PULL, ang = Math.atan2(dy, dx);
    const v = 6 + 12.5 * k;
    m.v = [cos(ang) * v, sin(ang) * v, -.6]; m.p = [...L]; m.t = 0; m.trail = [];
    m.sink = .295 + Math.random() * .045; m.hit = 0; st = "climb"; pull = null; speed(1); say("gFly");
  }
  function step(dt) {
    if (st === "climb") {
      m.t += dt; m.v[1] -= 9.8 * dt; for (const i of [0, 1]) m.v[i] *= 1 - .22 * dt;
      m.p = m.p.map((q, i) => q + m.v[i] * dt);
      if (m.p[1] > CEIL - .4) { m.p[1] = CEIL - .4; m.v[1] = -1; m.v[0] *= .3; m.hit = 1; m.sink += .16; say("gCeil"); }
      if (m.p[0] > HX - 1) { m.p[0] = HX - 1; m.v[0] *= -.25; m.sink += .14; say("gWall"); }
      if (m.v[1] <= 0) {
        const sp = max(.5, abs(m.v[0]));
        m.sink += min(.14, max(0, sp - 7) * .025) + (sp < 1.6 ? .06 : 0);     // prebrz ili prestrm prelaz troši visinu
        m.head = m.v[0] >= 0 ? PI / 2 : -PI / 2; m.sp = min(sp, 8); m.gt = 0; st = "glide";
      }
    } else if (st === "glide") {
      m.t += dt; m.gt += dt;
      const e = min(1, m.gt / 1.6); m.sp += (2.9 + sin(m.gt * 1.1) * .16 - m.sp) * min(1, dt * .9);
      const R = 4.6 + sin(m.gt * .23) * .7;
      // blago vraćanje ka sredini hale
      const cxx = m.p[0] / HX, cz = m.p[2] / HZ, want = Math.atan2(-m.p[0], -m.p[2]);
      let df = ((want - m.head + PI * 3) % (2 * PI)) - PI; const edge = max(0, hypot(cxx, cz * 1.1) - .55);
      const w = m.sp / R + (df > 0 ? 1 : -.2) * edge * 1.2;
      m.head += w * dt * e; m.bank = .42 * e;
      m.p[0] += sin(m.head) * m.sp * dt; m.p[2] += cos(m.head) * m.sp * dt; m.p[1] -= m.sink * dt * (.4 + .6 * e);
      m.p[0] = max(1 - HX, min(HX - 1, m.p[0])); m.p[2] = max(1 - HZ, min(HZ - 1, m.p[2]));
      m.v = [sin(m.head) * m.sp, -m.sink, cos(m.head) * m.sp];
      if (m.p[1] <= .12) {
        m.p[1] = .12; st = "landed"; m.bank = 0; m.trail.push([...m.p]);
        flights.push({ t: m.t, trail: m.trail }); best = max(best, m.t);
        if (m.t > rec) { rec = m.t; store.set("aks-f1t-5", String(rec)); }
        hud(); say(flights.length >= 3 ? "gDone" : "gLand", { t: fmt(flights.length >= 3 ? best : m.t) });
      }
    }
    if (st === "climb" || st === "glide") { const q = m.trail[m.trail.length - 1]; if (!q || hypot(q[0] - m.p[0], q[1] - m.p[1], q[2] - m.p[2]) > .16) m.trail.push([...m.p]); }
  }

  /* ---------- crtanje ---------- */
  const line = (pts, c, w) => { cx.beginPath(); pts.forEach((p, i) => { const q = pr(p); i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); }); cx.strokeStyle = c; cx.lineWidth = w * cv._d; cx.stroke(); };
  const face = (pts, c) => { cx.beginPath(); pts.forEach((p, i) => { const q = pr(p); i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); }); cx.closePath(); cx.fillStyle = c; cx.fill(); };
  function hall() {
    cx.fillStyle = "#0b3533"; cx.fillRect(0, 0, W, H);
    const F = HZ + 6;
    face([[-HX, 0, -HZ], [HX, 0, -HZ], [HX, CEIL, -HZ], [-HX, CEIL, -HZ]], "#114744");
    face([[-HX, 0, -HZ], [-HX, 0, F], [-HX, CEIL, F], [-HX, CEIL, -HZ]], "#0e3f3c");
    face([[HX, 0, -HZ], [HX, 0, F], [HX, CEIL, F], [HX, CEIL, -HZ]], "#0e3f3c");
    face([[-HX, 0, -HZ], [HX, 0, -HZ], [HX, 0, F], [-HX, 0, F]], "#17544f");
    // traka prozora na zadnjem zidu
    for (let i = 0; i < 10; i++) { const x = -HX + 1 + i * 3.8; face([[x, 7.6, -HZ], [x + 3.4, 7.6, -HZ], [x + 3.4, 10.2, -HZ], [x, 10.2, -HZ]], "#8fc3bd"); face([[x, 7.6, -HZ], [x + 3.4, 7.6, -HZ], [x + 3.4, 8.7, -HZ], [x, 8.7, -HZ]], "#a9d5cf"); }
    // krovni nosači
    for (let z = -HZ; z <= HZ; z += 6) {
      const a = "rgba(214,235,230,.42)", y0 = CEIL, y1 = CEIL + 1.3;
      line([[-HX, y0, z], [HX, y0, z]], a, 1.3); line([[-HX, y1, z], [HX, y1, z]], a, 1);
      const zz = []; for (let i = 0; i <= 20; i++) zz.push([-HX + i * 2, i % 2 ? y1 : y0, z]); line(zz, "rgba(214,235,230,.26)", .9);
    }
    // teren
    const w = "rgba(235,246,243,.5)";
    line([[-17, 0, -9.5], [17, 0, -9.5], [17, 0, 9.5], [-17, 0, 9.5], [-17, 0, -9.5]], w, 1.4); line([[0, 0, -9.5], [0, 0, 9.5]], w, 1.4);
    const arc = (x0, r, a, b) => { const q = []; for (let i = 0; i <= 40; i++) { const t = a + (b - a) * i / 40; q.push([x0 + cos(t) * r, 0, sin(t) * r]); } line(q, w, 1.4); };
    arc(0, 3, 0, 2 * PI); arc(-17, 6, -PI / 2, PI / 2); arc(17, 6, PI / 2, PI * 1.5);
  }
  function trail(tr, c, w, glow) {
    if (tr.length < 2) return;
    cx.lineCap = cx.lineJoin = "round";
    // senka traga na podu
    cx.beginPath(); tr.forEach((p, i) => { const q = pr([p[0], 0, p[2]]); i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); }); cx.strokeStyle = "rgba(3,24,22,.32)"; cx.lineWidth = 2 * cv._d; cx.stroke();
    if (glow) { cx.save(); cx.shadowColor = "rgba(255,190,20,.55)"; cx.shadowBlur = 14 * cv._d; cx.shadowOffsetY = 1; line(tr, c, w); cx.restore(); }
    else line(tr, c, w);
  }
  function glider(p, dir, bank) {
    const v = toCam(p), q = pr(p), S = q[2] * 23;             // model je uvećan da bi se video u hali
    const y = cam.yaw, d = [dir[0] * cos(y) - dir[2] * sin(y), dir[1], dir[0] * sin(y) + dir[2] * cos(y)];
    const sh = pr([p[0], 0, p[2]]), r = S * .055; void v;
    cx.beginPath(); cx.ellipse(sh[0], sh[1], r, r * .25, 0, 0, 7); cx.fillStyle = "rgba(3,24,22,.42)"; cx.fill();
    A.draw(cx, { P, m: A.fromFlight(d, bank, -cam.pitch), x: q[0], y: q[1], s: S, dist: 3, ink: [8, 40, 38] });
  }
  function draw() {
    setCam(); hall();
    cv.parentElement.classList.toggle("flying", st === "climb" || st === "glide");   // tekst se skloni dok model leti
    flights.forEach((f, i) => { if (f.trail !== m.trail || st === "ready") trail(f.trail, f.t === best ? "rgba(255,255,255,.75)" : "rgba(255,255,255,.32)", 1.5); void i; });
    if (m.trail.length && st !== "ready") trail(m.trail, "#ffc81e", 2.4, true);
    // vremena letova uz najvišu tačku traga
    cx.font = `600 ${15 * cv._d}px Commissioner, sans-serif`; cx.textAlign = "center";
    flights.forEach(f => { const top = f.trail.reduce((a, b) => b[1] > a[1] ? b : a), q = pr(top); cx.fillStyle = "#fff"; cx.fillText(fmt(f.t) + " s", q[0], q[1] - 12 * cv._d); });
    // katapult i guma
    const g = pr(L), foot = pr([L[0], 0, L[2]]);
    cx.lineCap = "round"; cx.strokeStyle = "#dcebe8"; cx.lineWidth = 4 * cv._d; cx.beginPath(); cx.moveTo(foot[0], foot[1]); cx.lineTo(g[0], g[1]); cx.stroke();
    if (st === "ready" || st === "pull") {
      const d = pull || [.55, .5], p = [L[0] - d[0], L[1] - d[1], L[2]], q = pr(p);
      cx.strokeStyle = "#ff5a36"; cx.lineWidth = 2.5 * cv._d; cx.beginPath(); cx.moveTo(g[0], g[1]); cx.lineTo(q[0], q[1]); cx.stroke();
      if (pull) {                                              // procena putanje dok vučeš
        const v = 6 + 12.5 * hypot(...pull) / PULL, a = Math.atan2(pull[1], pull[0]); cx.fillStyle = "rgba(255,255,255,.75)";
        for (let i = 1; i < 9; i++) { const t = i * .075, e = pr([L[0] + cos(a) * v * t, L[1] + sin(a) * v * t - 4.9 * t * t, L[2]]); cx.beginPath(); cx.arc(e[0], e[1], (3.2 - i * .28) * cv._d, 0, 7); cx.fill(); }
      } else if (!reduce) {
        const k = (clock * .7) % 1; cx.strokeStyle = `rgba(255,255,255,${.7 * (1 - k)})`; cx.lineWidth = 1.5 * cv._d; cx.beginPath(); cx.arc(q[0], q[1], (16 + k * 34) * cv._d, 0, 7); cx.stroke();
      }
      glider(p, [d[0], d[1], 0], 0);
    } else if (st === "landed") glider(m.p, [m.v[0], 0, m.v[2]], 0);
    else glider(m.p, st === "climb" ? m.v : [m.v[0], m.v[1] * .4, m.v[2]], m.bank);
    if (st === "climb" || st === "glide") {
      cx.font = `650 ${min(W * .11, 84 * cv._d)}px Commissioner, sans-serif`; cx.textAlign = "right"; cx.fillStyle = "rgba(255,255,255,.95)";
      cx.fillText(fmt(m.t), W - Math.max(28, (W / cv._d - 1320) / 2) * cv._d, (W > 860 * cv._d ? 170 : 76) * cv._d);
    }
  }

  /* ---------- upravljanje ---------- */
  const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv._d, (e.clientY - r.top) * cv._d]; };
  cv.addEventListener("pointerdown", e => {
    if (st === "landed") return ready(flights.length >= 3);
    if (st !== "ready") return;
    if (flights.length >= 3) ready(true);
    const q = pr([L[0] - .55, L[1] - .5, L[2]]), a = at(e); if (hypot(a[0] - q[0], a[1] - q[1]) > 80 * cv._d) return;
    st = "pull"; pull = [.55, .5]; try { cv.setPointerCapture(e.pointerId); } catch (x) {} say("gPull"); e.preventDefault();
  });
  cv.addEventListener("pointermove", e => {
    const a = at(e);
    if (st === "ready") { const q = pr([L[0] - .55, L[1] - .5, L[2]]); cv.style.cursor = hypot(a[0] - q[0], a[1] - q[1]) < 80 * cv._d ? "grab" : ""; }
    if (st !== "pull") return;
    const g = pr(L), k = 58 * cv._d; let dx = (g[0] - a[0]) / k, dy = (a[1] - g[1]) / k; const d = hypot(dx, dy) || .01, s = min(PULL, d) / d;
    pull = [max(.05, dx * s), max(-.4, dy * s)];
  });
  const up = () => { if (st !== "pull") return; hypot(...pull) < .8 ? ready(false) : launch(); };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  // tastatura: razmak lansira model srednjom snagom
  cv.tabIndex = 0; cv.addEventListener("keydown", e => {
    if (e.key !== " " && e.key !== "Enter") return; e.preventDefault();
    if (st === "landed") return ready(flights.length >= 3);
    if (st === "ready") { if (flights.length >= 3) ready(true); const a = .95 + Math.random() * .25, k = PULL * (.6 + Math.random() * .22); pull = [cos(a) * k, sin(a) * k]; launch(); }
  });
  $("gFast").addEventListener("click", () => { if (flies()) speed(rate === 4 ? 1 : rate * 2); });
  $("gReset").addEventListener("click", () => ready(true));

  function loop(n) {
    raf = 0; const dt = min(.05, (n - last) / 1000 || 0); last = n; clock += dt;
    A.fit(cv, 2); W = cv.width; H = cv.height;
    for (let i = 0; i < 2 * rate; i++) step(dt / 2); draw(); if ($("gFast").disabled === flies()) $("gFast").disabled = !flies(); if (rate > 1 && !flies()) speed(1);
    if (vis && !(reduce && (st === "ready" || st === "landed"))) raf = requestAnimationFrame(loop);
  }
  function wake() { if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  new IntersectionObserver(es => { vis = es[0].isIntersecting; wake(); }, { rootMargin: "80px" }).observe(cv);
  addEventListener("resize", wake); if (reduce) cv.addEventListener("pointermove", wake);
  window.AKS_GAME = { lang(f) { T = f; say(...msg); }, state: () => ({ st, best, n: flights.length }) };
  ready(true);
}
}
