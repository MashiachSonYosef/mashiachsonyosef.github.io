#!/usr/bin/env node
// Synthesis lane · the chain is the Hebrew, and the places of a subchain's English on it
//
// RULE: chain-rule-v1-the-chain-is-the-hebrew-a-subchain-is-an-english-one-reading-deep-and-a-subsubchain-holds-places-and-no-words
// LEDGER: -
// no frame letter. It writes addresses, places and fingerprints of what the tree holds; it judges no reading.
//
// THE NAMES (the owner, 27 December 2026): «chain - hebrew / subchain - english / subsubchain - position relationals», and the meta-chain is the gate over them.
//   chain/hebrew/<book>.tsv.gz                       every word and mark of our Hebrew: verse, place in the verse's entries, «word» or the mark's kind, SHA-256 of its bytes
//   chain/<subchain>/position-hebrew/<book>.tsv.gz   the word of ours, and the address or addresses in the source that hold it, and how the two meet
//   chain/<subchain>/position-english/<book>.tsv.gz  the word of ours, and each piece of its one English in the source's order: the order, the address, the piece's
//                                                    number there, and the letters of our word it stands under (from, to). The Hebrew reader reads the order from the right, the English from the left
// The places hold no word of any language, so that a fault of place is seen as one and is never mended by touching a word («2 sub sub chains per subchain just for
// positioning hebrew/1english, and more to come»). The source mapped its English to its own Hebrew already; this is that map laid on ours, written so that it can be read straight.
//
// The English hangs from the Hebrew and never the other way: where the two do not line up, it is the English or its place that is wrong.
//
// Run: node tools/chain-hebrew-v1.mjs [--verify]     (--verify writes nothing: the files are the ones the tree makes, and every piece the page holds is the one its place names)
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { join } from "node:path";
import { CHAINS, SERVED, PAGE, ZONES, sha } from "./step-lines-lib-v1.mjs";

const VERIFY = process.argv.includes("--verify"), read = (p) => gunzipSync(readFileSync(p)).toString("utf8"), gz = (p) => JSON.parse(read(p)), n = (x) => Number(x).toLocaleString("en-US");
const letters = (t) => [...String(t || "").normalize("NFD")].filter((c) => c >= "\u05d0" && c <= "\u05ea").length;
const MEET = { 1: "one", 2: "ours-one-theirs-more", 3: "theirs-one-ours-two", 4: "ours-one-of-the-words-theirs-holds", 5: "ours-two-theirs-one", 6: "ours-two-theirs-one-no-mark-between" };
const META = JSON.parse(readFileSync(join(CHAINS, "meta-chain.json"), "utf8")), faults = [], count = { words: 0, marks: 0, placed: 0, pieces: 0, joined: 0 }; let wrong = 0;
const put = (dir, book, rows) => { if (!rows.length) return; const p = join(CHAINS, dir, `${book}.tsv.gz`), text = `${rows.join("\n")}\n`; if (VERIFY) { if (!existsSync(p) || read(p) !== text) { wrong += 1; faults.push(`chain/${dir}/${book}: not the one the tree makes`); } } else { mkdirSync(join(CHAINS, dir), { recursive: true }); writeFileSync(p, gzipSync(text, { level: 9 })); } };
for (const book of readdirSync(join(CHAINS, SERVED)).filter((f) => f.endsWith(".tsv.gz")).map((f) => f.slice(0, -7))) {
  const zone = gz(join(ZONES, `${book}.bin`)), secs = new Map(zone.sections.map((s) => [String(s.label), s.words])), hebrew = [];
  for (const [label, ws] of secs) ws.forEach((w, i) => { hebrew.push([label, i, w.mark ? w.mark.kind : "word", sha(w.s)].join("\t")); if (w.mark) count.marks += 1; else count.words += 1; });
  put("hebrew", book, hebrew);
  const chain = new Map(); for (const l of read(join(CHAINS, SERVED, `${book}.tsv.gz`)).split("\n")) { if (!l) continue; const [ref, i, h] = l.split("\t"); if (!chain.has(ref)) chain.set(ref, []); chain.get(ref)[Number(i)] = h; }
  const other = new Map(META.order.filter((c) => c.status === "serving" && c.words).flatMap((c) => c.words.filter((x) => x[0] === book).map(([, v, i, at]) => [`${v}|${i}`, [c.subchain, at]])));
  const heb = { [SERVED]: [] }, eng = { [SERVED]: [] }, taken = new Map();
  for (const f of readdirSync(join(PAGE, book)).sort((a, b) => Number(a.split(".")[0]) - Number(b.split(".")[0]))) for (const v of gz(join(PAGE, book, f)).verses) for (const e of v.e) {
    if (e.m !== undefined) continue; const at = `${book} ${v.l} word ${e.i}`, w = (secs.get(v.l) || [])[e.i]; if (!w || w.s !== e.s) { faults.push(`${at}: the card's word is not the page's`); continue; }
    if (other.has(`${v.l}|${e.i}`)) { const [c, ref] = other.get(`${v.l}|${e.i}`); (heb[c] = heb[c] || []).push([v.l, e.i, ref, "the-same-word-later-in-the-verse"].join("\t")); (eng[c] = eng[c] || []).push([v.l, e.i, 0, ref, 0, 0, letters(w.k)].join("\t")); count.placed += 1; count.pieces += 1; continue; }
    const forms = e.f.filter((x) => x.r !== 2), read1 = forms.length ? forms : e.f, refs = [...new Set(read1.flatMap((x) => (x.t && x.t.rows) || []))], t = read1[0].t || {}; if (!refs.length) { faults.push(`${at}: no address`); continue; }
    heb[SERVED].push([v.l, e.i, refs.join(","), t.other ? "another-word-stands-there" : MEET[t.w] || `w${t.w}`].join("\t")); count.placed += 1;
    // the pieces of the source at those addresses, in its order; a word of ours that shares an address takes its own part of it
    const all = refs.flatMap((r) => (chain.get(r) || []).map((h, i) => [r, i, h])), parts = read1.flatMap((x) => (x.t && (x.t.p || (x.t.other || []).map(([he, en]) => [en, "", 1, he]))) || []).filter((p) => p[0] !== null && String(p[0]).trim() && !/^H9014$/u.test(String(p[1]).split("\\")[0]));
    const key = refs.join(), says = parts.map((p) => sha(String(p[0]).trim())), fits = (o) => says.length > 0 && all.length >= o + says.length && says.every((h, i) => all[o + i][2] === h);
    // (its share is the next one in order; where one piece of the source stands over two words of ours, as «delicacies» at Daniel 1:8, both name that piece)
    const next = taken.get(key) || 0, from = fits(next) ? next : all.findIndex((_, o) => fits(o)), mine = from < 0 ? [] : all.slice(from, from + says.length); if (from >= 0) { if (from < next) count.joined += 1; taken.set(key, from + says.length); }
    if (!mine.length) { faults.push(`${at}: its pieces are not the ones at ${key}`); continue; }
    const own = Array.isArray(w.pg) && w.pg.length === mine.length ? w.pg.map((p) => letters(p.k)) : null;   // (our own letters, where our text spells the word otherwise)
    let a = 0; mine.forEach(([r, i], o) => { const k = own ? own[o] : letters(parts[o][3]); eng[SERVED].push([v.l, e.i, o, r, i, a, a + k].join("\t")); a += k; count.pieces += 1; });
  }
  for (const [c, rows] of Object.entries(heb)) put(`${c}/position-hebrew`, book, rows); for (const [c, rows] of Object.entries(eng)) put(`${c}/position-english`, book, rows);
}
console.log(JSON.stringify(count)); for (const x of faults.slice(0, 20)) console.log(`FAIL  ${x}`);
console.log(faults.length ? `${n(faults.length)} FAILED` : `ok  ${n(count.words)} words and ${n(count.marks)} marks on the chain · ${n(count.placed)} words placed · ${n(count.pieces)} pieces of English placed, ${n(count.joined)} of them over two words of ours${VERIFY ? " · as the tree holds them" : ""}`); process.exit(faults.length ? 1 : 0);
