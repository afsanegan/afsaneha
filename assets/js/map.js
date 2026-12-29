// Interactive Iran Map — Cartographic Editorial SVG
// Projection: Web Mercator (EPSG:3857)

const W = 900, H = 740;
const N = 40.3, S = 24.0, WLON = 43.4, ELON = 63.9;

function mercY(lat) {
  const rad = (lat * Math.PI) / 180;
  return Math.log(Math.tan(Math.PI / 4 + rad / 2));
}

const MIN_X = (WLON * Math.PI) / 180;
const MAX_X = (ELON * Math.PI) / 180;
const MIN_Y = mercY(S);
const MAX_Y = mercY(N);

const SPAN_X = MAX_X - MIN_X;
const SPAN_Y = MAX_Y - MIN_Y;
const PAD = 28;
const SCALE = Math.min((W - PAD * 2) / SPAN_X, (H - PAD * 2) / SPAN_Y);
const OFF_X = (W - SPAN_X * SCALE) / 2;
const OFF_Y = (H - SPAN_Y * SCALE) / 2;

export function project(lat, lon) {
  const x = OFF_X + ((lon * Math.PI) / 180 - MIN_X) * SCALE;
  const y = OFF_Y + (MAX_Y - mercY(lat)) * SCALE;
  return [x, y];
}

// Caspian Sea polygon tucked under Iran's northern coastline
const CASPIAN_POLY = [
  [48.9, 41.0], [49.35, 40.1], [49.3, 39.2], [48.85, 38.35],
  [49.25, 37.35], [50.7, 36.6], [52.6, 36.45], [54.1, 36.7],
  [54.0, 37.55], [53.75, 38.6], [53.35, 39.7], [53.6, 41.0]
];

// Persian Gulf, Strait of Hormuz & Gulf of Oman polygon (smooth southern margin)
const SOUTHERN_SEAS_POLY = [
  [47.9, 30.2], [47.85, 29.4], [48.25, 28.6], [48.9, 27.6],
  [49.7, 26.6], [50.3, 25.8], [50.9, 25.1], [51.6, 24.6],
  [52.6, 24.25], [53.8, 24.2], [55.0, 24.6], [55.9, 25.25],
  [56.45, 25.0], [57.2, 24.2], [58.4, 23.6], [60.2, 23.4],
  [64.5, 23.4], [64.5, 25.4],
  // Tucked slightly inland under Iran's southern GeoJSON border
  [61.5, 25.9], [58.5, 26.0], [57.2, 27.1], [56.4, 27.5],
  [54.6, 27.1], [52.6, 27.7], [51.2, 29.0], [49.8, 30.25]
];

// Strategic Iranian islands (Qeshm is rendered directly from GeoJSON)
// hitR tuned so adjacent islands (Greater/Lesser Tunb, Hormuz/Larak) never shadow each other
const ISLANDS = [
  { fa: "جزیره کیش", en: "Kish Island", provFa: "هرمزگان", provEn: "Hormozgan", lat: 26.53, lon: 53.98, rx: 3.4, ry: 2.1, rot: -15, hitR: 6 },
  { fa: "جزیره ابوموسی", en: "Abu Musa Island", provFa: "هرمزگان", provEn: "Hormozgan", lat: 25.87, lon: 55.03, rx: 2.6, ry: 2.2, rot: 0, hitR: 5.5 },
  { fa: "تنب بزرگ", en: "Greater Tunb", provFa: "هرمزگان", provEn: "Hormozgan", lat: 26.26, lon: 55.30, rx: 2.3, ry: 1.9, rot: 0, hitR: 3.4 },
  { fa: "تنب کوچک", en: "Lesser Tunb", provFa: "هرمزگان", provEn: "Hormozgan", lat: 26.24, lon: 55.14, rx: 1.8, ry: 1.6, rot: 0, hitR: 3.0 },
  { fa: "جزیره هرمز", en: "Hormuz Island", provFa: "هرمزگان", provEn: "Hormozgan", lat: 27.06, lon: 56.46, rx: 2.5, ry: 2.3, rot: 0, hitR: 4.2 },
  { fa: "جزیره لارک", en: "Larak Island", provFa: "هرمزگان", provEn: "Hormozgan", lat: 26.86, lon: 56.35, rx: 2.4, ry: 1.9, rot: 25, hitR: 4.2 },
  { fa: "جزیره هنگام", en: "Hengam Island", provFa: "هرمزگان", provEn: "Hormozgan", lat: 26.64, lon: 55.89, rx: 2.2, ry: 1.8, rot: 15, hitR: 5.5 },
  { fa: "جزیره لاوان", en: "Lavan Island", provFa: "هرمزگان", provEn: "Hormozgan", lat: 26.80, lon: 53.35, rx: 3.4, ry: 1.6, rot: -12, hitR: 6 },
  { fa: "جزیره سیری", en: "Siri Island", provFa: "هرمزگان", provEn: "Hormozgan", lat: 25.91, lon: 54.54, rx: 2.1, ry: 1.9, rot: 0, hitR: 5.5 },
  { fa: "جزیره خارک", en: "Kharg Island", provFa: "بوشهر", provEn: "Bushehr", lat: 29.24, lon: 50.32, rx: 2.2, ry: 2.9, rot: 15, hitR: 6 },
  { fa: "جزیره آشوراده", en: "Ashuradeh Island", provFa: "گلستان", provEn: "Golestan", lat: 36.92, lon: 53.95, rx: 2.6, ry: 1.5, rot: -10, hitR: 5.5 }
];

const OUTLINE = [
  [44.1,39.4],[45.5,39.0],[46.5,38.9],[47.9,39.7],[48.6,38.4],[48.9,37.7],
  [50.2,37.4],[51.6,36.9],[53.9,36.9],[54.2,37.1],[56.4,37.3],[57.8,37.6],
  [59.4,37.9],[60.4,37.5],[61.2,36.6],[61.1,35.6],[60.7,34.3],[60.5,33.5],
  [60.9,31.4],[61.8,31.4],[61.7,29.9],[62.8,27.3],[61.7,25.7],[59.0,25.4],
  [57.3,25.6],[56.4,26.6],[55.0,26.7],[53.0,26.8],[51.5,27.8],[50.0,29.0],
  [48.9,30.0],[48.5,30.4],[48.0,30.5],[47.7,31.0],[47.4,32.5],[46.1,33.0],
  [45.4,33.9],[46.1,35.0],[45.4,36.0],[44.8,37.1],[44.1,38.1],[44.2,39.0],[44.1,39.4]
];

const SVGNS = "http://www.w3.org/2000/svg";
function el(name, attrs = {}) {
  const n = document.createElementNS(SVGNS, name);
  for (const k in attrs) if (attrs[k] !== "") n.setAttribute(k, attrs[k]);
  return n;
}

function ringToPath(ring) {
  return ring
    .map((p, i) => {
      const [x, y] = project(p[1], p[0]);
      return (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    })
    .join(" ") + " Z";
}

function geoToPath(geom) {
  if (!geom) return "";
  if (geom.type === "Polygon") return geom.coordinates.map(ringToPath).join(" ");
  if (geom.type === "MultiPolygon") {
    return geom.coordinates.map(poly => poly.map(ringToPath).join(" ")).join(" ");
  }
  return "";
}

function normName(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/province|ostan|استان/g, "")
    .replace(/[^a-z0-9\u0600-\u06ff]/g, "");
}

// Module-level cache prevents redundant fetches/GeoJSON parsing on language toggle
let dataPromise = null;
let renderToken = 0;

function loadMapData() {
  if (dataPromise) return dataPromise;
  dataPromise = Promise.all([
    fetch("assets/data/provinces.json", { cache: "no-store" }).then(r => (r.ok ? r.json() : [])).catch(() => []),
    fetch("assets/data/legends.json", { cache: "no-store" }).then(r => (r.ok ? r.json() : [])).catch(() => []),
    fetch("assets/data/iran-provinces.geojson").then(r => (r.ok ? r.json() : null)).catch(() => null)
  ]).then(([provinces, legends, geo]) => ({ provinces, legends, geo }));
  return dataPromise;
}

export async function buildMap(opts) {
  const host = document.getElementById("iranMap");
  if (!host) return;
  const lang = (opts && opts.lang) || "fa";
  const token = ++renderToken;

  const { provinces, legends, geo } = await loadMapData();
  if (token !== renderToken) return; // superseded by newer call

  const counts = {};
  legends.forEach(l => {
    if (l.province) counts[l.province] = (counts[l.province] || 0) + 1;
  });

  const provByNorm = new Map();
  provinces.forEach(p => {
    provByNorm.set(normName(p.en), p);
    provByNorm.set(normName(p.fa), p);
    provByNorm.set(normName(p.key), p);
  });

  const svg = el("svg", {
    viewBox: `0 0 ${W} ${H}`,
    class: "iran-svg",
    role: "group",
    "aria-label": lang === "en" ? "Interactive Map of Iran" : "نقشه‌ی تعاملی ایران"
  });

  // Floating tooltip built with safe DOM nodes (no innerHTML)
  const wrap = host.parentElement;
  let tip = wrap.querySelector(".map-tooltip");
  if (!tip) {
    tip = document.createElement("div");
    tip.className = "map-tooltip";
    tip.setAttribute("role", "tooltip");
    tip.appendChild(document.createElement("strong"));
    tip.appendChild(document.createElement("span"));
    wrap.appendChild(tip);
  }
  const tipTitle = tip.querySelector("strong");
  const tipSub = tip.querySelector("span");

  const positionTip = (clientX, clientY, title, sub) => {
    tipTitle.textContent = title;
    tipSub.textContent = sub || "";
    tipSub.style.display = sub ? "" : "none";
    tip.classList.add("show");
    const rect = wrap.getBoundingClientRect();
    const halfW = Math.max(tip.offsetWidth / 2 + 8, 60);
    const x = Math.min(Math.max(clientX - rect.left, halfW), Math.max(halfW, rect.width - halfW));
    const y = Math.max(clientY - rect.top - 14, tip.offsetHeight + 8);
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  };
  const showTip = (e, title, sub) => {
    if (e.pointerType === "touch") return;
    positionTip(e.clientX, e.clientY, title, sub);
  };
  const showTipForEl = (node, title, sub) => {
    const r = node.getBoundingClientRect();
    positionTip(r.left + r.width / 2, r.top + r.height / 2, title, sub);
  };
  const hideTip = () => tip.classList.remove("show");

  const formatSub = c =>
    c
      ? (lang === "en" ? `${c} legend${c > 1 ? "s" : ""}` : `${c} افسانه`)
      : (lang === "en" ? "No legends yet" : "هنوز افسانه‌ای ثبت نشده");

  // Layers: Water -> Land -> Islands -> Pins -> Water Labels
  const gWater = el("g", { class: "map-layer water" });
  const gLand = el("g", { class: "map-layer land" });
  const gIslands = el("g", { class: "map-layer islands" });
  const gPins = el("g", { class: "map-layer pins" });
  const gLabels = el("g", { class: "map-layer labels" });

  // 1. Water Polygons
  gWater.appendChild(el("path", { d: ringToPath(CASPIAN_POLY), class: "sea-poly" }));
  gWater.appendChild(el("path", { d: ringToPath(SOUTHERN_SEAS_POLY), class: "sea-poly" }));

  const hasGeo = Boolean(geo && Array.isArray(geo.features) && geo.features.length);

  // 2. Opaque 31-Province Polygons (or static outline fallback if offline/missing)
  if (hasGeo) {
    geo.features.forEach(f => {
      const d = geoToPath(f.geometry);
      if (!d) return;
      const rawEn = f.properties?.shapeName || f.properties?.["name:en"] || f.properties?.name || f.properties?.NAME_1 || "";
      const rawFa = f.properties?.["name:fa"] || "";
      const p = provByNorm.get(normName(rawFa)) || provByNorm.get(normName(rawEn));
      const fa = p ? p.fa : (rawFa || rawEn);
      const label = p ? (lang === "en" ? p.en : p.fa) : (lang === "en" ? rawEn : (rawFa || rawEn));
      const c = p ? (counts[p.fa] || 0) : 0;
      const sub = formatSub(c);

      const path = el("path", {
        d,
        class: "prov-shape" + (c ? " has" : ""),
        tabindex: "0",
        role: "button",
        "data-province": fa,
        "aria-label": `${label}${c ? ` (${c})` : ""}`
      });

      path.addEventListener("pointermove", e => showTip(e, label, sub));
      path.addEventListener("pointerleave", hideTip);
      path.addEventListener("focus", () => showTipForEl(path, label, sub));
      path.addEventListener("blur", hideTip);
      path.addEventListener("click", () => { hideTip(); selectProvince(fa); });
      path.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          hideTip();
          selectProvince(fa);
        }
      });
      gLand.appendChild(path);
    });
  } else {
    gLand.appendChild(el("path", { d: ringToPath(OUTLINE), class: "map-land" }));
  }

  // 3. Islands inside the blue water polygons
  ISLANDS.forEach(isl => {
    const [x, y] = project(isl.lat, isl.lon);
    const c = counts[isl.provFa] || 0;
    const title = lang === "en" ? isl.en : isl.fa;
    const provLabel = lang === "en" ? isl.provEn : isl.provFa;

    const g = el("g", {
      class: "island-node" + (c ? " has" : ""),
      tabindex: "0",
      role: "button",
      "data-province": isl.provFa,
      "aria-label": `${title} — ${provLabel}`
    });

    g.appendChild(el("circle", { cx: x, cy: y, r: isl.hitR || 5.5, fill: "transparent" }));
    g.appendChild(el("ellipse", {
      cx: x,
      cy: y,
      rx: isl.rx,
      ry: isl.ry,
      transform: isl.rot ? `rotate(${isl.rot} ${x} ${y})` : "",
      class: "island-shape"
    }));

    g.addEventListener("pointermove", e => showTip(e, title, provLabel));
    g.addEventListener("pointerleave", hideTip);
    g.addEventListener("focus", () => showTipForEl(g, title, provLabel));
    g.addEventListener("blur", hideTip);
    g.addEventListener("click", () => { hideTip(); selectProvince(isl.provFa); });
    g.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        hideTip();
        selectProvince(isl.provFa);
      }
    });
    gIslands.appendChild(g);
  });

  // 4. Province Pins (decorative when GeoJSON is loaded; interactive fallback if offline)
  provinces.forEach(p => {
    const c = counts[p.fa] || 0;
    if (hasGeo && !c) return;
    const [x, y] = project(p.lat, p.lon);
    const label = lang === "en" ? p.en : p.fa;
    const sub = formatSub(c);

    if (hasGeo) {
      const g = el("g", { class: "prov has", "data-province": p.fa, style: "pointer-events:none" });
      g.appendChild(el("circle", { cx: x, cy: y, r: 8.5, class: "prov-pulse" }));
      g.appendChild(el("circle", { cx: x, cy: y, r: 3.8, class: "prov-dot" }));
      gPins.appendChild(g);
    } else {
      const g = el("g", {
        class: "prov prov-fallback" + (c ? " has" : ""),
        tabindex: "0",
        role: "button",
        "data-province": p.fa,
        "aria-label": `${label}${c ? ` (${c})` : ""}`
      });
      g.appendChild(el("circle", { cx: x, cy: y, r: 10, fill: "transparent" }));
      if (c) g.appendChild(el("circle", { cx: x, cy: y, r: 8.5, class: "prov-pulse" }));
      g.appendChild(el("circle", { cx: x, cy: y, r: c ? 5.2 : 3.6, class: "prov-dot" }));
      g.addEventListener("pointermove", e => showTip(e, label, sub));
      g.addEventListener("pointerleave", hideTip);
      g.addEventListener("focus", () => showTipForEl(g, label, sub));
      g.addEventListener("blur", hideTip);
      g.addEventListener("click", () => { hideTip(); selectProvince(p.fa); });
      g.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          hideTip();
          selectProvince(p.fa);
        }
      });
      gPins.appendChild(g);
    }
  });

  // 5. Water Labels
  const waterTexts = [
    { lat: 38.45, lon: 51.4, fa: "دریای خزر", en: "CASPIAN SEA" },
    { lat: 26.85, lon: 51.6, fa: "خلیج فارس", en: "PERSIAN GULF" },
    { lat: 24.65, lon: 59.2, fa: "دریای عمان", en: "GULF OF OMAN" }
  ];
  waterTexts.forEach(w => {
    const [x, y] = project(w.lat, w.lon);
    const t = el("text", { x, y, class: "water-label", "text-anchor": "middle" });
    t.textContent = lang === "en" ? w.en : w.fa;
    gLabels.appendChild(t);
  });

  svg.appendChild(gWater);
  svg.appendChild(gLand);
  svg.appendChild(gIslands);
  svg.appendChild(gPins);
  svg.appendChild(gLabels);
  host.innerHTML = "";
  host.appendChild(svg);

  // Sync active highlight with current #filterProvince value
  const syncActive = activeFa => {
    document
      .querySelectorAll("#iranMap .prov, #iranMap .prov-shape, #iranMap .island-node")
      .forEach(n => n.classList.toggle("active", Boolean(activeFa) && n.getAttribute("data-province") === activeFa));
  };

  const selInit = document.getElementById("filterProvince");
  if (selInit && selInit.value) syncActive(selInit.value);

  function selectProvince(fa) {
    const sel = document.getElementById("filterProvince");
    let nextVal = fa;
    if (sel) {
      if (sel.value === fa) {
        // Clicking the active province again clears the filter
        nextVal = "";
      } else if (!Array.from(sel.options).some(o => o.value === fa)) {
        const opt = document.createElement("option");
        opt.value = fa;
        opt.textContent = fa;
        sel.appendChild(opt);
      }
      sel.value = nextVal;
      sel.dispatchEvent(new Event("input", { bubbles: true }));
    }
    syncActive(nextVal);
    if (nextVal) {
      const b = document.getElementById("browse");
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (b) b.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  }
}
