// Synthesis lane · the one reading of the corpus lane's lattice v13 (relay v251)
// GUARDS: lattice-projection-rule-v1-the-lattice-is-projected-over-a-zones-own-positions-and-never-replaces-the-store
// LEDGER: -
// no frame letter. It reads the pinned receipt and rules of the lattice and,
// where they are on this machine, the lattice's own files, and writes nothing.
//
// WHAT THE LATTICE IS (relay v251, Moses, 23 December 2026 AD). For every word
// of the thirty-nine books: which keys it is read by, which cards stand at
// each key, how each card's pointing meets the word's, and which cards name
// this very verse. Lattice v12 was made over cut cards and named a card by its
// text and its source. In v13 A CARD IS A ROW OF THE STORE: card n of a key is
// row n of that key in the store the lattice names (store_version), from 0,
// and the first 16 hex of the sha256 of the row's text prove it.
//
// ITS FILES. One of words for each book, and four for the whole corpus:
//   positions-<book>-v13.jsonl.gz   every word of the book, in its order
//   cards-v13.jsonl.gz              { key, rows: [[rank, M, hash16], ...], translit? }
//   grades-v13.jsonl.gz             { key, surface, grades }, one letter for each card
//   lemma-sorts-v13.jsonl.gz        { key, lemma, witnesses, order, tier, score }, named by line, from 0
//   sources-v13.json                each source's label, license and corpus
//   lattice-v13.json                the receipt: the store's version, the counts, and every file's sha256
// The receipt and the lane's rules are kept in data/lattice-v13/, byte for
// byte, named by their pin. The files are 64 MB and stay on the lane's store:
// a tool is handed their folder and takes each only as the bytes the receipt
// names.
import { readFileSync, existsSync, createReadStream } from "node:fs";
import { gunzipSync, createGunzip } from "node:zlib";
import { createInterface } from "node:readline";
import { dirname, join } from "node:path";
import { readPinned, sha256Of, PinFault } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s45/reader/tools/pinned-v1.mjs";

export const LATTICE_HOME = "data/lattice-v13";
export const LATTICE_NAME = "lattice v13";
export const positionsFile = (book) => `positions-${book}-v13.jsonl.gz`;
export const CORPUS_FILES = Object.freeze({ cards: "cards-v13.jsonl.gz", grades: "grades-v13.jsonl.gz", sorts: "lemma-sorts-v13.jsonl.gz", sources: "sources-v13.json" });
export const hash16 = (text) => sha256Of(Buffer.from(String(text), "utf8")).slice(0, 16);

/** The pin, with the lane's rules, receipt and second road read only as the bytes it names. Throws PinFault, in words. */
export const readLatticePin = (pinPath) => {
  if (!existsSync(pinPath)) throw new PinFault(`${pinPath} is not here`);
  const pin = JSON.parse(readFileSync(pinPath, "utf8"));
  if (pin.schema_version !== "LATTICE_PIN_V1") throw new PinFault(`${pinPath}: schema ${pin.schema_version}, not LATTICE_PIN_V1`);
  const take = (d) => readPinned(join(dirname(pinPath), pin.folder, d.file), d, `${pin.folder}/${d.file}`);
  for (const r of pin.rules || []) take(r);
  const receipt = JSON.parse(take(pin.receipt).toString("utf8"));
  const verify = JSON.parse(take(pin.second_road).toString("utf8"));
  if (receipt.name !== LATTICE_NAME) throw new PinFault(`the lane's receipt is of «${receipt.name}», not ${LATTICE_NAME}`);
  if (receipt.store_version !== pin.store_version) throw new PinFault(`the lane's receipt names the store ${receipt.store_version}, and the pin ${pin.store_version}`);
  for (const r of pin.rules || []) if ((receipt.rule || {})[r.file] !== r.sha256) throw new PinFault(`the lane's receipt was not made under ${r.file} as the pin names it`);
  return { pin, receipt, verify };
};

// a file of the lattice, read whole, only as the bytes the receipt names
const take = (dir, name, receipt) => {
  const p = join(dir, name), d = (receipt.files || {})[name];
  if (!d) throw new PinFault(`the lattice's receipt names no ${name}`);
  if (!existsSync(p)) throw new PinFault(`${name} is named in the lattice's receipt and is not in ${dir}`);
  const bytes = readFileSync(p), sha = sha256Of(bytes);
  if (bytes.length !== d.bytes || sha !== d.sha256) throw new PinFault(`${name} is not the bytes the lattice's receipt names (${bytes.length} bytes, ${sha.slice(0, 12)}; the receipt: ${d.bytes}, ${String(d.sha256).slice(0, 12)})`);
  return bytes;
};
const linesOf = (bytes, name, receipt) => {
  const text = gunzipSync(bytes).toString("utf8");
  if (!text.endsWith("\n")) throw new PinFault(`${name} does not end in a line end`);
  const raw = text.slice(0, -1).split("\n"), due = receipt.files[name].lines;
  if (raw.length !== due) throw new PinFault(`${name} holds ${raw.length} lines and the lattice's receipt says ${due}`);
  return raw;
};
// a line of the two files named by key opens with its key: read off the line before the line is parsed, so a book
// parses the lines of its own keys and no other. A key holds no quote and no backslash (they are Hebrew letters)
const HEAD = '{"key":"';
const keyOf = (s, name, at) => { const end = s.indexOf('"', HEAD.length); if (!s.startsWith(HEAD) || end < 0) throw new PinFault(`${name} line ${at + 1} does not open with its key`); return s.slice(HEAD.length, end); };

/** The lattice's whole-corpus files, for the keys asked (`wanted`, a Set, or null for every key):
 *    cards     Map(key -> { rows: [[rank, M, hash16], ...], translit: [card, ...] }); a key with no card has no entry
 *    gradesOf  (key, surface) -> the letters, one for each card, or null where the lattice has no line
 *    sortOf    (n) -> line n of the lemma's orders, { key, lemma, witnesses, order, tier, score }
 *    sources   M -> { label, licence, licence_class, declared_corpus }, as the lane writes them
 *  Throws PinFault where a file is not the receipt's bytes. */
export const openLattice = (dir, receipt, wanted = null) => {
  const cards = new Map(), grades = new Map();
  for (const [at, s] of linesOf(take(dir, CORPUS_FILES.cards, receipt), CORPUS_FILES.cards, receipt).entries()) {
    const key = keyOf(s, CORPUS_FILES.cards, at); if (wanted && !wanted.has(key)) continue;
    const l = JSON.parse(s); cards.set(key, { rows: l.rows, translit: l.translit || [] });
  }
  for (const [at, s] of linesOf(take(dir, CORPUS_FILES.grades, receipt), CORPUS_FILES.grades, receipt).entries()) {
    const key = keyOf(s, CORPUS_FILES.grades, at); if (wanted && !wanted.has(key)) continue;
    const l = JSON.parse(s); grades.set(`${l.key}\t${l.surface}`, l.grades);
  }
  const rawSorts = linesOf(take(dir, CORPUS_FILES.sorts, receipt), CORPUS_FILES.sorts, receipt), read = new Map();
  const sortOf = (n) => { if (!Number.isInteger(n) || !rawSorts[n]) throw new PinFault(`the lattice names order ${n}, and ${CORPUS_FILES.sorts} holds ${rawSorts.length}`); if (!read.has(n)) read.set(n, JSON.parse(rawSorts[n])); return read.get(n); };
  const src = JSON.parse(take(dir, CORPUS_FILES.sources, receipt).toString("utf8"));
  if (src.store_version !== receipt.store_version) throw new PinFault(`${CORPUS_FILES.sources} is of the store ${src.store_version}, and the receipt of ${receipt.store_version}`);
  return { cards, gradesOf: (key, surface) => grades.get(`${key}\t${surface}`) ?? null, sortOf, sources: src.sources };
};

/** A book's words, each parsed line handed to `onPosition`, the file read only as the bytes the receipt names. */
export const readPositions = async (dir, receipt, book, onPosition) => {
  const name = positionsFile(book); take(dir, name, receipt);
  let n = 0;
  for await (const line of createInterface({ input: createReadStream(join(dir, name)).pipe(createGunzip()), crlfDelay: Infinity })) if (line) { n += 1; onPosition(JSON.parse(line)); }
  if (n !== receipt.files[name].lines) throw new PinFault(`${name} holds ${n} lines and the lattice's receipt says ${receipt.files[name].lines}`);
  return n;
};

/** The store's row behind each card of a key, or null where the store served now holds none: `rows` the key's rows
 *  whole, in the store's order. `inPlace` says card n is row n at every card and no row is left over, as it is in the
 *  store the lattice names. Where the served store has moved since (a strike, a fold, a landing), a card finds its row by its
 *  source, its rank and the hash of its words, which no two rows of a key share; a row's rank alone does not name it. */
export const rowsOfCards = (cards, rows) => {
  const list = rows || [], h = list.map((r) => hash16(r[1]));
  const inPlace = cards.length === list.length && cards.every((c, n) => list[n][0] === c[0] && String(list[n][3]) === c[1] && h[n] === c[2]);
  if (inPlace) return { rows: list.slice(), inPlace };
  const at = new Map(list.map((r, n) => [`${r[3]}\u0001${r[0]}\u0001${h[n]}`, r]));
  return { rows: cards.map((c) => at.get(`${c[1]}\u0001${c[0]}\u0001${c[2]}`) || null), inPlace };
};
