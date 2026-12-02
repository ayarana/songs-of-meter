"use strict";

const FEET = {
  iamb:     { name: "Iamb",     adj: "iambic",    sound: ["da", "DUM"],        desc: "Weak, then strong. Rising." },
  trochee:  { name: "Trochee",  adj: "trochaic",  sound: ["DUM", "da"],        desc: "Strong, then weak. Falling." },
  anapaest: { name: "Anapaest", adj: "anapaestic",sound: ["da", "da", "DUM"],  desc: "Two weak, then strong. Galloping." },
  dactyl:   { name: "Dactyl",   adj: "dactylic",  sound: ["DUM", "da", "da"],  desc: "Strong, then two weak. Tumbling." },
  spondee:  { name: "Spondee",  adj: "spondaic",  sound: ["DUM", "DUM"],       desc: "Two strong. Heavy." }
};
const COUNTS = { 2: "dimeter", 3: "trimeter", 4: "tetrameter", 5: "pentameter", 6: "hexameter" };
const PATTERN_TO_FOOT = { wS: "iamb", Sw: "trochee", wwS: "anapaest", Sww: "dactyl", SS: "spondee" };

const POEMS = [
  { id: "hex", bg: "poison", title: "Hexameter", poet: "Henry Wadsworth Longfellow", work: "Evangeline",
    intro: "Six feet. This one isn't by Blake. It's here because English rarely stretches a line this far: five dactyls roll forward, then a trochee ends it.",
    verses: [
      { plain: "This is the forest primeval. The murmuring pines and the hemlocks",
        scan: "THIS is the | FOR est pri | ME val. The | MUR mur ing | PINES and the | HEM locks",
        name: "dactylic hexameter", foot: "dactyl",
        note: "Five dactyls (DUM-da-da), then a closing trochee (DUM-da). Watch how the bars cut through <i>primeval</i> and <i>murmuring</i>." }
    ] },
  { id: "pent", bg: "spring", title: "To Spring", poet: "William Blake", work: "Poetical Sketches",
    intro: "Five feet, ten syllables. Iambic pentameter is the most familiar line in English: da-DUM, five times.",
    verses: [
      { plain: "O thou with dewy locks, who lookest down",
        scan: "o THOU | with DEW | y LOCKS, | who LOOK | est DOWN",
        name: "iambic pentameter", foot: "iamb",
        note: "The word <i>dewy</i> is split by a bar: <i>DEW | y</i>. The strong syllable of every foot comes last." },
      { plain: "Thine angel eyes upon our western isle",
        scan: "thine AN | gel EYES | u PON | our WEST | ern ISLE",
        name: "iambic pentameter", foot: "iamb",
        note: "<i>Thine</i>, <i>eyes</i>, <i>our</i> and <i>isle</i> are one syllable each. Count sounds, not letters." }
    ] },
  { id: "tet", bg: "tyger", title: "The Tyger", poet: "William Blake", work: "Songs of Experience",
    intro: "Four feet, but only seven syllables, because the last foot has lost its weak syllable. That is catalexis.",
    verses: [
      { plain: "Tyger Tyger, burning bright",
        scan: "TY ger | TY ger, | BURN ing | BRIGHT",
        name: "catalectic trochaic tetrameter", foot: "trochee", cat: true,
        note: "Three full trochees, then a fourth that is only DUM." },
      { plain: "In the forests of the night",
        scan: "IN the | FOR ests | OF the | NIGHT",
        name: "catalectic trochaic tetrameter", foot: "trochee", cat: true,
        note: "Even small words like <i>in</i> and <i>of</i> can take the beat when the pattern calls for it." },
      { plain: "What immortal hand or eye",
        scan: "WHAT im | MOR tal | HAND or | EYE",
        name: "catalectic trochaic tetrameter", foot: "trochee", cat: true,
        note: "The line stops on a strong syllable, which gives it a hammered ending." }
    ] },
  { id: "tri", bg: "lamb", title: "The Lamb", poet: "William Blake", work: "Songs of Innocence",
    intro: "Three feet, six syllables, and nothing missing. The trochees are complete, so the line ends softly on a weak syllable.",
    verses: [
      { plain: "Little Lamb who made thee",
        scan: "LIT tle | LAMB who | MADE thee",
        name: "trochaic trimeter", foot: "trochee",
        note: "Compare with <i>Tyger Tyger</i>: the same DUM-da foot, but here the last foot is whole (no catalexis)." }
    ] },
  { id: "dim", bg: "rose", title: "The Sick Rose", poet: "William Blake", work: "Songs of Experience",
    intro: "Only two feet, and they differ: the line mixes two kinds.",
    verses: [
      { plain: "O Rose thou art sick",
        scan: "o ROSE | thou art SICK",
        name: "iambic-anapaestic dimeter", foot: "mixed",
        note: "An iamb (<i>o ROSE</i>) followed by an anapaest (<i>thou art SICK</i>). Five syllables, two beats." }
    ] },
  { id: "free", bg: "london", title: "Free verse", poet: "Walt Whitman", work: "Leaves of Grass", free: true,
    intro: "Free verse has no regular foot and no fixed number of feet. The beats are still there, but they fall where the sense and the breath put them. Set this beside the lines of Blake above.",
    verses: [
      { plain: "After the sea-ship, after the whistling winds",
        scan: "AF ter the SEA- ship, AF ter the WHIS tling WINDS",
        name: "free verse", foot: "free", free: true,
        note: "About five main beats, but no repeating pattern: the gaps between beats are uneven, and no foot name fits. Different readers may place the beats a little differently." }
    ] }
];

const _l = document.documentElement.lang.toLowerCase();
const LANG = _l.startsWith("pt") ? "pt" : _l.startsWith("es") ? "es" : "en";
const BASE = document.body.dataset.base || "";

const TEXT = {
  en: {
    cut: "cut", listen: "Listen", tryit: "Try it", showAnswer: "Show answer",
    syllables: "syllables", feetWord: "feet", lastIncomplete: " (the last one incomplete)", mainBeats: "main beats",
    freeTitle: "Free verse", freeTip: "No regular foot and no fixed count. The marked syllables are the main beats.",
    mainBeat: "Main beat", weakSyl: "Weak syllable", leansOn: "A syllable the voice leans on.", carried: "Carried along between beats.",
    noFoot: "Free verse: no foot to name.", catalectic: "catalectic", missingWeak: "DUM (the weak syllable is missing)",
    footLine: (fi, ft, pos, len, strong) => `Foot ${fi} of ${ft}, syllable ${pos} of ${len}: <i>${strong ? "strong" : "weak"}</i>`,
    lineWord: "Line", mixed: "Mixed (iamb + anapaest)", choose: "choose…",
    qTap: "1. Tap the syllables you think are <b>strong</b>.", qFoot: "2. Foot:", qMeasure: "3. Measure:", check: "Check", reveal: "Reveal",
    qStressOk: n => `Stresses: all ${n} strong syllables found.`,
    qStressNo: (g, n, b) => `Stresses: ${g} of ${n} found, ${b} wrong. Orange marks syllables you missed.`,
    qFootNone: "Foot: not chosen.", qFootNo: "Foot: not quite. Look at where the strong syllable sits in each group.",
    qMeasNone: "Measure: not chosen.", qMeasNo: "Measure: count the strong beats; that is the number of feet.",
    footWord: "Foot", measureWord: "Measure", fullName: "Full name", mixedWord: "mixed",
    hearIn: "Hear it in",
    bInfo: (n, foot, cat, syl) => `${n} ${foot.toLowerCase()}${n > 1 ? "s" : ""}${cat ? ", the last one reduced to its strong syllable" : ""} = ${syl} syllables.`,
    bNoCat: " (Catalexis cuts the weak end of the last foot, so it only applies to falling feet: DUM-da and DUM-da-da.)",
    nameOf: (adj, count, cat) => (cat ? "catalectic " : "") + adj + " " + count
  },
  pt: {
    cut: "cortado", listen: "Ouvir", tryit: "Testar", showAnswer: "Ver resposta",
    syllables: "sílabas", feetWord: "pés", lastIncomplete: " (o último incompleto)", mainBeats: "batidas principais",
    freeTitle: "Verso livre", freeTip: "Sem pé regular e sem contagem fixa. As sílabas marcadas são as batidas principais.",
    mainBeat: "Batida principal", weakSyl: "Sílaba fraca", leansOn: "Uma sílaba em que a voz se apoia.", carried: "Levada junto, entre as batidas.",
    noFoot: "Verso livre: não há pé para nomear.", catalectic: "cataléctico", missingWeak: "DUM (falta a sílaba fraca)",
    footLine: (fi, ft, pos, len, strong) => `Pé ${fi} de ${ft}, sílaba ${pos} de ${len}: <i>${strong ? "forte" : "fraca"}</i>`,
    lineWord: "Verso", mixed: "Misto (iambo + anapesto)", choose: "escolha…",
    qTap: "1. Toque nas sílabas que você acha que são <b>fortes</b>.", qFoot: "2. Pé:", qMeasure: "3. Medida:", check: "Conferir", reveal: "Revelar",
    qStressOk: n => `Tônicas: você achou as ${n} sílabas fortes.`,
    qStressNo: (g, n, b) => `Tônicas: ${g} de ${n} encontradas, ${b} erradas. Em laranja estão as sílabas que faltaram.`,
    qFootNone: "Pé: não escolhido.", qFootNo: "Pé: ainda não. Veja onde fica a sílaba forte em cada grupo.",
    qMeasNone: "Medida: não escolhida.", qMeasNo: "Medida: conte as batidas fortes; esse é o número de pés.",
    footWord: "Pé", measureWord: "Medida", fullName: "Nome completo", mixedWord: "misto",
    hearIn: "Ouça em",
    bInfo: (n, foot, cat, syl) => `${n} ${foot.toLowerCase()}${n > 1 ? "s" : ""}${cat ? ", o último reduzido à sílaba forte" : ""} = ${syl} sílabas.`,
    bNoCat: " (A catalexia corta o fim fraco do último pé, então só vale para pés descendentes: DUM-da e DUM-da-da.)",
    nameOf: (adj, count, cat) => count + " " + adj + (cat ? " cataléctico" : "")
  },
  es: {
    cut: "cortado", listen: "Escuchar", tryit: "Probar", showAnswer: "Ver respuesta",
    syllables: "sílabas", feetWord: "pies", lastIncomplete: " (el último incompleto)", mainBeats: "pulsos principales",
    freeTitle: "Verso libre", freeTip: "Sin pie regular y sin cuenta fija. Las sílabas marcadas son los pulsos principales.",
    mainBeat: "Pulso principal", weakSyl: "Sílaba débil", leansOn: "Una sílaba en la que la voz se apoya.", carried: "Llevada entre los pulsos.",
    noFoot: "Verso libre: no hay pie que nombrar.", catalectic: "cataléctico", missingWeak: "DUM (falta la sílaba débil)",
    footLine: (fi, ft, pos, len, strong) => `Pie ${fi} de ${ft}, sílaba ${pos} de ${len}: <i>${strong ? "fuerte" : "débil"}</i>`,
    lineWord: "Verso", mixed: "Mixto (yambo + anapesto)", choose: "elige…",
    qTap: "1. Toca las sílabas que creas que son <b>fuertes</b>.", qFoot: "2. Pie:", qMeasure: "3. Medida:", check: "Comprobar", reveal: "Revelar",
    qStressOk: n => `Acentos: encontraste las ${n} sílabas fuertes.`,
    qStressNo: (g, n, b) => `Acentos: ${g} de ${n} encontradas, ${b} erróneas. En naranja están las sílabas que faltaron.`,
    qFootNone: "Pie: no elegido.", qFootNo: "Pie: todavía no. Mira dónde está la sílaba fuerte en cada grupo.",
    qMeasNone: "Medida: no elegida.", qMeasNo: "Medida: cuenta los pulsos fuertes; ese es el número de pies.",
    footWord: "Pie", measureWord: "Medida", fullName: "Nombre completo", mixedWord: "mixto",
    hearIn: "Escúchalo en",
    bInfo: (n, foot, cat, syl) => `${n} ${foot.toLowerCase()}${n > 1 ? "s" : ""}${cat ? ", el último reducido a su sílaba fuerte" : ""} = ${syl} sílabas.`,
    bNoCat: " (La catalexis corta el final débil del último pie, así que solo vale para pies descendentes: DUM-da y DUM-da-da.)",
    nameOf: (adj, count, cat) => count + " " + adj + (cat ? " cataléctico" : "")
  }
};
const T = TEXT[LANG];

const PT_FEET = {
  iamb: { name: "Iambo", adj: "iâmbico", desc: "Fraca, depois forte. Ascendente." },
  trochee: { name: "Troqueu", adj: "trocaico", desc: "Forte, depois fraca. Descendente." },
  anapaest: { name: "Anapesto", adj: "anapéstico", desc: "Duas fracas, depois forte. Galope." },
  dactyl: { name: "Dátilo", adj: "datílico", desc: "Forte, depois duas fracas. Queda." },
  spondee: { name: "Espondeu", adj: "espondaico", desc: "Duas fortes. Pesado." }
};
const PT_COUNTS = { 2: "dímetro", 3: "trímetro", 4: "tetrâmetro", 5: "pentâmetro", 6: "hexâmetro" };
const PT_POEMS = {
  hex: { title: "Hexâmetro",
    intro: "Seis pés. Este não é de Blake. Está aqui porque o inglês raramente estica um verso tanto: cinco dátilos rolam adiante e um troqueu fecha o verso.",
    names: ["hexâmetro datílico"],
    notes: ["Cinco dátilos (DUM-da-da) e um troqueu final (DUM-da). Veja como as barras cortam <i>primeval</i> e <i>murmuring</i>."] },
  pent: { title: "To Spring",
    intro: "Cinco pés, dez sílabas. O pentâmetro iâmbico é o verso mais familiar do inglês: da-DUM, cinco vezes.",
    names: ["pentâmetro iâmbico", "pentâmetro iâmbico"],
    notes: ["A palavra <i>dewy</i> é cortada por uma barra: <i>DEW | y</i>. A sílaba forte de cada pé vem por último.",
            "<i>Thine</i>, <i>eyes</i>, <i>our</i> e <i>isle</i> têm uma sílaba cada. Conte sons, não letras."] },
  tet: { title: "The Tyger",
    intro: "Quatro pés, mas só sete sílabas, porque o último pé perdeu a sílaba fraca. Isso é catalexia.",
    names: ["tetrâmetro trocaico cataléctico", "tetrâmetro trocaico cataléctico", "tetrâmetro trocaico cataléctico"],
    notes: ["Três troqueus completos e um quarto que é só DUM.",
            "Até palavras pequenas como <i>in</i> e <i>of</i> podem receber a batida quando o padrão pede.",
            "O verso para numa sílaba forte, o que dá a ele um final de martelada."] },
  tri: { title: "The Lamb",
    intro: "Três pés, seis sílabas e nada faltando. Os troqueus estão completos, então o verso termina suave, numa sílaba fraca.",
    names: ["trímetro trocaico"],
    notes: ["Compare com <i>Tyger Tyger</i>: o mesmo pé DUM-da, mas aqui o último pé está inteiro (sem catalexia)."] },
  dim: { title: "The Sick Rose",
    intro: "Só dois pés, e eles são diferentes: o verso mistura dois tipos.",
    names: ["dímetro iâmbico-anapéstico"],
    notes: ["Um iambo (<i>o ROSE</i>) seguido de um anapesto (<i>thou art SICK</i>). Cinco sílabas, duas batidas."] },
  free: { title: "Verso livre",
    intro: "O verso livre não tem pé regular nem número fixo de pés. As batidas continuam lá, mas caem onde o sentido e a respiração as colocam. Compare com os versos de Blake acima.",
    names: ["verso livre"],
    notes: ["Cerca de cinco batidas principais, sem padrão que se repita: os intervalos entre elas são desiguais e nenhum nome de pé serve. Leitores diferentes podem marcar as batidas um pouco diferente."] }
};
const ES_FEET = {
  iamb: { name: "Yambo", adj: "yámbico", desc: "Débil, luego fuerte. Ascendente." },
  trochee: { name: "Troqueo", adj: "trocaico", desc: "Fuerte, luego débil. Descendente." },
  anapaest: { name: "Anapesto", adj: "anapéstico", desc: "Dos débiles, luego fuerte. Galope." },
  dactyl: { name: "Dáctilo", adj: "dactílico", desc: "Fuerte, luego dos débiles. Caída." },
  spondee: { name: "Espondeo", adj: "espondaico", desc: "Dos fuertes. Pesado." }
};
const ES_COUNTS = { 2: "dímetro", 3: "trímetro", 4: "tetrámetro", 5: "pentámetro", 6: "hexámetro" };
const ES_POEMS = {
  hex: { title: "Hexámetro",
    intro: "Seis pies. Este no es de Blake. Está aquí porque el inglés rara vez estira tanto un verso: cinco dáctilos avanzan rodando y un troqueo lo cierra.",
    names: ["hexámetro dactílico"],
    notes: ["Cinco dáctilos (DUM-da-da) y un troqueo final (DUM-da). Mira cómo las barras cortan <i>primeval</i> y <i>murmuring</i>."] },
  pent: { title: "To Spring",
    intro: "Cinco pies, diez sílabas. El pentámetro yámbico es el verso más familiar del inglés: da-DUM, cinco veces.",
    names: ["pentámetro yámbico", "pentámetro yámbico"],
    notes: ["La palabra <i>dewy</i> queda cortada por una barra: <i>DEW | y</i>. La sílaba fuerte de cada pie va al final.",
            "<i>Thine</i>, <i>eyes</i>, <i>our</i> e <i>isle</i> tienen una sílaba cada una. Cuenta sonidos, no letras."] },
  tet: { title: "The Tyger",
    intro: "Cuatro pies, pero solo siete sílabas, porque el último pie perdió la sílaba débil. Eso es catalexis.",
    names: ["tetrámetro trocaico cataléctico", "tetrámetro trocaico cataléctico", "tetrámetro trocaico cataléctico"],
    notes: ["Tres troqueos completos y un cuarto que es solo DUM.",
            "Hasta palabras pequeñas como <i>in</i> y <i>of</i> pueden recibir el pulso cuando el patrón lo pide.",
            "El verso termina en una sílaba fuerte, lo que le da un final de martillazo."] },
  tri: { title: "The Lamb",
    intro: "Tres pies, seis sílabas y nada que falte. Los troqueos están completos, así que el verso termina suave, en una sílaba débil.",
    names: ["trímetro trocaico"],
    notes: ["Compáralo con <i>Tyger Tyger</i>: el mismo pie DUM-da, pero aquí el último pie está entero (sin catalexis)."] },
  dim: { title: "The Sick Rose",
    intro: "Solo dos pies, y son distintos: el verso mezcla dos tipos.",
    names: ["dímetro yámbico-anapéstico"],
    notes: ["Un yambo (<i>o ROSE</i>) seguido de un anapesto (<i>thou art SICK</i>). Cinco sílabas, dos pulsos."] },
  free: { title: "Verso libre",
    intro: "El verso libre no tiene pie regular ni un número fijo de pies. Los pulsos siguen ahí, pero caen donde el sentido y la respiración los colocan. Compáralo con los versos de Blake de arriba.",
    names: ["verso libre"],
    notes: ["Unos cinco pulsos principales, sin un patrón que se repita: los intervalos entre ellos son desiguales y ningún nombre de pie sirve. Distintos lectores pueden marcar los pulsos de forma algo distinta."] }
};
const L10N = {
  pt: { feet: PT_FEET, counts: PT_COUNTS, poems: PT_POEMS },
  es: { feet: ES_FEET, counts: ES_COUNTS, poems: ES_POEMS }
};
if (L10N[LANG]) {
  const L = L10N[LANG];
  Object.entries(L.feet).forEach(([k, v]) => Object.assign(FEET[k], v));
  Object.assign(COUNTS, L.counts);
  POEMS.forEach(p => {
    const o = L.poems[p.id];
    p.title = o.title; p.intro = o.intro;
    p.verses.forEach((v, i) => { v.name = o.names[i]; v.note = o.notes[i]; });
  });
}

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

function parseVerse(v) {
  const syl = [];
  const groups = v.scan.split("|").map(g => g.trim().split(/\s+/).filter(Boolean));
  let pos = 0;
  const plain = v.plain;
  const feet = groups.map(g => {
    const out = [];
    g.forEach(tok => {
      while (plain[pos] === " ") pos++;
      const text = plain.substr(pos, tok.length);
      if (text.length !== tok.length) console.warn("Scan mismatch", v.plain, tok);
      pos += tok.length;
      const strong = /[A-Z]/.test(tok.replace(/[^A-Za-z]/g, "")) && tok.replace(/[^A-Za-z]/g, "") === tok.replace(/[^A-Za-z]/g, "").toUpperCase();
      const s = { text, strong, wordEnd: pos >= plain.length || plain[pos] === " " };
      out.push(s); syl.push(s);
    });
    return out;
  });
  if (pos < plain.replace(/\s+$/, "").length) console.warn("Unscanned text left", v.plain);
  return { feet, syl };
}

function footKey(f) {
  if (f.length === 1 && f[0].strong) return "trochee";
  return PATTERN_TO_FOOT[f.map(s => s.strong ? "S" : "w").join("")] || null;
}

const capital = s => s.charAt(0).toUpperCase() + s.slice(1);

let verseSeq = 0;
function renderVerse(v, poem) {
  const { feet, syl } = parseVerse(v);
  const node = el("article", "verse" + (v.free ? " free" : ""));
  node.dataset.id = "v" + (++verseSeq);
  node._v = v; node._syl = [];
  node._scale = SCALES[poem.id] || SCALES.base;
  const line = el("div", "line");
  line.tabIndex = -1;
  const total = feet.length;
  const verseTip = v.free
    ? `<b>${T.freeTitle}</b><br>${T.freeTip}<br><span class="dim">${syl.length} ${T.syllables} · ${syl.filter(s => s.strong).length} ${T.mainBeats}</span>`
    : `<b>${capital(v.name)}</b><br>${total} ${T.feetWord}${v.cat ? T.lastIncomplete : ""} · ${syl.length} ${T.syllables}`;
  line._tip = { html: verseTip, color: "#b79a64" };

  if (v.free) {
    syl.forEach(s => line.append(makeSyl(s, null, null, 0, 0, v, node, syl.length)));
  } else {
    feet.forEach((f, i) => {
      const key = footKey(f);
      const fe = el("span", "foot" + (key ? " t-" + key : ""));
      f.forEach(s => fe.append(makeSyl(s, key, f, i, total, v, node, syl.length, v.cat && i === total - 1)));
      if (key) fe.append(el("span", "flabel", (v.cat && i === total - 1) ? FEET[key].name.toLowerCase() + ` (${T.cut})` : FEET[key].name.toLowerCase()));
      line.append(fe);
      if (i < total - 1) line.append(el("span", "bar", "|"));
    });
  }
  node.append(line);

  const meta = el("div", "vmeta");
  meta.append(Object.assign(el("span", "vname", capital(v.name) + `<i>${syl.length} ${T.syllables}</i>`), { _tip: line._tip }));
  const listen = el("button", "btn sm", T.listen); listen.type = "button";
  listen.onclick = () => playVerse(node, feet);
  meta.append(listen);
  if (!v.free) {
    const tryit = el("button", "btn sm", T.tryit); tryit.type = "button";
    tryit.onclick = () => toggleQuiz(node, tryit);
    meta.append(tryit);
  }
  node.append(meta);
  if (!v.free) node.append(buildQuiz(node, v, feet));
  node.append(el("p", "vnote", v.note));
  node._feet = feet;
  return node;
}

function makeSyl(s, key, footSyls, fi, ftotal, v, node, nsyl, truncated) {
  const e = el("span", "syl " + (s.strong ? "S" : "w") + (s.wordEnd ? " wend" : ""), s.text);
  e.dataset.mark = s.strong ? "DUM" : "da";
  e.tabIndex = 0;
  const pos = footSyls ? footSyls.indexOf(s) + 1 : 0;
  let html;
  if (v.free) {
    html = `<b>${s.strong ? T.mainBeat : T.weakSyl}</b><br>${s.strong ? T.leansOn : T.carried}<br><span class="dim">${T.noFoot}</span>`;
  } else {
    const F = FEET[key];
    const shape = truncated ? T.missingWeak : F.sound.join("-");
    html = `<b>${F.name}${truncated ? ` (${T.catalectic})` : ""}</b> <span class="dim">${shape}</span><br>` +
      T.footLine(fi + 1, ftotal, pos, footSyls.length, s.strong) + "<br>" +
      `<span class="dim">${T.lineWord}: ${v.name}</span>`;
  }
  e._tip = { html, color: key ? `var(--c-${key})` : "#b79a64" };
  e.dataset.strong = s.strong ? "1" : "";
  node._syl.push(e);
  return e;
}

const tip = $("#tip");
function showTip(t, x, y) {
  tip.innerHTML = t.html; tip.style.setProperty("--tc", t.color); tip.hidden = false;
  const r = tip.getBoundingClientRect();
  let left = Math.min(x + 14, innerWidth - r.width - 8);
  let top = y + 18; if (top + r.height > innerHeight - 8) top = y - r.height - 14;
  tip.style.left = Math.max(8, left) + "px"; tip.style.top = Math.max(8, top) + "px";
}
const hideTip = () => { tip.hidden = true; };
function tipTarget(t) { return t.closest ? t.closest(".syl, .vname, .line") : null; }
document.addEventListener("pointermove", e => {
  const t = tipTarget(e.target);
  if (t && t._tip && !t.closest(".quiz")) showTip(t._tip, e.clientX, e.clientY); else hideTip();
});
document.addEventListener("pointerdown", e => {
  if (e.pointerType === "mouse") return;
  const t = tipTarget(e.target);
  if (t && t._tip && !t.closest(".quiz")) { showTip(t._tip, e.clientX, e.clientY); clearTimeout(tip._h); tip._h = setTimeout(hideTip, 3500); }
  else hideTip();
});
document.addEventListener("focusin", e => {
  const t = tipTarget(e.target);
  if (t && t._tip && !t.closest(".quiz")) { const r = t.getBoundingClientRect(); showTip(t._tip, r.left, r.bottom - 14); }
});
document.addEventListener("focusout", hideTip);
document.addEventListener("scroll", hideTip, { passive: true });

let actx = null;
let speed = 1;
const tempoEl = document.getElementById("tempo");
if (tempoEl) tempoEl.addEventListener("input", () => { speed = Number(tempoEl.value); });
const PARTIALS = [[1, 1], [2, 0.5], [3, 0.28], [4, 0.14], [5, 0.07], [6, 0.03]];
const MODES = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  mixolydian: [0, 2, 4, 5, 7, 9, 10]
};
const SCALES = {
  hex: { tonic: 146.83, mode: "dorian" },
  pent: { tonic: 196.0, mode: "major" },
  tet: { tonic: 164.81, mode: "phrygian", heart: true, footMs: 1300, accel: 0.93 },
  tri: { tonic: 174.61, mode: "major" },
  dim: { tonic: 110.0, mode: "minor" },
  free: { tonic: 146.83, mode: "mixolydian" },
  base: { tonic: 130.81, mode: "major" }
};
function degreeFreq(scale, degree, octave) {
  const steps = MODES[scale.mode];
  const semis = steps[degree % 7] + 12 * Math.floor(degree / 7) + 12 * octave;
  return scale.tonic * Math.pow(2, semis / 12);
}
function noteFor(scale, strong) {
  return strong ? degreeFreq(scale, 0, 0) : degreeFreq(scale, 2, -1);
}
function ensureAudio() {
  actx = actx || new (window.AudioContext || window.webkitAudioContext)();
  if (actx.state === "suspended") actx.resume();
}
function piano(when, strong, freq, hold = 1) {
  const peak = strong ? 0.4 : 0.13;
  const ring = (strong ? 1.9 : 1.0) * hold;
  const master = actx.createGain();
  const tone = actx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.setValueAtTime(Math.max(3000, freq * 9), when);
  tone.frequency.exponentialRampToValueAtTime(Math.max(900, freq * 3), when + ring);
  master.gain.setValueAtTime(0.0001, when);
  master.gain.exponentialRampToValueAtTime(peak, when + 0.006);
  master.gain.exponentialRampToValueAtTime(peak * 0.35, when + 0.25);
  master.gain.exponentialRampToValueAtTime(0.0001, when + ring);
  master.connect(tone).connect(actx.destination);
  PARTIALS.forEach(([n, amp], i) => {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = "sine";
    o.frequency.value = freq * n * (1 + 0.0004 * n * n);
    g.gain.setValueAtTime(amp, when);
    g.gain.exponentialRampToValueAtTime(0.0001, when + ring / (1 + i * 0.6));
    o.connect(g).connect(master);
    o.start(when);
    o.stop(when + ring + 0.05);
  });
}
function flash(e, at, d) {
  setTimeout(() => e.classList.add("playing"), at * 1000 + 50);
  setTimeout(() => e.classList.remove("playing"), (at + d) * 1000 + 50);
}
function thump(when, strong) {
  const o = actx.createOscillator(), g = actx.createGain();
  const start = strong ? 95 : 78, end = strong ? 42 : 38;
  const peak = strong ? 0.6 : 0.3, len = strong ? 0.32 : 0.22;
  o.type = "sine";
  o.frequency.setValueAtTime(start, when);
  o.frequency.exponentialRampToValueAtTime(end, when + len);
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(peak, when + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, when + len);
  o.connect(g).connect(actx.destination);
  o.start(when);
  o.stop(when + len + 0.05);
}
function punctPause(text) {
  if (!text) return 0;
  if (/[.!?;:]["')\]]*$/.test(text)) return 0.6 / speed;
  if (/[,—–]["')\]]*$/.test(text)) return 0.35 / speed;
  return 0;
}
function schedule(items, scale, footMs = 1020) {
  ensureAudio();
  const t0 = actx.currentTime + 0.05;
  const base = (scale.footMs || footMs) / 1000 / speed;
  let t = 0;
  items.forEach(({ syls, els }, fi) => {
    const fd = scale.heart ? base * Math.pow(scale.accel, fi) : base;
    const n = Math.max(syls.length, 2);
    let extra = 0;
    syls.forEach((s, i) => {
      const at = t + extra + (scale.heart ? (i === 0 ? 0 : 0.3 * fd + 0.08 * (i - 1)) : fd * (i / n));
      const last = fi === items.length - 1 && i === syls.length - 1;
      const d = (scale.heart ? 0.25 : fd / n) * (last ? 1.6 : 1);
      const freq = noteFor(scale, s.strong);
      if (scale.heart) {
        thump(t0 + at, s.strong);
        piano(t0 + at, s.strong, freq, last ? 1.6 : 1);
      } else {
        piano(t0 + at, s.strong, freq, last ? 1.6 : 1);
      }
      flash(els[i], at, d);
      if (!(fi === items.length - 1 && i === syls.length - 1)) extra += punctPause(s.text);
    });
    t += fd + extra;
  });
}
function playVerse(node, feet) {
  const scale = node._scale;
  if (node._v.free) {
    ensureAudio();
    const t0 = actx.currentTime + 0.05;
    let t = 0;
    node._syl.forEach(e => {
      const strong = !!e.dataset.strong;
      const d = (strong ? 0.7 : 0.34) / speed;
      const last = e === node._syl[node._syl.length - 1];
      piano(t0 + t, strong, noteFor(scale, strong), last ? 1.6 : 1);
      flash(e, t, d);
      t += d + (e !== node._syl[node._syl.length - 1] ? punctPause(e.textContent.trim()) : 0);
    });
    return;
  }
  let k = 0;
  schedule(feet.map(f => ({ syls: f, els: f.map(() => node._syl[k++]) })), scale);
}

function buildQuiz(node, v, feet) {
  const box = el("div", "quizbox");
  const footOpts = Object.entries(FEET).map(([k, F]) => `<option value="${k}">${F.name}</option>`).join("") + `<option value="mixed">${T.mixed}</option>`;
  const cntOpts = Object.entries(COUNTS).map(([n, w]) => `<option value="${n}">${w} (${n})</option>`).join("");
  box.innerHTML = `<div>${T.qTap}</div>
    <div class="row"><label>${T.qFoot} <select class="qf"><option value="">${T.choose}</option>${footOpts}</select></label>
    <label>${T.qMeasure} <select class="qc"><option value="">${T.choose}</option>${cntOpts}</select></label></div>
    <div class="row"><button class="btn sm qcheck" type="button">${T.check}</button><button class="btn sm qshow" type="button">${T.reveal}</button></div>
    <div class="qfeed" aria-live="polite"></div>`;
  $(".qcheck", box).onclick = () => checkQuiz(node, v, feet, box);
  $(".qshow", box).onclick = () => { toggleQuiz(node, $(".vmeta .btn:last-child", node)); };
  return box;
}
function toggleQuiz(node, btn) {
  const on = node.classList.toggle("quiz");
  btn.textContent = on ? T.showAnswer : T.tryit;
  node._syl.forEach(e => {
    e.classList.remove("guess", "right", "wrong", "missed");
    e.onclick = on ? () => { e.classList.toggle("guess"); e.classList.remove("right", "wrong", "missed"); } : null;
  });
  $(".qfeed", node).textContent = "";
  hideTip();
}
function checkQuiz(node, v, feet, box) {
  let good = 0, bad = 0;
  node._syl.forEach(e => {
    const g = e.classList.contains("guess"), s = !!e.dataset.strong;
    e.classList.remove("right", "wrong", "missed");
    if (g && s) { e.classList.add("right"); good++; }
    else if (g && !s) { e.classList.add("wrong"); bad++; }
    else if (!g && s) e.classList.add("missed");
  });
  const strongTotal = node._syl.filter(e => e.dataset.strong).length;
  const f = $(".qf", box).value, c = $(".qc", box).value;
  const footOk = f === (v.foot), countOk = Number(c) === feet.length;
  const msg = [];
  msg.push(good === strongTotal && !bad
    ? `<span class="ok">${T.qStressOk(strongTotal)}</span>`
    : `<span class="no">${T.qStressNo(good, strongTotal, bad)}</span>`);
  msg.push(!f ? T.qFootNone : footOk ? `<span class="ok">${T.footWord}: ${v.foot === "mixed" ? T.mixedWord : FEET[v.foot].name} ✓</span>` : `<span class="no">${T.qFootNo}</span>`);
  msg.push(!c ? T.qMeasNone : countOk ? `<span class="ok">${T.measureWord}: ${COUNTS[feet.length]} ✓</span>` : `<span class="no">${T.qMeasNo}</span>`);
  if (good === strongTotal && !bad && footOk && countOk) msg.push(`<span class="ok">${T.fullName}: <b>${v.name}</b></span>`);
  $(".qfeed", box).innerHTML = msg.join("<br>");
}

function buildPoems() {
  const host = $("#poems");
  POEMS.forEach(p => {
    const sec = el("section", "poem"); sec.id = "ex-" + p.id; sec.dataset.bg = p.bg;
    const panel = el("div", "panel");
    panel.append(el("div", "poem-head", `${p.poet} · ${p.work}`));
    panel.append(el("h3", "poem-title", p.title));
    panel.append(el("p", "poem-intro", p.intro));
    p.verses.forEach(v => panel.append(renderVerse(v, p)));
    sec.append(panel); host.append(sec);
  });
}

function buildFeetCards() {
  const host = $("#feetCards");
  Object.entries(FEET).forEach(([k, F]) => {
    const b = el("button", "fcard", `<div class="fname">${F.name}</div><div class="fsound">${F.sound.map(s => s === "DUM" ? "<b>DUM</b>" : s).join("-")}</div><div class="fdesc">${F.desc}</div>`);
    b.type = "button"; b.style.setProperty("--fc", `var(--c-${k})`);
    b.onclick = () => {
      const items = [];
      for (let i = 0; i < 4; i++) items.push({ syls: F.sound.map(s => ({ strong: s === "DUM" })), els: F.sound.map(() => document.createElement("i")) });
      schedule(items, SCALES.base, 930); b.classList.add("playing"); setTimeout(() => b.classList.remove("playing"), 930 / speed * 4 + 100);
    };
    host.append(b);
  });
}

function buildBuilder() {
  const bf = $("#bFoot"), bc = $("#bCount"), cat = $("#bCat");
  bf.innerHTML = Object.entries(FEET).map(([k, F]) => `<option value="${k}">${F.name}</option>`).join("");
  bc.innerHTML = Object.entries(COUNTS).map(([n, w]) => `<option value="${n}">${w} (${n})</option>`).join("");
  bf.value = "iamb"; bc.value = "5";
  const falling = k => k === "trochee" || k === "dactyl";
  function update() {
    const k = bf.value, n = Number(bc.value), F = FEET[k];
    cat.disabled = !falling(k); if (cat.disabled) cat.checked = false;
    const isCat = cat.checked;
    const feetArr = [];
    for (let i = 0; i < n; i++) feetArr.push(isCat && i === n - 1 ? ["DUM"] : F.sound);
    const syl = feetArr.reduce((a, f) => a + f.length, 0);
    $("#bName").textContent = T.nameOf(F.adj, COUNTS[n], isCat);
    $("#bPattern").innerHTML = feetArr.map(f => f.map(s => s === "DUM" ? "<b>DUM</b>" : s).join(" ")).join(" | ");
    $("#bInfo").textContent = T.bInfo(n, F.name, isCat, syl) + (falling(k) ? "" : T.bNoCat);

    const ex = POEMS.find(p => p.verses.some(v => v.foot === k && !v.free && v.name === $("#bName").textContent));
    if (ex) { const a = el("a", null, ` ${T.hearIn} <i>${ex.title}</i>.`); a.href = "#ex-" + ex.id; $("#bInfo").append(a); }
  }
  [bf, bc, cat].forEach(x => x.addEventListener("change", update));
  update();
}

function buildCompare() {
  const host = $("#compare");
  [["tet", "The Tyger"], ["tri", "The Lamb"]].forEach(([pid, title]) => {
    const p = POEMS.find(x => x.id === pid);
    const vn = renderVerse(p.verses[0], p);
    $(".vnote", vn).remove();
    vn.prepend(el("p", "poem-head", title));
    host.append(vn);
  });
}

$$("[data-toggle]").forEach(cb => {
  const apply = () => document.body.classList.toggle(cb.dataset.toggle, cb.checked);
  cb.addEventListener("change", apply); apply();
});

function initBackgrounds() {
  const layers = $$(".bg-layer");
  const good = {};
  let cur = 0, shown = null, lastGood = null;
  const secs = $$("section[data-bg]");
  const names = [...new Set(secs.map(s => s.dataset.bg))];
  const ready = Promise.all(names.map(n => new Promise(res => {
    const im = new Image(); im.onload = () => { good[n] = true; res(); }; im.onerror = res; im.src = `${BASE}images/${n}.jpg`;
  })));
  function show(name) {
    if (!good[name]) name = lastGood || Object.keys(good)[0];
    if (!name || name === shown) return;
    shown = lastGood = name;
    const next = layers[cur ^ 1]; next.style.backgroundImage = `url(${BASE}images/${name}.jpg)`;
    next.classList.add("on"); layers[cur].classList.remove("on"); cur ^= 1;
  }
  ready.then(() => {
    let active = secs[0];
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { active = en.target; show(active.dataset.bg); } });
    }, { rootMargin: "-45% 0px -45% 0px" });
    secs.forEach(s => io.observe(s));
    show(secs[0].dataset.bg);
  });
}

buildFeetCards();
buildPoems();
buildBuilder();
buildCompare();
initBackgrounds();

function setNavHeight() {
  const h = document.querySelector(".topnav");
  if (h) document.documentElement.style.setProperty("--nav-h", h.offsetHeight + "px");
}
setNavHeight();
addEventListener("resize", setNavHeight);
addEventListener("load", setNavHeight);
