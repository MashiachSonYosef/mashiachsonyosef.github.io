#!/usr/bin/env node
// RUN: tree
// GUARDS: legend-keys-rule-v1-an-entry-shows-the-abbreviations-that-stand-in-it-by-its-own-dictionarys-list
// LEDGER: -
// no frame letter. A check reads the files of data/legend-keys-v1/ and what they are made from, and writes nothing.
//
// UNDER A DICTIONARY'S ENTRY STAND ONLY THE ABBREVIATIONS THAT APPEAR IN IT, EACH IN THE SOURCE'S OWN WORDS (ship 45, 23
// December 2026). BDB's list and the place of each abbreviation in the store's BDB rows are the corpus lane's (relay v247).
//
//   K1  the files a card fetches are the pin's, none more and none fewer, and each file they are made from that is kept
//       here has the pin's bytes
//   K2  bdb.json gives the 892 lines of the lane's list in their order, each as the letter says to show it, and the credit
//       the letter gives, with its license's address
//   K3  for every BDB entry the place card holds, the lines are those of the lane's pieces and doubts and no other, the
//       held keys apart, and both lines of every doubt stand together. The entry's row is found here by its text (the
//       longest row of the store the entry's own text ends with), not by the list the bake reads, so the two roads must
//       meet; and an opening's lines are those that stand in the record's opening paragraph
//   K4  an entry that is no row of the store has the lane's own rule for its lines: its text is the card's, each piece's
//       letters stand at their place in it, and it is marked in by_the_rule, as no entry with a row is
//   K5  every key held back is one the lane's rule gives, at its place, and the unabridged edition writes the word out as
//       the record quotes it; none of them is printed
//   K6  strongs.json is his own list and his own two sentences, as his legend quotes his page 4
//   K8  and his own words stand in it for each entry whose served text the store's facts call damaged (strongs_definition, on
//       every row of the Open Scriptures file; plus, where the card's record of the entry notes no lost sign), as the fact quotes them
//   K9  every row of the store in either BDB has in r/ the lines the lane's list gives that row and no other, under its key
//       and its number among the key's rows; a line short is one the record of held keys holds back
//   K7  every source the place card draws is named in data/legends/on-the-cards-v1.json with a legend that is here, and a
//       source said to name nothing has the reason beside it
//
// Usage: node tools/check-legend-keys-v1.mjs      (about 6 seconds)
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DATA = join(dirname(fileURLToPath(import.meta.url)), "..", "data");
const KEYS = join(DATA, "legend-keys-v1"), LANE = join(DATA, "bdb-abbreviations", "bdb-abbreviations-v1"), PAGE = join(DATA, "place-answers-v1", "page");
let bad = 0;
const check = (name, ok, said = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${name}${said ? `  ·  ${said}` : ""}`); };
const some = (xs) => (xs.length ? `${xs.length} found wrong: ${xs.slice(0, 3).join(" | ")}` : "");
const nf = (n) => n.toLocaleString("en-US");
const read = (p) => { const b = readFileSync(p); return (/\.(?:gz|bin)$/u.test(p) ? gunzipSync(b) : b).toString("utf8"); };
const json = (p) => JSON.parse(read(p));
const lines = (p) => read(p).split("\n").filter(Boolean).map((l) => JSON.parse(l));
const sha = (b) => createHash("sha256").update(b).digest("hex");
if (!existsSync(join(PAGE, "index.json"))) { console.log("  --  not judged: the card's files are not made on this disk (tools/make-place-answers-v1.sh)"); process.exit(3); }

// ---- K1
const PIN = json(join(KEYS, "PIN.json")), served = new Map();
{
  const wrong = [];
  const here = readdirSync(KEYS, { recursive: true, withFileTypes: true }).filter((x) => x.isFile()).map((x) => join(x.parentPath || x.path, x.name).slice(KEYS.length + 1)).filter((x) => x !== "PIN.json").sort((a, b) => (a < b ? -1 : 1));
  for (const f of here) served.set(f, readFileSync(join(KEYS, f)));
  const list = here.map((f) => `${f}\t${served.get(f).length}\t${sha(served.get(f))}\n`).join("");
  if (here.length !== PIN.files.n || sha(list) !== PIN.files.sha256_of_the_list) wrong.push(`${here.length} files (the pin has ${PIN.files.n}) whose bytes are not the pin's`);
  for (const [k, f] of Object.entries(PIN.made_from)) if (/^data\//u.test(f.file) && sha(readFileSync(join(DATA, "..", f.file))) !== f.sha256) wrong.push(`${f.file} (${k}) is not the file the keys were made from`);
  check("K1 the files a card fetches are the pin's, and so is each file here they are made from", wrong.length === 0, some(wrong) || `${here.length} files, ${nf(PIN.files.bytes)} bytes`);
}
// ---- K2
const LIST = json(join(LANE, "bdb-abbreviations-v1.json")).lines, B = JSON.parse(served.get("bdb.json"));
{
  const wrong = [];
  for (const o of LIST) {
    let s = o.reading || o.line; while (s.endsWith(",") || s.endsWith(";")) s = s.slice(0, -1);
    if (o.id_is && o.meaning.startsWith("Id.")) {
      const who = o.id_is.endsWith(".") ? o.id_is.slice(0, -1) : o.id_is, at = s.indexOf("Id."); if (at < 0) wrong.push(`line ${o.n}: no «Id.» to read`);
      s = s.includes("= Id.") ? s.replaceAll("= Id.", `= ${who}`) : s.slice(0, at) + who + s.slice(at + 3);
    }
    if (B.lines[o.n] !== s) wrong.push(`line ${o.n}: «${B.lines[o.n]}», not «${s}»`);
  }
  if (B.lines.length !== 893 || LIST.length !== 892) wrong.push(`${B.lines.length - 1} lines, the list has ${LIST.length}`);
  const c = B.credit; if (c.words !== "Abbreviations: Brown, Driver and Briggs, 1906. Typed text: English Wikisource, CC BY-SA 4.0." || c.license_href !== "https://creativecommons.org/licenses/by-sa/4.0/" || !c.words.includes(c.license)) wrong.push("the credit is not the letter's");
  if (!/Wikisource|wikisource/u.test(c.source_href) || !/^Changed here: /u.test(c.changed)) wrong.push("the source's address or the changes made are not said, which the license asks");
  check("K2 the 892 lines of BDB's list stand in order, each as the letter says to show it, with the letter's credit", wrong.length === 0, some(wrong));
}
// ---- K3 to K5
{
  const NAMED = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'", "&emsp;": " ", "&nbsp;": " " };
  const plain = (s) => String(s).replace(/&#x([0-9a-f]+);/giu, (a, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/gu, (a, d) => String.fromCodePoint(Number(d))).replace(/&(?:amp|lt|gt|quot|apos|emsp|nbsp);/gu, (a) => NAMED[a]);
  const tight = (s) => s.normalize("NFC").replace(/[\s\ufeff\\]/gu, "");
  // the rows, by their text
  const lane = new Map(lines(join(LANE, "bdb-abbreviations-in-the-rows-v1.jsonl.gz")).map((r) => [r.slice(0, 4).join(" "), r])); let unmet = 0;
  const TAIL = 24, byTail = { M5: new Map(), M46: new Map() };
  for (const f of readdirSync(join(DATA, "route-store", "shards"))) for (const [k, rs] of Object.entries(json(join(DATA, "route-store", "shards", f)))) for (const r of rs) if (r[3] === "M5" || r[3] === "M46") {
    const l = lane.get([k, r[0], r[3], sha(Buffer.from(r[1], "utf8")).slice(0, 16)].join(" ")); if (!l) { unmet += 1; continue; }
    const t = tight(r[1]), m = byTail[r[3]], at = t.slice(-TAIL); if (!m.has(at)) m.set(at, []); m.get(at).push({ t, text: r[1], pieces: l[4], doubts: l[5] });
  }
  const rowOf = (M, whole) => { let best = null; for (const W of new Set([whole, whole.normalize("NFC")])) for (let n = Math.min(TAIL, W.length); n > 0; n -= 1) for (const r of byTail[M].get(W.slice(-n)) || []) if ((n === TAIL || r.t.length === n) && W.endsWith(r.t) && (!best || r.t.length > best.t.length)) best = { ...r, W }; return best; };
  const ruled = new Map(lines(join(DATA, "bdb-abbreviations", "entries-with-no-row-v1.jsonl.gz")).map((o) => [o.id, o]));
  const HELD = json(join(DATA, "bdb-abbreviations", "held-keys-v1.json")).held, heldMet = new Set(), texts = new Map();
  const fold = (s) => s.normalize("NFC").toLowerCase().replace(/['\u2019]s$/u, "").replace(/[\s.'\u2019-]/gu, "");
  const said = (items) => { const one = new Set(), two = new Map(); for (const x of items) if (typeof x === "number") one.add(x); else if (typeof x[0] === "number") one.add(x[0]); else two.set(x[0], x[1].join(" ")); return { one, two }; };
  const same = (items, ps, ds) => {
    const got = said(items), two = new Map(ds.map((d) => [d[0], d[3].join(" ")])), inTwo = new Set(ds.flatMap((d) => d[3])), one = new Set(ps.map((p) => p[0]).filter((n) => !inTwo.has(n)));
    const eq = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));
    return eq(got.one, one) && eq(new Set([...got.two].map((x) => x.join("\t"))), new Set([...two].map((x) => x.join("\t")))) && items.length === one.size + two.size;
  };
  const w3 = [], w4 = [], w5 = []; let n = 0, withKey = 0, doubts = 0, own = 0, shown = 0, openings = 0; const fileOf = new Map();
  const judge = (M, id, whole, opening, rel) => {
    n += 1; const F = fileOf.get(rel) || fileOf.set(rel, served.has(rel) ? JSON.parse(served.get(rel)) : null).get(rel); if (!F) { w3.push(`${id}: its file ${rel} is not here`); return; }
    const o = ruled.get(id), row = o ? null : rowOf(M, whole); if (!o && !row) { w3.push(`${id}: no row of the store has its text, and the lane's rule was not run over it`); return; }
    const src = o || row, T = tight(src.text), W = row ? row.W : whole.endsWith(T) ? whole : whole.normalize("NFC");
    if (!W.endsWith(T)) { w4.push(`${id}: its text is not the card's`); return; }
    const place = (at) => W.length - T.length + tight(src.text.slice(0, at)).length;
    for (const p of [...src.pieces, ...src.doubts.map((d) => [null, ...d])]) if (src.text.slice(p[2], p[2] + p[3]) !== p[1]) (o ? w4 : w3).push(`${id}: «${p[1]}» does not stand at its place`);
    const ps = src.pieces.filter((p) => { const h = HELD.find((x) => x.entry === id && x.line === p[0] && x.start === p[2] && x.as === p[1]); if (h) heldMet.add(h); return !h; });
    const [all, open] = F.keys[id] || [[]]; if (all.length) withKey += 1; doubts += src.doubts.length;
    if (!same(all, ps, src.doubts)) (o ? w4 : w3).push(`${id}: its lines are ${JSON.stringify(all).slice(0, 90)}, the lane's ${JSON.stringify([...new Set(ps.map((p) => p[0]))]).slice(0, 90)}`);
    // (a line said with the letters as they stand: exactly those of its pieces that are no form of the line)
    for (const x of all) if (!(Array.isArray(x) && Array.isArray(x[1]))) {
      const line = typeof x === "number" ? x : x[0], o = LIST[line - 1], forms = new Set([...o.forms, ...(o.forms_read || [])].flatMap(([b, r]) => [fold(b), fold(`${b}${r || ""}`)]));
      const others = [...new Set(ps.filter((p) => p[0] === line && !forms.has(fold(p[1]))).map((p) => p[1].trim()))].sort().join(", ");
      if ((typeof x === "number" ? "" : x[1]) !== others) w3.push(`${id}: line ${line} is said with «${typeof x === "number" ? "" : x[1]}», the letters that are not its own are «${others}»`);
    }
    if (opening !== null) { const here = (at) => place(at) < opening; const p2 = ps.filter((p) => here(p[2])), d2 = src.doubts.filter((d) => here(d[1])); if (open) openings += 1; if (all.length && !same(open || all, p2, d2)) w3.push(`${id}: its opening's lines are not those that stand in its opening`); }
    else if (open) w3.push(`${id}: a short entry has one key, and this has two`);
    if (F.by_the_rule.includes(id) !== (!!o && all.length > 0)) w4.push(`${id}: ${o ? "is no row of the store and is not marked so" : "is a row and is marked as no row"}`);
    if (o) { own += 1; if (all.length) shown += 1; }
  };
  const seen = new Set();
  for (const f of readdirSync(join(PAGE, "entries", "t"))) for (const [id, e] of Object.entries(json(join(PAGE, "entries", "t", f)).entries.openscriptures_bdb_1906 || {})) if (!seen.has(id)) { seen.add(id); const t = plain(e.text); texts.set(id, t); judge("M5", id, tight(t), null, `o/${id.slice(0, id.indexOf("."))}.json`); }
  const per = json(join(PAGE, "index.json")).filed.unabridged_records_a_file;
  for (const f of readdirSync(join(PAGE, "entries", "u"))) for (const [id, e] of Object.entries(json(join(PAGE, "entries", "u", f)).entries)) {
    seen.add(id); let t = "", open = ""; const last = (((e.blocks || [])[0] || {}).head || {}).k; e.k.forEach((p, i) => { t += typeof p === "string" ? plain(p) : p[0] === "<" ? "" : plain(p[1]); if (last && i === last[1]) open = t; });
    texts.set(id, t); judge("M46", id, tight(t), tight(open).length, `u/${String(Math.floor(Number(id.slice(3)) / per)).padStart(3, "0")}.json`);
  }
  for (const [rel, F] of fileOf) if (F) for (const id of [...Object.keys(F.keys), ...F.by_the_rule]) if (!seen.has(id)) w3.push(`${rel} has a key for ${id}, which the card does not hold`);
  if (unmet) w3.push(`${unmet} BDB rows of the store have no line in relay v247`);
  check("K3 every BDB entry the card holds has the lines the lane's places give it and no other, both lines of every doubt, its opening's apart", w3.length === 0 && n > 0 && doubts > 0, some(w3) || `${nf(n)} entries, ${nf(withKey)} with a key; ${doubts} doubts; ${nf(openings)} openings that show fewer`);
  check("K4 an entry that is no row of the store has its lines by the lane's own rule over the card's own text, and is marked so", w4.length === 0 && own === ruled.size && shown > 0, some(w4) || `${nf(own)} entries, ${nf(shown)} with a key`);
  const one = (s) => String(s || "").replace(/\s+/gu, " ");
  for (const h of HELD) {
    if (!heldMet.has(h)) w5.push(`${h.entry}: the lane's rule gives no «${h.as}» there`);
    if (!one(texts.get(h.entry)).includes(h.the_text_says) || !h.the_text_says.includes(h.as)) w5.push(`${h.entry}: its text does not say «${h.the_text_says}»`);
    if (!one(texts.get(h.the_unabridged_entry)).includes(h.writes)) w5.push(`${h.the_unabridged_entry} does not write «${h.writes}»`);
    const tagged = readdirSync(join(PAGE, "entries", "t")).some((f) => { const s = read(join(PAGE, "entries", "t", f)); return s.includes(`"${h.entry}"`) && Object.values(JSON.parse(s).tags).some((ln) => (ln.b.openscriptures_bdb_1906 || []).includes(h.entry) && (ln.b.unabridged_bdb_1906 || []).includes(h.the_unabridged_entry)); });
    if (!tagged) w5.push(`${h.entry} and ${h.the_unabridged_entry} stand under no number together`);
  }
  check("K5 every key held back is the lane's rule's, at its place, and the unabridged edition of the entry writes the word out as another", w5.length === 0 && HELD.length > 0, some(w5) || HELD.map((h) => `«${h.the_text_says}»: ${h.writes}`).join(" · "));
}
// ---- K6
{
  const wrong = [], K = JSON.parse(served.get("strongs.json")), F = json(join(DATA, "legends", "openscriptures_strongs.json")).the_dictionary_itself.front_matter; let mended = 0;
  const his = F.abbreviations.entries; if (Object.keys(K.abbreviations).length !== his.length) wrong.push(`${Object.keys(K.abbreviations).length} abbreviations, his list has ${his.length}`);
  for (const e of his) { let a = e.abbreviation; if (!K.abbreviations[a]) { mended += 1; if (a !== "te ." || !e.meanings.every((m) => m.startsWith("tech"))) wrong.push(`«${a}» is not here`); a = "tech."; } if (JSON.stringify(K.abbreviations[a]) !== JSON.stringify(e.meanings)) wrong.push(`«${a}» is not said by his own words`); }
  for (const s of ["+", "\u00d7"]) if (!F.signs.lines.some((l) => l.startsWith(`${s} `) && l.split("*").join("") === K.signs[s])) wrong.push(`${s} is not said by his own sentence`);
  if (Object.keys(K.signs).length !== 2) wrong.push("signs beside + and \u00d7");
  check("K6 Strong's key is his own list and his own sentences on + and \u00d7", wrong.length === 0 && mended === 1, some(wrong) || `${his.length} abbreviations; one the scan lost two letters of («te .») read by its meanings as «tech.»`);
}
// ---- K8
{
  const wrong = [], K = JSON.parse(served.get("strongs.json")), E = {}, squeeze = (s) => String(s).split("&quot;").join('"').replace(/\s/gu, "").replace(/\.$/u, "");
  const zipped = (p) => { const b = readFileSync(p); return JSON.parse((b[0] === 31 ? gunzipSync(b) : b).toString("utf8")); };
  for (const f of readdirSync(join(PAGE, "entries", "t"))) Object.assign(E, zipped(join(PAGE, "entries", "t", f)).entries.openscriptures_strongs || {});
  const words = {}, list = {}, dir = join(DATA, "route-store", "shards"); let facts = 0;
  for (const f of readdirSync(dir)) for (const rs of Object.values(zipped(join(dir, f)))) for (const r of rs) if (r[3] === "M9" && r[10]) {
    if (r[10].strongs_definition) { facts += 1; words[squeeze(r[1])] = r[10].strongs_definition; }
    if (r[10].plus) { facts += 1; list[squeeze(r[1])] = r[10].plus; }
  }
  const told = (id, kept, from, text) => { if (!kept) wrong.push(`${id} is damaged and nothing is said`); else if (kept.t !== text || !from.startsWith(kept.from)) wrong.push(`${id}: \u00ab${kept.t.slice(0, 60)}\u00bb is not the fact's`); };
  let w = 0, l = 0;
  for (const [id, e] of Object.entries(E)) {
    const a = e.meaning && words[squeeze(e.meaning.t)], b = e.usage && list[squeeze(e.usage.t)], noted = !!(e.usage && (e.usage.renderings || []).some((x) => x.lost_sign_trace || x.lost_sign_trace_inside));
    if (a) { w += 1; told(id, K.own_words[id], a.quoted_from, a.text); } else if (K.own_words[id]) wrong.push(`${id} has words for no fact`);
    if (b && !noted) { l += 1; told(id, K.own_list[id], b.quoted_from, b.strongs_list.trim()); } else if (K.own_list[id]) wrong.push(`${id} has a list for no fact`);
  }
  if (w !== Object.keys(K.own_words).length || l !== Object.keys(K.own_list).length) wrong.push("an entry that is not on the card");
  if (new Set(Object.values(words).map((x) => x.text)).size !== w) wrong.push(`${w} entries for ${new Set(Object.values(words).map((x) => x.text)).size} texts`);
  check("K8 Strong's own words are kept for every entry of the card whose served text is damaged, and for no other", wrong.length === 0 && w > 0 && l > 0, some(wrong) || `${w} definitions and ${l} lists, of ${facts} facts of the store`);
}
// ---- K9
{
  const wrong = [], dir = join(DATA, "route-store", "shards"), z = (p) => { const b = readFileSync(p); return (b[0] === 31 ? gunzipSync(b) : b).toString("utf8"); };
  const gives = new Map(z(join(LANE, "bdb-abbreviations-in-the-rows-v1.jsonl.gz")).split("\n").filter(Boolean).map((l) => JSON.parse(l)).map((r) => [r.slice(0, 4).join("|"), r]));
  const heldLines = new Set(json(join(DATA, "bdb-abbreviations", "held-keys-v1.json")).held.map((h) => `${h.line}|${h.as}`)); let n = 0, withKey = 0, short = 0;
  for (const f of readdirSync(dir)) {
    const store = JSON.parse(z(join(dir, f))), F = served.has(`r/${f.slice(0, 2)}.json`) ? JSON.parse(served.get(`r/${f.slice(0, 2)}.json`)) : {}; const left = new Set(Object.entries(F).flatMap(([k, o]) => Object.keys(o).map((i) => `${k}|${i}`)));
    for (const [k, rs] of Object.entries(store)) rs.forEach((r, i) => {
      if (r[3] !== "M5" && r[3] !== "M46") return; n += 1; left.delete(`${k}|${i}`);
      const g = gives.get([k, r[0], r[3], sha(Buffer.from(r[1], "utf8")).slice(0, 16)].join("|")); if (!g) { wrong.push(`${k} ${i}: the lane has no line for the row`); return; }
      const want = new Set([...g[4].map((p) => p[0]), ...g[5].flatMap((d) => d[3])]), got = new Set(((F[k] || {})[i] || []).flatMap((x) => (typeof x === "number" ? [x] : Array.isArray(x[1]) ? x[1] : [x[0]])));
      if (got.size) withKey += 1;
      for (const x of got) if (!want.has(x)) wrong.push(`${k} ${i}: line ${x} stands and is not the lane's`);
      for (const x of want) if (!got.has(x)) { if (g[4].filter((p) => p[0] === x).every((p) => heldLines.has(`${x}|${p[1]}`))) short += 1; else wrong.push(`${k} ${i}: line ${x} is missing`); }
    });
    for (const x of left) wrong.push(`${x}: a key for a row that is no BDB row`);
  }
  check("K9 every BDB row of the store has the lines the lane's list gives it and no other, for the older card", wrong.length === 0 && n === gives.size && withKey > 0, some(wrong) || `${nf(n)} rows, ${nf(withKey)} with a key; ${short} lines held back`);
}
// ---- K7
{
  const wrong = [], L = json(join(DATA, "legends", "on-the-cards-v1.json")), of = new Map(L.on_the_place_card.map((x) => [x.source, x]));
  for (const s of ["step", "macula", ...json(join(PAGE, "index.json")).dictionaries]) if (!of.has(s)) wrong.push(`${s} is not named`);
  for (const x of [...L.on_the_place_card, ...L.only_on_the_older_card]) { if (!existsSync(join(DATA, "..", x.legend)) || json(join(DATA, "..", x.legend)).schema_version !== "SOURCE_LEGEND_V1") wrong.push(`${x.source}: no legend at ${x.legend}`); if (!x.why) wrong.push(`${x.source}: no reason`); }
  check("K7 every source the place card draws is named with its legend, and one that names nothing with the reason", wrong.length === 0, some(wrong) || `${of.size} on the place card, ${L.only_on_the_older_card.length} on the older card alone`);
}
console.log(bad ? `\n${bad} failing` : "\nall checks passed"); process.exit(bad ? 1 : 0);
