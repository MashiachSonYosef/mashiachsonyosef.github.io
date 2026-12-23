#!/usr/bin/env node
// Runs the draft card (tools/place-card-v1.draft.mjs) over twenty entries and reads its keys back, held to the lane's own
// files by code the card and the bake do not share. No browser: the check's own stand-in document.
// Usage: node test-legends-20.mjs      (exit 1 where a law fails)
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url)); const S = resolve(HERE, "../../..");
const PAGE = join(S, "s45/reader/data/place-answers-v1/page"), LANE = join(S, "mo/moses-v247/v2/ledgers/all/legends-v1/bdb-abbreviations");
const gz = (p) => gunzipSync(readFileSync(p)).toString("utf8");
const chk = readFileSync(join(S, "s45/reader/tools/check-place-card-one-place-v1.mjs"), "utf8");
const makeDocument = new Function(`${chk.slice(chk.indexOf("const makeDocument = () => {"), chk.indexOf("// the card's files, read from this disk"))}\nreturn makeDocument;`)();
const DOC = makeDocument(); const asked = new Map();
const fetchFromDisk = async (url) => {
  let rel = String(url).slice("card-files/".length), p = join(PAGE, rel);
  if (rel.startsWith("../../legend-keys-v1/")) p = join(HERE, "legend-keys-v1", rel.slice("../../legend-keys-v1/".length));
  if (rel.startsWith("../../legends/")) p = join(S, "s45/reader/data/legends", rel.slice("../../legends/".length));
  if (!existsSync(p)) return new Response("not here", { status: 404 });
  const b = readFileSync(p); asked.set(rel, b.length); return new Response(b, { status: 200 });
};
const src = readFileSync(join(HERE, "tools/place-card-v1.draft.mjs"), "utf8").replace("export const placeCardOf", "const placeCardOf");
const faults = [];
const card = new Function("document", "fetch", `"use strict";\n${src}\nreturn placeCardOf;`)(DOC, fetchFromDisk)({ data: "card-files/", fault: (w) => faults.push(w) });
await card.index();
const settle = () => new Promise((r) => setTimeout(r, 0));

// the lane's own words, read here again
const LIST = JSON.parse(readFileSync(join(LANE, "bdb-abbreviations-v1.json"), "utf8")).lines;
const flat = (s) => s.replace(/\^\{([^}]*)\}/gu, "$1");
const shown = (n) => { const o = LIST[n - 1]; let s = o.reading || o.line; while (/[;,]$/u.test(s)) s = s.slice(0, -1); if (o.id_is && o.meaning.startsWith("Id.")) { const who = o.id_is.endsWith(".") ? o.id_is.slice(0, -1) : o.id_is; s = s.replaceAll("= Id.", `= ${who}`); if (o.meaning.startsWith("Id.") && !/=/u.test(s)) s = s.replace(" Id.", ` ${who}`); } return flat(s); };
const ROWS = new Map(gz(join(LANE, "bdb-abbreviations-in-the-rows-v1.jsonl.gz")).split("\n").filter(Boolean).map((l) => { const r = JSON.parse(l); return [`${r[0]}|${r[1]}|${r[2]}|${r[3]}`, r]; }));
const rowOf = new Map();
for (const l of readFileSync(join(S, "mo/moses-v246/v2/ledgers/all/reissue-v1/lists/row-entries-v1.4/row-entries-v1.4.jsonl"), "utf8").split("\n")) { if (!l.includes('"M5"') && !l.includes('"M46"')) continue; const o = JSON.parse(l); for (const r of o.rows) if (r[1] === "M5" || r[1] === "M46") for (const e of r[4]) rowOf.set(Array.isArray(e) ? e[0] : e, `${o.k}|${r[0]}|${r[1]}|${r[2]}`); }
const OWN = new Map(readFileSync(join(HERE, "no-row-entries-v1.jsonl"), "utf8").split("\n").filter(Boolean).map((l) => { const o = JSON.parse(l); return [o.id, o]; }));

const OS = "openscriptures_bdb_1906", UN = "unabridged_bdb_1906", ST = "openscriptures_strongs", UB = "ubs_sdbh_hebrew_v0_9_2";
// the entries: the longest key, each kind of doubt, the edition's own signs, an opening with nothing, an entry with nothing, two with no row
const doubt = (as, m) => [...rowOf].find(([, at]) => at.includes(`|${m}|`) && ROWS.get(at)[5].some((d) => d[0] === as) && where(m === "M5" ? OS : UN, "").has(at ? [...rowOf].find((x) => x[1] === at)[0] : ""));
const TAGS = new Map();   // dictionary -> entry id -> the tags that reach it
for (const f of readdirSync(join(PAGE, "entries/t")).sort()) { const F = JSON.parse(gz(join(PAGE, "entries/t", f))); for (const [tag, ln] of Object.entries(F.tags)) for (const key of [OS, UN, ST, UB]) for (const id of (ln.b[key] || []).slice(1)) { if (!TAGS.has(key)) TAGS.set(key, new Map()); const m = TAGS.get(key); if (!m.has(id)) m.set(id, []); m.get(id).push(tag); } }
const where = (key) => TAGS.get(key);
const withDoubt = (as, key) => { for (const [id, at] of rowOf) if (at.includes(key === OS ? "|M5|" : "|M46|") && where(key).has(id) && ROWS.get(at)[5].some((d) => d[0] === as)) return id; return null; };
const cases = [[OS, "a.ac.aa"], [OS, "a.ab.ab"], [OS, "a.ae.ab"], [OS, withDoubt("HP", OS)], [OS, withDoubt("Jerem", OS)], [OS, withDoubt("v.", OS)], [OS, "t.cu.ac"], [OS, "c.bk.ab"],
  [UN, "BDB81"], [UN, "BDB3"], [UN, "BDB143"], [UN, withDoubt("v.", UN)], [UN, withDoubt("KAT", UN)], [UN, withDoubt("Pers.", UN)], [UN, "BDB2734"], [UN, "BDB1054"],
  [ST, "H376"], [ST, "H2964"], [ST, "H1961"], [UB, "000308000000000"]];
let bad = 0; const law = (ok, what) => { if (!ok) { bad += 1; console.log(`   FAIL ${what}`); } };
const open = async (key, id) => {
  for (const tag of where(key).get(id) || []) {
    const body = DOC.createElement("div");
    card.draw(body, { verses: [] }, { l: "0:0", e: [] }, { i: 0, s: "", f: [{ t: { rows: ["-"], p: [["-", tag, 1, "-"]] } }] }, () => true);
    for (let i = 0; i < 400; i += 1) { await settle(); if (body.all((x) => x.dataset.part === "entries").every((b) => b.dataset.ready === "1")) break; }
    const btn = body.all((x) => x.tagName === "button" && x.is("open") && x.dataset.src === key && x.dataset.id === id)[0]; if (!btn) continue;
    for (const fn of btn.listeners.click) await fn(); for (let i = 0; i < 60; i += 1) await settle();
    return { tag, holder: btn.parent, body };
  }
  return null;
};
const say = (n) => n.textContent.replace(/\s+/gu, " ").trim();
const bare = (s) => s.normalize("NFC").replace(/[\s\ufeff\\]/gu, "");
const CREDIT = "Abbreviations: Brown, Driver and Briggs, 1906. Typed text: English Wikisource, CC BY-SA 4.0.";
let n = 0;
for (const [key, id] of cases) {
  n += 1; const got = id ? await open(key, id) : null; if (!got) { law(false, `${key} ${id}: no card shows it`); continue; }
  const kids = got.holder.children, whole = kids.find((x) => x.is("entry")), keys = got.holder.all((x) => x.is("abbr"));
  const under = keys.filter((k) => !k.parent.is("entry")), foot = keys.filter((k) => k.parent.is("entry"));
  const items = (k) => k.all((x) => x.is("ab"));
  console.log(`${String(n).padStart(2)} ${key === OS ? "BDB (Open Scriptures)" : key === UN ? "BDB (unabridged)" : key === ST ? "Strong's" : "UBS"} ${id}, under ${got.tag}`);
  for (const [w, ks] of [["under the line", under], ["at the opened entry's foot", foot]]) for (const k of ks) console.log(`   ${w}: ${say(k).slice(0, 420)}${say(k).length > 420 ? " …" : ""}`);
  if (key === OS || key === UN) {
    const at = rowOf.get(id), own = OWN.get(id); const ps = at ? ROWS.get(at)[4] : own.pieces, ds = at ? ROWS.get(at)[5] : own.doubts;
    const want = new Set([...ps.map((p) => p[0]), ...ds.flatMap((d) => d[d.length - 1])]);
    const saidWhole = new Set((foot[0] || under[0] ? items(foot[0] || under[0]) : []).flatMap((x) => x.dataset.n.split(" ").map(Number)));
    law(saidWhole.size === want.size && [...want].every((x) => saidWhole.has(x)), `the key's lines are the lane's (${[...want].filter((x) => !saidWhole.has(x))} missing, ${[...saidWhole].filter((x) => !want.has(x))} more)`);
    const lineText = bare(say(kids.find((x) => x.is("line")))), wholeText = bare(say(whole));
    for (const k of keys) {
      for (const x of items(k)) { const ns = x.dataset.n.split(" ").map(Number); const words = ns.map(shown).join(" or "); law(say(x) === words.replace(/\s+/gu, " ") || say(x).endsWith(`: ${words}`.replace(/\s+/gu, " ")), `line ${ns}: «${say(x)}» is not «${words}»`);
        const inIt = [...ps.filter((p) => ns.includes(p[0])).map((p) => p[1]), ...ds.filter((d) => String(d[d.length - 1]) === String(ns)).map((d) => d[0])]; const T = foot.includes(k) ? wholeText : lineText; law(inIt.some((a) => T.includes(bare(a))), `${say(x)}: none of ${inIt.slice(0, 3)} stands in the text over it`); }
      const c = k.all((x) => x.is("ab-credit"))[0]; law(!!c && say(c) === CREDIT && c.all((x) => x.tagName === "a")[0].href === "https://creativecommons.org/licenses/by-sa/4.0/", "the credit line, as the letter gives it, with the license's address");
      const order = items(k).map((x) => Math.min(...x.dataset.n.split(" ").map(Number))); law(order.every((x, i) => !i || order[i - 1] <= x), "the lines stand in the order of the list");
    }
    for (const d of ds) law(keys.some((k) => items(k).some((x) => x.dataset.n === d[d.length - 1].join(" ") && say(x).startsWith(`${d[0]}: `) && say(x).includes(" or "))), `the doubt ${d[0]} is not shown with both its lines`);
    if (!want.size) law(!keys.length, "a key stands where the entry holds nothing of the list");
  } else if (key === ST) law(id !== "H376" || foot.some((k) => say(k).startsWith("+ (addition) denotes a rendering in the A. V. of one or more Heb. words")), "Strong's own words on his + at H376");
  else { const s = got.holder.all((x) => x.is("signs")).map(say).join(" | "); console.log(`   signs: ${s}`); law(s.includes("HALOT Hebrew and Aramaic Lexicon of the Old Testament (Koehler - Baumgartner)") && s.includes("DCH Dictionary of Classical Hebrew (Clines)") && !s.includes("NIDB "), "UBS's own names of the works"); }
}
{ // the row's road, for the older card: the store's file, the key and the hash of the row's text; two rows of one rank among them
  const { createHash } = await import("node:crypto"); const two = new Map(); let rows = 0;
  for (const r of ROWS.values()) { const at = `${r[0]}|${r[1]}|${r[2]}`; if (!two.has(at)) two.set(at, []); two.get(at).push(r); }
  for (const rs of [[...ROWS.values()].find((r) => r[0] === "\u05d0\u05d1" && r[1] === 81), ...[...two.values()].filter((x) => x.length > 1).slice(0, 5).flat()]) { const sh = createHash("sha256").update(rs[0]).digest("hex").slice(0, 2); const k = await card.rowKey(sh, rs[0], rs[3]);
    const want = new Set([...rs[4].map((p) => p[0]), ...rs[5].flatMap((d) => d[3])]), got = new Set(k ? k.all((x) => x.is("ab")).flatMap((x) => x.dataset.n.split(" ").map(Number)) : []); rows += 1;
    law(want.size === got.size && [...want].every((x) => got.has(x)), `the row ${rs.slice(0, 4)} has the lane's lines`); }
  console.log(`rows of the store by their own address: ${rows}`); }
law(faults.length === 0, `no file of the card failed (${faults.slice(0, 3)})`);
const ks = [...asked].filter(([k]) => k.includes("legend-keys")); console.log(`\n${n} entries; ${ks.length} key files asked, ${ks.reduce((x, [, b]) => x + b, 0).toLocaleString("en-US")} bytes unpacked`); console.log(bad ? `${bad} failing` : "every law holds"); process.exit(bad ? 1 : 0);
