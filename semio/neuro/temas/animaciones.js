/* Animaciones de Neurología (ganglios basales, arco reflejo, Monro-Kellie) · @medicinaconfeli
   Uso: <div class="anim" data-anim="ganglios|arco|monro"></div> y NEUROANIM.mount(contenedor). */
(function(){
"use strict";
const css=`
.anim{--sheet:#fff;--paper:#f4f6fa;--ink:#232d49;--ink-2:#5d6680;--ink-3:#6e7788;--line:#e3e7ef;--line-2:#c9d0dc;--accent:#2a5ca8;--accent-soft:#e8eef8;--rojo:#d01c24;--exc:#1f7a4d;--inh:#d01c24;--da:#b2560d;--clave:#b2560d;
 border:1.8px solid var(--rule,#ece6d6);border-radius:18px;background:#fff;padding:16px;display:flex;flex-direction:column;gap:12px;margin:14px 0}
.anim h5{margin:0;font:700 19px/1.25 Fraunces,serif;color:var(--ink)}
.anim .sub{margin:-6px 0 0;font-size:14px;color:var(--ink-2)}
.anim .meta{font-size:13.5px;color:var(--ink-2)}
.anim .ctl{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.anim .chip{border:1.5px solid var(--line);background:#fff;border-radius:999px;padding:8px 14px;font:600 14px Prompt,sans-serif;color:var(--ink);cursor:pointer;min-height:40px}
.anim .chip:hover{border-color:var(--ink)}
.anim .chip[aria-pressed="true"]{background:var(--ink);color:#fff;border-color:var(--ink)}
.anim .btn{border:0;background:var(--rojo);color:#fff;border-radius:12px;padding:10px 16px;font:700 14px Prompt,sans-serif;cursor:pointer;min-height:40px}
.anim svg.dia{width:100%;height:auto;display:block}
.anim .svgw{overflow-x:auto}
.anim .svgw svg{min-width:520px}
.anim .out{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;background:var(--paper);font-size:14.5px}
.anim .out b{font:700 17px Fraunces,serif}
.anim .meter{position:relative;height:10px;border-radius:99px;background:linear-gradient(90deg,var(--inh),var(--exc) 50%,var(--da));opacity:.85;grid-column:1/-1}
.anim .meter i{position:absolute;top:50%;width:16px;height:16px;border-radius:50%;background:#fff;border:3px solid var(--ink);transform:translate(-50%,-50%);transition:left .6s cubic-bezier(.3,1.4,.5,1)}
.anim .meter-l{display:flex;justify-content:space-between;font:600 11px/1 Prompt,sans-serif;color:var(--ink-3);grid-column:1/-1;letter-spacing:.06em;text-transform:uppercase}
.anim .legend{display:flex;flex-wrap:wrap;gap:14px;font-size:13px;color:var(--ink-2)}
.anim .legend span{display:inline-flex;align-items:center;gap:6px}
.anim .legend i{width:18px;height:3px;border-radius:2px;display:inline-block}
.anim .node rect{fill:#fff;stroke:var(--line-2);stroke-width:1.5}
.anim .node text{fill:var(--ink);font:700 13px Prompt,sans-serif;text-anchor:middle;dominant-baseline:middle}
.anim .node .s{font:400 10.5px Prompt,sans-serif;fill:var(--ink-3)}
.anim .node{transition:opacity .5s}
.anim .edge{fill:none;stroke-linecap:round;transition:stroke-width .6s,opacity .5s}
.anim .edge.exc{stroke:var(--exc)} .anim .edge.inh{stroke:var(--inh)} .anim .edge.da{stroke:var(--da)}
.anim .flow{stroke-dasharray:4 12;animation:naflow 1.1s linear infinite}
.anim .mk-exc{fill:var(--exc)} .anim .mk-inh{fill:var(--inh)} .anim .mk-da{fill:var(--da)} .anim .mk-dot{fill:var(--accent)}
.anim .dim{opacity:.15}
.anim .lbl-t{fill:var(--ink-2);font:500 11px Prompt,sans-serif}
.anim .bar3{display:flex;height:44px;border-radius:12px;overflow:hidden;border:2px solid var(--ink-2);transition:border-color .3s}
.anim .bar3.burst{border-color:var(--inh);animation:nashake .4s}
.anim .bar3 div{display:grid;place-items:center;font:700 12px Prompt,sans-serif;color:#fff;transition:flex-basis .4s ease;overflow:hidden;white-space:nowrap;min-width:0}
.anim .range{width:100%;accent-color:var(--rojo)}
.anim .kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}
.anim .kv div{background:var(--paper);border-radius:12px;padding:10px 12px}
.anim .kv small{display:block;font:600 11px/1.2 Prompt,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3)}
.anim .kv b{font:700 22px/1.2 Fraunces,serif;font-variant-numeric:tabular-nums}
.anim .state-ok{color:var(--exc)} .anim .state-warn{color:var(--clave)} .anim .state-bad{color:var(--inh)}
@keyframes naflow{to{stroke-dashoffset:-16}}
@keyframes nashake{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
@media (prefers-reduced-motion:reduce){.anim *{animation:none!important;transition:none!important}}
`;
const st=document.createElement("style");st.textContent=css;document.head.append(st);
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) el.append(k.nodeType ? k : document.createTextNode(k));
  return el;
}
const uid = () => Math.random().toString(36).slice(2, 10);
const ANIMS = { ganglios: "Circuito de los ganglios basales", arco: "Arco reflejo miotático", monro: "Monro-Kellie y PPC" };
const NS = "http://www.w3.org/2000/svg";
function s(tag, attrs, ...kids) { const el = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, v); for (const k of kids) el.append(k.nodeType ? k : document.createTextNode(k)); return el; }
function markers(svg, pre) {
  const d = s("defs");
  d.append(s("marker", { id: pre + "exc", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, s("path", { d: "M0 0 10 5 0 10z", class: "mk-exc" })));
  d.append(s("marker", { id: pre + "da", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, s("path", { d: "M0 0 10 5 0 10z", class: "mk-da" })));
  d.append(s("marker", { id: pre + "inh", viewBox: "0 0 10 10", refX: 5, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto" }, s("rect", { x: 3, y: 0, width: 4, height: 10, class: "mk-inh" })));
  svg.append(d);
}

function animGanglios() {
  const pre = "g" + uid();
  const svg = s("svg", { class: "dia", viewBox: "0 0 640 400", role: "img", "aria-label": "Circuito corteza, estriado, globo pálido, núcleo subtalámico, tálamo" });
  markers(svg, pre);
  const N = { cx: [220, 20, 200, 40, "Corteza motora", "glutamato"], d1: [110, 110, 140, 40, "Estriado D1", "vía directa"], d2: [390, 110, 140, 40, "Estriado D2", "vía indirecta"],
    snc: [270, 178, 100, 40, "SNc", "dopamina"], gpe: [390, 200, 140, 40, "GPe", "GABA"], nst: [390, 290, 140, 40, "NST (Luys)", "glutamato"],
    gpi: [110, 250, 140, 40, "GPi / SNr", "GABA · salida"], tal: [110, 340, 140, 40, "Tálamo VA/VL", "glutamato"] };
  const E = {
    cx_d1: ["M260 60 L205 108", "exc", "dir"], cx_d2: ["M380 60 L435 108", "exc", "ind"],
    snc_d1: ["M285 180 L238 152", "da", "dir"], snc_d2: ["M355 180 L402 152", "inh", "ind", true],
    d1_gpi: ["M180 150 L180 246", "inh", "dir"], d2_gpe: ["M460 150 L460 196", "inh", "ind"], gpe_nst: ["M460 240 L460 286", "inh", "ind"],
    nst_gpi: ["M390 310 C 330 310, 300 272, 254 270", "exc", "ind"], gpi_tal: ["M180 290 L180 336", "inh", "out"],
    tal_cx: ["M110 360 C 30 360, 20 40, 216 40", "exc", "out"]
  };
  const edges = {}, nodes = {};
  const ge = s("g"), gn = s("g");
  for (const [k, [d, t, via, daInh]] of Object.entries(E)) {
    const p = s("path", { d, class: `edge ${daInh ? "da" : t} flow`, "stroke-width": 3, "marker-end": `url(#${pre}${t})`, "data-via": via });
    edges[k] = p; ge.append(p);
  }
  for (const [k, [x, y, w, hh, t, sub]] of Object.entries(N)) {
    const g = s("g", { class: "node" }, s("rect", { x, y, width: w, height: hh, rx: 9 }), s("text", { x: x + w / 2, y: y + 15 }, t), s("text", { x: x + w / 2, y: y + 30, class: "s" }, sub));
    nodes[k] = g; gn.append(g);
  }
  svg.append(ge, gn, s("text", { x: 300, y: 165, class: "lbl-t" }, "+D1"), s("text", { x: 316, y: 236, class: "lbl-t" }, ""), s("text", { x: 368, y: 165, class: "lbl-t" }, "−D2"));
  const MODOS = {
    normal: { t: "Normal", w: {}, off: [], msg: "Equilibrio: la vía directa facilita el movimiento elegido y la indirecta frena los parásitos.", pos: 50 },
    parkinson: { t: "Parkinson", w: { snc_d1: .8, snc_d2: .8, d1_gpi: 1.2, d2_gpe: 6, gpe_nst: 1.2, nst_gpi: 6, gpi_tal: 7, tal_cx: 1.2 }, off: ["snc"], msg: "Cae la dopamina de la SNc: se apaga la vía directa y se libera la indirecta. GPi frena de más al tálamo → hipocinesia, bradicinesia y rigidez.", pos: 12 },
    huntington: { t: "Huntington", w: { d2_gpe: .8, gpe_nst: 6, nst_gpi: 1.2, gpi_tal: 1.2, tal_cx: 6 }, off: ["d2"], msg: "Se pierden las neuronas estriatales D2 (indirecta). GPe frena al NST, el GPi queda débil y el tálamo se desinhibe → corea.", pos: 85 },
    hemibalismo: { t: "Hemibalismo", w: { nst_gpi: .6, gpi_tal: 1.2, tal_cx: 6.5 }, off: ["nst"], msg: "Lesión del NST (ACV lacunar): falta el impulso excitador al GPi → desinhibición talámica → hemibalismo contralateral.", pos: 92 }
  };
  const out = h("div", { class: "out" }); const msg = h("span"), tag = h("b"), meter = h("div", { class: "meter" }, h("i"));
  out.append(msg, tag, meter, h("div", { class: "meter-l" }, h("span", null, "Hipocinesia"), h("span", null, "Normal"), h("span", null, "Hipercinesia")));
  let modo = "normal", via = "todo";
  function aplicar() {
    const m = MODOS[modo];
    for (const [k, p] of Object.entries(edges)) {
      const w = m.w[k] ?? 3; p.setAttribute("stroke-width", w);
      p.style.animationDuration = (1.6 / Math.max(.5, w / 3)) + "s";
      p.classList.toggle("dim", via !== "todo" && p.dataset.via !== via && p.dataset.via !== "out");
      p.style.opacity = w < 1 ? .35 : "";
    }
    for (const [k, n] of Object.entries(nodes)) n.style.opacity = m.off.includes(k) ? .25 : 1;
    msg.textContent = m.msg; tag.textContent = m.t; meter.firstChild.style.left = m.pos + "%";
  }
  const chips = (obj, get, set) => Object.entries(obj).map(([k, l]) => { const c = h("button", { class: "chip", type: "button", "aria-pressed": get() === k ? "true" : "false" }, l); c.addEventListener("click", () => { set(k); c.parentElement.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === c ? "true" : "false")); aplicar(); }); return c; });
  const ctl1 = h("div", { class: "ctl" }, ...chips(Object.fromEntries(Object.entries(MODOS).map(([k, v]) => [k, v.t])), () => modo, k => modo = k));
  const ctl2 = h("div", { class: "ctl" }, h("span", { class: "meta" }, "Destacar:"), ...chips({ todo: "Todo", dir: "Vía directa", ind: "Vía indirecta" }, () => via, k => via = k));
  const leg = h("div", { class: "legend" }, h("span", null, h("i", { style: "background:var(--exc)" }), "Excita (glutamato)"), h("span", null, h("i", { style: "background:var(--inh)" }), "Inhibe (GABA)"), h("span", null, h("i", { style: "background:var(--da)" }), "Dopamina: excita D1, inhibe D2"), h("span", null, "Grosor = intensidad"));
  aplicar();
  return frag(h("h5", null, ANIMS.ganglios), h("p", { class: "sub" }, "Elegí un estado y mirá cómo cambia el freno sobre el tálamo."), ctl1, h("div", { class: "svgw" }, svg), out, ctl2, leg);
}

function animArco() {
  const svg = s("svg", { class: "dia", viewBox: "0 0 640 300", role: "img", "aria-label": "Arco reflejo rotuliano" });
  const pre = "a" + uid(); markers(svg, pre);
  // médula
  svg.append(s("ellipse", { cx: 530, cy: 150, rx: 78, ry: 64, fill: "var(--paper)", stroke: "var(--line-2)", "stroke-width": 2 }),
    s("path", { d: "M492 108 C 512 128, 520 138, 530 140 C 540 138, 548 128, 568 108 M492 192 C 512 172, 520 162, 530 160 C 540 162, 548 172, 568 192 M530 140 L530 160", fill: "none", stroke: "var(--ink-3)", "stroke-width": 10, "stroke-linecap": "round", opacity: .35 }),
    s("text", { x: 530, y: 236, class: "lbl-t", "text-anchor": "middle" }, "Médula L3–L4"),
    s("ellipse", { cx: 420, cy: 92, rx: 16, ry: 11, fill: "var(--accent-soft)", stroke: "var(--accent)", "stroke-width": 1.5 }),
    s("text", { x: 420, y: 72, class: "lbl-t", "text-anchor": "middle" }, "GARD"),
    s("text", { x: 590, y: 32, class: "lbl-t", "text-anchor": "middle" }, "Vía piramidal"),
    s("text", { x: 590, y: 46, class: "lbl-t", "text-anchor": "middle" }, "(freno)"));
  const pir = s("path", { d: "M590 56 C 580 100, 560 140, 548 172", fill: "none", class: "edge inh flow", "stroke-width": 3, "marker-end": `url(#${pre}inh)` });
  const af = s("path", { d: "M150 134 C 220 96, 330 80, 404 90 L 436 94 C 470 100, 500 118, 520 150", fill: "none", class: "edge exc", "stroke-width": 3, id: pre + "af" });
  const ef = s("path", { d: "M520 150 C 500 186, 460 200, 400 206 C 300 214, 220 190, 175 152", fill: "none", class: "edge exc", "stroke-width": 3, "stroke-dasharray": "2 0", id: pre + "ef" });
  svg.append(pir, af, ef,
    s("text", { x: 300, y: 80, class: "lbl-t", "text-anchor": "middle" }, "Aferencia Ia (huso)"),
    s("text", { x: 320, y: 228, class: "lbl-t", "text-anchor": "middle" }, "Eferencia: motoneurona α"),
    s("circle", { cx: 520, cy: 150, r: 6, fill: "var(--accent)" }));
  // pierna
  const muslo = s("g", null, s("rect", { x: 40, y: 140, width: 190, height: 24, rx: 12, fill: "var(--line)", stroke: "var(--line-2)" }),
    s("ellipse", { cx: 140, cy: 138, rx: 82, ry: 15, fill: "color-mix(in srgb, var(--rojo) 30%, var(--sheet))", stroke: "var(--rojo)", "stroke-width": 1, opacity: .9 }),
    s("ellipse", { cx: 150, cy: 136, rx: 18, ry: 5, fill: "none", stroke: "var(--ink)", "stroke-width": 1.5 }),
    s("text", { x: 140, y: 118, class: "lbl-t", "text-anchor": "middle" }, "Cuádriceps + huso"));
  const pierna = s("g", { style: "transform-origin:228px 152px;transition:transform .18s cubic-bezier(.2,.9,.3,1.3)" },
    s("rect", { x: 216, y: 152, width: 24, height: 118, rx: 12, fill: "var(--line)", stroke: "var(--line-2)" }),
    s("path", { d: "M216 266 h46 a8 8 0 0 1 0 16 h-46z", fill: "var(--line-2)" }));
  const martillo = s("g", { style: "transform-origin:300px 120px;transition:transform .15s" },
    s("rect", { x: 296, y: 120, width: 8, height: 90, rx: 4, fill: "var(--ink-3)" }), s("rect", { x: 262, y: 160, width: 44, height: 22, rx: 8, fill: "var(--ink-2)" }));
  svg.append(muslo, pierna, martillo, s("circle", { cx: 228, cy: 170, r: 4, fill: "var(--ink)" }), s("text", { x: 250, y: 290, class: "lbl-t" }, "Tendón rotuliano"));
  const dot = s("circle", { r: 7, class: "mk-dot", opacity: 0 }); svg.append(dot);

  const MODOS = {
    normal: { t: "Normal (2+)", ang: 28, rep: 1, af: true, ef: true, pir: true, msg: "Estiramiento del huso → fibra Ia → sinapsis monosináptica con la motoneurona α → contracción. La vía piramidal modula (frena) el arco." },
    piramidal: { t: "Lesión piramidal", ang: 46, rep: 5, af: true, ef: true, pir: false, msg: "Sin el freno descendente: hiperreflexia policinética, aumento del área reflexógena y clonus (sacudidas repetidas). Síndrome de 1.ª motoneurona." },
    segunda: { t: "Lesión 2.ª MN", ang: 0, rep: 1, af: true, ef: false, pir: true, msg: "Se corta la eferencia (asta anterior, raíz anterior o nervio): arreflexia, hipotonía, atrofia y fasciculaciones." },
    aferente: { t: "Lesión aferente", ang: 0, rep: 1, af: false, ef: true, pir: true, msg: "Falla la aferencia (polineuropatía, tabes, raíz posterior): el estímulo no llega a la médula → hipo/arreflexia sin atrofia precoz." }
  };
  let modo = "normal", corriendo = false;
  const out = h("div", { class: "out" }); const msg = h("span"), tag = h("b"); out.append(msg, tag);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function aplicar() { const m = MODOS[modo]; msg.textContent = m.msg; tag.textContent = m.t; pir.style.opacity = m.pir ? 1 : .12; af.style.opacity = m.af ? 1 : .2; ef.style.opacity = m.ef ? 1 : .2; af.setAttribute("stroke-dasharray", m.af ? "none" : "4 8"); ef.setAttribute("stroke-dasharray", m.ef ? "none" : "4 8"); }
  const viaje = (path, dur, hasta = 1) => new Promise(res => { if (reduce) return res(); const L = path.getTotalLength(); const t0 = performance.now(); dot.setAttribute("opacity", 1); (function f(t) { const k = Math.min(1, (t - t0) / dur); const p = path.getPointAtLength(L * k * hasta); dot.setAttribute("cx", p.x); dot.setAttribute("cy", p.y); if (k < 1) requestAnimationFrame(f); else res(); })(t0); });
  const espera = ms => new Promise(r => setTimeout(r, ms));
  async function percutir() {
    if (corriendo) return; corriendo = true; const m = MODOS[modo];
    martillo.style.transform = "rotate(-24deg)"; await espera(160); martillo.style.transform = "";
    await viaje(af, 650, m.af ? 1 : .35);
    if (m.af && m.ef) {
      await viaje(ef, 600);
      for (let r = 0; r < m.rep; r++) { pierna.style.transform = `rotate(-${m.ang - r * 5}deg)`; await espera(220); pierna.style.transform = ""; await espera(r < m.rep - 1 ? 160 : 0); }
    } else if (m.af && !m.ef) await viaje(ef, 600, .3);
    dot.setAttribute("opacity", 0); corriendo = false;
  }
  const ctl = h("div", { class: "ctl" }, h("button", { class: "btn pri", type: "button", onclick: percutir }, "Percutir el tendón"),
    ...Object.entries(MODOS).map(([k, v]) => { const c = h("button", { class: "chip", type: "button", "aria-pressed": k === modo ? "true" : "false" }, v.t); c.addEventListener("click", () => { modo = k; c.parentElement.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === c ? "true" : "false")); aplicar(); }); return c; }));
  aplicar();
  return frag(h("h5", null, ANIMS.arco), h("p", { class: "sub" }, "Elegí dónde está la lesión y percutí."), ctl, h("div", { class: "svgw" }, svg), out);
}

function animMonro() {
  const masaIn = h("input", { type: "range", min: 0, max: 100, value: 0, class: "range", id: "mk-" + uid(), "aria-label": "Volumen de la lesión" });
  const tamIn = h("input", { type: "range", min: 60, max: 140, value: 90, class: "range", id: "mt-" + uid(), "aria-label": "Tensión arterial media" });
  const bar = h("div", { class: "bar3" });
  const segs = { enc: h("div", { style: "background:#5b7fa6" }, "Encéfalo 80 %"), masa: h("div", { style: "background:#b8463f" }, "Masa"), san: h("div", { style: "background:#a8323d" }, "Sangre"), lcr: h("div", { style: "background:#2f8fa3" }, "LCR") };
  bar.append(segs.enc, segs.masa, segs.san, segs.lcr);
  const svg = s("svg", { class: "dia", viewBox: "0 0 600 220", role: "img", "aria-label": "Curva presión-volumen" });
  const X = v => 50 + v * 5.2, Y = p => 190 - Math.min(p, 70) * 2.4;
  const pic = v => 10 + .5 * Math.exp(.0475 * v);
  let d = ""; for (let v = 0; v <= 100; v += 2) d += (v ? "L" : "M") + X(v).toFixed(1) + " " + Y(pic(v)).toFixed(1);
  for (const p of [0, 20, 40, 60]) svg.append(s("line", { x1: 50, x2: 570, y1: Y(p), y2: Y(p), stroke: "var(--line)", "stroke-width": 1 }), s("text", { x: 42, y: Y(p) + 4, class: "lbl-t", "text-anchor": "end" }, String(p)));
  svg.append(s("rect", { x: 50, y: Y(15), width: 520, height: Y(5) - Y(15), fill: "var(--exc)", opacity: .1 }),
    s("text", { x: 566, y: Y(15) + 14, class: "lbl-t", "text-anchor": "end" }, "PIC normal 5–15"),
    s("text", { x: 310, y: 214, class: "lbl-t", "text-anchor": "middle" }, "Volumen agregado →"),
    s("text", { x: 14, y: 100, class: "lbl-t", transform: "rotate(-90 14 100)", "text-anchor": "middle" }, "PIC mmHg"),
    s("path", { d, fill: "none", stroke: "var(--accent)", "stroke-width": 3 }));
  const pt = s("circle", { r: 8, fill: "var(--sheet)", stroke: "var(--ink)", "stroke-width": 3 }); svg.append(pt);
  const kv = h("div", { class: "kv" }); const vPIC = h("b"), vPPC = h("b"), vEst = h("b", { style: "font-size:16px" });
  kv.append(h("div", null, h("small", null, "PIC"), vPIC), h("div", null, h("small", null, "PPC = TAM − PIC"), vPPC), h("div", null, h("small", null, "Estado"), vEst));
  const tamLbl = h("span", { class: "meta" });
  function upd() {
    const v = +masaIn.value, tam = +tamIn.value; const p = pic(v), ppc = tam - p;
    const m = v * .2, comp = Math.min(m, 16); const lcr = Math.max(1.5, 10 - comp * .62), san = Math.max(1.5, 10 - comp * .38);
    segs.masa.style.flexBasis = m + "%"; segs.lcr.style.flexBasis = lcr + "%"; segs.san.style.flexBasis = san + "%"; segs.enc.style.flexBasis = "80%";
    segs.masa.textContent = m > 4 ? "Masa" : ""; segs.lcr.textContent = lcr > 5 ? "LCR" : ""; segs.san.textContent = san > 5 ? "Sangre" : "";
    bar.classList.toggle("burst", v > 80);
    pt.setAttribute("cx", X(v)); pt.setAttribute("cy", Y(p));
    vPIC.textContent = p.toFixed(0) + " mmHg"; vPPC.textContent = ppc.toFixed(0) + " mmHg"; tamLbl.textContent = "TAM: " + tam + " mmHg";
    let st, cls;
    if (p <= 15 && ppc >= 60) { st = v > 0 ? "Compensado: se desplaza LCR al saco espinal y sangre venosa" : "Normal"; cls = "state-ok"; }
    else if (ppc >= 60) { st = "Reserva agotada: la PIC sube exponencialmente. Tríada de HTE"; cls = "state-warn"; }
    else if (ppc >= 50) { st = "Umbral isquémico (PPC 50–60)"; cls = "state-warn"; }
    else { st = "Isquemia global → Cushing: HTA + bradicardia + respiración irregular"; cls = "state-bad"; }
    vEst.textContent = st; vEst.className = cls; vPPC.className = ppc < 50 ? "state-bad" : ppc < 60 ? "state-warn" : "state-ok";
  }
  masaIn.addEventListener("input", upd); tamIn.addEventListener("input", upd); upd();
  return frag(h("h5", null, ANIMS.monro), h("p", { class: "sub" }, "Agrandá la lesión y bajá la TAM para ver cuándo cae la perfusión."),
    h("label", { class: "meta", for: masaIn.id }, "Volumen de la lesión (hematoma, tumor, edema)"), masaIn, bar,
    h("div", { class: "svgw" }, svg), kv, h("label", { class: "meta", for: tamIn.id }, tamLbl), tamIn);
}

function frag(...kids){ const f=document.createDocumentFragment(); for(const k of kids.flat()) if(k!=null&&k!==false) f.append(k); return f; }
function mount(root){
  root.querySelectorAll(".anim[data-anim]").forEach(el=>{
    const f={ganglios:animGanglios,arco:animArco,monro:animMonro}[el.dataset.anim];
    if(f&&!el.childElementCount) el.append(f());
  });
}
window.NEUROANIM={mount};
})();
