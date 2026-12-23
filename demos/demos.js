/* Webs de ejemplo que se pueden tocar. Uso: <div data-demo="restaurante|peluqueria|reformas"></div> */
(() => {
  "use strict";
  const eur = (n) => n.toLocaleString("es-ES", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2, useGrouping: "always" }) + " €";
  const svg = (vb, body, cls = "") => `<svg viewBox="${vb}" class="${cls}" aria-hidden="true" focusable="false">${body}</svg>`;

  /* ───────── Casa Lumbre · restaurante ───────── */
  const pez = (x, y, r, s, c = "#a9c3d1", b = "#eaf2f5", raya = "#38617b") => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-27 0-43-11q5 11 0 22z" fill="${raya}"/><path d="M-31 0Q-8-15 20-8 32-4 36 1 31 6 19 9-8 14-31 0z" fill="${c}"/><path d="M-27 2Q-6 12 19 8 31 5 36 1 14 4-27 2z" fill="${b}"/><path d="M-22-3Q-4-10 15-7" stroke="${raya}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M19-7q5 7 0 15" stroke="${raya}" stroke-width="1.6" fill="none"/><circle cx="27" cy="-1" r="2.3" fill="#1d1420"/></g>`;
  const plato = (c = "#fff", r = 50) => `<ellipse cx="80" cy="86" rx="${r + 6}" ry="${r + 2}" fill="#000" opacity=".16"/><circle cx="80" cy="80" r="${r + 4}" fill="${c}"/><circle cx="80" cy="80" r="${r - 6}" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="2"/>`;
  const limon = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-17 0a17 17 0 0 1 34 0z" fill="#f7c600"/><path d="M-13-1a13 13 0 0 1 26 0z" fill="#fff3a6"/><path d="M0-1v-12M0-1l-9-9M0-1l9-9" stroke="#f7c600" stroke-width="1.6"/></g>`;
  const llama = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="dm-llama" style="animation-delay:${d}s" d="M0 0C-24-2-27-26-13-42-11-34-7-32-5-34-8-52 2-66 10-76 9-58 27-46 25-22 24-8 14 0 0 0z" fill="${c}"/></g>`;
  const DIB = {
    espeto: () => `<path d="M10 150 142 14" stroke="#e9c27a" stroke-width="6" stroke-linecap="round"/>${[[45, 113], [66, 92], [87, 70], [108, 48]].map(([x, y]) => pez(x, y, 32, 0.92)).join("")}<path d="M36 124l6-6M57 102l5-6M78 80l5-6M99 58l5-6" stroke="#e9c27a" stroke-width="6"/>${llama(30, 172, 0.5, "#ff6a1a", 0)}${llama(66, 174, 0.62, "#ffb21a", -0.5)}${llama(104, 174, 0.5, "#ff6a1a", -0.9)}`,
    pulpo: () => `<ellipse cx="80" cy="88" rx="58" ry="52" fill="#000" opacity=".14"/><circle cx="80" cy="80" r="55" fill="#8a4b24"/><circle cx="80" cy="80" r="47" fill="#a5602f"/><path d="M44 112C36 72 64 40 98 48c28 8 26 48 0 50-20 1-22-26-4-27" fill="none" stroke="#7b1f45" stroke-width="19" stroke-linecap="round"/><path d="M44 112C36 72 64 40 98 48c28 8 26 48 0 50-20 1-22-26-4-27" fill="none" stroke="#b8406b" stroke-width="11" stroke-linecap="round"/><path d="M49 104C45 74 68 50 96 56c18 6 18 32 1 34" fill="none" stroke="#ffd2dc" stroke-width="6" stroke-linecap="round" stroke-dasharray=".1 10"/>${[[62, 118], [120, 98], [104, 112], [52, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#ffb21a"/>`).join("")}`,
    boquerones: () => plato("#fff", 54) + [-58, -30, -2, 26, 54].map((a) => `<g transform="rotate(${a} 80 118)">${pez(80, 74, -90, 0.84, "#e8a02c", "#ffcf6b", "#b86c10")}</g>`).join("") + limon(80, 124, 0, 1),
    croquetas: () => `<ellipse cx="80" cy="104" rx="64" ry="30" fill="#000" opacity=".15"/><rect x="16" y="78" width="128" height="34" rx="17" fill="#fff"/>` + [[46, 78, -14], [82, 80, 8], [116, 76, -8], [64, 54, 10], [99, 54, -12]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-21" y="-13" width="42" height="26" rx="13" fill="${i % 2 ? "#d9801f" : "#e8952b"}"/><path d="M-13-5q10-6 22 0" stroke="#ffc668" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-9" cy="5" r="1.6" fill="#93480c"/><circle cx="4" cy="4" r="1.6" fill="#93480c"/><circle cx="12" cy="6" r="1.4" fill="#93480c"/></g>`).join("") + `<g transform="translate(81 33) rotate(-6)"><rect x="-20" y="-13" width="40" height="26" rx="13" fill="#d9801f"/><ellipse cx="7" cy="0" rx="11" ry="11" fill="#fff1cf"/><circle cx="4" cy="-3" r="2.4" fill="#d8573b"/><circle cx="10" cy="4" r="2" fill="#d8573b"/></g>`,
    ensalada: () => plato("#1f6d8c", 54) + `<circle cx="80" cy="80" r="44" fill="#fff"/>` + [[60, 62], [103, 70], [70, 102]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="19" fill="#f07f13"/><circle r="15.5" fill="#ffb347"/>${[0, 45, 90, 135].map((a) => `<path d="M-14 0h28" stroke="#fff0d2" stroke-width="1.8" transform="rotate(${a})"/>`).join("")}</g>`).join("") + [[84, 52, 20], [92, 94, -30], [52, 84, 50], [104, 98, 10]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-10 0q3-9 12-6 9 3 6 9-8 5-18-3z" fill="#fff" stroke="#cbdbe2" stroke-width="1.6"/>`).join("") + [[78, 74], [116, 88], [90, 112], [46, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.6" fill="#33302f"/><circle cx="${x - 1}" cy="${y - 1}" r="1.8" fill="#d14b35"/>`).join("") + `<path d="M66 82q8-8 16 0M88 82q6-7 13 1" stroke="#4f9a3f" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    berenjena: () => `<ellipse cx="80" cy="96" rx="64" ry="42" fill="#000" opacity=".18"/><ellipse cx="80" cy="90" rx="62" ry="40" fill="#f4e6ff"/>` + [[50, 92, 18], [68, 84, -12], [92, 88, 22], [110, 94, -20], [80, 102, 4], [60, 72, 40], [98, 70, -38], [78, 64, 8]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-25" y="-6" width="50" height="12" rx="4" fill="#eeb04a"/><rect x="-25" y="-6" width="50" height="3.6" rx="1.8" fill="#5a2470"/></g>`).join("") + `<path d="M34 62q14 18 26 2t24 6 22-6 22 8" stroke="#6d2b0b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 70v16M104 70v20M80 72v10" stroke="#6d2b0b" stroke-width="4" stroke-linecap="round"/>`,
    arroz: () => `<ellipse cx="80" cy="88" rx="62" ry="56" fill="#000" opacity=".16"/><path d="M12 72h16v18H12zM132 72h16v18h-16z" fill="#2c2a30"/><circle cx="80" cy="80" r="58" fill="#2c2a30"/><circle cx="80" cy="80" r="51" fill="#f6b51e"/>` + Array.from({ length: 70 }, (_, i) => { const a = i * 2.4, r = 5.7 * Math.sqrt(i); return `<ellipse cx="${(80 + r * Math.cos(a)).toFixed(1)}" cy="${(80 + r * Math.sin(a)).toFixed(1)}" rx="2.7" ry="1.4" fill="${i % 3 ? "#ffe08a" : "#dd8f0c"}" transform="rotate(${(i * 47) % 180} ${(80 + r * Math.cos(a)).toFixed(1)} ${(80 + r * Math.sin(a)).toFixed(1)})"/>`; }).join("") + [0, 60, 120, 180, 240, 300].map((a) => `<g transform="rotate(${a} 80 80)"><path d="M75 60q5-24 10 0l-2 6h-6z" fill="${a % 120 ? "#3f8f3a" : "#d8321f"}"/></g>`).join("") + [30, 90, 150, 210, 270, 330].map((a) => `<circle cx="80" cy="44" r="4.4" fill="#5fb14c" transform="rotate(${a} 80 80)"/>`).join("") + limon(80, 86, 0, 0.9),
    tarta: () => `<ellipse cx="80" cy="122" rx="62" ry="17" fill="#fff"/><path d="M22 66 118 46l24 26v42L40 122z" fill="#ffe9b0"/><path d="M22 66 118 46l24 26-102 10z" fill="#7a3413"/><path d="M28 66 116 49l16 18-90 9z" fill="#9c4a1c"/><path d="M40 82 142 72v42L40 122z" fill="#ffdf96"/><path d="M40 82 142 72v7L40 90z" fill="#b8652a"/><path d="M22 66l18 16v40L22 104z" fill="#f0c36a"/><path d="M58 108q14-10 26 0t28-6" stroke="#fff6da" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(84 58)"><circle cx="-10" r="7" fill="#c91f3d"/><circle cx="6" cy="-3" r="7" fill="#e0304f"/><circle cx="-1" cy="4" r="6.4" fill="#a81531"/><path d="M4-10q8-10 17-4-7 9-17 4z" fill="#3f8f3a"/></g>`
  };
  const AL = { es: { g: "gluten", l: "lácteos", h: "huevo", p: "pescado", m: "moluscos" }, en: { g: "gluten", l: "dairy", h: "egg", p: "fish", m: "molluscs" } };
  const PLATOS = [
    { id: "espeto", c: "#173b5c", cat: 0, es: ["Espeto de sardinas", "Seis sardinas, caña, sal gorda y brasa de olivo. Se comen con las manos."], en: ["Sardine espeto", "Six sardines on a cane, coarse salt, olive-wood embers. Eat with your hands."], e: 8, a: "p", w: 1 },
    { id: "pulpo", c: "#f5bd13", cat: 0, es: ["Pulpo a la brasa", "Una pata entera, dorada por fuera, con pimentón y aceite verde."], en: ["Grilled octopus", "One whole leg, crisp outside, with paprika and green oil."], e: 19, a: "m" },
    { id: "boquerones", c: "#1f83a6", cat: 1, es: ["Boquerones fritos", "En manojo, como toda la vida, con limón."], en: ["Fried anchovies", "Fried in little fans, the Málaga way, with lemon."], e: 11, a: "gp" },
    { id: "croquetas", c: "#d8371f", cat: 1, es: ["Croquetas de puchero", "Seis, cremosas, del puchero de ayer."], en: ["Stew croquettes", "Six, creamy, made from yesterday's stew."], e: 9.5, a: "glh" },
    { id: "berenjena", c: "#4d2060", cat: 1, es: ["Berenjenas con miel", "Bastones finos y miel de caña de Frigiliana."], en: ["Aubergine and cane honey", "Thin crisp sticks with cane honey from Frigiliana."], e: 9, a: "g" },
    { id: "ensalada", c: "#f6cdb4", cat: 1, es: ["Ensalada malagueña", "Naranja, bacalao, patata y aceituna. Fría."], en: ["Málaga salad", "Orange, salt cod, potato and olives. Served cold."], e: 10.5, a: "p" },
    { id: "arroz", c: "#e4531b", cat: 2, es: ["Arroz de la huerta", "Verduras del Guadalhorce, fino y con socarrat. Para dos."], en: ["Garden rice", "Guadalhorce vegetables, thin, with a crispy base. For two."], e: 28, a: "", w: 1 },
    { id: "tarta", c: "#f3b3c4", cat: 3, es: ["Tarta de queso", "Tostada por fuera y casi líquida por dentro."], en: ["Burnt cheesecake", "Toasted outside, almost runny inside."], e: 6, a: "glh", w: 1 }
  ];
  const TX = {
    es: { cat: ["Brasa", "Para picar", "Arroz", "Dulce"], hora: "Hoy abrimos hasta las 23:30", sub: "Brasa y mar en El Palo", g: "Sin gluten", l: "Sin lácteos", con: "Lleva ", sinA: "Sin gluten, lácteos, huevo ni pescado", add: "Añadir a la mesa", mesa: "Tu mesa", vacia: "Elige algo de la carta", pedir: "Reservar", cerrar: "Cerrar", listo: "Aquí se abriría tu reserva, con la mesa ya apuntada.", nada: "Con esos filtros no queda nada aquí" },
    en: { cat: ["Embers", "To share", "Rice", "Sweet"], hora: "Open today until 23:30", sub: "Embers and sea in El Palo", g: "Gluten-free", l: "Dairy-free", con: "Contains ", sinA: "No gluten, dairy, egg or fish", add: "Add to table", mesa: "Your table", vacia: "Pick something from the menu", pedir: "Book", cerrar: "Close", listo: "Your booking would open here, with your table ready.", nada: "Nothing here with those filters" }
  };
  function restaurante(root) {
    let l = "es"; const sin = new Set(), mesa = {};
    const portada = svg("0 0 360 210", `<g class="dm-humo"><path d="M250 60q-14-18 0-34t0-34" stroke="#fff" stroke-opacity=".28" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M292 72q12-16 0-32t0-30" stroke="#fff" stroke-opacity=".2" stroke-width="5" fill="none" stroke-linecap="round"/></g><path d="M196 216 338 62" stroke="#ffd98f" stroke-width="7" stroke-linecap="round"/>${[[232, 176], [258, 148], [284, 120], [310, 92]].map(([x, y]) => pez(x, y, 28, 1.08)).join("")}<path d="M222 188l7-8M248 160l6-7M274 131l6-7M300 103l6-7" stroke="#ffd98f" stroke-width="7"/>` + [[18, 1, "#8f1509"], [70, 1.25, "#8f1509"], [128, 1.05, "#8f1509"], [186, 1.2, "#8f1509"], [250, 1, "#8f1509"], [316, 1.3, "#8f1509"], [44, 0.86, "#ff7a1a"], [104, 0.98, "#ff7a1a"], [160, 0.8, "#ff7a1a"], [218, 0.94, "#ff7a1a"], [284, 0.84, "#ff7a1a"], [342, 0.9, "#ff7a1a"], [40, 0.5, "#ffd02e"], [106, 0.6, "#ffd02e"], [164, 0.46, "#ffd02e"], [222, 0.58, "#ffd02e"], [288, 0.5, "#ffd02e"], [344, 0.55, "#ffd02e"]].map(([x, s, c], i) => llama(x, 214, s, c, -(i * 0.37) % 1.6)).join(""), "dm-portada");
    root.className = "dm dm-lumbre";
    root.innerHTML = `<div class="dm-scroll" tabindex="0" aria-label="Carta de ejemplo"><header>${portada}<button type="button" class="dm-lang"></button><p class="dm-logo">Casa<br>Lumbre</p><p class="dm-sub"></p><p class="dm-abierto"></p></header><div class="dm-pegado"><div class="dm-tabs"></div></div><div class="dm-sin"></div><div class="dm-carta"></div></div><div class="dm-mesa"><p aria-live="polite"></p><button type="button"></button></div><div class="dm-ficha" role="dialog" hidden></div>`;
    const $ = (s) => root.querySelector(s), sc = $(".dm-scroll"), ficha = $(".dm-ficha");
    let vuelve = null;
    const alerg = (p) => (p.a ? TX[l].con + [...p.a].map((x) => AL[l][x]).join(", ") : TX[l].sinA);
    const cuenta = () => { const ids = Object.keys(mesa), n = ids.reduce((s, k) => s + mesa[k], 0), t = ids.reduce((s, k) => s + mesa[k] * PLATOS.find((p) => p.id === k).e, 0); $(".dm-mesa p").innerHTML = n ? `<b>${TX[l].mesa} · ${n}</b><span>${eur(t)}</span>` : TX[l].vacia; $(".dm-mesa").classList.toggle("hay", !!n); };
    const suma = (id) => { mesa[id] = (mesa[id] || 0) + 1; cuenta(); const m = $(".dm-mesa"); m.classList.remove("salta"); void m.offsetWidth; m.classList.add("salta"); };
    const cerrar = () => { ficha.hidden = true; sc.inert = false; $(".dm-mesa").inert = false; if (vuelve) vuelve.focus({ preventScroll: true }); };
    const abrir = (id, b) => {
      const p = PLATOS.find((x) => x.id === id); vuelve = b;
      ficha.setAttribute("aria-label", p[l][0]); ficha.lang = l; ficha.style.setProperty("--c", p.c);
      ficha.innerHTML = `<button type="button" class="dm-x" aria-label="${TX[l].cerrar}">${svg("0 0 20 20", '<path d="M4 4l12 12M16 4 4 16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>')}</button>${svg("0 0 160 160", DIB[id](), "dm-grande")}<div><h4>${p[l][0]}</h4><p>${p[l][1]}</p><p class="dm-al">${alerg(p)}</p><button type="button" class="dm-add"><span>${TX[l].add}</span><span>${eur(p.e)}</span></button></div>`;
      ficha.hidden = false; sc.inert = true; $(".dm-mesa").inert = true;
      ficha.querySelector(".dm-x").onclick = cerrar; ficha.querySelector(".dm-add").onclick = () => { suma(id); cerrar(); };
      ficha.querySelector(".dm-x").focus({ preventScroll: true });
    };
    const pinta = () => {
      const t = TX[l]; root.querySelector(".dm-scroll").lang = l;
      $(".dm-lang").textContent = l === "es" ? "EN" : "ES"; $(".dm-lang").setAttribute("aria-label", l === "es" ? "Ver la carta en inglés" : "Ver la carta en español");
      $(".dm-sub").textContent = t.sub; $(".dm-abierto").textContent = t.hora; $(".dm-mesa button").textContent = t.pedir;
      $(".dm-tabs").innerHTML = t.cat.map((c, i) => `<button type="button" data-cat="${i}">${c}</button>`).join("");
      $(".dm-sin").innerHTML = ["g", "l"].map((k) => `<button type="button" data-k="${k}" aria-pressed="${sin.has(k)}">${t[k]}</button>`).join("");
      $(".dm-carta").innerHTML = t.cat.map((c, i) => { const ps = PLATOS.filter((p) => p.cat === i && ![...sin].some((k) => p.a.includes(k))); return `<section data-s="${i}"><h4>${c}</h4>${ps.length ? "" : `<p class="dm-nada">${t.nada}</p>`}<ul>${ps.map((p) => `<li class="${p.w || ps.length === 1 ? "ancho" : ""}" style="--c:${p.c}"><button type="button" class="dm-plato" data-id="${p.id}"><span class="dm-foto">${svg("0 0 160 160", DIB[p.id]())}</span><b>${p[l][0]}</b><span>${eur(p.e)}</span></button><button type="button" class="dm-mas" data-mas="${p.id}" aria-label="${t.add}: ${p[l][0]}">${svg("0 0 20 20", '<path d="M10 3v14M3 10h14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>')}</button></li>`).join("")}</ul></section>`; }).join("");
      cuenta(); marca();
    };
    const marca = () => { let a = 0; root.querySelectorAll("[data-s]").forEach((s, i) => { if (s.offsetTop - 90 <= sc.scrollTop) a = i; }); if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4) a = 3; root.querySelectorAll(".dm-tabs button").forEach((b, i) => b.setAttribute("aria-pressed", i === a)); };
    sc.addEventListener("scroll", marca, { passive: true });
    root.addEventListener("keydown", (e) => { if (e.key === "Escape" && !ficha.hidden) cerrar(); });
    root.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.classList.contains("dm-lang")) { l = l === "es" ? "en" : "es"; pinta(); }
      else if (b.dataset.k) { sin.has(b.dataset.k) ? sin.delete(b.dataset.k) : sin.add(b.dataset.k); const k = b.dataset.k; pinta(); $(`[data-k="${k}"]`).focus({ preventScroll: true }); }
      else if (b.dataset.cat) sc.scrollTo({ top: $(`[data-s="${b.dataset.cat}"]`).offsetTop - 60, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      else if (b.dataset.mas) suma(b.dataset.mas);
      else if (b.dataset.id) abrir(b.dataset.id, b);
      else if (b.parentNode.classList.contains("dm-mesa")) $(".dm-mesa p").textContent = TX[l].listo;
    });
    pinta();
  }

  /* ───────── Rulo · peluquería ───────── */
  const LOOKS = [["corto", "Corto", 18, "35 min"], ["rizos", "Rizos", 28, "50 min"], ["melena", "Melena", 32, "1 h"]];
  const TINTES = [["#2b1d1a", "Moreno", 0], ["#b5481c", "Cobre", 35], ["#e7b84a", "Rubio", 45], ["#2f55d4", "Azul", 50]];
  const cabeza = (look, c) => {
    const rizo = (ps) => ps.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * 0.5} ${y}a${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.7} ${r * 0.4}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3.4" stroke-linecap="round"/>`).join("");
    const atras = { corto: `<path d="M112 132c-10-72 24-100 70-100s78 30 66 102z" fill="${c}"/>`, rizos: rizo([[110, 108, 28], [100, 146, 27], [106, 186, 25], [250, 108, 28], [260, 146, 27], [254, 186, 25], [126, 72, 28], [234, 72, 28]]), melena: `<path d="M104 262c-22-60-10-124-2-160 10-46 42-72 78-72s70 26 78 72c8 36 22 100 0 160-36 14-118 14-154 0z" fill="${c}"/>` }[look];
    const frente = { corto: `<path d="M118 126c-8-52 12-88 62-88 34 0 72 20 62 90-10-16-14-30-16-42-24 14-62 14-84 4-10 8-18 20-24 36z" fill="${c}"/><path d="M136 70q34-22 76-8" stroke="#fff" stroke-opacity=".32" stroke-width="5" fill="none" stroke-linecap="round"/>`, rizos: rizo([[140, 60, 26], [180, 46, 28], [220, 60, 26], [150, 86, 20], [186, 80, 22], [218, 88, 18]]), melena: `<path d="M116 146c-8-62 12-106 64-106 50 0 74 40 64 108-6-34-26-58-46-70-22 34-54 52-82 68z" fill="${c}"/><path d="M130 96q18-38 52-40M226 176q8 40 2 76M124 186q-6 36 2 68" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/>` }[look];
    return svg("0 0 360 290", `<circle cx="180" cy="150" r="128" fill="#ff5d3b"/><path d="M20 60h36M38 42v36M306 226h30M321 211v30" stroke="#17443a" stroke-width="7" stroke-linecap="round"/><g class="dm-pelo">${atras}</g><path d="M156 188h48v50h-48z" fill="#c98a63"/><path d="M60 290c8-50 56-64 96-68 10 16 38 16 48 0 40 4 88 18 96 68z" fill="#17443a"/><path d="M150 224q30 28 60 0" fill="none" stroke="#f7efe9" stroke-width="7"/><ellipse cx="121" cy="146" rx="10" ry="15" fill="#d99a72"/><ellipse cx="239" cy="146" rx="10" ry="15" fill="#d99a72"/><path d="M122 116c0-40 24-56 58-56s58 16 58 56v28c0 36-28 64-58 64s-58-28-58-64z" fill="#e8ad86"/><path d="M142 128q12-8 24-1M194 127q12-7 24 1" stroke="#2b1d1a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M144 144q11 8 22 0M194 144q11 8 22 0" stroke="#2b1d1a" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M181 140l-6 24h9" stroke="#c07d56" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M164 182q16 13 34 0-17-6-34 0z" fill="#b8323a"/><circle cx="146" cy="166" r="9" fill="#ff5d3b" opacity=".3"/><circle cx="214" cy="166" r="9" fill="#ff5d3b" opacity=".3"/><g class="dm-pelo">${frente}</g><circle cx="120" cy="170" r="6" fill="#ffd02e"/><circle cx="240" cy="170" r="6" fill="#ffd02e"/>`, "dm-cara");
  };
  function peluqueria(root) {
    const st = { look: 1, tinte: 1, dia: 0, hora: "" };
    const dias = []; const d = new Date(); while (dias.length < 5) { d.setDate(d.getDate() + 1); if (d.getDay() && !["11-25", "0-1", "0-6"].includes(d.getMonth() + "-" + d.getDate())) dias.push(new Date(d)); }
    const HORAS = ["10:00", "11:30", "13:00", "16:30", "18:00", "19:30"], ocupada = (i, j) => (i * 5 + j * 3) % 4 === 0;
    root.className = "dm dm-rulo";
    root.innerHTML = `<div class="dm-scroll" tabindex="0" aria-label="Reserva de ejemplo"><header><p class="dm-logo">Rulo</p><p>Peluquería sin prisa</p></header><div class="dm-retrato"></div><div class="dm-looks" role="group" aria-label="Corte"></div><div class="dm-tintes" role="group" aria-label="Color"></div><h4>Tu día</h4><div class="dm-dias" role="group" aria-label="Día"></div><h4>Tu hora</h4><div class="dm-horas" role="group" aria-label="Hora"></div></div><div class="dm-pago"><p aria-live="polite"></p><button type="button"></button></div><div class="dm-ticket" hidden></div>`;
    const $ = (s) => root.querySelector(s), grupo = (sel, h) => { const a = root.contains(document.activeElement) && document.activeElement.dataset, k = a && Object.keys(a)[0]; $(sel).innerHTML = h; if (k) { const n = $(`${sel} [data-${k}="${a[k]}"]`); if (n) n.focus({ preventScroll: true }); } };
    const total = () => LOOKS[st.look][2] + TINTES[st.tinte][2];
    const pinta = () => {
      $(".dm-retrato").innerHTML = cabeza(LOOKS[st.look][0], TINTES[st.tinte][0]);
      grupo(".dm-looks", LOOKS.map((x, i) => `<button type="button" data-look="${i}" aria-pressed="${i === st.look}"><b>${x[1]}</b><span>${x[2]} €</span></button>`).join(""));
      grupo(".dm-tintes", TINTES.map((x, i) => `<button type="button" data-tinte="${i}" aria-pressed="${i === st.tinte}" style="--c:${x[0]}"><i></i>${x[1]}</button>`).join(""));
      grupo(".dm-dias", dias.map((x, i) => `<button type="button" data-dia="${i}" aria-pressed="${i === st.dia}"><span>${x.toLocaleDateString("es-ES", { weekday: "short" })}</span><b>${x.getDate()}</b></button>`).join(""));
      grupo(".dm-horas", HORAS.map((h, j) => `<button type="button" data-hora="${h}" aria-pressed="${h === st.hora}"${ocupada(st.dia, j) ? " disabled" : ""}>${h}</button>`).join(""));
      $(".dm-pago p").innerHTML = `<b>${total()} €</b><span>${LOOKS[st.look][3]}${st.tinte ? " + color" : ""}</span>`;
      const b = $(".dm-pago button"); b.textContent = st.hora ? "Reservar a las " + st.hora : "Elige una hora"; b.disabled = !st.hora;
    };
    root.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return; const s = b.dataset;
      if (s.look) st.look = +s.look; else if (s.tinte) st.tinte = +s.tinte; else if (s.dia) { st.dia = +s.dia; st.hora = ""; } else if (s.hora) st.hora = s.hora;
      else if (s.otra !== undefined) { $(".dm-ticket").hidden = true; $(".dm-scroll").inert = $(".dm-pago").inert = false; st.hora = ""; $(".dm-scroll").focus({ preventScroll: true }); }
      else if (b.parentNode.classList.contains("dm-pago")) {
        const t = $(".dm-ticket"); t.innerHTML = `<div>${cabeza(LOOKS[st.look][0], TINTES[st.tinte][0])}<h4 tabindex="-1">Te esperamos el ${dias[st.dia].toLocaleDateString("es-ES", { weekday: "long", day: "numeric" })} a las ${st.hora}</h4><p>${LOOKS[st.look][1]}${st.tinte ? ", color " + TINTES[st.tinte][1].toLowerCase() : ""} · ${total()} €</p><p>El aviso le llega a la peluquería al momento.</p><button type="button" data-otra>Probar otro corte</button></div>`;
        t.hidden = false; $(".dm-scroll").inert = $(".dm-pago").inert = true; t.querySelector("h4").focus({ preventScroll: true }); return;
      }
      pinta();
    });
    pinta();
  }

  /* ───────── Alameda · reformas ───────── */
  const mezcla = (h, k) => "#" + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k))).toString(16).padStart(2, "0")).join("");
  const PARED = [["#f6c945", "Sol"], ["#e98a6d", "Barro"], ["#8fc7b5", "Menta"], ["#e9e6dd", "Cal"]];
  const SUELO = [["damero", "Damero", 40], ["madera", "Madera", 55], ["barro", "Barro", 48]];
  function sala(st) {
    const n = 5 + ((st.m2 - 5) / 15) * 3.2, H = 4.1, S = 168 / n, X = (x, y) => 180 + (x - y) * 0.866 * S, Y = (x, y, z) => 104 + (x + y) * 0.5 * S - z * S * 0.72, P = (...a) => a.map(([x, y, z = 0]) => `${X(x, y).toFixed(1)},${Y(x, y, z).toFixed(1)}`).join(" ");
    const pol = (pts, f, e = "") => `<polygon points="${P(...pts)}" fill="${f}" ${e}/>`;
    const caja = (x, y, z, w, d, h, c) => pol([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], mezcla(c, 1.06)) + pol([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], mezcla(c, 0.9)) + pol([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], mezcla(c, 0.74));
    const pared = PARED[st.pared][0], s = SUELO[st.suelo][0]; let o = pol([[0, 0, H], [n, 0, H], [n, 0], [0, 0]], pared) + pol([[0, 0, H], [0, n, H], [0, n], [0, 0]], mezcla(pared, 0.86));
    if (s === "madera") for (let i = 0; i < n; i += 0.5) o += pol([[0, i], [n, i], [n, Math.min(n, i + 0.5)], [0, Math.min(n, i + 0.5)]], ["#b9783f", "#c98a4e", "#a96a34"][Math.round(i * 2) % 3]);
    else for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) o += pol([[i, j], [Math.min(n, i + 1), j], [Math.min(n, i + 1), Math.min(n, j + 1)], [i, Math.min(n, j + 1)]], s === "damero" ? ((i + j) % 2 ? "#22333b" : "#f4f1ea") : (i * 3 + j) % 4 ? "#c8643f" : "#b85633", s === "barro" ? 'stroke="#e9c3ab" stroke-width="1.4"' : "");
    o += pol([[0, 0, H], [n, 0, H], [n, -0.22, H], [-0.22, -0.22, H], [-0.22, n, H], [0, n, H]], "#fff");
    const v = n * 0.42; o += pol([[0, v, 1.7], [0, v + 1.7, 1.7], [0, v + 1.7, 3.4], [0, v, 3.4]], "#fff") + pol([[0, v + 0.14, 1.84], [0, v + 1.56, 1.84], [0, v + 1.56, 3.26], [0, v + 0.14, 3.26]], "#9fd8f0") + pol([[0, v + 0.8, 1.84], [0, v + 0.9, 1.84], [0, v + 0.9, 3.26], [0, v + 0.8, 3.26]], "#fff");
    if (st.tipo === "cocina") {
      const w = n - 1.5; for (let i = 0; i < Math.floor((n - 1.5) * 2); i++) for (let j = 0; j < 2; j++) o += pol([[1.5 + i * 0.5, 0, 1.3 + j * 0.45], [2 + i * 0.5, 0, 1.3 + j * 0.45], [2 + i * 0.5, 0, 1.75 + j * 0.45], [1.5 + i * 0.5, 0, 1.75 + j * 0.45]], (i + j) % 2 ? "#ffffff" : "#d9ebe6", 'stroke="#c3d3ce" stroke-width=".6"');
      o += caja(0, 0, 0, 1.3, 1.2, 3.1, "#e8edf0") + pol([[0, 1.2, 1.9], [1.3, 1.2, 1.9], [1.3, 1.2, 1.96], [0, 1.2, 1.96]], "#8fa0a8") + caja(1.5, 0, 0, w, 1, 1.15, "#1f5e4b") + caja(1.5, 0, 1.15, w, 1.06, 0.12, "#fbf7ef");
      for (let i = 1; i < w; i++) o += `<line x1="${X(1.5 + i, 1)}" y1="${Y(1.5 + i, 1, 0.05)}" x2="${X(1.5 + i, 1)}" y2="${Y(1.5 + i, 1, 1.1)}" stroke="#123c30" stroke-width="1.6"/>`;
      o += caja(n * 0.55, 0, 2.7, 1.2, 0.8, 0.35, "#c9d2d6") + caja(n * 0.55 + 0.35, 0, 3, 0.5, 0.45, 1.1, "#dfe5e8") + pol([[n * 0.55, 0.2, 1.28], [n * 0.55 + 1.1, 0.2, 1.28], [n * 0.55 + 1.1, 0.85, 1.28], [n * 0.55, 0.85, 1.28]], "#22333b");
      const ix = n * 0.42, iy = n * 0.55, iw = n * 0.42; o += caja(ix, iy, 0, iw, 1.2, 1.05, "#1f5e4b") + caja(ix - 0.12, iy - 0.12, 1.05, iw + 0.24, 1.44, 0.13, "#fbf7ef") + caja(ix + 0.3, iy + 0.35, 1.18, 0.5, 0.5, 0.4, "#ff6b3d");
      [0.2, 0.62].forEach((k) => (o += caja(ix + iw * k, iy + 1.7, 0, 0.5, 0.5, 0.62, "#f0b429")));
      [0.25, 0.75].forEach((k) => { const a = ix + iw * k, b = iy + 0.6; o += `<line x1="${X(a, b)}" y1="${Y(a, b, 4.3)}" x2="${X(a, b)}" y2="${Y(a, b, 2.8)}" stroke="#22333b" stroke-width="1.8"/><path d="M${X(a, b) - S * 0.34} ${Y(a, b, 2.4)}a${S * 0.34} ${S * 0.34} 0 0 1 ${S * 0.68} 0z" fill="#ff6b3d"/>`; });
    } else {
      for (let i = 0; i < Math.floor(n * 2); i++) for (let j = 0; j < 4; j++) o += pol([[i * 0.5, 0, j * 0.5], [i * 0.5 + 0.5, 0, j * 0.5], [i * 0.5 + 0.5, 0, j * 0.5 + 0.5], [i * 0.5, 0, j * 0.5 + 0.5]], (i + j) % 2 ? "#ffffff" : "#bfe0dc", 'stroke="#a8cbc6" stroke-width=".6"');
      const bw = Math.min(3.4, n * 0.55), mx = n - 2; o += caja(0.3, 0.3, 0, bw, 1.6, 0.95, "#ffffff") + pol([[0.5, 0.5, 0.96], [0.1 + bw, 0.5, 0.96], [0.1 + bw, 1.7, 0.96], [0.5, 1.7, 0.96]], "#6fc3df") + pol([[0.3 + bw, 0.3, 0], [0.3 + bw, 1.9, 0], [0.3 + bw, 1.9, 3.1], [0.3 + bw, 0.3, 3.1]], "#dff3fa", 'opacity=".42" stroke="#fff" stroke-width="2"');
      o += caja(mx, 0, 0, 1.7, 0.95, 1.15, "#1f5e4b") + caja(mx - 0.1, 0, 1.15, 1.9, 1.02, 0.14, "#fbf7ef") + `<ellipse cx="${X(mx + 0.85, 0.5)}" cy="${Y(mx + 0.85, 0.5, 1.32)}" rx="${S * 0.44}" ry="${S * 0.24}" fill="#fff" stroke="#cfd8d6" stroke-width="2"/>`;
      o += pol([[mx + 0.15, 0, 2], [mx + 1.5, 0, 2], [mx + 1.5, 0, 3.7], [mx + 0.15, 0, 3.7]], "#22333b") + pol([[mx + 0.25, 0, 2.1], [mx + 1.4, 0, 2.1], [mx + 1.4, 0, 3.6], [mx + 0.25, 0, 3.6]], "#cfeaf4") + pol([[n * 0.38, n * 0.5], [n * 0.82, n * 0.5], [n * 0.82, n * 0.82], [n * 0.38, n * 0.82]], "#ff6b3d") + pol([[n * 0.42, n * 0.54], [n * 0.78, n * 0.54], [n * 0.78, n * 0.78], [n * 0.42, n * 0.78]], "#ff8a62");
      const a = 0.7, b = n - 0.9; o += caja(a - 0.35, b - 0.35, 0, 0.7, 0.7, 0.6, "#f0b429") + [-34, -12, 12, 34].map((r) => `<path transform="translate(${X(a, b)} ${Y(a, b, 0.6)}) rotate(${r})" d="M0 0q-${S * 0.3}-${S * 0.7} 0-${S * 1.3} ${S * 0.3} ${S * 0.6} 0 ${S * 1.3}z" fill="${r > 0 ? "#2f8f5b" : "#237048"}"/>`).join("");
    }
    return svg("0 0 360 300", o, "dm-sala");
  }
  function reformas(root) {
    const st = { tipo: "cocina", m2: 12, pared: 0, suelo: 0 };
    root.className = "dm dm-alameda";
    root.innerHTML = `<div class="dm-scroll" tabindex="0" aria-label="Presupuesto de ejemplo"><header><p class="dm-logo">Alameda</p><div class="dm-tipo" role="group" aria-label="Qué reformas"><button type="button" data-tipo="cocina">Cocina</button><button type="button" data-tipo="bano">Baño</button></div></header><div class="dm-escena"></div><label class="dm-m2"><span>Tamaño</span><output></output><input type="range" min="5" max="20" step="1" value="12"></label><h4>Pared</h4><div class="dm-pared" role="group" aria-label="Pared"></div><h4>Suelo</h4><div class="dm-suelo" role="group" aria-label="Suelo"></div></div><div class="dm-pago"><p aria-live="polite"></p><button type="button">Pedir visita</button></div>`;
    const $ = (s) => root.querySelector(s), marca = (k) => root.querySelectorAll(`[data-${k}]`).forEach((b) => b.setAttribute("aria-pressed", b.dataset[k] === String(st[k])));
    $(".dm-pared").innerHTML = PARED.map((x, i) => `<button type="button" data-pared="${i}" style="--c:${x[0]}"><i></i>${x[1]}</button>`).join("");
    $(".dm-suelo").innerHTML = SUELO.map((x, i) => `<button type="button" data-suelo="${i}" class="s-${x[0]}"><i></i>${x[1]}</button>`).join("");
    const pinta = () => {
      $(".dm-escena").innerHTML = sala(st); $("output").textContent = st.m2 + " m²"; ["tipo", "pared", "suelo"].forEach(marca);
      const t = (st.tipo === "cocina" ? 4200 : 3100) + st.m2 * ((st.tipo === "cocina" ? 420 : 390) + SUELO[st.suelo][2]), r = (x) => eur(Math.round(x / 100) * 100);
      $(".dm-pago p").innerHTML = `<span>Entre</span><b>${r(t * 0.92)} y ${r(t * 1.12)}</b>`;
    };
    $("input").addEventListener("input", (e) => { st.m2 = +e.target.value; pinta(); });
    root.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const s = b.dataset; if (s.tipo) st.tipo = s.tipo; else if (s.pared) st.pared = +s.pared; else if (s.suelo) st.suelo = +s.suelo; else { $(".dm-pago p").innerHTML = "<b>Listo.</b><span>La empresa recibiría tu idea con medidas y acabados.</span>"; return; } pinta(); });
    pinta();
  }

  const TIPOS = { restaurante, peluqueria, reformas };
  const monta = (el, cual) => { const n = el.cloneNode(false); n.removeAttribute("inert"); el.replaceWith(n); n.dataset.demo = cual; TIPOS[cual](n); return n; };
  window.Demos = { monta, PLATOS };
  document.querySelectorAll("[data-demo]").forEach((el) => monta(el, el.dataset.demo));

  /* Selector de la portada: cambia la web del móvil y el color de toda la sección */
  const sec = document.getElementById("pruebalas");
  if (sec) sec.querySelectorAll("[data-ver]").forEach((b) => b.addEventListener("click", () => {
    if (b.getAttribute("aria-pressed") === "true") return;
    sec.dataset.tema = b.dataset.ver;
    sec.querySelectorAll("[data-ver]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    monta(sec.querySelector("[data-demo]"), b.dataset.ver);
  }));
})();
