#!/usr/bin/env node
// Synthesis lane · the served line: STEP's one English for each Hebrew word in its verse, as a subchain of its own
//
// RULE: step-verse-rule-v1-the-line-under-a-word-is-steps-one-english-for-that-word-in-that-verse-byte-for-byte
// LEDGER: -
// no frame letter. It reads STEP's own files and writes addresses, fingerprints, and the pieces of two words; it judges no reading.
//
// THE OWNER, 27 December 2026, of «in/on/with» under a word: «the error is its serving what should be 3 subchains as 1», «we want 1. 1 correct one … 1
// subchain that absolutely correct holding exactly the number of R pills as words», «its steps backend», «we pick one and serve it». STEP writes that one:
// the column «English translation» of its Translators Amalgamated Hebrew OT gives each word of each verse one English, «in» in one verse and «with» in the next.
//
// WHAT IT MAKES. chain/step-verse-1/<book>.tsv.gz: a row for each piece of each word of the thirty-nine books, at STEP's own address: address, the
// piece's number in the word, the SHA-256 of its English. STEP's slash in this column mirrors the parts of the Hebrew word («Forward slash separates the
// translation to mirror the prefixes, root and suffixes in Hebrew»), so it is the cut between pieces; the blank beside it is no part of either. A piece
// STEP leaves empty, and the maqaf's hyphen (H9014), are no English and have no row. A word that is written and not read has STEP's English of its
// written form (K=). Signs stand as STEP writes them: <angle> «in the Hebrew but best not included in a translation», [square] «not in the Hebrew but implied».
//   chain/meta-chain.json decides what shows: the subchains in their order, each tagged serving, waiting, semi-retired or retired. The page asks it (data/zone-store-v1.json serves,
//   written by tools/emit-store-manifest-v1.mjs and carried in each book's page), and keeps no order of its own.
//   chain/macula-1: II Samuel 7:22, the one word STEP's text does not have. MACULA's own row of that very word, by its own address (2SA 7:22!10).
//
// What it lays on the books: that word, and Psalms 68:27, where our Hebrew has another word at STEP's address and STEP's English of the address stands. Every
// other word had STEP's English under it already, laid by the tools before this one; tools/check-step-verse-v1.mjs holds all of them to the subchain.
//
// Run: node tools/step-verse-v1.mjs --tahot <STEP's four TAHOT files> --macula <macula-hebrew.tsv.gz> --stamp <YYYY-MM-DD>
//      node tools/step-verse-v1.mjs --tahot <files> --verify     write nothing: the subchain is the one the original rows make
//      node tools/step-verse-v1.mjs --lift                       the two words as the tools before this one left them (the round's first step on the books)
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { join } from "node:path";
import { STEP_BOOKS, STEP_FILES } from "./bake-transliteration-v1.mjs";
import { STEP_VERSE_RULE_ID, CHAINS, SERVED, PAGE, ZONES, sha, asVerse } from "./step-lines-lib-v1.mjs";
import { typePostBuildWrite, writeZone } from "./zone-post-build-v1.mjs";

const arg = (name) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : null; };
const gz = (p) => JSON.parse(gunzipSync(readFileSync(p)).toString("utf8")), pack = (t) => gzipSync(t, { level: 9 }), n = (x) => Number(x).toLocaleString("en-US");
const letters = (t) => [...String(t || "").normalize("NFD")].filter((c) => c >= "\u05d0" && c <= "\u05ea").join("");
const chapterFile = (book, verse) => join(PAGE, book, `${verse.split(":")[0]}.json.gz`);
// the two words: the address in our text (the entry in the section), and what answers there
const SAMUEL = { book: "ii-samuel", verse: "7:22", entry: 4, at: "2SA 7:22!10" }, PSALM = { book: "psalms", verse: "68:27", entry: 3 };
const MACULA_SHA = "965cb0599beed2fe31283b615bcc369178141c0e718a66d97518d94309cfc124";

if (process.argv.includes("--lift")) {
  for (const { book, verse, entry } of [SAMUEL, PSALM]) { const p = join(ZONES, `${book}.bin`), z = gz(p); if ((z.emitted_from || {}).step_verse) { asVerse(z); for (const s of z.sections) for (const w of s.words) if (w) delete w.served; writeZone(p, z); }
    const c = chapterFile(book, verse), doc = gz(c); for (const v of doc.verses) if (v.l === verse) for (const e of v.e) if (e.i === entry && e.m === undefined) for (const f of e.f) { delete f.o; if (f.ma) { delete f.ma; delete f.m; } } writeFileSync(c, pack(JSON.stringify(doc))); }
  console.log("lifted"); process.exit(0);
}
const TAHOT = arg("tahot"), VERIFY = process.argv.includes("--verify"), STAMP = arg("stamp"), MACULA = arg("macula");
if (!TAHOT || (!VERIFY && (!MACULA || !/^\d{4}-\d{2}-\d{2}$/u.test(STAMP || "")))) { console.log("usage: --tahot <files> --macula <macula-hebrew.tsv.gz> --stamp <YYYY-MM-DD> | --tahot <files> --verify | --lift"); process.exit(3); }
const stop = (say) => { console.log(`FAIL  ${say}: nothing is written`); process.exit(1); };
const DIR = join(CHAINS, SERVED), kept = join(DIR, "ORIGINALS.sha256");
// the original is the original: STEP's four files are held to the fingerprints the tree keeps before a row of them is used
const originals = `${STEP_FILES.map(([f]) => `${sha(readFileSync(join(TAHOT, f)))}  ${f}`).join("\n")}\n`;
if (existsSync(kept) ? readFileSync(kept, "utf8") !== originals : VERIFY) stop("an original is not the one this subchain was made from (chain/step-verse-1/ORIGINALS.sha256)");

const REF = /^([1-3]?[A-Z][a-z]{1,2})\.(\d+)\.(\d+)(?:\((\d+)\.(\d+)\))?#\d+=(\S+)$/u, books = new Map(); let words = 0, pieces = 0;
for (const [f] of STEP_FILES) for (const line of readFileSync(join(TAHOT, f), "utf8").split("\n")) {
  const c = line.replace(/\r$/u, "").split("\t"), ref = (c[0] || "").trim(), m = REF.exec(ref); if (!m || m[6].startsWith("X") || c.length < 5) continue;   // (X: words of the Greek, not of our text)
  let en = c[3], tags = c[4];
  if (en.trim() === "[ ]") { const k = /K= .*?"([^"]*)" \(([^)=]*)=/u.exec(c.slice(6, 9).join("\t")); if (!k) stop(`${ref}: no English of its written form`); [, en, tags] = k; }
  const es = en.split("/"), ts = tags.split("/").map((x) => x.split("\\")[0]), at = STEP_BOOKS[m[1]]; if (!books.has(at)) books.set(at, []);
  let i = 0; es.forEach((e, j) => { const t = e.trim(); if (!t || (es.length === ts.length && ts[j] === "H9014")) return; books.get(at).push([ref, i, sha(t)].join("\t")); i += 1; }); if (i) words += 1; pieces += i;
}
let bad = 0; mkdirSync(DIR, { recursive: true });
for (const [b, rows] of books) { const text = `${rows.join("\n")}\n`, p = join(DIR, `${b}.tsv.gz`); if (VERIFY) { if (!existsSync(p) || gunzipSync(readFileSync(p)).toString("utf8") !== text) { bad += 1; console.log(`FAIL  ${b}: the subchain is not the one the original rows make`); } } else writeFileSync(p, pack(text)); }
const extra = readdirSync(DIR).filter((f) => f.endsWith(".tsv.gz") && !books.has(f.slice(0, -7))); if (extra.length) stop(`${extra.join(", ")}: no book of STEP's`);
if (VERIFY) { console.log(bad ? `${bad} book(s) FAILED` : `ok  the subchain of ${books.size} books is the one the original rows make · ${n(words)} words, ${n(pieces)} pieces`); process.exit(bad ? 1 : 0); }
writeFileSync(kept, originals);

// II Samuel 7:22: MACULA's own row of that very word
const raw = gunzipSync(readFileSync(MACULA)); if (sha(raw) !== MACULA_SHA) stop("macula-hebrew.tsv is not the file its fingerprint names");
const key = Buffer.from(`\t${SAMUEL.at}\t`), i0 = raw.indexOf(key), row = raw.subarray(raw.lastIndexOf(10, i0) + 1, raw.indexOf(10, i0)).toString("utf8").split("\t"), head = raw.subarray(0, raw.indexOf(10)).toString("utf8").replace(/\r$/u, "").split("\t"), mac = (k) => row[head.indexOf(k)];
mkdirSync(join(CHAINS, "macula-1"), { recursive: true }); writeFileSync(join(CHAINS, "macula-1", `${SAMUEL.book}.tsv.gz`), pack(`${[SAMUEL.at, 0, sha(mac("english"))].join("\t")}\n`));
const lay = ({ book, verse, entry }, answer) => {
  const p = join(ZONES, `${book}.bin`), z = gz(p), w = z.sections.find((s) => String(s.label) === verse).words[entry], c = chapterFile(book, verse), doc = gz(c), e = doc.verses.find((v) => v.l === verse).e.find((x) => x.i === entry && x.m === undefined);
  const [g, s] = answer(w, e.f[0]); if (w.pg && w.pg.length && !w.pgn) stop(`${book} ${verse}: the word has pieces of its own`); w.pg = [{ k: w.k, g, s, r: "core" }]; w.pgn = 1;
  z.emitted_from.step_verse = { rule_id: STEP_VERSE_RULE_ID, word: `${verse} ${entry + 1}` };
  typePostBuildWrite(z, { tool: "tools/step-verse-v1.mjs", stamp: STAMP, fields: ["sections[].words[].pg", "sections[].words[].pgn", "emitted_from.step_verse"], why: "the one word of this book that no tool before gave a line of its own (step-verse-rule-v1)", expires: "when the route builder lays it itself" });
  writeZone(p, z); writeFileSync(c, pack(JSON.stringify(doc)));
};
lay(SAMUEL, (w, f) => { if (letters(w.k) !== letters(mac("text"))) stop("II Samuel 7:22: MACULA's word is not ours"); f.m = [[mac("gloss"), mac("english"), mac("text")]]; f.ma = SAMUEL.at; return [mac("english"), "macula"]; });
lay(PSALM, (w, f) => { const [he, en] = f.t.other[0]; f.o = [en, null, 1, he]; return [en, "tahot"]; });
// the pins of the two chapters' files
const pinPath = join(PAGE, "PIN.json"), pin = JSON.parse(readFileSync(pinPath, "utf8")), by = {}, all = [];
for (const b of Object.keys(pin.made.chapters_by_book)) { by[b] = readdirSync(join(PAGE, b)).sort().map((f) => { const body = readFileSync(join(PAGE, b, f)); return { rel: `${b}/${f}`, n: body.length, u: gunzipSync(body).length, sha: sha(body) }; }); all.push(...by[b]); }
const roll = (l) => { const s = l.map((x) => x.n).sort((p, q) => p - q); return { files: l.length, bytes: s.reduce((p, q) => p + q, 0), bytes_unpacked: l.reduce((p, x) => p + x.u, 0), smallest: s[0], median: s[Math.floor(s.length / 2)], largest: s[s.length - 1], sha256_of_the_list: sha([...l].sort((p, q) => (p.rel < q.rel ? -1 : 1)).map((x) => `${x.rel}\t${x.n}\t${x.sha}\n`).join("")) }; };
pin.made.chapters = roll(all); for (const b of Object.keys(by)) pin.made.chapters_by_book[b] = roll(by[b]); { const big = all.reduce((p, x) => (x.n > p.n ? x : p)); pin.made.the_largest_chapter = { bytes: big.n, file: big.rel }; }
pin.step_verse = { rule_id: STEP_VERSE_RULE_ID, made_by: "tools/step-verse-v1.mjs", on: STAMP, words: [SAMUEL, PSALM].map((x) => `${x.book} ${x.verse}`) };
writeFileSync(pinPath, `${JSON.stringify(pin, null, 1)}\n`);
const topPath = join(PAGE, "..", "PIN.json"), top = JSON.parse(readFileSync(topPath, "utf8")), body = readFileSync(pinPath); top.parts.page = { ...top.parts.page, bytes: body.length, sha256: sha(body), record: pin }; writeFileSync(topPath, `${JSON.stringify(top, null, 1)}\n`);
// what shows: the count is of our words, each at its address in the card's files
let ours = 0; for (const b of books.keys()) for (const f of readdirSync(join(PAGE, b))) for (const v of gz(join(PAGE, b, f)).verses) for (const e of v.e) if (e.m === undefined) ours += 1;
const under = (source) => Object.fromEntries(["license", "legend", "rules"].map((k) => [k, sha(readFileSync(join(CHAINS, "sources", source, `${k}.json`)))]));
// a translation, served by the verse where a reader picks it (tools/berean-v1.mjs)
const bereanAt = join(CHAINS, "berean-1"), berean = existsSync(bereanAt) ? { works: 39, verses: readdirSync(bereanAt).filter((f) => f.endsWith(".tsv.gz")).reduce((s, f) => s + gunzipSync(readFileSync(join(bereanAt, f))).toString("utf8").split("\n").filter(Boolean).length, 0) } : null;
// (its number, its day and the fingerprint of the one before it are set at a ship, by tools/meta-chain-version-v1.mjs, and carried as they stand here)
const had = existsSync(join(CHAINS, "meta-chain.json")) ? JSON.parse(readFileSync(join(CHAINS, "meta-chain.json"), "utf8")) : {}, number = had.version ? { version: had.version, on: had.on, before: had.before } : {};
// what the card of a word opens (tools/step-entries-v1.mjs): counted off the subchains themselves
const cardRows = (d) => (existsSync(join(CHAINS, d, "entries.tsv.gz")) ? gunzipSync(readFileSync(join(CHAINS, d, "entries.tsv.gz"))).toString("utf8").split("\n").filter(Boolean) : []), deep = readdirSync(CHAINS).filter((d) => /^step-card-\d+$/u.test(d)).sort((a, b) => Number(a.slice(10)) - Number(b.slice(10))), rowsOf = deep.flatMap(cardRows), out = {}; for (const r of rowsOf) { const m = /\tleft-out:(\w+)$/u.exec(r); if (m) out[m[1]] = (out[m[1]] || 0) + 1; }
const card = deep.length ? { source: "step", what: "STEP's entry for the word, whole: its Hebrew, its transliteration, its short English as STEP writes it, and each part STEP cuts it into, one to a subchain", by: "the number STEP puts on the word in the verse; a number with no entry of its own opens none", head: "step-card-head", parts: deep, shows: { entries: cardRows("step-card-head").length, parts: rowsOf.length - Object.values(out).reduce((a, b) => a + b, 0) }, keeps_out: out } : null;
// what is heard (tools/audio-chain-v1.mjs): the recordings that settle to what is served here, each by the fingerprint of its rows
const audioAt = join(CHAINS, "audio", "index.json"), heard = existsSync(audioAt) ? JSON.parse(readFileSync(audioAt, "utf8")) : null;
const audio = heard ? { what: "the voices: the words of every piece of sound are taken from here, in the order they are served, and each piece settles back to what is served; one that does not is not served, and is said again", chain: "audio", index: sha(readFileSync(audioAt)), taken_from: heard.taken_from, recordings: heard.recordings.map((r) => ({ recording: r.id, at: r.at, status: "serving", books: r.books.length, pieces: r.pieces })) } : null;
writeFileSync(join(CHAINS, "meta-chain.json"), `${JSON.stringify({ schema: "META_CHAIN_V1", ...number, rule_id: STEP_VERSE_RULE_ID, what: "the gate: what shows, and only what is matched shows. The chain is the Hebrew; a subchain is an English, one reading deep; a subsubchain holds places, or a source's license, legend and rules. One English to a Hebrew word, from the first subchain tagged serving that has the word, under its source's name, or none; the subchains are never mixed",
  ...(berean ? { opens: "berean", opens_why: "the owner, 28 December 2026: «make berean what the site opens on … step as the word by word fall back»: a book opens on the translation, whole verses; a word pressed turns its verse to the English served by the word" } : {}),
  chain: "hebrew", words: ours, refuses: { sign: "/", why: "a slash still standing in the English under a word is more than one reading, not cut yet: nothing with one is served (tools/check-step-verse-v1.mjs S6)" },
  sources: { step: { name: "STEP Bible", under: under("step") }, macula: { name: "MACULA Hebrew", under: under("macula") }, ...(berean ? { berean: { name: "Berean Standard Bible", under: under("berean") } } : {}) }, order: [
  { subchain: "step-verse-1", source: "step", status: "serving", reading: 1, what: "its one English for the word in that verse (Translators Amalgamated Hebrew OT)", places: ["position-hebrew", "position-english"], serves: ours - 1 },
  { subchain: "macula-1", source: "macula", status: "serving", reading: 1, rank: "MACULA gives this English for this very word 1,042 of the 1,178 times it stands in the text, more than any other", places: ["position-hebrew", "position-english"], serves: 1, words: [[SAMUEL.book, SAMUEL.verse, SAMUEL.entry, SAMUEL.at]] },
  ...(berean ? [{ subchain: "berean-1", source: "berean", status: "offered", unit: "verse", reading: 1, what: "its English of the whole verse, for reading and for hearing: active where a reader picks it, verse by verse or over the page, and where nothing before it in this order has the place", places: ["position-hebrew"], serves: 0, offers: berean }] : []),
  ...[1, 2, 3].map((d) => ({ subchain: `step-reader-${d}`, source: "step", status: "waiting", reading: d, what: d === 1 ? "the short English of STEP's reader, the first reading of each piece" : `the ${d === 2 ? "second" : "third"} reading of each piece that has one, at STEP's slash`, serves: 0 })),
  { subchain: "main-chain-before-27-december-2026", status: "semi-retired", what: "what we served, not what is right: to be scraped, each good part matched to its own original before it is served, and then retired", held_by: "87fa4688da6281ab39ac4ad535102bd420f9e1b1", where: "this repository's history, the main branch at that commit and every commit before it", serves: 0 }], ...(card ? { card } : {}), ...(audio ? { audio } : {}) }, null, 1)}\n`);
console.log(JSON.stringify({ step_words: words, pieces, our_words: ours, served_by_step: ours - 1 }));
