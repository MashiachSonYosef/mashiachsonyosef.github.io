#!/usr/bin/env node
// Synthesis lane · the Berean Standard Bible: a subchain whose stone is a verse
//
// RULE: berean-rule-v1-a-translation-is-served-by-the-verse-whole-as-its-own-file-has-it-and-laid-on-our-hebrew-by-the-hebrew-it-translates
// LEDGER: -
// no frame letter. It reads the Berean's own files, as received, and lays each of their verses on the verse of ours that holds the same Hebrew.
//
// THE OWNER, 28 December 2026: «we could audio book berean without any hebrew at all, and offer the text too»; «the main bottleneck for us was word for
// wording». STEP is served by the word, for study; the Berean by the verse, for reading and for hearing. The two are never mixed inside a verse.
//   chain/berean-1/<book>.tsv.gz                    their verse, and the SHA-256 of its words as bsb.txt has them, byte for byte
//   chain/berean-1/position-hebrew/<book>.tsv.gz    our verse, the order in it, their verse that stands there, and from which letter of it to which
//   data/berean-v1/<book>.json.gz                   the words themselves, under our verses, for the page (the text is in the public domain)
//
// THE PLACE IS READ OFF THE HEBREW, NEVER OFF THE NUMBER. Their numbers are the English Bible's (Genesis 31:55 is our 32:1; a psalm's title and its first
// verse are one verse of theirs and two of ours). Their tables print the Hebrew word each English stands for, so their Hebrew and ours are read side by side,
// letter by letter, and a verse of theirs goes where its Hebrew stands. Where one of theirs runs over two of ours, their own mark in the tables says at which
// word the Hebrew's next verse begins, and their words are divided there and nowhere else.
//
// Run: node tools/berean-v1.mjs --text <bsb.txt> --words <words-v1.tsv, the rows of their tables> [--verify]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs"; import { gunzipSync, gzipSync } from "node:zlib"; import { join } from "node:path";
import { CHAINS, ZONES, sha } from "./step-lines-lib-v1.mjs";

const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; }, TEXT = arg("text"), WORDS = arg("words"), OUT = arg("out") || join("data", "berean-v1"), VERIFY = process.argv.includes("--verify"), n = (x) => Number(x).toLocaleString("en-US");
if (!TEXT || !WORDS) { console.log("usage: --text <bsb.txt> --words <words-v1.tsv> [--verify]"); process.exit(3); }
const PINS = { text: "2ac3af1de52d4e68261cba91d85c320b7eadc6560e830d99e591767b8ff5ca96", words: "0ff141a3a9e971068f38fbf53fa634d3828a46328e7094cf9e60a9db7cbbc8bf" };
const textRaw = readFileSync(TEXT), wordsRaw = readFileSync(WORDS); if (sha(textRaw) !== PINS.text || sha(wordsRaw) !== PINS.words) { console.log("FAIL  a file is not the one that was received: nothing is written"); process.exit(1); }
const slug = (b) => ({ psalm: "psalms", "song-of-solomon": "song-of-songs" })[b.toLowerCase().replace(/^1 /u, "i ").replace(/^2 /u, "ii ").replace(/ /gu, "-")] || b.toLowerCase().replace(/^1 /u, "i ").replace(/^2 /u, "ii ").replace(/ /gu, "-");
const theirs = new Map(); for (const l of textRaw.toString("utf8").split("\n").slice(3)) { const [ref, t] = l.replace(/\r$/u, "").split("\t"), m = /^(.*) (\d+:\d+)$/u.exec(ref || ""); if (!m) continue; const b = slug(m[1]); if (!theirs.has(b)) theirs.set(b, new Map()); theirs.get(b).set(m[2], t); }
const rows = new Map(), lines = wordsRaw.toString("utf8").split("\n"), H = lines[0].split("\t"), at = Object.fromEntries(H.map((x, i) => [x, i]));
for (const l of lines.slice(1)) { if (!l) continue; const r = l.split("\t"), b = slug(r[at.book].replace(/-/gu, " ")); if (!rows.has(b)) rows.set(b, []); rows.get(b).push({ h: Number(r[at.heb_sort]), e: Number(r[at.bsb_sort]), v: r[at.verse], he: r[at.hebrew], en: r[at.english], q: r[at.begq] + r[at.english], mark: /reftext/u.test(r[at.begq] + r[at.english]) }); }

const FIN = { "\u05da": "\u05db", "\u05dd": "\u05de", "\u05df": "\u05e0", "\u05e3": "\u05e4", "\u05e5": "\u05e6" }, letters = (t) => [...String(t).normalize("NFD")].filter((c) => c >= "\u05d0" && c <= "\u05ea").map((c) => FIN[c] || c).join("");
// (a fuller or a shorter spelling is the same word: vav and yod are not asked of either side; what they print after a verse's end is the mark of a section, no letter of it)
const bones = (t) => letters(t).replace(/[\u05d5\u05d9]/gu, "") || letters(t), latin = (t) => t.replace(/<[^>]*>/gu, "").replace(/[^A-Za-z0-9]/gu, "");
const out = new Map(), faults = [], count = { verses: 0, same_number: 0, other_number: 0, divided: 0, not_in_our_text: [], runs_on: [], without: 0 };
const put = (p, text) => out.set(p, text);
for (const [book, R] of rows) {
  const zone = JSON.parse(gunzipSync(readFileSync(join(ZONES, `${book}.bin`))).toString("utf8")), T = theirs.get(book), order = zone.sections.map((s) => String(s.label)), A = [], a = [], C = [], c = [];
  for (const s of zone.sections) for (const w of s.words) { if (w.mark) continue; const m = /\[(.*?)\]/u.exec(w.s); for (const x of bones(m ? m[1] : w.s)) { A.push(x); a.push(String(s.label)); } }
  R.sort((x, y) => x.h - y.h); R.forEach((r, k) => { r.k = k; for (const x of bones(r.he.replace(/\u05c3.*/su, ""))) { C.push(x); c.push(k); } });
  const AS = A.join(""), CS = C.join(""), where = R.map(() => new Map()), link = new Map(), size = new Map(), ours = new Map(); for (const k of c) size.set(R[k].v, (size.get(R[k].v) || 0) + 1); for (const l of a) ours.set(l, (ours.get(l) || 0) + 1);
  let i = 0, j = 0; while (i < AS.length && j < CS.length) {
    if (AS[i] === CS[j]) { const v = R[c[j]].v; if (!link.has(v)) link.set(v, new Map()); link.get(v).set(a[i], (link.get(v).get(a[i]) || 0) + 1); where[c[j]].set(a[i], 1); i += 1; j += 1; continue; }
    let best = null; for (const [k, far] of [[12, 30], [7, 14], [12, 400]]) { for (let d = 1; d < far && !best; d += 1) for (let u = 0; u <= d; u += 1) { const x = i + u, y = j + d - u; if (x + k <= AS.length && AS.slice(x, x + k) === CS.slice(y, y + k)) { best = [x, y]; break; } } if (best) break; }
    if (best) [i, j] = best; else { i += 1; j += 1; } }
  const pos = new Map(order.map((l) => [l, []])), rank = new Map(order.map((l, k) => [l, k])), words = new Map(); for (const r of R) { if (!words.has(r.v)) words.set(r.v, []); words.get(r.v).push(r); }
  let last = order[0]; for (const [v, t] of T) { count.verses += 1; const q = link.get(v) || new Map(), sum = [...q.values()].reduce((x, y) => x + y, 0), need = size.get(v) || 0;
    if (!need || sum / need < 0.3) { // no Hebrew of ours stands under it: their own number where our edition keeps the place empty, else after the verse before
      const l = ours.has(v) || !pos.has(v) ? last : v; pos.get(l).push([v, 0, t.length]); count.not_in_our_text.push(`${book} ${v}`); last = l; continue; }
    const to = [...q].filter(([l, k]) => k >= Math.max(Math.min(3, need), 0.08 * need) || k > 0.6 * ours.get(l)).map(([l]) => l).sort((x, y) => rank.get(x) - rank.get(y)); if (!to.length) { faults.push(`${book} ${v}: no place`); continue; }
    if (to.length === 1) { pos.get(to[0]).push([v, 0, t.length]); if (to[0] === v) count.same_number += 1; else count.other_number += 1; last = to[0]; continue; }
    // over two of ours or more: divided at their own marks, each at the word of the Hebrew it stands on
    const W = words.get(v).filter((r) => r.en).sort((x, y) => x.e - y.e), cuts = []; let run = ""; const plain = [...t].map((x, k) => (/[A-Za-z0-9]/u.test(x) ? k : -1)).filter((k) => k >= 0);
    for (const r of W) { if (r.mark) { const l = [...where[r.k].keys()][0]; if (l && l !== to[0] && plain[run.length] !== undefined) { let k = plain[run.length]; while (k > 0 && !/\s/u.test(t[k - 1])) k -= 1; cuts.push([l, k]); } } if (!/^\s*(?:-|vvv|\. \. \.)?\s*$/u.test(r.en)) run += latin(r.en); }
    const good = cuts.length > 0 && cuts.every(([l, k], x) => k > (x ? cuts[x - 1][1] : 0) && rank.get(l) > rank.get(x ? cuts[x - 1][0] : to[0])); const parts = good ? [[to[0], 0], ...cuts] : [[to[0], 0]];
    parts.forEach(([l, k], x) => pos.get(l).push([v, k, x + 1 < parts.length ? parts[x + 1][1] : t.length])); count.divided += parts.length > 1; if (parts.length < to.length) count.runs_on.push(`${book} ${v} over ${to.join(", ")}`); last = parts[parts.length - 1][0]; }
  const page = {}; for (const [l, ps] of pos) if (ps.length) page[l] = ps.map(([v, x, y]) => [v, T.get(v).slice(x, y).trim()]); const none = order.filter((l) => !pos.get(l).length); count.without += none.length;
  put(join(CHAINS, "berean-1", `${book}.tsv.gz`), `${[...T].map(([v, t]) => `${v}\t${sha(t)}`).join("\n")}\n`); put(join(CHAINS, "berean-1", "position-hebrew", `${book}.tsv.gz`), `${[...pos].flatMap(([l, ps]) => ps.map((p, k) => [l, k, ...p].join("\t"))).join("\n")}\n`);
  put(join(OUT, `${book}.json.gz`), JSON.stringify({ schema: "BY_VERSE_V1", rule_id: "berean-rule-v1-a-translation-is-served-by-the-verse-whole-as-its-own-file-has-it-and-laid-on-our-hebrew-by-the-hebrew-it-translates", work: book, source: "berean", verses: page, runs_on: Object.fromEntries(none.map((l) => [l, 1])) }));
  // nothing of theirs lost, nothing said twice: the pieces under our verses, put together, are their verses again
  const got = new Map(); for (const ps of pos.values()) for (const [v, x, y] of ps) got.set(v, [...(got.get(v) || []), [x, y]]); for (const [v, t] of T) { const g = got.get(v) || []; if (!g.length || g[0][0] !== 0 || g[g.length - 1][1] !== t.length || g.some((p, k) => k && p[0] !== g[k - 1][1])) faults.push(`${book} ${v}: not whole under our verses`); } }
if (rows.size !== 39 || out.size !== 117) faults.push(`${rows.size} books`);
for (const [p, t] of out) { if (VERIFY) { if (!existsSync(p) || gunzipSync(readFileSync(p)).toString("utf8") !== t) faults.push(`${p}: not the one the Berean's files make`); } else { mkdirSync(join(p, ".."), { recursive: true }); writeFileSync(p, gzipSync(t, { level: 9 })); } }
for (const f of faults.slice(0, 12)) console.log(`FAIL  ${f}`); if (!VERIFY) console.log(JSON.stringify({ ...count, not_in_our_text: count.not_in_our_text, runs_on: count.runs_on }));
console.log(faults.length ? `${n(faults.length)} FAILED` : `ok  ${n(count.verses)} verses of the Berean, whole, each on the Hebrew it translates · ${n(count.other_number)} under another number · ${n(count.divided)} divided at their own mark · ${n(count.without)} of our verses said with the one before${VERIFY ? " · as their files make them" : ""}`); process.exit(faults.length ? 1 : 0);
