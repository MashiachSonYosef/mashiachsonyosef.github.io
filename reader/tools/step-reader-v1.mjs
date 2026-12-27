#!/usr/bin/env node
// step-reader-v1 · the short English of STEP's own reader, piece by piece at STEP's own address, as a subchain that waits
//
// RULE: step-reader-rule-v1-the-short-english-steps-reader-shows-is-a-subchain-of-its-own-and-serves-nothing-until-it-is-cut
// LEDGER: -
// no frame letter. It reads the originals on the corpus lane's store and writes addresses and fingerprints; nothing of it is laid on a page.
//
// STEP's reader was taken whole from its own program (relay v255): a row a piece, in the reader's order, with its tag and its English. The rows stay on the
// corpus lane's store, which this lane reads and cannot write (STEP asks that its files not be posted). This puts each piece at STEP's own word
// address, by the letters in order, and writes the address, the parts the piece covers, and the SHA-256 of its English (chain/step-reader-1/<book>.tsv.gz).
//
// CUT AT STEP'S SLASH, ONE READING TO A SUBCHAIN (the owner, 27 December 2026: «even if we arent serving them those should be on subchains sooner than
// later»; «like word 2 from one goes on subchain 2 but so does the one from obadiah»). Each reading falls to the lowest empty subchain at its own piece, in STEP's order:
// chain/step-reader-1 holds the first of every piece, step-reader-2 the second where there is one, step-reader-3 the third. A place on the same subchain says how
// many readings stand before it there and nothing more: two places hold the same word only where the source says so, never because their letters match.
// The 48 readings with a slash are cut in CUTS below. A cut reading is made of STEP's own letters in STEP's order: a word that stands before the slash words
// and belongs to each («to», «to break») is taken with each. STEP's own English in the verse was set beside all 48 («thumb/big toe»: thumb at 9 places, big toe at 7).
//
// IT WAITS (the owner, 27 December 2026, of «in/on/with» under a word: «the error is its serving what should be 3 subchains as 1 for that word, right? and
// possibly categorizing 3 as 1»). It was served for an hour that day. It is the dictionary's word for each piece and not what the piece says in the
// verse, and 48 of its readings hold more than one, divided by a slash. Here the slash is STEP's divider; in STEP's other column it mirrors the parts of
// the Hebrew word; in another source it is whatever that source says it is. What a source's sign means is learned from that source and laid on no other.
//
// Run: node tools/step-reader-v1.mjs --rows <the store's step-reader/words> --tahot <STEP's four TAHOT files> [--verify]
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { STEP_BOOKS, STEP_FILES } from "./bake-transliteration-v1.mjs";
import { sha } from "./step-lines-lib-v1.mjs";

const CHAIN = "../chain/step-reader-1", CHAINS = [CHAIN, "../chain/step-reader-2", "../chain/step-reader-3"];
const CUTS = {
  "to/for": [
    "to",
    "for"
  ],
  "in/on/with": [
    "in",
    "on",
    "with"
  ],
  "like/as": [
    "like",
    "as"
  ],
  "he/she/it": [
    "he",
    "she",
    "it"
  ],
  "country/planet": [
    "country",
    "planet"
  ],
  "descendant/people": [
    "descendant",
    "people"
  ],
  "servant/slave": [
    "servant",
    "slave"
  ],
  "article/utensil": [
    "article",
    "utensil"
  ],
  "YHWH/God": [
    "YHWH",
    "God"
  ],
  "which/that": [
    "which",
    "that"
  ],
  "about/through/for": [
    "about",
    "through",
    "for"
  ],
  "to break up/open": [
    "to break up",
    "to break open"
  ],
  "to devote/destroy": [
    "to devote",
    "to destroy"
  ],
  "here/thus": [
    "here",
    "thus"
  ],
  "street/plaza": [
    "street",
    "plaza"
  ],
  "to gather/restrain/fortify": [
    "to gather",
    "to restrain",
    "to fortify"
  ],
  "to saddle/tie": [
    "to saddle",
    "to tie"
  ],
  "jubilee/horn": [
    "jubilee",
    "horn"
  ],
  "be weary/toil": [
    "be weary",
    "toil"
  ],
  "to plow/plot": [
    "to plow",
    "to plot"
  ],
  "to cut down/off": [
    "to cut down",
    "to cut off"
  ],
  "to drip/prophesy": [
    "to drip",
    "to prophesy"
  ],
  "thumb/big toe": [
    "thumb",
    "big toe"
  ],
  "back/rim/brow": [
    "back",
    "rim",
    "brow"
  ],
  "to wall up/off": [
    "to wall up",
    "to wall off"
  ],
  "to pass on/over/away": [
    "to pass on",
    "to pass over",
    "to pass away"
  ],
  "to burn/pursue": [
    "to burn",
    "to pursue"
  ],
  "in/at/by": [
    "in",
    "at",
    "by"
  ],
  "to dislocate/hang": [
    "to dislocate",
    "to hang"
  ],
  "cutting/separation": [
    "cutting",
    "separation"
  ],
  "rain/teacher": [
    "rain",
    "teacher"
  ],
  "put/give": [
    "put",
    "give"
  ],
  "to burst/come out": [
    "to burst",
    "to come out"
  ],
  "to reckon/appoint": [
    "to reckon",
    "to appoint"
  ],
  "to draw [up/out]": [
    "to draw [up]",
    "to draw [out]"
  ],
  "to drag/chew/saw": [
    "to drag",
    "to chew",
    "to saw"
  ],
  "lifetime/world": [
    "lifetime",
    "world"
  ],
  "to be/bear firstborn": [
    "to be firstborn",
    "to bear firstborn"
  ],
  "single/height": [
    "single",
    "height"
  ],
  "to teach/learn": [
    "to teach",
    "to learn"
  ],
  "rejected/fleeting": [
    "rejected",
    "fleeting"
  ],
  "diadem/doom": [
    "diadem",
    "doom"
  ],
  "nail/claw": [
    "nail",
    "claw"
  ],
  "ointment pot/seasoning": [
    "ointment pot",
    "seasoning"
  ],
  "ancient/taken": [
    "ancient",
    "taken"
  ],
  "to lavish/despise": [
    "to lavish",
    "to despise"
  ],
  "bag/price": [
    "bag",
    "price"
  ],
  "to gather/tend figs": [
    "to gather figs",
    "to tend figs"
  ]
};
/** A reading's own cuts: STEP's readings of the piece, in STEP's order. A slash that is in no list stops the run: a new sign is looked at, never guessed. */
const readings = (en) => { if (!en.includes("/")) return [en]; const t = en.trim(); if (!CUTS[t]) throw new Error(`«${en}» has a slash and is not in CUTS`); return CUTS[t]; };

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

{
  const ROWS = arg("rows"), TAHOT = arg("tahot"), VERIFY = process.argv.includes("--verify");
  if (!ROWS || !TAHOT) { console.log("usage: --rows <words> --tahot <files> [--verify]"); process.exit(3); }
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
  const data = dataRows(TAHOT), books = readdirSync(ROWS).filter((f) => f.endsWith(".tsv")).map((f) => f.slice(0, -4)).sort(), gaps = [], total = { pieces: 0, placed: 0, readings: [0, 0, 0] }; let bad = 0;
  mkdirSync(CHAIN, { recursive: true });
  for (const book of books) {
    const chains = [[], [], []];
    for (const [v, pieces] of readerRows(ROWS, book)) for (const [i, x] of place(data.get(`${book} ${v}`), pieces).entries()) {
      total.pieces += 1; if (!x) { gaps.push([book, v, "", `the reader's piece ${i + 1} of the verse, ${pieces[i].tag}, meets no letter of STEP's data`]); continue; }
      total.placed += 1; for (const [d, g] of readings(x[3]).entries()) { chains[d].push([x[0], x[1], x[2], sha(g)].join("\t")); total.readings[d] += 1; }
    }
    for (const [d, rows] of chains.entries()) { const file = join(CHAINS[d], `${book}.tsv.gz`), text = `${rows.join("\n")}\n`; if (!rows.length) continue;
      if (VERIFY) { if (!existsSync(file) || gunzipSync(readFileSync(file)).toString("utf8") !== text) { bad += 1; console.log(`FAIL  ${book}: ${CHAINS[d].slice(9)} is not the one the original rows make`); } } else { mkdirSync(CHAINS[d], { recursive: true }); writeFileSync(file, pack(text)); } }
  }
  if (!VERIFY) { writeFileSync(join(CHAIN, "gaps.tsv"), `${["book\tverse\tentry\twhy", ...gaps.map((x) => x.join("\t"))].join("\n")}\n`); console.log(JSON.stringify(total), "gaps", gaps.length); }
  else console.log(bad ? `${bad} book(s) FAILED` : `ok  the three subchains of ${books.length} books are the ones the original rows make · ${total.readings.map((x) => n(x)).join(" · ")} readings`);
  process.exit(bad ? 1 : 0);
}
