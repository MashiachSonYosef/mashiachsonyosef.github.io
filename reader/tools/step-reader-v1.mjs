#!/usr/bin/env node
// step-reader-v1 · the English under a word is what STEP's own reader shows there: its short English, piece by piece, at STEP's own address
//
// GUARDS: step-reader-rule-v1-the-line-under-a-word-is-the-short-english-steps-reader-shows-there-byte-for-byte
// LEDGER: -
// no frame letter. This writes what the line under a word reads, from the originals on the corpus lane's store: the pieces on the books' files and the
// card's files, and the subchains beside them (chain/). It decides no reading of its own.
//
// THE TWO MATCHES (the owner, 27 December 2026; CLAUDE.md, «The chain»).
//   1. The subchain against the original (each original first against its own fingerprint). STEP's reader was taken whole from its own program (relay v255): a row a piece,
//      in the reader's order, with its tag and its English. The rows stay on the corpus lane's store, which this lane
//      reads and cannot write (STEP asks that its files not be posted). This tool puts each piece at STEP's own word
//      address, by the letters in order, and writes the subchain: the address, the parts the piece covers, and the SHA-256
//      of its English (chain/step-reader-1/<book>.tsv.gz). --verify makes it again from the rows and holds it to the tree.
//   2. The page against the subchain: tools/check-step-reader-v1.mjs, off the screen.
//
// WHAT IT LAYS. On the place answers, a form's parts (t.p) become the reader's pieces; STEP's English in the verse, the
// aligned translation's, stands beside them as t.v. On the zones, a word's pieces (pg) are the same. Where the reader
// writes one piece over two parts of the aligned translation («to be» over «and» + «it was»), the piece covers both.
// The words are never edited, and no word of this lane's is added.
//
// A GAP. Where the reader has no piece for a letter of the word (the two editions spell it otherwise), or gives a bare tag
// and no English, the word keeps the whole reading of the next subchain, STEP's English in the verse, under that
// source's own name (s: "step_verse"). Each such word is listed in chain/step-reader-1/gaps.tsv with its reason.
//
// THE META-CHAIN (chain/meta-chain.json). Each source's one English is a subchain of its own, with a place for every Hebrew word, whether or not it is filled
// there yet, and none is ever mixed into another: chain/step-reader-1 (STEP's reader), chain/step-verse-1 (STEP's English in the verse, filled where the line
// asks it), chain/macula-1 (MACULA's first reading, filled for one word). The number is the source's own rank of the reading, not the order this page came to need it in
// (the owner, 27 December 2026: an answer that is MACULA's eighth belongs on MACULA's eighth subchain, filled or not). The meta-chain names the order they answer in. At II Samuel 7:22 our Hebrew has
// a word that neither STEP's text nor MACULA's has at that spot; the owner's ruling is MACULA, and MACULA reads that same word later in the same verse
// (2SA 7:22!10): that row answers, by its own address, and «God» is MACULA's first reading of the word (1,042 of the 1,178 times it stands). Where our Hebrew writes another word than STEP's at an address both have (Psalms 68:27), STEP's
// piece at the address stands.
//
// Run: node tools/step-reader-v1.mjs --rows <the store's step-reader/words> --tahot <STEP's four TAHOT files> --stamp <YYYY-MM-DD> [--macula <macula-hebrew.tsv.gz>] [--verify]
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { STEP_BOOKS, STEP_FILES } from "./bake-transliteration-v1.mjs";
import { STEP_READER_RULE_ID, CHAIN, PAGE, ZONES, sha, asVerse } from "./step-reader-lib-v1.mjs";
import { typePostBuildWrite, writeZone } from "./zone-post-build-v1.mjs";

const arg = (name) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : null; };
const FINAL = { "\u05da": "\u05db", "\u05dd": "\u05de", "\u05df": "\u05e0", "\u05e3": "\u05e4", "\u05e5": "\u05e6" };
const letters = (t) => [...String(t || "").normalize("NFD")].filter((c) => c >= "\u05d0" && c <= "\u05ea").map((c) => FINAL[c] || c).join("");
const gz = (path) => JSON.parse(gunzipSync(readFileSync(path)).toString("utf8"));
const pack = (text) => gzipSync(text, { level: 9 });
const tagOf = (x) => x.split("\\")[0].replace(/[{}+ ]/gu, "");
const n = (x) => Number(x).toLocaleString("en-US");

/** For the letters T and O, the index in O of each letter of T (or -1), by the fewest changes (as apply-place-lines-v1 lays STEP's letters on ours). */
function alignLetters(T, O) {
  const a = [...T], b = [...O], m = a.length, k = b.length;
  const D = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: k + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= m; i += 1) for (let j = 1; j <= k; j += 1) D[i][j] = Math.min(D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), D[i - 1][j] + 1, D[i][j - 1] + 1);
  const to = new Array(m).fill(-1);
  for (let i = m, j = k; i > 0 || j > 0;) {
    if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) { to[i - 1] = j - 1; i -= 1; j -= 1; }
    else if (i > 0 && D[i][j] === D[i - 1][j] + 1) i -= 1;
    else j -= 1;
  }
  return to;
}
/** STEP's rows, a verse at a time: "ruth 1:1" -> [[address, [[letters, tag], …]], …]. A word written and not read has its letters and tags in STEP's column of written forms. */
const dataRows = (folder) => {
  const out = new Map(), REF = /^([1-3]?[A-Z][a-z]{1,2})\.(\d+)\.(\d+)(?:\((\d+)\.(\d+)\))?#\d+=(\S+)$/u;
  for (const [name] of STEP_FILES) for (const line of readFileSync(join(folder, name), "utf8").split("\n")) {
    const c = line.replace(/\r$/u, "").split("\t"), ref = (c[0] || "").trim(), m = REF.exec(ref); if (!m || m[6].startsWith("X") || c.length < 6) continue;
    let he = c[1], tg = c[4];
    if (c[3].trim() === "[ ]") { const k = /K= .*?\(([^)]*)\) "[^"]*" \(([^=)]*)=/u.exec(c.slice(6, 9).join("\t")); if (!k) throw new Error(`${ref}: no written form`); [, he, tg] = k; }
    const hs = he.split("/").map((x) => x.split("\\")[0]), ts = tg.split("/").map(tagOf), key = `${STEP_BOOKS[m[1]]} ${Number(m[4] || m[2])}:${Number(m[5] || m[3])}`;
    if (!out.has(key)) out.set(key, []);
    out.get(key).push([ref, hs.length === ts.length ? hs.map((h, i) => [letters(h), ts[i]]) : [[letters(he), ts.join("+")]]]);
  }
  return out;
};
/** The reader's rows of a book, a verse at a time. The boxes of the scribes' open and closed paragraph (H9017, H9018) are marks and no word's. */
const readerRows = (folder, book) => { const out = new Map(); for (const l of readFileSync(join(folder, `${book}.tsv`), "utf8").split("\n").slice(1)) { if (!l) continue; const c = l.split("\t"); if (c[3] === "H9017" || c[3] === "H9018") continue; if (!out.has(c[1])) out.set(c[1], []); out.get(c[1]).push({ tag: c[3], he: letters(c[4]), en: c[6] }); } return out; };

/** Each piece of the reader at an address: [address, first part, last part, English], in the reader's order; at: null where its letters meet none. */
const place = (rows, pieces) => {
  const own = rows.flatMap(([ref, ps]) => ps.flatMap(([h], j) => [...h].map(() => [ref, j]))), a = rows.flatMap(([, ps]) => ps.map((x) => x[0])).join(""), b = pieces.map((x) => x.he).join("");
  const to = a === b ? [...b].map((_, i) => i) : alignLetters(b, a); let p = 0;
  return pieces.map((x) => {
    const cells = [...x.he].map((_, i) => own[to[p + i]]).filter(Boolean); p += x.he.length; if (!cells.length) return null;
    const by = new Map(); for (const c of cells) by.set(c[0], (by.get(c[0]) || 0) + 1); const ref = [...by].sort((u, v) => v[1] - u[1])[0][0], js = cells.filter((c) => c[0] === ref).map((c) => c[1]);
    return [ref, Math.min(...js), Math.max(...js), x.en, x.tag, x.he];
  });
};

// --lift: the files as the tools before this one left them, the aligned translation's pieces in their place (the round's first step on the books, so that
// every tool that lays or reads those pieces meets what it wrote; the last step lays the served line again)
if (process.argv.includes("--lift")) {
  for (const book of readdirSync(ZONES).filter((f) => /^[a-z-]+\.bin$/u.test(f)).map((f) => f.slice(0, -4))) { const zone = gz(join(ZONES, `${book}.bin`)); if (!(zone.emitted_from || {}).step_reader) continue;
    asVerse(zone); for (const s of zone.sections) for (const w of s.words) if (w) delete w.served; writeZone(join(ZONES, `${book}.bin`), zone);
    for (const f of readdirSync(join(PAGE, book))) { const doc = gz(join(PAGE, book, f)); for (const v of doc.verses) for (const e of v.e) for (const x of e.f || []) { if (x.t && x.t.v) { x.t.p = x.t.v; delete x.t.v; } if (x.t) delete x.t.gap; delete x.o; if (x.ma) { delete x.ma; delete x.m; } } writeFileSync(join(PAGE, book, f), pack(JSON.stringify(doc))); } }
  console.log("lifted"); process.exit(0);
}
{
  const ROWS = arg("rows"), TAHOT = arg("tahot"), STAMP = arg("stamp"), VERIFY = process.argv.includes("--verify");
  if (!ROWS || !TAHOT || (!VERIFY && !/^\d{4}-\d{2}-\d{2}$/u.test(STAMP || ""))) { console.log("usage: --rows <words> --tahot <files> --stamp <YYYY-MM-DD> | --verify"); process.exit(3); }
  // THE ORIGINAL IS THE ORIGINAL (another project's finding of this method, 27 December 2026: «nothing ties a subchain to the original download»): every
  // file read here is held to a fingerprint before a row of it is used. The reader's rows: the corpus lane's own list beside them (SHA256SUMS), whose
  // own fingerprint its letter gives (relay v255). STEP's four files: the fingerprints this tree keeps (chain/step-reader-1/ORIGINALS.sha256).
  const SUMS = "3e662172485c1fae6735e001b3bf7dd4f7063d11c49e6bf2eff4570d8557806e", sumsPath = join(ROWS, "..", "SHA256SUMS"), keptPath = join(CHAIN, "ORIGINALS.sha256"), of = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");
  const stop = (say) => { console.log(`FAIL  ${say}: nothing is read from it and nothing written`); process.exit(1); };
  if (!existsSync(sumsPath) || of(sumsPath) !== SUMS) stop("the list of fingerprints beside the rows is not the one relay v255 names");
  const listed = new Map(readFileSync(sumsPath, "utf8").split("\n").filter(Boolean).map((l) => { const [h, ...p] = l.split(/\s+/u); return [p.join(" ").replace(/^\*/u, ""), h]; }));
  const originals = []; for (const f of readdirSync(ROWS).filter((x) => x.endsWith(".tsv")).sort()) { const h = of(join(ROWS, f)), want = [...listed].find(([p]) => p.endsWith(`words/${f}`)); if (!want || want[1] !== h) stop(`${f} is not the file its fingerprint names`); originals.push(`${h}  step-reader/words/${f}`); }
  for (const [name] of STEP_FILES) originals.push(`${of(join(TAHOT, name))}  ${name}`);
  const originalsText = `${originals.join("\n")}\n`; if (existsSync(keptPath) && readFileSync(keptPath, "utf8") !== originalsText) stop("an original is not the one this subchain was made from (chain/step-reader-1/ORIGINALS.sha256)");
  mkdirSync(CHAIN, { recursive: true }); if (!existsSync(keptPath)) { if (VERIFY) stop("the tree does not say which originals its subchain was made from"); writeFileSync(keptPath, originalsText); }
  // MACULA's first reading, one word deep so far: its own row, by its own address, from the file its fingerprint names
  const MACULA_AT = {}, MACULA = arg("macula"), MACULA_SHA = "965cb0599beed2fe31283b615bcc369178141c0e718a66d97518d94309cfc124";
  if (!VERIFY) { if (!MACULA) stop("no --macula given"); const raw = gunzipSync(readFileSync(MACULA)); if (createHash("sha256").update(raw).digest("hex") !== MACULA_SHA) stop("macula-hebrew.tsv is not the file its fingerprint names");
    const key = Buffer.from("\t2SA 7:22!10\t"), i = raw.indexOf(key), a = raw.lastIndexOf(10, i) + 1, row = raw.subarray(a, raw.indexOf(10, i)).toString("utf8").split("\t"), head = raw.subarray(0, raw.indexOf(10)).toString("utf8").replace(/\r$/u, "").split("\t"), of1 = (n) => row[head.indexOf(n)];
    MACULA_AT["ii-samuel 7:22|4"] = { at: of1("ref"), he: of1("text"), en: of1("english"), gloss: of1("gloss") }; }
  const served = [], data = dataRows(TAHOT), books = readdirSync(ROWS).filter((f) => f.endsWith(".tsv")).map((f) => f.slice(0, -4)).sort(), gaps = [], total = { pieces: 0, placed: 0, words: 0, laid: 0, zone: 0 }; const left = []; let bad = 0;
  mkdirSync(CHAIN, { recursive: true });
  for (const book of books) {
    const at = new Map(), chain = [];
    for (const [v, pieces] of readerRows(ROWS, book)) for (const [i, x] of place(data.get(`${book} ${v}`), pieces).entries()) {
      total.pieces += 1; if (!x) { gaps.push([book, v, "", `the reader's piece ${i + 1} of the verse, ${pieces[i].tag}, meets no letter of STEP's data`]); continue; }
      total.placed += 1; if (!at.has(x[0])) at.set(x[0], []); at.get(x[0]).push(x); chain.push([x[0], x[1], x[2], sha(x[3])].join("\t"));
    }
    const text = `${chain.join("\n")}\n`, file = join(CHAIN, `${book}.tsv.gz`);
    if (VERIFY) { const same = existsSync(file) && gunzipSync(readFileSync(file)).toString("utf8") === text; if (!same) { bad += 1; console.log(`FAIL  ${book}: the subchain is not the one the original rows make`); } continue; }
    writeFileSync(file, pack(text));
    // which of STEP's parts each part of ours is: the row's parts in order, a word of ours taking its share where it stands
    const verse2 = [], mac = [];
    const zonePath = join(ZONES, `${book}.bin`), zone = gz(zonePath), secs = new Map(zone.sections.map((s) => [String(s.label), s])), drawn = new Map(), used = new Map(); let wrote = 0;
    // (an address is STEP's own, so a verse the two editions number otherwise, as in Exodus 20 and Deuteronomy 5, is found by it)
    const rows = new Map([...data].filter(([key]) => key.startsWith(`${book} `)).flatMap(([, x]) => x));
    for (const f of readdirSync(join(PAGE, book))) {
      const path = join(PAGE, book, f), doc = gz(path);
      for (const verse of doc.verses) {
        for (const e of verse.e) {
          if (e.m !== undefined) continue; const read = e.f.filter((x) => x.r !== 2), forms = read.length ? read : e.f, pg = [];
          for (const form of forms) {
            const t = form.t;
            if (t && !t.p && t.other && t.rows && t.rows.length === 1 && t.other.length === (at.get(t.rows[0]) || []).length) { const word = (secs.get(verse.l) || { words: [] }).words[e.i], xs = at.get(t.rows[0]);
              if (xs.length === 1 && word && word.k) { if (!word.pgv) { if (word.pg && word.pg.length) word.pgw = word.pg; else word.pgn = 1; word.pgv = [{ k: word.k, g: t.other[0][1], s: "tahot", r: "core" }]; } word.pg = [{ k: word.k, g: xs[0][3], s: "tahot", r: "core" }]; form.o = [xs[0][3], xs[0][4], 1, t.other[0][0]]; total.laid += 1; total.words += 1; total.zone += 1; wrote += 1; continue; } }
            if (MACULA_AT[`${book} ${verse.l}|${e.i}`]) { const m = MACULA_AT[`${book} ${verse.l}|${e.i}`], word = secs.get(verse.l).words[e.i];
              if (letters(word.k) !== letters(m.he)) throw new Error(`${book} ${verse.l}: MACULA's word is not ours`); mac.push([m.at, 0, 0, sha(m.en)].join("\t"));
              if (!word.pgv) { if (word.pg && word.pg.length) word.pgw = word.pg; else word.pgn = 1; } word.pg = [{ k: word.k, g: m.en, s: "macula", r: "core" }]; word.pgv = word.pg; form.m = [[m.gloss, m.en, m.he]]; form.ma = m.at; served.push([book, verse.l, e.i, "macula-1", m.at]); continue; }
            if (!t || !t.p) { gaps.push([book, verse.l, String(e.i), "another word stands here in STEP's text, or none: the line is another source's, under its name"]); continue; } total.words += 1; const old = t.v || t.p;
            // each part's place in its row
            const where = []; let ri = 0;
            for (const q of old) { let hit = null;
              for (let k = ri; k < t.rows.length && !hit; k += 1) { const ps = rows.get(t.rows[k]) || [], from = t.w === 6 ? 0 : used.get(t.rows[k]) || 0; const j = ps.findIndex((x, i) => i >= from && x[1] === tagOf(q[1] || "")); if (j >= 0) { hit = [t.rows[k], j]; ri = k; if (t.w !== 6) used.set(t.rows[k], j + 1); } }
              where.push(hit); }
            const out = []; let why = where.some((x) => !x) ? "a part of ours is not found in STEP's row" : "";
            for (let i = 0; i < old.length && !why;) { const [ref, j] = where[i], x = (at.get(ref) || []).find((y) => y[1] <= j && j <= y[2]);
              if (!x) { why = "STEP's reader has no piece over a part of this word"; break; } if (/^strong:/u.test(x[3]) || !x[3]) { why = "STEP's reader shows a bare tag here and no English"; break; }
              const two = (at.get(ref) || []).filter((y) => y[1] <= j && j <= y[2]);
              // (two pieces of the reader over one part of the aligned translation: the part is cut where the reader cuts it)
              if (two.length > 1 && two.every((y) => y[1] === j && y[2] === j && y[3] && !/^strong:/u.test(y[3])) && two.map((y) => y[5]).join("") === letters(old[i][3])) { let a = 0;
                const he = String(old[i][3]).normalize("NFC"), cutAt = (z) => { let c = 0, q = 0; for (; q < he.length; q += 1) { if (letters(he[q])) { if (c === z) break; c += 1; } } return q; };
                for (const [z, y] of two.entries()) { const b = a + y[5].length; out.push([y[3], old[i][1], z === two.length - 1 ? old[i][2] : 0, he.slice(cutAt(a), cutAt(b)), i, i, a, b, y]); a = b; } i += 1; continue; }
              if (two.length > 1) { why = "STEP's reader has two pieces over one part of this word"; break; }
              let k = i; while (k + 1 < old.length && where[k + 1][0] === ref && where[k + 1][1] <= x[2]) k += 1;
              const over = old.slice(i, k + 1), root = over.find((q) => q[2] === 1) || over[over.length - 1];
              out.push([x[3], root[1], over.some((q) => q[2] === 1) ? 1 : 0, over.map((q) => q[3]).join(""), i, k, undefined, undefined, x]); i = k + 1; }
            pg.push({ t, old, out: why ? null : out, why });
          }
          // ONE WORD, ONE SUBCHAIN («subchains never mix»): where STEP's reader has nothing for a part of a word, the whole word is the next subchain's
          const short = pg.find((f) => f.why), whole = pg.flatMap((f) => f.t.rows).join(" ");
          if (short) { gaps.push([book, verse.l, String(e.i), short.why]); verse2.push(...pg.flatMap((f) => f.old).map((q, j) => [whole, j, j, sha(String(q[0]).trim())].join("\t"))); served.push([book, verse.l, e.i, "step-verse-1", whole]); }
          for (const f of pg) { const { t, old, out } = f;
            if (short) { delete t.v; t.p = old; t.gap = 1; f.out = null; } else { t.v = old; t.p = out.map((x) => { const q = old[x[4]], y = x.slice(0, 4); return q[4] !== undefined ? [...y, old[x[5]][4]].filter((z) => z !== undefined) : y; }); delete t.g; delete t.gap; total.laid += 1; } }
          // the same pieces on the zone's word
          const word = (secs.get(verse.l) || { words: [] }).words[e.i], have = word && word.pg; if (!pg.length) continue;
          if (!have || !have.length || have.some((x) => x.s === "macula")) { const parts = pg.flatMap((f) => f.old), T = parts.map((q) => letters(q[3])).join(""), K = word ? word.k || [...String((word.kq || {}).q || "").normalize("NFD")].filter((c) => c >= "\u05d0" && c <= "\u05ea").join("") : "", O = letters(K);
            // our letters each to the part STEP's nearest letter belongs to, where our text spells the word otherwise
            const partAt = parts.flatMap((q, i) => [...letters(q[3])].map(() => i)), of = new Array(O.length).fill(-1); if (T && O) alignLetters(T, O).forEach((o, i) => { if (o >= 0) of[o] = partAt[i]; });
            for (let i = 1; i < of.length; i += 1) if (of[i] < 0) of[i] = of[i - 1]; for (let i = of.length - 2; i >= 0; i -= 1) if (of[i] < 0) of[i] = of[i + 1];
            if (!word || !K || O.length !== K.length || new Set(of).size !== parts.length || of.some((x, i) => x < 0 || (i && x < of[i - 1]))) { left.push([book, verse.l, e.i, have ? have.map((x) => x.s).join() : "none", word && word.k, parts.length]); continue; }
            if (have && have.length) word.pgw = have; else word.pgn = 1;
            word.pg = parts.map((q, i) => ({ k: [...K].filter((_, z) => of[z] === i).join(""), g: q[0], s: "tahot", r: q[2] === 1 ? "core" : parts.slice(0, i).some((x) => x[2] === 1) ? "suffix" : "prefix" })); }
          drawn.set(`${verse.l}|${e.i}`, { pg, word });
        }
      }
      writeFileSync(path, pack(JSON.stringify(doc)));
    }
    for (const [name, rows2] of [["step-verse-1", verse2], ["macula-1", mac]]) if (rows2.length) { mkdirSync(join(CHAIN, "..", name), { recursive: true }); writeFileSync(join(CHAIN, "..", name, `${book}.tsv.gz`), pack(`${rows2.join("\n")}\n`)); }
    for (const [key, { pg, word }] of drawn) {
      const parts = pg.flatMap((f) => f.old), base = word.pgv || word.pg; // pgv: the word's pieces as the aligned translation parts it, kept while the reader's stand
      if (base.length !== parts.length) { gaps.push([book, ...key.split("|"), `the zone parts this word in ${base.length} and STEP in ${parts.length}`]); continue; }
      const next = []; let o = 0;
      for (const f of pg) { if (!f.out) for (let i = 0; i < f.old.length; i += 1) next.push({ ...base[o + i], s: "step_verse" });
        else for (const x of f.out) { const last = next[next.length - 1];
          // one piece of the reader over two words of a read form («helpless», Psalms 10:10) is one piece
          if (x[8] && last && last.x === x[8]) { last.k += base.slice(o + x[4], o + x[5] + 1).map((y) => y.k).join(""); continue; }
          const over = base.slice(o + x[4], o + x[5] + 1); next.push({ k: x[6] === undefined ? over.map((y) => y.k).join("") : over[0].k.slice(x[6], x[7]), g: x[0], s: "tahot", r: (over.find((y) => y.r === "core") || over[over.length - 1]).r, x: x[8] }); }
        o += f.old.length; }
      word.pgv = base; word.pg = next.map(({ x, ...y }) => y); total.zone += 1; wrote += 1;
      if (word.pu) { word.pu.gv = word.pu.gv || word.pu.g; word.pu.g = pg[0].out ? pg[0].out.map((x) => x[0]).join(" + ") : word.pu.gv; }
    }
    const wit = zone.emitted_from.toggles.lattice.pieces.witnesses;
    if (!wit.english_step_verse) { wit.english_step_verse = wit.english_tahot; wit.english_tahot = { m: "M19", label: "STEP Bible Translators Brief Lexicon Hebrew scholar-created Gloss column", licence: "cc_by_4_0" }; }
    zone.emitted_from.step_reader = { rule_id: STEP_READER_RULE_ID, words: wrote, subchain_sha256: sha(text) };
    typePostBuildWrite(zone, { tool: "tools/step-reader-v1.mjs", stamp: STAMP, fields: ["sections[].words[].pg", "sections[].words[].pgv", "emitted_from.step_reader"], why: "the line under a word is the short English STEP's own reader shows there (step-reader-rule-v1), the aligned translation's pieces kept beside it", expires: "when the route builder lays STEP's reader itself" });
    writeZone(zonePath, zone);
    console.log(`${book}: ${n(chain.length)} pieces, ${n(wrote)} words laid`);
  }
  for (const [book, v, i, had, , parts] of left) gaps.push([book, v, String(i), `written one way and read another, with no pieces on the zone's word (STEP parts it in ${parts}): the line stays STEP's English in the verse`]);
  if (!VERIFY) {
    // THE OLD MAIN CHAIN, WHOLE, AS A SUBCHAIN THAT SERVES NOTHING (the owner, 27 December 2026: «the metachain could tag it as retired»): every version, every
    // source and every switch as they stood on the day it stopped serving, held by the hash of that commit. A part taken from it is matched to its own original first
    const RETIRED = [{ subchain: "main-chain-before-27-december-2026", status: "retired", what: "what we served, not what is right", held_by: "87fa4688da6281ab39ac4ad535102bd420f9e1b1", where: "this repository's history, the main branch at that commit and every commit before it", serves: 0 }];
    const count = (n) => served.filter((x) => x[3] === n).length;
    writeFileSync(join(CHAIN, "..", "meta-chain.json"), `${JSON.stringify({ schema: "META_CHAIN_V1", rule_id: STEP_READER_RULE_ID, what: "one English to a Hebrew word: the first subchain of this order that has one at the word is served, under its source's name; the subchains are never mixed", order: [
      { subchain: "step-reader-1", status: "serving", reading: 1, source: "STEP Bible, the short English of its reader", license: "CC BY 4.0", serves: total.zone - count("step-verse-1") - count("macula-1") },
      { subchain: "step-verse-1", status: "serving", reading: 1, source: "STEP Bible, its English in the verse (TAHOT)", license: "CC BY 4.0", serves: count("step-verse-1") },
      { subchain: "macula-1", status: "serving", reading: 1, rank: "MACULA gives this English for this very word 1,042 of the 1,178 times it stands in the text, more than any other", source: "MACULA Hebrew, its first reading", license: "CC BY 4.0", serves: count("macula-1") }], retired: RETIRED, words: Object.fromEntries(["step-verse-1", "macula-1"].map((s) => [s, served.filter((x) => x[3] === s).map((x) => [x[0], x[1], x[2], x[4]])])) }, null, 1)}\n`);
    // the card files' own index says what the parts are now, and their pin and the folder's are of the files as they stand
    const ixPath = join(PAGE, "index.json"), ix = JSON.parse(readFileSync(ixPath, "utf8")); ix.shape.step_reader = "t.p = the pieces of STEP's reader, each [its short English as the reader shows it, the tag, 1 where the part is the root, STEP's Hebrew of the letters it covers]; t.v = STEP's parts of the aligned translation, its English in the verse, as «step» and «part» above say (step-reader-rule-v1, tools/step-reader-v1.mjs); a form with t.gap carries the aligned translation's parts alone, as t.p";
    writeFileSync(ixPath, `${JSON.stringify(ix, null, 1)}\n`);
    const pinPath = join(PAGE, "PIN.json"), pin = JSON.parse(readFileSync(pinPath, "utf8")), shaB = (b) => createHash("sha256").update(b).digest("hex"), by = {}, all = [];
    for (const b of Object.keys(pin.made.chapters_by_book)) { const l = readdirSync(join(PAGE, b)).sort().map((f) => { const body = readFileSync(join(PAGE, b, f)); return { rel: `${b}/${f}`, n: body.length, u: gunzipSync(body).length, sha: shaB(body) }; }); by[b] = l; all.push(...l); }
    const roll = (l) => { const s = l.map((x) => x.n).sort((p, q) => p - q); return { files: l.length, bytes: s.reduce((p, q) => p + q, 0), bytes_unpacked: l.reduce((p, x) => p + x.u, 0), smallest: s[0], median: s[Math.floor(s.length / 2)], largest: s[s.length - 1], sha256_of_the_list: shaB([...l].sort((p, q) => (p.rel < q.rel ? -1 : 1)).map((x) => `${x.rel}\t${x.n}\t${x.sha}\n`).join("")) }; };
    pin.made.chapters = roll(all); for (const b of Object.keys(by)) pin.made.chapters_by_book[b] = roll(by[b]);
    { const body = readFileSync(ixPath); pin.made["index.json"] = { bytes: body.length, sha256: shaB(body) }; }
    { const big = all.reduce((p, x) => (x.n > p.n ? x : p)); pin.made.the_largest_chapter = { bytes: big.n, file: big.rel }; }
    pin.step_reader = { rule_id: STEP_READER_RULE_ID, made_by: "tools/step-reader-v1.mjs", on: STAMP, forms: total.laid, of: total.words };
    writeFileSync(pinPath, `${JSON.stringify(pin, null, 1)}\n`);
    const topPath = join(PAGE, "..", "PIN.json"), top = JSON.parse(readFileSync(topPath, "utf8")), body = readFileSync(pinPath); top.parts.page = { ...top.parts.page, bytes: body.length, sha256: shaB(body), record: pin }; writeFileSync(topPath, `${JSON.stringify(top, null, 1)}\n`);
  }
  if (!VERIFY) { writeFileSync(join(CHAIN, "gaps.tsv"), `${["book\tverse\tentry\twhy", ...gaps.map((x) => x.join("\t"))].join("\n")}\n`); console.log(JSON.stringify(total), "gaps", gaps.length, "not on a zone", left.length); for (const x of left) console.log("  zone", x.join(" ")); }
  else console.log(bad ? `${bad} book(s) FAILED` : `ok  the subchain of ${books.length} books is the one the original rows make`);
  process.exit(bad ? 1 : 0);
}
