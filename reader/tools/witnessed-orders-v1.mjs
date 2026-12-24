// witnessed-orders-v1 · the corpus lane's witnessed orders as shipped, kept by the rows they name
// LEDGER: -
// no frame letter. It reads what the lane shipped and says it again; it decides nothing.
//
// Since its v1.3 (relay v249, 22 December 2026) every entry of the lane's three columns names its row of the store it
// was built over, as [rank, M, the first 16 hex of the sha256 of the row's text], and so does every second reading.
// The row holds the text, the source and the year, so the tree keeps the rows named and not the texts again: the
// lane's 39 files are 35.8 MB, the same facts by their rows 2.8 MB. Nothing is lost by it, and that is proved, not
// said: read over the store the orders name, each column comes back as the lane wrote it, letter for letter, and its
// two sums (order_sha256, m_sha256) are the lane's own. openShipped asks that proof every time that store is the one
// it is given.
//
//   data/witnessed-orders-whole-v1.3/<book>.bin   gzipped JSON: the lane's own head of the book and of each column,
//                                                 and rows: { key: [row, by, alt, alt_by_work, words] }
//                                                   row          [rank, M, hash16]
//                                                   by           the sources that say these words at the key
//                                                   alt          [row, by] of the second reading, or 0 for none
//                                                   alt_by_work  [row, by]; null where nothing is left; left out (or
//                                                                0 where words follow) where it is alt's own row
//                                                   words        the old gloss, where the row is a UBS meaning now
//   data/witnessed-orders-whole-v1.3/index.json   what this is, where it came from, every book's file and sha256
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { licenseName, worksAsShipped } from "./gloss-m-v1.mjs";

export const WITNESSED_DIR = "data/witnessed-orders-whole-v1.3";
export const WITNESSED_COLUMNS = [["witnessed_same_place", "same-place"], ["witnessed_entry", "entry"], ["witnessed_entry_and_lists", "entry-and-lists"]];
export const sha256 = (b) => createHash("sha256").update(b).digest("hex");
export const hash16 = (t) => sha256(String(t)).slice(0, 16);

/** The row of a key that [rank, M, hash16] names, or null; two rows it names alike are refused (none does, 22 December 2026). */
export const rowNamed = (rows, [rank, m, h]) => {
  const hit = (rows || []).filter((r) => r[0] === rank && String(r[3]) === m && hash16(r[1]) === h);
  if (hit.length > 1) throw new Error(`${rank} ${m} ${h} names ${hit.length} rows of one key: refusing`);
  return hit[0] || null;
};
/** An entry's credit by its rows, as the tree keeps it. */
export const slimOf = (M) => {
  const two = (a) => [a.row, a.by];
  const out = [M.row, M.by, M.alt ? two(M.alt) : 0];
  if (M.alt_by_work !== undefined) out.push(M.alt_by_work ? two(M.alt_by_work) : null);
  if (M.words !== undefined) { if (out.length === 3) out.push(0); out.push(M.words); }
  return out;
};
/** The lane's own credit of a row: its source's license, name and year, the row's own year, its row, who says it, and by which works. */
export const creditOfRow = (index, row, by) => {
  const s = index.m_sources[row[3]], y = Number.parseInt(row[4], 10);
  return { lic: licenseName(s.licensePosture), m: s.label, y: s.sourceYear, ...(Number.isInteger(y) ? { wy: String(y) } : {}), row: [row[0], String(row[3]), hash16(row[1])], by, works: worksAsShipped(index, by) };
};
/** An entry whole again, over the store's rows of its key: { row, text, M }, or null where the store holds the row no more. */
export const wholeOf = (index, rows, slim) => {
  const [at, by, alt, abw, words] = slim, row = rowNamed(rows, at);
  if (!row) return null;
  const second = (a) => { const r = rowNamed(rows, a[0]); return r ? { text: r[1], ...creditOfRow(index, r, a[1]) } : null; };
  return { row, text: row[1], M: { ...creditOfRow(index, row, by), ...(words !== undefined ? { words } : {}), ...(alt ? { alt: second(alt) } : {}), ...(abw === undefined || abw === 0 ? {} : { alt_by_work: abw && second(abw) }), built_from_row: true } };
};
/** One book's three columns over a store opened whole (openRouteStore, or anything with index and routesWhole):
 *  { book, sha256, head, columns: { o: { ...the lane's head of the column, keys, entry(k) } } }. Where the store is the one the
 *  orders name, each column's two sums are asked, and one that is not the lane's throws. null where the lane shipped none. */
export const openShipped = (dir, book, store) => {
  const path = join(dir, `${book}.bin`);
  if (!existsSync(path)) return null;
  const bytes = readFileSync(path), z = JSON.parse(gunzipSync(bytes).toString("utf8"));
  if (z.book !== book) throw new Error(`${path} is ${z.book}'s`);
  const columns = {};
  for (const [o] of WITNESSED_COLUMNS) {
    const c = z.columns[o];
    if (!c) throw new Error(`${path} has no ${o}`);
    const { rows, ...head } = c, entry = (k) => wholeOf(store.index, store.routesWhole(k), rows[k]);
    if ([head.store_version_rows_and_years, head.read_back_over].includes(store.index.store_version)) {
      const E = {}, ME = {};
      for (const k of Object.keys(rows)) { const x = entry(k); if (!x) throw new Error(`${book} ${o} ${k}: the row it names does not stand in store ${store.index.store_version}`); E[k] = x.text; ME[k] = x.M; }
      if (sha256(JSON.stringify(E)) !== head.order_sha256 || sha256(JSON.stringify(ME)) !== head.m_sha256) throw new Error(`${book} ${o}: read back over store ${store.index.store_version} it is not what the lane shipped`);
    }
    columns[o] = { ...head, keys: Object.keys(rows), entry };
  }
  return { book, sha256: sha256(bytes), taken_from: z.taken_from, version: z.columns[WITNESSED_COLUMNS[0][0]].version, columns };
};
