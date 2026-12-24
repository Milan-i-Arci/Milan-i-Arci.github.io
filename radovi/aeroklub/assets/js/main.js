/* =====================================================================
   Aeroklub Sombor – glavna logika sajta
   Sadržaj se NE menja ovde, nego u data/sadrzaj.js
   ===================================================================== */
{
const D = window.AKS || {};
const K = window.AKS_KLASE || [];
const I = window.AKS_I18N || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- jezici ---------- */
const LANGS = [
  { c: "sr", n: "Srpski", s: "SR", loc: "sr-Latn-RS", html: "sr-Latn" },
  { c: "sr-cyrl", n: "Српски", s: "СР", loc: "sr-Cyrl-RS", html: "sr-Cyrl" },
  { c: "en", n: "English", s: "EN", loc: "en-GB", html: "en" },
  { c: "hu", n: "Magyar", s: "HU", loc: "hu-HU", html: "hu" },
  { c: "pl", n: "Polski", s: "PL", loc: "pl-PL", html: "pl" },
  { c: "de", n: "Deutsch", s: "DE", loc: "de-DE", html: "de" },
  { c: "ro", n: "Română", s: "RO", loc: "ro-RO", html: "ro" },
  { c: "sl", n: "Slovenščina", s: "SL", loc: "sl-SI", html: "sl" },
  { c: "cs", n: "Čeština", s: "CS", loc: "cs-CZ", html: "cs" },
  { c: "lt", n: "Lietuvių", s: "LT", loc: "lt-LT", html: "lt" },
  { c: "ru", n: "Русский", s: "RU", loc: "ru-RU", html: "ru" }
];
// prevodi se učitavaju tek kad zatrebaju: natpisi, delovi modela i vesti za izabrani jezik (i engleski kao rezerva)
const js = src => new Promise(ok => { const s = document.createElement("script"); s.src = src; s.onload = s.onerror = () => ok(); document.head.append(s); }), got = {};
const need = c => c.startsWith("sr") ? null : Promise.all([...new Set([c, "en"])].map(l => got[l] ??= js(`assets/js/lang/${l}.js`).then(() => Promise.all([js(`assets/js/modeli/${l}.js`), js(`data/prevodi/${l}.js`)]))));
let lang = "sr";
const base = () => (lang === "sr-cyrl" ? "sr" : lang);
const cyr = () => lang === "sr-cyrl";

// prevod UI teksta: izabrani jezik -> engleski -> srpski
function t(key, vars) {
  let v = (I[base()] || {})[key];
  if (v == null && base() !== "sr") v = (I.en || {})[key];
  if (v == null) v = (I.sr || {})[key];
  if (v == null) v = key;
  if (vars && typeof v === "string") v = v.replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  return v;
}
// prevod polja iz foldera data: prvo prevod u samom polju, zatim data/prevodi/<jezik>.js, pa engleski, pa srpski
for (const k of K) ["naziv", "opis", "uzrast", "sombor", "kratko"].forEach((f, i) => { if (k[f]) k[f].put = ["klase", k.kod, i]; });
for (const h of D.istorija || []) h.t.put = ["istorija", h.god];
for (const e of D.takmicenja || []) ["naziv", "opis", "kotizacija"].forEach((f, i) => { if (e[f]) e[f].put = ["dogadjaji", e.id, i]; });
for (const n of D.vesti || []) ["naslov", "tekst"].forEach((f, i) => { if (n[f]) n[f].put = ["vesti", n.datum, i]; });
const dod = (l, f) => { const r = I[l] || {}; if (f.put) { const v = f.put.reduce((o, k) => o?.[k], r); if (v) return v; } return r.tekst?.[typeof f === "string" ? f : f.sr]; };
function p(f) {
  if (f == null) return "";
  const b = base(), str = typeof f === "string";
  if (b === "sr") return str ? f : f.sr ?? "";
  return (str ? null : f[b]) ?? dod(b, f) ?? (str ? null : f.en) ?? dod("en", f) ?? (str ? f : f.sr ?? "");
}
// jedinice: ruski piše м, с, км/ч
const LTM = ["saus.", "vas.", "kov.", "bal.", "geg.", "birž.", "liep.", "rugp.", "rugs.", "spal.", "lapkr.", "gruod."]; // Intl za litvanski daje samo broj meseca
const RU = { "km/h": "км/ч", "m/s": "м/с", mm: "мм", m: "м", s: "с", min: "мин", kg: "кг" }, un = u => (lang === "ru" ? " " + RU[u.trim()] : u);
const val = v => ((I[base()] || {}).vals || {})[v] ?? v;

/* ---------- ćirilica ---------- */
const MAP = { "Dž": "Џ", "DŽ": "Џ", "dž": "џ", "Lj": "Љ", "LJ": "Љ", "lj": "љ", "Nj": "Њ", "NJ": "Њ", "nj": "њ",
  A: "А", B: "Б", V: "В", G: "Г", D: "Д", Đ: "Ђ", E: "Е", Ž: "Ж", Z: "З", I: "И", J: "Ј", K: "К", L: "Л", M: "М", N: "Н", O: "О", P: "П", R: "Р", S: "С", T: "Т", Ć: "Ћ", U: "У", F: "Ф", H: "Х", C: "Ц", Č: "Ч", Š: "Ш",
  a: "а", b: "б", v: "в", g: "г", d: "д", đ: "ђ", e: "е", ž: "ж", z: "з", i: "и", j: "ј", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п", r: "р", s: "с", t: "т", ć: "ћ", u: "у", f: "ф", h: "х", c: "ц", č: "ч", š: "ш" };
// reči i oznake koje ostaju latinicom
const KEEP = /(https?:\/\/\S+|www\.\S+|\S+@\S+|°C|km\/h|m\/s|\b\d+S\b|\b(?:mm|cm|dm|kg|mAh|Hz)\b|cm³|dm²|g\/dm²|\bF\d[A-Z]?(?:-\d+)?\b|\b(?:[IVX]{2,}|XI)\b|\b(?:FAI|RC|RSD|EUR|OTP|VSS|VSV|CIAM|SC4|PDF|WEB|AKSO|UTVA|PZL|YU-[A-Z]{3}|G-[A-Z]{4}|HUN|CRO|SRB|GHz|Wakefield|Open-Meteo|Unsplash|Open|Cup|Indoor|World|Google|Web3Forms|Formspree|Szentes|LiPo|GPS|ESC|FPV|LED|DT|NACA|Kevlar|Micafilm|Po-2|Piper|Cub|J3|Tello|Raptor|F-22|Utva|Dömsöd|Rhön)\b)/g;
function tr(s) {
  if (!s) return s;
  return s.split(KEEP).map((part, i) => (i % 2 ? part : part.replace(/Dž|DŽ|dž|Lj|LJ|lj|Nj|NJ|nj|[A-Za-zĐđŽžĆćČčŠš]/g, m => MAP[m] ?? m))).join("");
}
const orig = new Map();
function cyrWalk(on) {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentElement.closest("script,style,.no-tr,canvas") || !n.nodeValue.trim()) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  for (const n of nodes) {
    if (on) { if (!orig.has(n)) orig.set(n, n.nodeValue); n.nodeValue = tr(orig.get(n)); }
    else if (orig.has(n)) n.nodeValue = orig.get(n);
  }
  if (!on) orig.clear();
  $$("[placeholder]").forEach(e => { if (on) { e.dataset.ph0 ??= e.placeholder; e.placeholder = tr(e.dataset.ph0); } else if (e.dataset.ph0) e.placeholder = e.dataset.ph0; });
}

/* ---------- statični tekstovi ---------- */
const SR = {};
$$("[data-i]").forEach(e => { SR[e.dataset.i] = e.textContent; });
$$("[data-i-ph]").forEach(e => { SR["ph:" + e.dataset.iPh] = e.placeholder; });
const has3d = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch (e) { return false; } })();
document.documentElement.classList.toggle("no3d", !has3d);
function applyStatic() {
  if (!has3d) $$("[data-gl]").forEach(e => { e.dataset.nogl = tt("s_nogl"); });
  const dict = I[base()] || {};
  // godine i cena po običaju jezika: 1946. u srpskom i mađarskom, 1946 u ostalima
  $$("[data-br]").forEach(e => {
    const v = e.dataset.br ||= e.textContent, b = base();
    e.textContent = /RSD/.test(v) ? (/^(sr|de|ro|sl)$/.test(b) ? v : v.replace(".", b === "en" ? "," : "\u00a0")) : /^(sr|hu)$/.test(b) ? v : v.replace(/\.$/, "");
  });
  $$("[data-i]").forEach(e => {
    const k = e.dataset.i;
    e.textContent = base() === "sr" ? SR[k] : (dict[k] ?? (I.en || {})[k] ?? SR[k]);
  });
  $$("[data-i-ph]").forEach(e => {
    const k = e.dataset.iPh;
    e.placeholder = base() === "sr" ? SR["ph:" + k] : (dict[k] ?? SR["ph:" + k]);
  });
}

let want = "";
function setLang(c, save = true) {
  if (!LANGS.some(l => l.c === c)) c = "sr";
  want = c; const w = need(c); if (w && !I[c]?.ready) return w.then(() => { (I[c] ??= {}).ready = true; if (want === c) setLang(c, save); });
  if (cyr()) cyrWalk(false);
  lang = c;
  const L = LANGS.find(l => l.c === c);
  document.documentElement.lang = L.html;
  $("#langCode").textContent = L.s;
  applyStatic();
  renderAll();
  if (cyr()) cyrWalk(true);
  $$("#langList button").forEach(b => b.setAttribute("aria-selected", b.dataset.l === c));
  if (save) store.set("aks-lang", c);
}

function buildLangMenu() {
  const btn = $("#langBtn"), list = $("#langList");
  list.innerHTML = LANGS.map(l => `<li><button role="option" data-l="${l.c}" aria-selected="false" class="no-tr">${esc(l.n)}<small>${l.s}</small></button></li>`).join("");
  const close = () => { list.hidden = true; btn.setAttribute("aria-expanded", "false"); };
  btn.addEventListener("click", e => { e.stopPropagation(); list.hidden = !list.hidden; btn.setAttribute("aria-expanded", String(!list.hidden)); if (!list.hidden) list.querySelector("button")?.focus(); });
  list.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { setLang(b.dataset.l); close(); btn.focus(); } });
  list.addEventListener("keydown", e => {
    const bs = $$("button", list), i = bs.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); bs[(i + 1) % bs.length].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); }
    if (e.key === "Escape") { close(); btn.focus(); }
  });
  document.addEventListener("click", e => { if (!e.target.closest("#lang")) close(); });
}

async function langHint() {
  if (store.get("aks-lang")) return;
  const nav = (navigator.language || "").toLowerCase().slice(0, 2);
  if (nav === "sr" || !LANGS.some(l => l.c === nav)) return;
  await need(nav); if (!I[nav]) return;
  const box = $("#langHint");
  $("#langHintText").textContent = I[nav].langHint;
  $("#langHintYes").textContent = I[nav].langYes;
  box.hidden = false;
  $("#langHintYes").onclick = () => { setLang(nav); box.hidden = true; };
  $("#langHintNo").onclick = () => { box.hidden = true; store.set("aks-lang", "sr"); };
}

/* ---------- datumi ---------- */
const loc = () => LANGS.find(l => l.c === lang)?.loc || "sr-Latn-RS";
function pd(s) { const [y, m, d] = String(s).split("-").map(Number); return d ? new Date(y, m - 1, d) : new Date(y, (m || 1) - 1, 1); }
const full = s => String(s).split("-").length === 3;
function fmt(s, o = { day: "numeric", month: "long", year: "numeric" }) {
  if (!s) return "";
  if (!full(s)) o = { month: "long", year: "numeric" };
  try { return new Intl.DateTimeFormat(loc(), o).format(pd(s)); } catch (e) { return s; }
}
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };

/* ---------- ljudi ---------- */
// Prikazuju se samo osobe čije je ime upisano u sadrzaj.js.
function renderPeople() {
  $("#people").innerHTML = (D.ljudi || []).filter(o => o.ime).map(o => `<div class="person">${o.foto ? `<img src="${esc(o.foto)}" alt="" width="72" height="72" loading="lazy">` : ""}<div><b>${esc(o.ime)}</b><span>${esc(p(o.uloga))}</span>
      ${p(o.opis) ? `<p>${esc(p(o.opis))}</p>` : ""}
      ${o.telefon ? `<a href="tel:${esc(o.telefon.replace(/[^\d+]/g, ""))}">${esc(o.telefon)}</a> ` : ""}</div></div>`).join("");
  const s = D.klub?.drustveneMreze || {};
  $("#social").innerHTML = Object.entries(s).filter(([, u]) => u).map(([k, u]) => `<a class="btn btn-line" href="${esc(u)}" rel="noopener" target="_blank">${esc(k[0].toUpperCase() + k.slice(1))}</a>`).join("");
  $("#termini").textContent = p(D.klub?.termini);
}

/* ---------- sledeće takmičenje ---------- */
const mapUrl = m => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(m);
function renderNext() {
  const ev = (D.takmicenja || []).slice().sort((a, b) => pd(a.datum) - pd(b.datum));
  const now = today();
  const next = ev.find(e => full(e.datum) && e.status !== "odrzano" && pd(e.datum) >= now);
  const tent = ev.find(e => !full(e.datum) && e.status !== "odrzano" && pd(e.datum) >= new Date(now.getFullYear(), now.getMonth(), 1));
  const last = ev.filter(e => e.status === "odrzano" || (full(e.datum) && pd(e.datum) < now)).pop();
  const box = $("#nextBody"), e = next || tent;
  if (e) {
    const d = next ? Math.round((pd(next.datum) - now) / 864e5) : 0;
    box.innerHTML = `<p class="next-date">${esc(fmt(e.datum))}</p><h3>${esc(p(e.naziv))}</h3><p>${esc(p(e.mesto))}<br>${esc(e.klase.join(", "))}</p>
      <p>${next ? `<b>${d}</b> ${esc(t("daysLeft"))}` : esc(t("nextTent"))}</p><a class="btn btn-ink" href="#takmicenja" data-openev="${esc(e.id)}">${esc(t("details"))}</a>`;
  } else box.innerHTML = `<p class="next-date">${esc(t("nextNone"))}</p>`;
  if (last) box.insertAdjacentHTML("beforeend", `<p class="fine">${esc(t("nextLast"))}: ${esc(p(last.naziv))}, ${esc(fmt(last.datum))}</p>`);
}

/* ---------- vreme (Open-Meteo) ---------- */
let wxData = null, wxTried = false;
function renderWx() {
  const v = $("#wxVerdict");
  if (!wxData) { if (wxTried) { v.textContent = t("wxNA"); v.className = "wx-verdict"; } return; }
  const c = wxData.current, w = c.wind_speed_10m, g = c.wind_gusts_10m, r = c.precipitation;
  $("#wxW").textContent = Math.round(w) + un(" km/h"); $("#wxG").textContent = Math.round(g) + un(" km/h");
  $("#wxT").textContent = Math.round(c.temperature_2m) + " °C"; $("#wxR").textContent = r + un(" mm");
  window.AKS_SCENE.wind(w, c.wind_direction_10m);
  const k = r > 0.2 || w >= 22 || g >= 35 ? "bad" : (w >= 12 || g >= 22 ? "mid" : "ok");
  v.textContent = t({ ok: "wxOk", mid: "wxMid", bad: "wxBad" }[k]); v.className = "wx-verdict " + k;
}
function loadWx() {
  const k = D.klub || {};
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${k.lat || 45.77}&longitude=${k.lon || 19.11}&current=temperature_2m,precipitation,wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=kmh&timezone=Europe%2FBelgrade`;
  const ctl = new AbortController(); setTimeout(() => ctl.abort(), 7000);
  fetch(url, { signal: ctl.signal }).then(r => r.json()).then(j => { if (j && j.current) wxData = j; }).catch(() => {}).finally(() => { wxTried = true; renderWx(); if (cyr()) cyrWalk(true); });
}

/* ---------- klase modela (3D je u aks3d.js) ---------- */
const lat = v => (cyr() ? tr(v) : v);
const find = (box, get) => { for (const l of [base(), "en", "sr"]) { const v = I[l]?.[box] && get(I[l][box]); if (v) return v; } };
// naziv i objašnjenje dela; s_ i v_ su delovi stabilizatora i vertikalca
const part = (id, k) => { const v = find("delovi", d => d[k + ":" + id] || d[id] || d[id.replace(/^[sv]_/, "")]) || [id, ""]; return [lat(v[0]), lat(v[1])]; };
const variant = (k, i) => { const v = find("varijante", d => d[k]?.[i]) || [k, ""]; return [lat(v[0]), lat(v[1])]; };
let exSel = 0, exShown = null;
const kod = k => (k.kratko ? p(k.kratko) : k.kod);
const flyNow = (k, i, back) => window.AKS3.fly(k, i, back);
// miš iznad „Probaj let” ili prst na dugmetu: fajlovi leta kreću odmah, pre klika
for (const ev of ["pointerover", "pointerdown", "focusin"]) document.addEventListener(ev, e => { const b = e.target.closest?.("[data-fly3]"); if (b) { clearTimeout(flyNow.t); flyNow.t = setTimeout(() => window.AKS3.warm(K[exSel].kod, +b.dataset.fly3), ev === "pointerover" ? 120 : 0); } }, { passive: true });
const openModel = (k, i) => { if (!window.AKS3.open(k, i)) flyNow(k, i); };
function renderExplorer(focus) {
  const list = $("#exList");
  if (!list.children.length || focus === undefined) list.innerHTML = K.map((k, i) => `<button role="tab" data-x="${i}"><b>${esc(kod(k))}</b></button>`).join("");
  $$("button", list).forEach((b, i) => { const on = i === exSel; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; if (on && focus !== undefined) { if (focus) b.focus({ preventScroll: true }); list.scrollTo({ left: b.offsetLeft - (list.clientWidth - b.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" }); } });
  const k = K[exSel]; if (!k) return;
  if (exShown !== k.kod) { exShown = k.kod; window.AKS3.showClass(k.kod); }
  $("#exCv").setAttribute("aria-label", "3D: " + k.kod + ", " + p(k.naziv)); $("#exCode").textContent = k.kod.startsWith("F3K") ? "F3K" : lat(kod(k));
  $("#exTags").dataset.n = window.AKS3.count(k.kod); $("#exTags").innerHTML = Array.from({ length: window.AKS3.count(k.kod) }, (_, i) => { const [n, d] = variant(k.kod, i); return `<div class="ex-slot" data-r="${i}" aria-hidden="true"></div><article data-v="${i}"><h4>${esc(n)}</h4><p>${esc(d)}</p><div class="row"><button class="btn btn-ink" data-open3="${i}">${esc(tt("exOpen"))}</button><button class="btn btn-line" data-fly3="${i}">${esc(tt("stFly"))}</button></div></article>`; }).join("");
  $("#exPanel").innerHTML = `<div class="ex-main"><h3>${esc(k.kratko || p(k.naziv).startsWith(k.kod) ? p(k.naziv) : k.kod + " " + p(k.naziv))}</h3><p class="big">${esc(p(k.opis))}</p></div>
    <dl class="specs">${k.podaci.map(([l, v]) => `<div><dt>${esc(t("sp_" + l))}</dt><dd>${esc(val(v))}</dd></div>`).join("")}</dl>
    <dl class="ex-facts"><div><dt>${esc(t("exAge"))}</dt><dd>${esc(p(k.uzrast))}</dd></div><div><dt>${esc(t("exSombor"))}</dt><dd>${esc(p(k.sombor))}</dd></div></dl>`;
}

/* ---------- izbor discipline: tri pitanja, rezultat se menja odmah ---------- */
let qa = [3, 0, 2];
function quizResult([age, like, where]) {
  if (like === 1) return age >= 2 ? "F3K · F3L" : (age === 0 ? "Školski" : "Dronovi");
  if (like === 3) return "Makete";
  if (age === 0) return where === 1 ? "Školski" : "F1T";
  if (where === 0) return age === 1 ? "F1T" : "F1N";
  if (like === 2) return age === 1 ? "F1H" : (age === 3 ? "F1C" : "F1A");
  return age === 1 ? "F1H" : "F1B";
}
function renderQuiz() {
  const Q = t("q"); if (!Array.isArray(Q)) return;
  const r = quizResult(qa), k = K.find(x => x.kod === r) || K[0];
  $("#quiz").innerHTML = `<div class="q-rows">${Q.map((q, i) => `<fieldset><legend>${esc(q.t)}</legend>${q.o.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}" ${qa[i] === j ? "checked" : ""}><span>${esc(o)}</span></label>`).join("")}</fieldset>`).join("")}</div>
    <div class="q-res" id="qRes" aria-live="polite"></div>`;
  quizOut(k);
}
function quizOut(k) {
  $("#qRes").innerHTML = `<p>${esc(t("quizRes"))}</p><b>${esc(kod(k))}</b><h4>${esc(p(k.naziv))}</h4><div class="row"><button class="btn btn-ink" data-see="${K.indexOf(k)}">${esc(t("quizSee"))}</button><a class="btn btn-line" href="#clanstvo">${esc(t("quizJoin"))}</a></div>`;
}

/* ---------- takmičenja ---------- */
let evF = "all", evOpen = null;
const row = (id, cls, headHtml, body, open) => `<article class="acc ${cls}" data-id="${esc(id)}"><button class="acc-h" aria-expanded="${open}" data-acc>${headHtml}<svg class="acc-i" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 3v14M3 10h14" stroke="currentColor" stroke-width="1.8"/></svg></button><div class="acc-b" ${open ? "" : "inert"}><div>${body}</div></div></article>`;
function renderEvents() {
  const types = ["all", "hala", "teren", "rc"];
  $("#compFilters").innerHTML = types.map(x => `<button aria-pressed="${evF === x}" data-ef="${x}">${esc(t(x === "all" ? "fAll" : "f_" + x))}</button>`).join("");
  const ev = (D.takmicenja || []).filter(e => evF === "all" || e.tip === evF).sort((a, b) => pd(b.datum) - pd(a.datum));
  $("#events").innerHTML = ev.map(e => {
    const f = o => { if (lang === "lt" && o.month === "short") return LTM[pd(e.datum).getMonth()] + (o.year ? " " + pd(e.datum).getFullYear() : ""); try { return new Intl.DateTimeFormat(loc(), o).format(pd(e.datum)); } catch (x) { return e.datum; } };
    const nm = !/[^\d. ]/.test(f({ month: "short" })) ? "long" : "short", day = full(e.datum) ? `<b>${pd(e.datum).getDate()}</b><span>${esc(nm === "long" ? f({ month: "long" }) + " " + pd(e.datum).getFullYear() : f({ month: "short", year: "numeric" }))}</span>` : `<b>${esc(f({ month: nm }))}</b><span>${pd(e.datum).getFullYear()}</span>`;
    const headHtml = `<span class="ev-d">${day}</span><span class="ev-n"><strong>${esc(p(e.naziv))}</strong><span>${esc(p(e.mesto))}</span></span><span class="ev-k">${esc(e.klase.join(", "))}</span><span class="ev-s">${esc(t("st_" + e.status))}</span>`;
    const body = `<p>${esc(p(e.opis))}</p>${e.kotizacija ? `<p><b>${esc(t("fee"))}:</b> ${esc(p(e.kotizacija))}</p>` : ""}<p class="acc-l">${e.link ? `<a href="${esc(e.link)}" rel="noopener" target="_blank">${esc(t("openLink"))}</a>` : ""}<a href="${mapUrl(e.mesto)}" rel="noopener" target="_blank">${esc(t("openMap"))}</a></p>`;
    return row(e.id, "ev " + e.status, headHtml, body, evOpen === e.id);
  }).join("");
}
function toggle(btn, force) {
  const a = btn.closest(".acc"), open = force ?? btn.getAttribute("aria-expanded") !== "true";
  $$(".acc-h[aria-expanded=true]", a.parentElement).forEach(b => { if (b !== btn) { b.setAttribute("aria-expanded", "false"); b.nextElementSibling.inert = true; } });
  btn.setAttribute("aria-expanded", open); btn.nextElementSibling.inert = !open;
  setTimeout(() => window.AKS_SCENE.refresh(), 420);
}

/* ---------- rezultati ---------- */
function renderResultsTools() {
  const R = D.rezultati || [];
  const years = [...new Set(R.map(r => r.god))].sort((a, b) => b - a);
  const classes = [...new Set(R.map(r => r.klasa).filter(k => k && k !== "—"))].sort();
  const lv = ["SP", "EP", "SK", "MT", "DP", "PR"].filter(l => R.some(r => r.nivo === l));
  const keep = (id, html) => { const s = $(id), v = s.value; s.innerHTML = html; if ([...s.options].some(o => o.value === v)) s.value = v; };
  keep("#rYear", `<option value="">${esc(t("yearAll"))}</option>` + years.map(y => `<option>${y}</option>`).join(""));
  keep("#rClass", `<option value="">${esc(t("classAll"))}</option>` + classes.map(c => `<option>${esc(c)}</option>`).join(""));
  keep("#rLevel", `<option value="">${esc(t("levelAll"))}</option>` + lv.map(l => `<option value="${l}">${esc(t("lv_" + l))}</option>`).join(""));
}
let resAll = false;
function renderResults() {
  const y = $("#rYear").value, c = $("#rClass").value, l = $("#rLevel").value, q = $("#rSearch").value.trim().toLowerCase();
  const fold = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "dj");
  const R = (D.rezultati || []).filter(r => (!y || r.god == y) && (!c || r.klasa === c) && (!l || r.nivo === l) && (!q || fold(r.ime + " " + r.takmicenje + " " + p(r.takmicenje)).includes(fold(q))));
  const lim = resAll || y || c || l || q ? R.length : 10;
  $("#rBody").innerHTML = R.slice(0, lim).map(r => {
    const n = parseInt(r.plasman, 10), pc = n <= 3 ? " p" + n : "";
    return `<tr><td class="yr">${r.god}${/^(sr|hu)/.test(base()) ? "." : ""}</td><td class="pl${pc}">${esc(/^(en|ro|lt|ru)$/.test(base()) ? r.plasman.replace(/\.$/, "") : r.plasman)}</td><td class="n">${esc(p(r.ime))}</td><td class="k">${esc(p(r.klasa))}</td><td class="c">${esc(p(r.takmicenje))} <small>${esc(t("lv_" + r.nivo))}${r.izvor ? `, <a href="${esc(r.izvor)}" rel="noopener" target="_blank">${esc(t("src"))}</a>` : ""}</small></td></tr>`;
  }).join("") || `<tr><td colspan="5">${esc(t("noRes"))}</td></tr>`;
  $("#rCount").textContent = t("rows", { n: Math.min(lim, R.length) + " / " + R.length });
  $("#resMore").hidden = lim >= R.length;
  $("#resMore").textContent = t("resAll");
}

/* ---------- istorija: tekst ovde, kriva u scene.js ---------- */
// visina (0–1) u sadrzaj.js određuje visinu krive; prekid: true je spušta na zemlju pre te godine
function renderHistory() {
  const H = D.istorija || [];
  $("#eraFilters").innerHTML = ["pocetak", "obnova", "novo"].map(x => `<button data-era="${x}">${esc(t("era_" + x))}</button>`).join("");
  $("#timeline").innerHTML = H.map(h => `<li><b>${esc(h.god)}</b><p>${esc(p(h.t))}</p></li>`).join("");
  drawHistory();
}
function drawHistory() {
  const H = D.istorija || [];
  window.AKS_SCENE.baro($$("#timeline li").map((el, i) => ({ el, h: H[i].visina ?? .8, era: H[i].era, stop: H[i].prekid })));
}

/* ---------- galerija ---------- */
let galF = "all", galItems = [];
function renderGallery() {
  const real = (D.galerija || []).length > 0, all = real ? D.galerija : (D.galerijaIlustracije || []);
  galItems = all.filter(g => galF === "all" || g.kategorija === galF);
  $("#galNote").textContent = real ? "" : t("galIllu");
  $("#gallery").innerHTML = galItems.map((g, i) => `<button class="g g${i % 6}" data-g="${i}"><img src="${esc(g.slika)}" alt="${esc(p(g.opis))}" loading="lazy"><span>${esc(p(g.opis))}</span></button>`).join("");
  $("#albums").innerHTML = (D.galerijaAlbumi || []).map(a => `<a href="${esc(a.url)}" rel="noopener" target="_blank">${esc(p(a.naziv))}</a>`).join(", ");
}
function openGal(i) {
  const g = galItems[i]; if (!g) return;
  modal(`<div class="lb"><img src="${esc(g.slika)}" alt="${esc(p(g.opis))}"><div class="lb-nav"><p>${esc(p(g.opis))}</p><button class="btn btn-line" data-g="${(i - 1 + galItems.length) % galItems.length}">${esc(t("prev"))}</button><button class="btn btn-line" data-g="${(i + 1) % galItems.length}">${esc(t("next"))}</button></div></div>`);
}

/* ---------- dokumenti ---------- */
function renderDocs() {
  const q = ($("#dSearch").value || "").toLowerCase();
  $("#docs").innerHTML = (D.dokumenti || []).filter(d => !q || (d.naziv + " " + p(d.naziv)).toLowerCase().includes(q)).map(d => {
    const inner = `<b>${esc(p(d.naziv))}</b><span>${esc(t("c_" + d.kategorija))}${d.datum ? ", " + esc(fmt(d.datum)) : ""}</span><span class="go">${esc(d.url ? t("docOpen") + " " + d.tip : t("docSoon"))}</span>`;
    return d.url ? `<a class="doc" href="${esc(d.url)}" rel="noopener" target="_blank">${inner}</a>` : `<div class="doc soon">${inner}</div>`;
  }).join("");
}

/* ---------- vesti ---------- */
let newsAll = false;
function renderNews() {
  const N = (D.vesti || []).slice().sort((a, b) => pd(b.datum) - pd(a.datum));
  $("#news").innerHTML = (newsAll ? N : N.slice(0, 3)).map((n, i) => `<article class="nw${i ? "" : " lead"}"><time datetime="${esc(n.datum)}">${esc(fmt(n.datum))}</time><h3>${esc(p(n.naslov))}</h3><p>${esc(p(n.tekst))}</p></article>`).join("");
  $("#newsMore").textContent = t(newsAll ? "newsLess" : "newsAll");
  $("#newsMore").hidden = N.length <= 3;
}

/* ---------- modal ---------- */
const dlg = $("#modal");
function modal(html) {
  $("#modalBody").innerHTML = html;
  if (cyr()) cyrWalk(true);
  if (!dlg.open) { try { dlg.showModal(); } catch (e) { dlg.setAttribute("open", ""); } }
  window.AKS_SCENE.stop(true); $("#modalX").focus();
}
$("#modalX").addEventListener("click", () => dlg.close());
/* zaštita podataka: isti prozor iz prijave i iz podnožja */
const priv = $("#priv");
$$("[data-priv]").forEach(b => b.addEventListener("click", () => { priv.showModal(); window.AKS_SCENE.stop(true); }));
$("#privX").addEventListener("click", () => priv.close());
priv.addEventListener("click", e => { if (e.target === priv) priv.close(); });
priv.addEventListener("close", () => window.AKS_SCENE.stop(false));
dlg.addEventListener("close", () => window.AKS_SCENE.stop(false));
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("keydown", e => {
  const b = $(".lb-nav", dlg); if (!b) return;
  if (e.key === "ArrowRight") b.lastElementChild.click();
  if (e.key === "ArrowLeft") b.children[1].click();
});

/* ---------- forma ---------- */
const F = $("#form");
function age() { const v = $("#fRodj").value; if (!v) return null; const b = pd(v), n = today(); let a = n.getFullYear() - b.getFullYear(); if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--; return a; }
$("#fRodj").addEventListener("change", () => { const a = age(); $("#parent").hidden = !(a !== null && a < 18); });
function summary() {
  const o = id => $(id).options[$(id).selectedIndex].textContent;
  const lines = [[t("pName"), $("#fIme").value + " " + $("#fPrezime").value], [t("pBirth"), $("#fRodj").value], [t("pPhone"), $("#fTel").value], [t("pMail"), $("#fMail").value], [t("pSec"), o("#fSek")], [t("pExp"), o("#fIsk")]];
  if (!$("#parent").hidden) lines.push([t("pParent"), $("#fRod").value + ", " + $("#fRodTel").value]);
  if ($("#fPor").value.trim()) lines.push([t("pMsg"), $("#fPor").value.trim()]);
  return lines;
}
F.addEventListener("submit", e => {
  e.preventDefault();
  const err = $("#fErr"); err.textContent = "";
  const req = ["#fIme", "#fPrezime", "#fRodj", "#fTel", "#fMail"];
  if (!$("#parent").hidden) req.push("#fRod", "#fRodTel");
  let bad = false;
  req.forEach(s => { const el = $(s), b = !el.value.trim(); el.classList.toggle("bad", b); el.setAttribute("aria-invalid", b); bad ||= b; });
  if (bad) { err.textContent = t(!$("#parent").hidden && (!$("#fRod").value || !$("#fRodTel").value) ? "errParent" : "errReq"); return; }
  if (!/^\S+@\S+\.\S+$/.test($("#fMail").value)) { $("#fMail").classList.add("bad"); err.textContent = t("errMail"); return; }
  if (!$("#fOk").checked) { err.textContent = t("errConsent"); return; }
  const lines = summary(), text = lines.map(([a, b]) => `${a}: ${b}`).join("\n");
  const k = D.klub || {}, box = $("#sent");
  const local = () => {
    const mail = `mailto:${k.email}?subject=${encodeURIComponent(t("mailSubject"))}&body=${encodeURIComponent(text)}`;
    box.innerHTML = `<p>${esc(t("sentMail"))}</p><pre class="no-tr">${esc(text)}</pre><div class="row"><a class="btn btn-ink" href="${mail}">${esc(t("sendMail"))}</a><button type="button" class="btn btn-line" id="fCopy">${esc(t("copy"))}</button><button type="button" class="btn btn-line" id="fPrint">${esc(t("print"))}</button></div><p class="fine">${esc(k.email)}</p>`;
    box.hidden = false; if (cyr()) cyrWalk(true);
  };
  if (k.formaEndpoint) {
    const body = { subject: t("mailSubject"), access_key: k.formaKljuc || undefined, ...Object.fromEntries(lines) };
    fetch(k.formaEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) })
      .then(r => { if (!r.ok) throw 0; box.innerHTML = `<p><b>${esc(t("sentOk"))}</b></p><div class="row"><button type="button" class="btn btn-line" id="fPrint">${esc(t("print"))}</button></div>`; box.hidden = false; F.reset(); })
      .catch(local);
  } else local();
});
document.addEventListener("click", e => {
  if (e.target.id === "fCopy") {
    const txt = $("#sent pre")?.textContent || "";
    navigator.clipboard?.writeText(txt).then(() => { e.target.textContent = t("copied"); }).catch(() => {});
  }
  if (e.target.id === "fPrint") printForm(e.target);
});
function printForm(btn) {
  const lines = summary();
  let pr = $("#printArea");
  if (!pr) { pr = document.createElement("section"); pr.id = "printArea"; pr.className = "band print-me"; pr.style.display = "none"; document.body.append(pr); }
  pr.innerHTML = `<div class="wrap"><img src="assets/img/logo.svg" width="80" height="80" alt=""><h2>${esc(t("pTitle"))}</h2><dl class="kv">${lines.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>
    <p style="margin-top:60px">${esc(t("pDate"))}: ____________ &nbsp; ${esc(t("pSign"))}: ______________________</p>${$("#parent").hidden ? "" : `<p style="margin-top:30px">${esc(t("pSignParent"))}: ______________________</p>`}</div>`;
  pr.style.display = "";
  const done = () => { pr.style.display = "none"; };
  try { window.print(); setTimeout(done, 500); } catch (x) { done(); btn.textContent = t("printNA"); }
}

/* ---------- delegirani klikovi ---------- */
document.addEventListener("click", e => {
  const c = q => e.target.closest(q); let b;
  if ((b = c("[data-openev]"))) { e.preventDefault(); evF = "all"; evOpen = b.dataset.openev; renderEvents(); afterRender(); const a = $(`.ev[data-id="${CSS.escape(evOpen)}"]`); return a && window.AKS_SCENE.go(a, -110); }
  if ((b = c("[data-acc]"))) { evOpen = null; return toggle(b); }
  if ((b = c("[data-ef]"))) { evF = b.dataset.ef; renderEvents(); return afterRender(); }
  if ((b = c("[data-open3]"))) return openModel(K[exSel].kod, +b.dataset.open3);
  if ((b = c("[data-fly3]"))) return flyNow(K[exSel].kod, +b.dataset.fly3);
  if ((b = c("[data-x]"))) { exSel = +b.dataset.x; renderExplorer(false); return afterRender(); }
  if ((b = c("[data-see]"))) { exSel = +b.dataset.see; renderExplorer(false); afterRender(); return window.AKS_SCENE.go($("#exList"), -70); }
  if ((b = c("[data-era]"))) return window.AKS_SCENE.era(b.dataset.era);
  if ((b = c("[data-g]"))) return openGal(+b.dataset.g);
  if ((b = c('a[href^="#"]')) && !b.classList.contains("skip")) {
    const id = b.getAttribute("href").slice(1), el = id === "top" || id === "pocetak" ? 0 : document.getElementById(id); if (el === null) return;
    e.preventDefault(); closeMenu(); const anchor = id === "o-klubu" ? innerHeight * .35 : id === "istorija" || id === "igra" ? 0 : id === "kontakt" ? -130 : -64;
    window.AKS_SCENE.go(el, anchor); try { history.replaceState(null, "", "#" + id); } catch (x) {}
  }
});
$("#quiz").addEventListener("change", e => { qa[+e.target.name.slice(1)] = +e.target.value; const r = quizResult(qa); quizOut(K.find(x => x.kod === r) || K[0]); afterRender(); });
$("#exList").addEventListener("keydown", e => {
  const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
  e.preventDefault(); exSel = (exSel + d + K.length) % K.length; renderExplorer(true); afterRender();
});
$("#resMore").addEventListener("click", () => { resAll = true; renderResults(); afterRender(); });
$("#newsMore").addEventListener("click", () => { newsAll = !newsAll; renderNews(); afterRender(); });
["#rYear", "#rClass", "#rLevel"].forEach(s => $(s).addEventListener("change", () => { renderResults(); afterRender(); }));
$("#rSearch").addEventListener("input", () => { renderResults(); afterRender(); });
$("#dSearch").addEventListener("input", () => { renderDocs(); afterRender(); });
const afterRender = () => { if (cyr()) cyrWalk(true); window.AKS_SCENE.refresh(); };

const tt = (k, v) => (cyr() ? tr(t(k, v)) : t(k, v));
function renderAll() {
  renderPeople(); renderNext(); renderWx(); renderExplorer(); renderQuiz(); renderEvents();
  renderResultsTools(); renderResults(); renderHistory(); renderGallery(); renderDocs(); renderNews();
  window.AKS_GAME?.lang(tt); window.AKS_SCENE.names(); window.AKS3.relabel(); window.AKS3.bgText();
}

/* ---------- zaglavlje i meni ---------- */
const top = $("#top"), burger = $("#burger"), menu = $("#menu");
function closeMenu() { menu.classList.remove("open"); top.classList.remove("menu-on"); burger.setAttribute("aria-expanded", "false"); }
burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); top.classList.toggle("menu-on", o); burger.setAttribute("aria-expanded", o); });
addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
const onScroll = () => top.classList.toggle("scrolled", scrollY > innerHeight * .5);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const navObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) $$(".menu a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => navObs.observe(s));

/* ---------- start ---------- */
$("#year").textContent = new Date().getFullYear();
buildLangMenu();
const saved = store.get("aks-lang");
window.AKS3.partName = id => part(id, "F1A")[0];
{ const lock = on => window.AKS_SCENE.stop(on), dec = () => (lang === "en" ? "." : ","), o = { kod: c => { const v = kod(K.find(k => k.kod === c)); return cyr() ? tr(v) : v; }, t: (k, v) => tt(k, v), part, variant, lock, dec, un }; window.AKS3.setup({ ...o, fly: (k, i) => flyNow(k, i, () => lock(true)), warm: window.AKS3.warm }); window.AKS3.setupSim(o); }
window.AKS3.classStage($("#exCv"), openModel);
window.AKS_SCENE.init(tt);
window.AKS3.pozadine({ tr: s => (cyr() ? tr(s) : s) });
setLang(saved && LANGS.some(l => l.c === saved) ? saved : "sr", false);
langHint();
loadWx();
// kriva istorije zavisi od širine prozora i od učitanog fonta
let rsT, rsW = innerWidth; addEventListener("resize", () => { clearTimeout(rsT); rsT = setTimeout(() => { if (innerWidth !== rsW || matchMedia("(pointer: fine)").matches) { rsW = innerWidth; drawHistory(); window.AKS_SCENE.refresh(); } }, 180); });
document.fonts?.ready.then(() => { drawHistory(); window.AKS_SCENE.refresh(); });
}
