/* =====================================================================
   Scene i pokret: naslovni let, 3D izbor klasa, polje vetra, barogram.
   GSAP (ScrollTrigger) vodi vremensku liniju, Lenis blago ujednačava skrol.
   Bez JavaScripta ili uz „reduced motion” ceo sadržaj ostaje čitljiv.
   ===================================================================== */
window.AKS_SCENE = (() => {
  const A3 = window.AKS3, G = window.gsap, ST = window.ScrollTrigger;
  const { sin, cos, PI, min, max, round } = Math, lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => min(b, max(a, v));
  const fit = (cv, cap = 2) => { const b = cv.getBoundingClientRect(), d = min(cap, devicePixelRatio || 1), w = round(b.width * d), h = round(b.height * d); cv._d = d; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } };
  const $ = s => document.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let t = k => k, lenis = null;
  if (G) G.registerPlugin(ST);

  /* crta samo dok je platno na ekranu */
  function stage(cv, frame, cap) {
    const cx = cv.getContext("2d"); let on = false, raf = 0, last = 0, time = 0;
    const tick = n => { raf = 0; const dt = min(.05, (n - last) / 1000 || 0); last = n; time += dt; fit(cv, cap); frame(cx, cv.width, cv.height, cv._d, reduce ? 0 : time, dt); if (on && !reduce) raf = requestAnimationFrame(tick); };
    const wake = () => { if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    new IntersectionObserver(es => { on = es[0].isIntersecting; wake(); }, { rootMargin: "60px" }).observe(cv);
    addEventListener("resize", wake); document.fonts?.ready.then(wake);
    return wake;
  }

  /* ---------- meki skrol ---------- */
  function scroll() {
    if (G && window.Lenis && !reduce && matchMedia("(pointer: fine)").matches) {
      lenis = new Lenis({ lerp: .095, wheelMultiplier: 1, anchors: false });
      lenis.on("scroll", ST.update); G.ticker.add(n => lenis.raf(n * 1000)); G.ticker.lagSmoothing(0);
    }
  }
  function go(el, extra = 0) {
    const y = el === 0 ? 0 : el.getBoundingClientRect().top + scrollY + extra;
    lenis ? lenis.scrollTo(y, { duration: 1.1 }) : scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }

  /* ---------- naslovni let ---------- */
  const S = { intro: 0, plan: 0, sky: 1, skin: 1, ex: 0, fly: 0, spin: 0 };
  let names = () => {};
  function hero() {
    const cv = $("#heroCv"), sky = $("#sky"); if (!cv) return;
    const H = A3.heroScene(cv, S, { labels: $("#heroLab"), t: k => A3.partName(k) }), wake = H.wake; names = H.names || names;
    const paint = () => { sky.style.opacity = S.sky; sky.style.transform = `scale(${1 + (1 - S.sky) * .14})`; if (reduce) wake(); };
    if (!G) { S.intro = 1; return; }
    if (reduce) S.intro = 1; else H.ready.then(() => G.to(S, { intro: 1, duration: 2.6, ease: "power2.out" }));
    G.timeline({ defaults: { ease: "power1.inOut" }, scrollTrigger: { trigger: "#flight", start: "top top", end: "bottom bottom", scrub: reduce ? true : .7 }, onUpdate: paint })
      .to(S, { sky: 0, duration: .16 }, .03).to(S, { plan: 1, duration: .22, ease: "power2.inOut" }, .03)
      .to(S, { spin: 1, duration: .76, ease: "none" }, .22)
      .to(S, { skin: .12, duration: .12 }, .28).to(S, { ex: 1, duration: .15, ease: "power2.inOut" }, .4)
      .to(S, { skin: .85, duration: .08 }, .47)
      .to(S, { ex: 0, duration: .13, ease: "power2.inOut" }, .76)
      .to(S, { skin: 1, duration: .05 }, .84)
      .to(S, { fly: 1, duration: .11, ease: "power2.inOut" }, .89);
  }

  /* ---------- polje vetra ---------- */
  const Wd = { w: 6, dir: 300, live: 0 };
  function wind() {
    const cv = $("#windCv"); if (!cv) return; let ps = [];
    stage(cv, (cx, w, h, d, time, dt) => {
      const n = round(min(260, w * h / (d * d) / 1900)); while (ps.length < n) ps.push({ x: Math.random() * w, y: Math.random() * h, l: Math.random() * 3, h: [] }); ps.length = n;
      cx.clearRect(0, 0, w, h); cx.lineCap = "round";
      const a = (Wd.dir + 180) * PI / 180, sp = (26 + Wd.w * 7) * d;
      for (const p of ps) {
        const b = a + sin(p.x / w * 5 + time * .25) * .2 + cos(p.y / h * 4 - time * .2) * .22;
        for (let k = 0; k < (reduce ? 14 : 1); k++) { const s = reduce ? .05 : dt; p.x += sin(b) * sp * s; p.y -= cos(b) * sp * s; p.h.push(p.x, p.y); }
        if (p.h.length > 36) p.h.splice(0, p.h.length - 36); p.l -= dt;
        if (p.l < 0 || p.x < -40 || p.x > w + 40 || p.y < -40 || p.y > h + 40) { p.x = Math.random() * w; p.y = Math.random() * h; p.l = 2 + Math.random() * 3; p.h = []; }
        for (let i = 2; i < p.h.length; i += 2) { cx.strokeStyle = `rgba(190,230,224,${.5 * i / 36})`; cx.lineWidth = 1.3 * d; cx.beginPath(); cx.moveTo(p.h[i - 2], p.h[i - 1]); cx.lineTo(p.h[i], p.h[i + 1]); cx.stroke(); }
      }
    }, 1.5);
  }

  /* ---------- istorija kao barogram ---------- */
  const B = { x: 0, pts: [], W: 0, H: 0, eras: {} };
  let baroST = null;
  function curve(p) {                                         // monotona kubna kriva (bez prebacivanja)
    const n = p.length, m = [], dx = [], sl = [];
    for (let i = 0; i < n - 1; i++) { dx[i] = p[i + 1][0] - p[i][0]; sl[i] = (p[i + 1][1] - p[i][1]) / dx[i]; }
    m[0] = sl[0]; m[n - 1] = sl[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = sl[i - 1] * sl[i] <= 0 ? 0 : 2 * sl[i - 1] * sl[i] / (sl[i - 1] + sl[i]);
    const seg = i => [p[i], [p[i][0] + dx[i] / 3, p[i][1] + m[i] * dx[i] / 3], [p[i + 1][0] - dx[i] / 3, p[i + 1][1] - m[i + 1] * dx[i] / 3], p[i + 1]];
    let d = `M${p[0]}`; for (let i = 0; i < n - 1; i++) { const s = seg(i); d += `C${s[1]} ${s[2]} ${s[3]}`; }
    const at = x => { let i = 0; while (i < n - 2 && x > p[i + 1][0]) i++; const u = clamp((x - p[i][0]) / dx[i]), h = 1e-3; const y = q => { const a = q * q * q, b = q * q; return (2 * a - 3 * b + 1) * p[i][1] + (a - 2 * b + q) * dx[i] * m[i] + (3 * b - 2 * a) * p[i + 1][1] + (a - b) * dx[i] * m[i + 1]; }; return [y(u), (y(min(1, u + h)) - y(max(0, u - h))) / ((min(1, u + h) - max(0, u - h)) * dx[i])]; };
    return { d, at };
  }
  function baro(items) {                                       // items: [{el, h (0–1), era, stop}]
    const box = $("#baro"), track = $("#baroTrack"), svg = $("#baroSvg"), cv = $("#baroCv"), sec = $("#istorija"); if (!box) return;
    baroST?.kill(); baroST = null; if (G) G.set(track, { clearProps: "transform" });
    const wide = innerWidth > 900 && innerHeight > 560 && G && !reduce; sec.classList.toggle("pinned", !!wide);
    const vw = box.clientWidth, gap = wide ? 330 : 264, lead = wide ? max(40, (innerWidth - 1320) / 2 + 20) : 20, H = $("#timeline").offsetTop, top = 34, low = H - 16;
    const W = lead + gap * items.length + (wide ? vw * .22 : 40), Y = v => low - v * (low - top);
    const pts = [[0, Y(0)]]; B.eras = {};
    items.forEach((it, i) => { const x = lead + 14 + gap * i; if (it.stop) pts.push([x - gap * .52, Y(0)], [x - gap * .3, Y(0)]); pts.push([x, Y(it.h)]); it.el.style.left = lead + gap * i + "px"; it.el.style.width = gap - 34 + "px"; it.x = x; it.y = Y(it.h); B.eras[it.era] ??= x; });
    pts.push([W, Y(.96)]); const c = curve(pts);
    // papir barografa: lučne linije vremena i vodoravne linije visine
    let grid = ""; for (let x = 0; x < W + 200; x += 66) grid += `<path d="M${x} ${low}Q${x + 34} ${(low + top) / 2} ${x} ${top - 20}"/>`; for (let i = 0; i <= 5; i++) grid += `<path d="M0 ${Y(i / 5)}H${W}"/>`;
    track.style.width = W + "px"; svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H);
    svg.innerHTML = `<defs><clipPath id="bc"><rect id="bcr" x="0" y="0" width="0" height="${H}"/></clipPath></defs><g class="bg-grid">${grid}</g><path class="bg-ghost" d="${c.d}"/><g clip-path="url(#bc)"><path class="bg-fill" d="${c.d}L${W} ${low}L0 ${low}Z"/><path class="bg-line" d="${c.d}"/></g>${items.map(it => `<path class="bg-stem" d="M${it.x} ${it.y + 9}V${H}"/><circle class="bg-dot" cx="${it.x}" cy="${it.y}" r="5"/>`).join("")}`;
    const clip = $("#bcr"), stems = [...svg.querySelectorAll(".bg-stem")], dots = [...svg.querySelectorAll(".bg-dot")], cx = cv.getContext("2d");
    const dp = min(2, devicePixelRatio || 1); cv.width = 260 * dp; cv.height = 180 * dp; const A = window.AKS3D, P = A.model("F1A");
    const put = tip => {
      tip = clamp(tip, 0, W - 30); clip.setAttribute("width", tip); const [y, sl] = c.at(tip);
      cv.style.transform = `translate(${tip - 130}px,${y - 90}px)`; cx.clearRect(0, 0, cv.width, cv.height);
      A.draw(cx, { P, m: A.view(-1.2, -1.0, 0).map(v => { const a = -Math.atan(clamp(sl, -1.6, 1.6)) * .8; return [v[0] * cos(a) - v[1] * sin(a), v[0] * sin(a) + v[1] * cos(a), v[2]]; }), x: cv.width / 2, y: cv.height / 2 - 4 * dp, s: 92 * dp, dist: 7 });
      items.forEach((it, i) => { const on = it.x <= tip + 24; it.el.classList.toggle("on", on); stems[i].classList.toggle("on", on); dots[i].classList.toggle("on", on); });
    };
    if (wide) {
      const run = W - vw; sec.style.height = run + innerHeight + "px";
      const o = { p: 0 }, set = () => { track.style.transform = `translate3d(${-o.p * run}px,0,0)`; put(o.p * run + vw * lerp(.12, .86, o.p)); }; set();
      baroST = G.to(o, { p: 1, ease: "none", onUpdate: set, scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: .5 } }).scrollTrigger;
      B.to = era => { const x = B.eras[era]; let p = 0; for (let i = 0; i < 1000; i++) { p = i / 1000; if (p * run + vw * lerp(.12, .86, p) >= x + 30) break; } go(sec, p * run); };
      box.onscroll = null; ST.refresh();
    } else {
      sec.style.height = ""; track.style.transform = ""; const set = () => put(reduce ? W : box.scrollLeft + vw * lerp(.3, .92, clamp(box.scrollLeft / max(1, W - vw)))); box.onscroll = set; set();
      B.to = era => box.scrollTo({ left: B.eras[era] - 40, behavior: reduce ? "auto" : "smooth" });
    }
  }

  function init(tr) { t = tr; scroll(); hero(); wind(); }
  return { init, go, names: () => names(), baro, era: e => B.to?.(e), wind(w, dir) { Wd.w = w; Wd.dir = dir; Wd.live = 1; }, refresh() { ST?.refresh(); }, stop(v) { v ? lenis?.stop() : lenis?.start(); }, _: { S } };
})();
