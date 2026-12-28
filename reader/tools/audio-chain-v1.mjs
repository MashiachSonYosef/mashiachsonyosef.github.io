#!/usr/bin/env node
// Synthesis lane · the audio chain: every piece of sound, settled to what the meta-chain serves
//
// RULE: audio-chain-rule-v1-the-meta-chain-hands-the-words-to-the-voices-and-each-piece-of-sound-settles-back-to-it-or-is-said-again
// LEDGER: -
// no frame letter. It reads the chain and the recordings' own files and writes chain/audio/; it changes no word and no sound.
//
// THE OWNER, 28 December 2026: «the metachain intermediaries the subchains into audio chain and the audio chain settles to meta chain». A voice says
// what the meta-chain serves, in the order it is served, and takes its words from nowhere else.
//   chain/audio/<recording>/<book>.tsv.gz   a row a piece of sound: the verse, the piece's place in it, who says it, from and to in seconds of the book's one
//                                           sound file, the entries of the verse it says (0-3,5), and what it says: the first 16 hex digits of the SHA-256 of the
//                                           fingerprints the meta-chain serves there, one after another (hers: the English; his: the Hebrew; word by word: both)
//   chain/audio/index.json                  the version of the meta-chain the words were taken from, and each sound file and each book of rows by its SHA-256
// The recordings: en her reading, he his, mix word by word, verse and book his and hers in turn; be her reading of the Berean, a translation served by the verse:
// what a piece of it says is the fingerprint of their verse and the letters of it that stand under ours (chain/berean-1).
//
// A piece SETTLES where the fingerprint it carries is the one the meta-chain serves there now. When a word changes, its pieces stop settling: they are to be
// said again, and no others. Rows are written only where every piece was held to its words at the recording (what it was read from, letter for letter).
//
// Run (from reader/):  node tools/audio-chain-v1.mjs --recordings <the folder of the five recordings' folders> [--only en,he] [--work <book>] [--page <the reader's page>] [--dry]
//                      (--only: the recordings that are to be served; the index names these and no other, and the players play what it names)
//                      node tools/audio-chain-v1.mjs --verify     every piece settles, and every word that has something to say is said, with no recording at hand
//                      node tools/audio-chain-v1.mjs --due        the pieces that do not settle, one a line
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs"; import { gunzipSync, gzipSync } from "node:zlib"; import { join } from "node:path";
import { startedAs } from "./main-guard-v1.mjs"; import { CHAINS, sha } from "./step-lines-lib-v1.mjs"; import { zonesServed } from "./zones-on-disk-v1.mjs";

export const RULE = "audio-chain-rule-v1-the-meta-chain-hands-the-words-to-the-voices-and-each-piece-of-sound-settles-back-to-it-or-is-said-again";
export const AUDIO = join(CHAINS, "audio"), WAYS = { en: "audio", he: "audiohebrew", mix: "audiomix", verse: "audiomix-verse", book: "audiomix-book", be: "audioberean" };
const gz = (f) => gunzipSync(readFileSync(f)).toString("utf8"), json = (f) => JSON.parse(gz(f)), tsv = (f) => (existsSync(f) ? gz(f).split("\n").filter(Boolean).map((l) => l.split("\t")) : []);
const META = () => JSON.parse(readFileSync(join(CHAINS, "meta-chain.json"), "utf8"));
export const run = (is) => { const r = []; for (const i of is) { const l = r[r.length - 1]; if (l && l[1] === i - 1) l[1] = i; else r.push([i, i]); } return r.map(([a, z]) => (a === z ? `${a}` : `${a}-${z}`)).join(","); };
export const unrun = (t) => t.split(",").flatMap((x) => { const [a, z = a] = x.split("-").map(Number); return Array.from({ length: z - a + 1 }, (_, k) => a + k); });

/** What the meta-chain serves in a book, and nothing else: «verse entry» -> the fingerprints of its one English in their order; and of its Hebrew. */
export const servedOf = (book, meta = META()) => { const en = new Map(), he = new Map(), at = new Map();
  for (const c of meta.order.filter((x) => x.status === "serving")) { const own = new Map(tsv(join(CHAINS, c.subchain, `${book}.tsv.gz`)).map(([a, i, f]) => [`${a}\t${i}`, f])), mine = new Map();
    for (const [v, e, o, a, i] of tsv(join(CHAINS, c.subchain, "position-english", `${book}.tsv.gz`))) { const k = `${v} ${e}`, f = own.get(`${a}\t${i}`); if (!f) throw new Error(`${c.subchain} ${book} ${k}: a place with nothing at it`); if (!mine.has(k)) mine.set(k, []); mine.get(k)[Number(o)] = f; if (!en.has(k)) at.set(k, [...(at.get(k) || []), `${c.subchain} ${a} ${i}`]); }
    for (const [k, f] of mine) if (!en.has(k)) en.set(k, f); }   // the first that has the word; the subchains are never mixed
  for (const [v, e, kind, f] of tsv(join(CHAINS, meta.chain, `${book}.tsv.gz`))) if (kind === "word") he.set(`${v} ${e}`, [f]); const be = new Map(); for (const c of meta.order.filter((x) => x.status === "offered" && x.unit === "verse")) { const own = new Map(tsv(join(CHAINS, c.subchain, `${book}.tsv.gz`))); for (const [l, k, v, a, z] of tsv(join(CHAINS, c.subchain, "position-hebrew", `${book}.tsv.gz`))) be.set(`${l} ${k}`, [own.get(v), a, z]); }
  return { en, he, at, be }; };
/** What a piece says, as one fingerprint: null where a word it names is not served. */
export const saysOf = (S, who, verse, is, j) => { if (who === "be") { const f = S.be.get(`${verse} ${j}`); return f && f[0] ? sha(f.join("\n")).slice(0, 16) : null; } const p = [], had = new Set();   // (one piece of STEP's over two words of ours is said once)
  for (const w of who === "both" ? ["he", "en"] : [who]) for (const i of is) { const f = S[w].get(`${verse} ${i}`), at = w === "en" ? S.at.get(`${verse} ${i}`) : null; if (!f) { if (who === "both") continue; return null; } f.forEach((x, k) => { if (at) { if (had.has(at[k])) return; had.add(at[k]); } p.push(x); }); } return p.length ? sha(p.join("\n")).slice(0, 16) : null; };

// a line as it is said, by the book player's own code (check-spoken-order-v2 holds the two players to one text of it)
export const saidOf = (page = "zone.html") => { const m = /const spoken = (\(line\) => .*);\n/u.exec(readFileSync(page, "utf8")); if (!m) throw new Error("the rule a line is said by is not in zone.html"); return new Function(`return ${m[1]};`)(); };
export const letters = (t) => t.toLowerCase().replace(/[^a-z0-9]/gu, "");
// FOR THE EAR ALONE: STEP's grammar notes are not said; Job is said as the man's name; a word STEP's file has with its last letter off is said whole; three slips of a key
const STEMS = "loyalt|fur|ivor|antiquit|flatter|sanctuar|propert|securit|dowr|adulter|bell|prosperit|majest|treacher|captivit";
export const EAR = (t) => t.replace(/\b(?:masc|fem)\b/gu, "").replace(/\bofK:/gu, "of").replace(/\bJob\b/gu, "Jobe").replace(/sp it may be given/gu, "so it may be given").replace(new RegExp(`\\b(${STEMS})i\\b`, "giu"), "$1y");

/** The words themselves, for the hour a piece is written down: each entry's Hebrew place, STEP's transliteration, and its line, every line held to the fingerprints the meta-chain serves there. */
export const pageOf = (book, S, wrong) => { const tr = new Map(json(join("data", "transliteration", `${book}.json.gz`)).sections.map(([l, x]) => [String(l), x])), en = new Map(json(join("data", "resting-lines", `${book}.json.gz`)).sections.map(([l, x]) => [String(l), new Map(x.map((y) => [y[0], y]))]));
  return new Map(json(join("data", "zones", `${book}.bin`)).sections.map((s) => { const l = String(s.label), t = tr.get(l) || [], e = en.get(l) || new Map(); return [l, s.words.map((w, i) => { if (w.mark) return null; const y = e.get(i), n = y && Number.isInteger(y[1]) ? y[1] : 1, line = y ? y[2] : null;
    if (line) { const f = [], had = new Set(); for (let k = i, left = n; left > 0 && k < s.words.length; k += 1) if (!s.words[k].mark) { const g = `${l} ${k}`, at = S.at.get(g) || []; (S.en.get(g) || []).forEach((x, j) => { if (!had.has(at[j])) { had.add(at[j]); f.push(x); } }); left -= 1; } /* (one piece of STEP's over two words of ours is one piece) */ const p = line.split(" + ").map((x) => sha(x)), q = line.split(" + ").map((x) => sha(x.trim())); if (f.length !== p.length || f.some((x, k) => x !== p[k] && x !== q[k])) wrong.push(`${book} ${l} entry ${i}: «${line}» is not what the meta-chain serves there`); }
    return { t: t[i] || null, l: line, n }; })]; })); };

// what she leaves out: a word STEP marks as one English leaves out, and a stand-alone «[the]»
const QUIET = new Set(["<obj.>", "[the]"].map(sha));
/** Every piece of a book's English that is nothing to the ear, by STEP's own signs (a word in angle brackets is one English leaves out; «¿» alone is a question's mark): read off the page's lines, each by its fingerprint. */
const quietIn = (book, said) => { for (const [, ls] of json(join("data", "resting-lines", `${book}.json.gz`)).sections) for (const [, , t] of ls) for (const x of String(t || "").split(" + ")) if (!letters(said(x))) QUIET.add(sha(x.trim())); };
/** The rows of a book against what is served now: what does not settle, and what is served and not said. */
export const unsettled = (book, rows, S, way) => { const off = [], unread = [], said = { en: new Set(), he: new Set(), be: new Set() }; let last = -1;
  for (const [v, k, who, a, z, is, f] of rows) { const g = unrun(is), now = saysOf(S, who, v, g, k); if (now !== f) off.push([book, v, k, who, is, now ? "it says other words than are served" : "a word it names is not served"]); if (Number(z) < Number(a) || Number(a) < last - 0.02) off.push([book, v, k, who, is, "its time is out of order"]); last = Number(z); if (who === "be") { said.be.add(`${v} ${k}`); continue; } for (const w of who === "both" ? ["he", "en"] : [who]) for (const i of g) said[w].add(`${v} ${i}`); }
  if (way === "be") { for (const k of S.be.keys()) if (!said.be.has(k)) off.push([book, ...k.split(" "), "be", "", "served and not said"]); return { off, unread }; }
  // served and not said: a word whose every piece is one she leaves out (a sign, a stand-alone «[the]»), or is a piece of STEP's that stands over two words and was said at the other, is not missing
  if (way !== "he") { const heard = new Set([...said.en].flatMap((k) => S.at.get(k) || [])); for (const [k, f] of S.en) if (!said.en.has(k) && !f.every((x, i) => QUIET.has(x) || heard.has(S.at.get(k)[i]))) off.push([book, k.split(" ")[0], "-", "en", k.split(" ")[1], "served and not said"]); }
  if (way !== "en") for (const k of S.he.keys()) if (!said.he.has(k)) unread.push(`${book} ${k}`);
  return { off, unread }; };

if (startedAs(import.meta.url)) {
  const arg = (f) => { const i = process.argv.indexOf(f); return i >= 0 ? process.argv[i + 1] : null; }, n = (x) => Number(x).toLocaleString("en-US"), one = arg("--work"), works = zonesServed(join("data", "zones")).filter((w) => existsSync(join(CHAINS, "step-verse-1", `${w}.tsv.gz`)) && (!one || w === one)), meta = META();
  if (process.argv.includes("--verify") || process.argv.includes("--due")) {
    const I = JSON.parse(readFileSync(join(AUDIO, "index.json"), "utf8")), due = [], faults = [], unread = []; let pieces = 0;
    const said = saidOf(arg("--page") || "zone.html"); for (const w of works) { const S = servedOf(w, meta); quietIn(w, said); for (const r of I.recordings) { const f = join(AUDIO, r.id, `${w}.tsv.gz`), b = r.books.find((x) => x.id === w); if (!b && r.id === "be") continue; if (!b || !existsSync(f)) { faults.push(`${r.id} ${w}: no rows`); continue; } if (sha(gunzipSync(readFileSync(f))) !== b.rows_sha256) faults.push(`${r.id} ${w}: its rows are not the ones the index names`); const rows = tsv(f); pieces += rows.length; const u = unsettled(w, rows, S, r.id); due.push(...u.off.map((x) => [r.id, ...x])); if (r.id === "he") unread.push(...u.unread); if (rows.length !== b.pieces) faults.push(`${r.id} ${w}: ${rows.length} pieces, the index says ${b.pieces}`); } }
    if (process.argv.includes("--due")) { for (const d of due) console.log(d.join("\t")); process.exit(0); }
    for (const d of due.slice(0, 6)) console.log(`FAIL  ${d.join(" · ")}`); for (const f of faults.slice(0, 6)) console.log(`FAIL  ${f}`);
    console.log(due.length + faults.length ? `${n(due.length)} pieces do not settle, ${n(faults.length)} other faults` : `ok  ${n(pieces)} pieces of ${I.recordings.length} recordings settle to version ${meta.version} of the meta-chain${unread.length ? ` · ${n(unread.length)} words of the Hebrew are written and not read, and he does not say them` : ""}`); process.exit(due.length + faults.length ? 1 : 0);
  }
  const from = arg("--recordings"); if (!from) { console.log("usage: --recordings <folder of the recordings' five folders> [--only en,he] [--work <book>] [--page <the reader's page>] [--dry] | --verify | --due"); process.exit(3); }
  const ways = Object.entries(WAYS).filter(([k]) => !arg("--only") || arg("--only").split(",").includes(k)), said = saidOf(arg("--page") || "zone.html"), wrong = [], out = new Map(), idx = new Map(ways.map(([k, d]) => [k, JSON.parse(readFileSync(join(from, d, "index.json"), "utf8"))])), recs = ways.map(([k, d]) => ({ id: k, at: `/${d}/`, pieces: 0, books: [] })), counts = { ear: 0, elsewhere: 0 }, r2 = (x) => (Math.round(x * 100) / 100).toFixed(2);
  for (const w of works) { const S = servedOf(w, meta), P = pageOf(w, S, wrong); quietIn(w, said);
    // a line that stands over several words is said for all of them: her piece names each
    const over = (l, is) => { const e = P.get(l), o = []; for (const i of is) { o.push(i); const x = e[i]; if (x && x.n > 1) for (let k = i + 1, left = x.n - 1; left > 0 && k < e.length; k += 1) if (e[k]) { if (!is.includes(k)) o.push(k); left -= 1; } } return o; };
    const real = new Map([...P].map(([l, e]) => [l, e.map((x, i) => (x ? i : -1)).filter((i) => i >= 0)])), hers = (l) => real.get(l).filter((i) => P.get(l)[i].l && letters(said(P.get(l)[i].l))), his = (l) => real.get(l).filter((i) => !(P.get(l)[i].t || "").includes("["));
    const heHeld = (l, is, text) => { let t = text.replace(/\u00b7/gu, "."), free = 0; for (const i of is) { const x = P.get(l)[i]; if (!x) return -1; if (x.t && x.t.includes("[")) continue; t = t.trimStart(); if (x.t) { const y = x.t.replace(/\u00b7/gu, "."), cut = [y, y.replace(/-+$/u, "")].find((c) => t.startsWith(c)); if (cut == null) return -1; t = t.slice(cut.length).replace(/^[-.,;]+/u, ""); } else { free += 1; t = t.replace(/^\S+/u, ""); } } return t.trim() ? -1 : free; };
    const enHeld = (l, is, text) => { const t = is.map((i) => { const x = P.get(l)[i]; return x && x.l ? said(x.l) : ""; }).filter(Boolean).join(" "); if (letters(t) === letters(text)) return true; if (letters(EAR(t)) !== letters(text)) return false; counts.ear += 1; return true; };
    const first = {}, theirs = ways.some(([k]) => k === "be") ? json(join("data", "berean-v1", `${w}.json.gz`)) : null;
    for (const [k, d] of ways) { const b = idx.get(k).books.find((x) => x.id === w), off = (x) => wrong.push(`${k} ${w} ${x}`); if (!b || !b.whole) { if (k !== "be") off("is not recorded"); continue; } /* the translation is read a book at a time: the books named here are the ones read, and no other is played */ const at = b.at || `/${d}/`, rows = [], got = { en: new Map(), he: new Map() };
      b.chapters.forEach((c, i) => { const doc = JSON.parse(readFileSync(join(from, at, w, `${c.f || String(c.n).padStart(3, "0")}.json`), "utf8")), z = b.whole.from[i];
        for (const v of doc.verses) { if (!P.has(v.l)) { off(`${v.l}: not a verse of the page`); continue; } v.p.forEach((p, j) => { const who = k === "mix" ? "both" : v.who || k, is = who === "en" ? over(v.l, p[3]) : p[3], f = saysOf(S, who, v.l, is, j), a = z + p[0], e = z + p[1];
            if (!f) off(`${v.l} piece ${j}: a word it names is not served`); if (e > b.whole.seconds + 0.05) off(`${v.l} piece ${j}: past the end of its file`);
            if (k === "be") { const x = (theirs.verses[v.l] || [])[j]; if (!x || x[1] !== p[2] || x[0] !== p[4]) off(`${v.l} piece ${j}: not the words of the page`); }
            if (k === "en" && !enHeld(v.l, p[3], p[2])) off(`${v.l}: she says «${p[2]}»`); if (k === "he" || k === "mix") { const h = heHeld(v.l, p[3], p[2]); if (h < 0) off(`${v.l}: he says «${p[2]}»`); else counts.elsewhere += h; }
            if (k === "verse" || k === "book") { const o = first[who]; if (o && o.get(`${v.l} ${j}`) !== run(p[3])) off(`${v.l} piece ${j}: not the piece of the reading it is made of (${who})`); }
            if (k === v.who || (!v.who && k !== "mix" && k !== "be")) (first[k] = first[k] || new Map()).set(`${v.l} ${j}`, run(p[3]));
            if (k !== "be") for (const x of who === "both" ? ["en", "he"] : [who]) for (const y of p[3]) got[x].set(`${v.l} ${y}`, (got[x].get(`${v.l} ${y}`) || 0) + 1); rows.push([v.l, j, who, r2(a), r2(e), run(is), f].join("\t")); }); } });
      if (k !== "be") for (const l of P.keys()) { if (k !== "he") for (const i of hers(l)) if (got.en.get(`${l} ${i}`) !== 1) off(`${l} entry ${i}: said ${got.en.get(`${l} ${i}`) || 0} times by her`); if (k !== "en") for (const i of his(l)) if (got.he.get(`${l} ${i}`) !== 1) off(`${l} entry ${i}: said ${got.he.get(`${l} ${i}`) || 0} times by him`); }
      const text = `${rows.join("\n")}\n`, rec = recs.find((x) => x.id === k); out.set(join(AUDIO, k, `${w}.tsv.gz`), text); rec.pieces += rows.length; rec.books.push({ id: w, file: `${at}${w}/book.ogg`, sha256: b.whole.sha256, seconds: b.whole.seconds, pieces: rows.length, rows_sha256: sha(text) }); } }
  if (wrong.length) { console.log(`NOT SETTLED: ${n(wrong.length)}\n  ${wrong.slice(0, Number(arg("--show")) || 12).join("\n  ")}`); process.exit(1); }
  for (const [p, t] of out) { const w = p.split(/[\\/]/u).pop().slice(0, -7), k = p.split(/[\\/]/u).at(-2), u = unsettled(w, t.split("\n").filter(Boolean).map((l) => l.split("\t")), servedOf(w, meta), k); if (u.off.length) { console.log(`NOT SETTLED: ${u.off.slice(0, 5).map((x) => x.join(" ")).join(" | ")}`); process.exit(1); } }
  if (!process.argv.includes("--dry")) { for (const [p, t] of out) { mkdirSync(join(p, ".."), { recursive: true }); writeFileSync(p, gzipSync(t, { level: 9 })); }
    if (!one) writeFileSync(join(AUDIO, "index.json"), `${JSON.stringify({ schema: "AUDIO_CHAIN_V1", rule_id: RULE, taken_from: { meta_chain_version: meta.version }, voices: "Kokoro v1.0 (Apache 2.0): am_michael reads the Hebrew, by STEP Bible's transliteration; af_heart and af_bella, 80 to 20, the English", words_credit: "STEP Bible (CC BY 4.0), www.STEPBible.org", for_the_ear: "said otherwise than spelled: STEP's notes [masc] and [fem] are not said; Job is said as the man's name; words STEP's file has with a last i for y are said with y (loyalti, loyalty); «ofK:» is of; «sp it may be given» is so it may be given", recordings: recs }, null, 1)}\n`); }
  console.log(`SETTLED: ${recs.map((r) => `${r.id} ${n(r.pieces)}`).join(" · ")} pieces of ${works.length} books · ${n(counts.ear)} said for the ear · ${n(counts.elsewhere)} words he reads as STEP has them elsewhere`);
}
