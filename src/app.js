// ---- indexes ----
const norm = it => typeof it === "string" ? {b: it} : it;
O.forEach(o => o.items = o.items.map(norm));
const OCC = Object.fromEntries(O.map(o => [o.id, o]));
const inOcc = {};      // blessing id -> occasion ids
O.forEach(o => o.items.forEach(it => (inOcc[it.b] ||= []).push(o.id)));
const where = {};      // word id -> blessing ids it appears in
Object.entries(B).forEach(([bid, b]) => b.lines.forEach(l => Array.isArray(l) && l[0].forEach(w => (where[w] ||= new Set()).add(bid))));
const home = bid => inOcc[bid][0];
const nameOf = (bid, occ) => (occ && OCC[occ].items.find(i => i.b === bid)?.name) || B[bid].name;

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const store = {get: k => {try {return localStorage.getItem(k)} catch (e) {return null}}, set: (k, v) => {try {localStorage.setItem(k, v)} catch (e) {}}};
const ICON = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>`;

// ---- dates ----
// Hanukkah starts at sundown on these days (25 Kislev 5787, 5788)
const HAN = [new Date(2026, 11, 4), new Date(2027, 11, 24)];
function hanukkahNight(d = new Date()) {
  const today = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  for (const s of HAN) { const n = Math.round((today - s) / 864e5) + 1; if (n >= 1 && n <= 8) return n; }
  return null;
}
function nowCards() {
  const d = new Date(), h = d.getHours() + d.getMinutes() / 60, dow = d.getDay(), hn = hanukkahNight(d), out = [];
  if (hn) out.push({go: "hanukkah", t: `Hanukkah, night ${hn}`, s: dow === 5 ? "It's Friday: light the Hanukkah candles first, then Shabbat candles." : dow === 6 ? "Light once Shabbat has ended." : `Tonight: ${hn} candle${hn > 1 ? "s" : ""} and the shamash.`});
  if (dow === 5 && h >= 10) out.push({go: "shabbat", t: "Shabbat starts tonight", s: "Candles, blessing the children, Kiddush, challah."});
  if (dow === 6 && h >= 15) out.push({go: "havdalah", t: "Havdalah tonight", s: "Once three stars are out: wine, spices, fire."});
  if (h >= 4.5 && h < 11) out.push({go: "daily-modeh-ani", t: "Good morning", s: "Modeh Ani, the first words of the day."});
  if (h >= 19.5 || h < 3) out.push({go: "daily-shema", t: "Bedtime", s: "The Shema, said lying down."});
  if (out.length < 3) out.push({go: "meals", t: "Eating something?", s: "Type the food in the search to find its blessing."});
  return out.slice(0, 3);
}

// ---- search ----
const strip = s => String(s).normalize("NFC").replace(/[֑-ׇ]/g, "").replace(/[־]/g, " ").toLowerCase().replace(/['’`]/g, "").replace(/ch|kh/g, "h").replace(/(.)\1/g, "$1");
const docs = Object.entries(B).map(([id, b]) => ({id,
  top: strip([b.name, b.tr, b.he, ...(inOcc[id] || []).map(o => nameOf(id, o))].join(" ")),
  mid: strip([b.tags, (inOcc[id] || []).map(o => OCC[o].name + " " + OCC[o].when).join(" ")].join(" ")),
  low: strip([b.when, b.lines.filter(Array.isArray).map(l => l[1] + " " + l[0].map(w => L[w].translit + " " + L[w].form).join(" ")).join(" ")].join(" "))}));
function search(q) {
  const terms = strip(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return {foods: [], hits: []};
  const foods = FOODS.filter(f => terms.every(t => strip(f.f).split(" ").some(w => w.startsWith(t)) || strip(f.f).startsWith(terms.join(" "))));
  const hits = docs.map(d => {
    let sc = 0;
    for (const t of terms) {
      const s = d.top.split(" ").some(w => w.startsWith(t)) ? 10 : d.top.includes(t) ? 6 : d.mid.includes(t) ? 4 : d.low.includes(t) ? 1 : 0;
      if (!s) return null; sc += s;
    }
    return {id: d.id, sc};
  }).filter(Boolean).sort((a, b) => b.sc - a.sc);
  return {foods: foods.slice(0, 6), hits: hits.slice(0, 12)};
}
const afterFor = f => f.b === "hamotzi" ? "After: Grace after meals" : f.s7 ? "After: Al hamichya / Al ha'etz (not in the app yet)" : "After: Borei n'fashot";
const foodHTML = f => `<a class="food" href="#meals-${f.b}"><b>${esc(f.f)}</b><span class="arrow">→</span><span class="bl">${esc(B[f.b].tr)}</span><span class="he heF" lang="he">${esc(B[f.b].he)}</span><small>${esc(B[f.b].name)}${f.note ? " · " + esc(f.note) : ""} · ${afterFor(f)}</small></a>`;

// ---- views ----
let lastQ = "", route = {occ: null, b: null}, night = hanukkahNight() || 1;
function render() {
  closePop();
  if (!route.occ) renderHome(); else renderOcc();
}

function renderHome() {
  document.title = "Hebrew Blessings";
  $("#app").innerHTML = `
  <header class="band"><div class="wrap">
    <h1>Hebrew blessings</h1>
    <p class="lede">Find the blessing for the moment you're in. Tap any Hebrew word to see what it means.</p>
    <div class="search">${ICON}<input id="q" type="search" autocomplete="off" enterkeyhint="go" aria-label="Search blessings" placeholder="A moment, a blessing or a food: Shabbat, apple, travel…"></div>
    <p class="kicker">Right now</p>
    <div class="now">${nowCards().map(c => `<button class="nowc" data-go="${c.go}"><b>${esc(c.t)}</b><span>${esc(c.s)}</span></button>`).join("")}</div>
  </div></header>
  <main class="band"><div class="wrap" id="results"></div></main>`;
  const q = $("#q");
  q.value = lastQ;
  drawResults();
  q.addEventListener("input", () => { lastQ = q.value; drawResults(); });
  q.addEventListener("keydown", e => { if (e.key === "Enter") { const a = $("#results a"); if (a) location.hash = a.getAttribute("href"); } });
  if (matchMedia("(hover:hover)").matches) q.focus({preventScroll: true});
}
function drawResults() {
  const q = $("#q").value.trim(), box = $("#results");
  if (!q) {
    box.innerHTML = `<div class="occs">${O.map(o => `
      <section class="occ"><div class="occ-h"><h2><a href="#${o.id}">${esc(o.name)}</a></h2><span class="he heS" lang="he">${esc(o.he)}</span></div>
      <p class="w2">${esc(o.when)}</p>
      <div class="chips">${o.items.map(it => `<a class="chip" href="#${o.id}-${it.b}">${esc(it.name || B[it.b].name)}</a>`).join("")}</div></section>`).join("")}</div>`;
    return;
  }
  const {foods, hits} = search(q);
  box.innerHTML = (foods.length ? `<p class="rh">Foods</p>${foods.map(foodHTML).join("")}<div style="height:18px"></div>` : "") +
    (hits.length ? `<p class="rh">Blessings</p><ul class="res">${hits.map(({id}) => { const b = B[id], o = home(id); return `<li><a class="ri" href="#${o}-${id}"><b>${esc(b.name)}</b><span class="he heR" lang="he">${esc(b.he)}</span><span class="sub">${esc(b.tr)} · ${esc(inOcc[id].map(x => OCC[x].name).join(", "))}<br>${esc(b.when)}</span></a></li>`; }).join("")}</ul>` : "") +
    (!foods.length && !hits.length ? `<p class="empty">Nothing for “${esc(q)}” yet. Try a moment (Friday night, travel, bedtime) or a food. If it's a food not listed, Shehakol is the catch-all.</p>` : "");
}

function renderOcc() {
  const o = OCC[route.occ], it = o.items.find(i => i.b === route.b) || o.items[0];
  route.b = it.b;
  const han = o.id === "hanukkah";
  document.title = `${nameOf(it.b, o.id)} · ${o.name} · Hebrew Blessings`;
  $("#app").innerHTML = `
  <header class="band"><div class="wrap ${han ? "top" : ""}">
    <div>
      <a class="back" href="#home">← All blessings</a>
      <h1>${esc(o.name)}</h1>
      <p class="lede">${o.lede}</p>
      ${han ? `<div class="nights" id="nights"></div><p class="how">Add candles from right to left; light the newest one first, with the shamash.</p>` : ""}
      ${o.id === "meals" ? `<div class="finder"><div class="search">${ICON}<input id="fq" type="search" autocomplete="off" aria-label="Find a food" placeholder="What are you eating? apple, pasta, coffee…"></div><div id="ff"></div></div>` : ""}
    </div>
    ${han ? `<svg class="menorah" id="menorah" viewBox="0 0 380 210" role="img" aria-label="Menorah"></svg>` : ""}
  </div></header>
  <nav><div class="tabs" id="tabs" role="tablist"></div></nav>
  <main class="band"><div class="wrap" id="main"></div></main>
  ${han ? STORY : ""}`;
  if (han) { drawNights(); drawMenorah(); }
  if (o.id === "meals") $("#fq").addEventListener("input", e => { const r = search(e.target.value).foods; $("#ff").innerHTML = e.target.value.trim() ? (r.length ? r.slice(0, 3).map(foodHTML).join("") : `<p class="how">Not on the list yet. When unsure, Shehakol covers any food.</p>`) : ""; });
  drawTabs(); drawPrayer();
  scrollTo({top: 0});
}
function drawTabs() {
  const o = OCC[route.occ];
  $("#tabs").innerHTML = o.items.map(it => `<button class="tab" role="tab" id="tab-${it.b}" data-tab="${it.b}" aria-selected="${it.b === route.b}">${esc(it.name || B[it.b].name)}${it.first ? "<small>night 1</small>" : ""}</button>`).join("");
  $("#tab-" + route.b)?.scrollIntoView({block: "nearest", inline: "center"});
}
function drawPrayer() {
  const o = OCC[route.occ], i = o.items.findIndex(x => x.b === route.b), it = o.items[i], p = B[it.b], prev = o.items[i - 1], next = o.items[i + 1];
  const showTr = store.get("tr") !== "0", showEn = store.get("en") !== "0";
  let li = 0;
  $("#main").innerHTML = `
    <div class="ph"><div><h2>${esc(it.name || p.name)}</h2><p class="when">${esc(it.when || p.when)}</p><p class="why">${esc(it.why || p.why)}</p></div><div class="he heT" lang="he">${esc(p.he)}</div></div>
    ${it.first && night !== 1 ? `<p class="skip">Night ${night}: skip this one. Shehecheyanu is said only on the first night.</p>` : ""}
    <div class="bar">
      <div class="player"><button class="play" id="play" aria-label="Play recording"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 2 L14 8 L4 14 Z" fill="currentColor"/></svg></button><div class="track"><i></i></div><span class="ptxt" id="ptxt">Recording coming soon</span></div>
      <div class="tog"><label><input type="checkbox" id="t-tr" ${showTr ? "checked" : ""}>Transliteration</label><label><input type="checkbox" id="t-en" ${showEn ? "checked" : ""}>English</label></div>
    </div>
    <ol class="lines ${showTr ? "" : "hide-tr"} ${showEn ? "" : "hide-en"}" id="lines">${p.lines.map(l => {
      if (!Array.isArray(l)) return `<li class="lh">${esc(l.h)}</li>`;
      const [ws, en] = l, n = li++;
      return `<li class="ln">
        <p class="il he" lang="he">${ws.map((id, wi) => `<button class="w" data-id="${id}" data-k="${n}-${wi}">${esc(L[id].form)}</button>`).join(" ")}</p>
        <p class="tr">${ws.map((id, wi) => `<span class="tw" tabindex="0" data-id="${id}" data-k="${n}-${wi}">${esc(L[id].translit)}</span>`).join(" ")}</p>
        <p class="en">${esc(en)}</p></li>`; }).join("")}</ol>
    ${p.more ? `<p class="more-v">${esc(p.more)}</p>` : ""}
    <div class="next">${prev ? `<button data-tab="${prev.b}">← ${esc(prev.name || B[prev.b].name)}</button>` : "<span></span>"}${next ? `<button data-tab="${next.b}">Next: ${esc(next.name || B[next.b].name)} →</button>` : ""}</div>`;
}

// ---- Hanukkah menorah ----
function drawNights() {
  const tn = hanukkahNight();
  $("#nights").innerHTML = `<span>${tn ? (night === tn ? `Tonight is night ${tn}` : `Night ${night}`) : "Pick a night"}</span>` +
    [...Array(8)].map((_, k) => `<button aria-pressed="${k + 1 === night}" data-n="${k + 1}" aria-label="Night ${k + 1}">${k + 1}</button>`).join("");
}
function drawMenorah() {
  const xs = [...Array(9)].map((_, i) => 30 + i * 40), cx = xs[4];
  let s = `<defs><radialGradient id="fl" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".55" stop-color="#ffc93c"/><stop offset="1" stop-color="#ff8a1e"/></radialGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#ffd35a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd35a" stop-opacity="0"/></radialGradient>
  <linearGradient id="silver" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f4f6fd"/><stop offset="1" stop-color="#aeb9dc"/></linearGradient></defs>`;
  for (let k = 1; k <= 4; k++) s += `<path d="M${cx - k * 40} 128 Q${cx - k * 40} ${128 + k * 13} ${cx} ${128 + k * 13} Q${cx + k * 40} ${128 + k * 13} ${cx + k * 40} 128" fill="none" stroke="url(#silver)" stroke-width="5"/>`;
  s += `<rect x="${cx - 5}" y="104" width="10" height="84" rx="3" fill="url(#silver)"/><path d="M${cx - 46} 202 Q${cx} 178 ${cx + 46} 202 Z" fill="url(#silver)"/><rect x="${cx - 54}" y="200" width="108" height="6" rx="3" fill="#aeb9dc"/>`;
  xs.forEach((x, i) => {
    const sh = i === 4, cupY = sh ? 98 : 122, slot = i < 4 ? i : i - 1, lit = sh || slot >= 8 - night;
    s += `<path d="M${x - 11} ${cupY} h22 l-4 9 h-14 Z" fill="url(#silver)"/>`;
    if (!lit) return;
    const top = cupY - 46;
    s += `<circle cx="${x}" cy="${top - 10}" r="22" fill="url(#glow)"/><rect x="${x - 6}" y="${top}" width="12" height="46" rx="2" fill="${sh ? "#ffffff" : (slot % 2 ? "#dfe7ff" : "#ffffff")}"/><rect x="${x + 2}" y="${top}" width="4" height="46" fill="#1d3fbf" opacity=".12"/>
      <line x1="${x}" y1="${top}" x2="${x}" y2="${top - 4}" stroke="#2a2a2a" stroke-width="1.5"/>
      <path class="flame" style="animation-delay:-${(i * 0.37) % 2}s" d="M${x} ${top - 26} C${x + 8} ${top - 14} ${x + 7} ${top - 4} ${x} ${top - 3} C${x - 7} ${top - 4} ${x - 8} ${top - 14} ${x} ${top - 26} Z" fill="url(#fl)"/>`;
  });
  $("#menorah").innerHTML = s;
  $("#menorah").setAttribute("aria-label", `Menorah for night ${night}: ${night} candle${night > 1 ? "s" : ""} and the shamash`);
}
const STORY = `<section class="band story" id="story-sec" aria-labelledby="story-h"><div class="wrap">
  <h2 id="story-h">The Hanukkah story</h2>
  <p class="sub">A small revolt against an empire that had banned Judaism, and the Temple taken back. Hanukkah means "dedication".</p>
  <ol class="tl">
    <li><span class="yr">167 BCE</span><div><h3>Judaism is banned</h3><p>Judea belongs to the Seleucids, a Greek kingdom ruled from Syria. King Antiochus IV outlaws Shabbat, circumcision and Torah study, and turns the Temple in Jerusalem over to Zeus. Some Jews who had taken up Greek ways back him; others refuse.</p></div></li>
    <li><span class="yr">167 BCE</span><div><h3>An old priest says no</h3><p>In the village of Modi'in, the priest Mattathias (Matityahu) is ordered to sacrifice to the Greek gods. He refuses, kills the king's officer and a Jew who steps up to do it, and flees to the hills with his five sons.</p></div></li>
    <li><span class="yr">166–164 BCE</span><div><h3>Judah the Maccabee</h3><p>His son Judah leads a guerrilla war against a far bigger army. "Maccabee" probably means "the hammer".</p></div></li>
    <li><span class="yr">164 BCE</span><div><h3>The Temple is rededicated</h3><p>They retake Jerusalem, clean the Temple, build a new altar and dedicate it on 25 Kislev, with eight days of celebration. That's the חֲנֻכַּת הַמִּזְבֵּחַ, "dedication of the altar", in Ma'oz Tzur.</p></div></li>
    <li><span class="yr">Later</span><div><h3>The oil</h3><p>The Talmud, written centuries later, tells of one day's pure oil that burned for eight. It's why we light for eight nights, adding one candle each night.</p></div></li>
    <li><span class="yr">To 63 BCE</span><div><h3>The Hasmoneans</h3><p>The Maccabee family rules Judea as kings for about a century, until Rome takes over.</p></div></li>
  </ol></div></section>`;

// ---- word popover: layer 1 = word, how to say it, what it means here; "More" = how it's built, root, where else ----
const pop = $("#pop");
let deep = store.get("deep") === "1", anchor = null;
function openPop(id, el) {
  const w = L[id], g = w.short_gloss || {};
  const also = [...(where[id] || [])].filter(b => b !== route.b).slice(0, 8);
  pop.innerHTML = `<button class="x" aria-label="Close">×</button>
    <p class="pf he" lang="he">${esc(w.form)}</p><p class="pt">${esc(w.translit)}</p>
    <p class="pg">${esc(w.form_translation)}</p>${g.disambiguator ? `<p class="pd">${esc(g.disambiguator)}</p>` : ""}
    <button class="deeper">More about this word</button>
    <div class="dd">
      ${w.parts ? `<div class="row"><b>How it's built</b><div class="parts">${w.parts.map(([h, e]) => `<span><span class="he" lang="he">${esc(h)}</span>${esc(e)}</span>`).join("")}</div></div>` : ""}
      ${w.term && w.term !== w.form ? `<div class="row"><b>Dictionary form</b><span class="he" lang="he" style="font-size:20px">${esc(w.term)}</span></div>` : ""}
      ${w.root ? `<div class="row"><b>Root</b><span class="he" lang="he" dir="rtl" style="font-size:20px">${esc(w.root[0])}</span> · ${esc(w.root[1])}</div>` : ""}
      ${w.note ? `<div class="row">${esc(w.note)}</div>` : ""}
      ${also.length ? `<div class="row also"><b>Also in</b>${also.map(b => { const o = inOcc[b].includes(route.occ) ? route.occ : home(b); return `<a data-go="${o}-${b}" tabindex="0">${esc(nameOf(b, o))}</a>`; }).join("")}</div>` : ""}
    </div>`;
  pop.classList.toggle("deep", deep);
  document.querySelectorAll(".on").forEach(e => e.classList.remove("on"));
  document.querySelectorAll(`[data-k="${el.dataset.k}"]`).forEach(e => e.classList.add("on"));
  anchor = el; place(); pop.classList.add("open");
  pop.querySelector(".x").focus({preventScroll: true});
}
function place() {
  if (!anchor) return;
  const sheet = innerWidth < 600;
  pop.classList.toggle("sheet", sheet);
  if (sheet) return;
  const r = anchor.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
  const left = Math.min(Math.max(r.left + r.width / 2 - pw / 2, 12), innerWidth - pw - 12);
  const below = r.bottom + 10 + ph < innerHeight || r.top < ph + 20;
  pop.style.left = left + scrollX + "px";
  pop.style.top = (below ? r.bottom + 10 : r.top - ph - 10) + scrollY + "px";
}
function closePop() {
  if (!anchor) return;
  pop.classList.remove("open");
  document.querySelectorAll(".on").forEach(e => e.classList.remove("on"));
  const a = anchor; anchor = null;
  if (document.body.contains(a)) a.focus({preventScroll: true});
}

// ---- routing: #home , #occasion , #occasion-blessing (occasion ids have no hyphen) ----
const LEGACY = {candles: "h-candles", miracles: "h-miracles", shehecheyanu: "shehecheyanu", hanerot: "h-hanerot", "maoz-tzur": "h-maoz"};
function parse() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (LEGACY[h]) return {occ: "hanukkah", b: LEGACY[h]};
  const i = h.indexOf("-"), occ = i < 0 ? h : h.slice(0, i), b = i < 0 ? null : h.slice(i + 1);
  return OCC[occ] ? {occ, b: b || null} : {occ: null, b: null};
}
function setTab(b) {
  route.b = b; closePop(); drawTabs(); drawPrayer();
  document.title = `${nameOf(b, route.occ)} · ${OCC[route.occ].name} · Hebrew Blessings`;
  history.replaceState(null, "", `#${route.occ}-${b}`);
}
addEventListener("hashchange", () => {
  const r = parse();
  if (r.occ && r.occ === route.occ && r.b) { setTab(r.b); scrollTo({top: $("nav").offsetTop, behavior: "smooth"}); return; }
  route = r; render();
});

document.addEventListener("click", e => {
  const t = e.target;
  const n = t.closest("[data-n]");
  if (n) { night = +n.dataset.n; drawNights(); drawMenorah(); drawPrayer(); return; }
  const word = t.closest(".w,.tw");
  if (word) { e.stopPropagation(); anchor === word ? closePop() : openPop(word.dataset.id, word); return; }
  const tab = t.closest("[data-tab]");
  if (tab) { setTab(tab.dataset.tab); if (!tab.classList.contains("tab")) scrollTo({top: $("nav").offsetTop, behavior: "smooth"}); return; }
  const go = t.closest("[data-go]");
  if (go) { location.hash = "#" + go.dataset.go; return; }
  if (t.closest("[data-story]")) { e.preventDefault(); $("#story-sec").scrollIntoView({behavior: "smooth"}); return; }
  if (t.closest(".deeper")) { deep = true; store.set("deep", "1"); pop.classList.add("deep"); place(); return; }
  if (t.closest(".x")) { closePop(); return; }
  if (t.closest("#play")) { $("#ptxt").textContent = "No recording yet: coming in a later version"; return; }
  if (!t.closest("#pop")) closePop();
});
document.addEventListener("change", e => {
  if (e.target.id === "t-tr") { store.set("tr", e.target.checked ? "1" : "0"); $("#lines").classList.toggle("hide-tr", !e.target.checked); }
  if (e.target.id === "t-en") { store.set("en", e.target.checked ? "1" : "0"); $("#lines").classList.toggle("hide-en", !e.target.checked); }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closePop();
  if (e.key === "Enter" && e.target.matches(".tw,.also a")) e.target.click();
  if (e.key === "/" && !route.occ && document.activeElement?.id !== "q") { e.preventDefault(); $("#q")?.focus(); }
  if (e.target.matches(".tab") && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
    const its = OCC[route.occ].items, i = its.findIndex(x => x.b === route.b) + (e.key === "ArrowRight" ? 1 : -1);
    if (its[i]) { setTab(its[i].b); $("#tab-" + its[i].b).focus(); }
  }
});
const hv = (e, on) => { const k = e.target.closest?.("[data-k]"); if (k) document.querySelectorAll(`[data-k="${k.dataset.k}"]`).forEach(x => x.classList.toggle("hv", on)); };
document.addEventListener("mouseover", e => hv(e, true));
document.addEventListener("mouseout", e => hv(e, false));
addEventListener("resize", place);

route = parse(); render();
