// lattice-lib-v1 · what the lattice projector and its checks share, so a
// check can import the rule and the fingerprint without running the tool
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
export const LATTICE_RULE_ID = "lattice-projection-rule-v1-the-lattice-is-projected-over-a-zones-own-positions-and-never-replaces-the-store";
export const SIDECAR_SCHEMA = "ZONE_LATTICE_V2";

// The fingerprint a card and a store row share: FNV-1a over the UTF-16 code
// units of "text|source", eight hex digits. The same function stands in
// zone.html; the two must agree to the character or nothing joins.
export const fnv1a = (s) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0");
};

// A LEADER IS WRITTEN ONCE (ZONE_LATTICE_V2, ship 45). A row of the reissued
// store is a source's whole entry, so one leader can be a page of BDB, and it
// leads at many surfaces and kinds of place. The sidecar keeps each leader, [reading, source label,
// license key, year], once in `leads`, and every record names it by its
// number: o.m, o.x, o.c, o.s and v[...].c are a number, o.l, o.la, e[...].l and e[...].la
// are [number, the carriers' ids], and null stays null. unpackLeaders gives the records back as they were
// written until ship 45, the arrays shared, so no reader of a record moves;
// zone.html holds the same function.
const eachLeader = (s, f) => {
  for (const g of Object.values(s.grades || {})) {
    if (g.o) for (const k of Object.keys(g.o)) g.o[k] = f(g.o[k]);
    for (const e of Object.values(g.e || {})) { e.l = f(e.l); e.la = f(e.la); }
    for (const v of Object.values(g.v || {})) v.c = f(v.c);
  }
};
export const leadersTable = () => {
  const at = new Map(), leads = [];
  const numberOf = (four) => { const id = JSON.stringify(four); if (!at.has(id)) { at.set(id, leads.length); leads.push(four); } return at.get(id); };
  return { leads, numberOf };
};
export const packLeaders = (sidecar, table) => {
  eachLeader(sidecar, (x) => (Array.isArray(x) ? (x.length > 4 ? [table.numberOf(x.slice(0, 4)), x[4]] : table.numberOf(x)) : null));
  sidecar.leads = table.leads;
  return sidecar;
};
export const unpackLeaders = (s) => {
  if (!s || !Array.isArray(s.leads)) return s;
  eachLeader(s, (x) => (typeof x === "number" ? s.leads[x] : Array.isArray(x) && typeof x[0] === "number" ? [...s.leads[x[0]], x[1]] : null));
  return s;
};
// A CARD IS ITS ROW'S NUMBER (ZONE_LATTICE_V2, ship 45). Card n of a key is row
// n of that key in the store the lattice was made over (relay v251, rule 4),
// so over that store a key's record says how many cards it has (c) and no
// more: until ship 45 it carried a fingerprint of each row's words (f), two
// fifths to two thirds of a sidecar's weight, and the page took one of every
// row to find its card. Where the projection was run over a store that has moved
// since, the record carries the fingerprints as before. A sidecar with no
// fingerprints answers for the store it was projected over (source.joined.
// store_version) and for no other: over another, no row has a card.
/** How many cards a key's record holds. */
export const cardsIn = (record) => (record ? (Array.isArray(record.f) ? record.f.length : record.c || 0) : 0);
/** The number of the card a row of the store is, under a key of the sidecar: row -> n, or -1 where it has none.
 *  A row is known by its source, its rank and its words, which no two rows of a key share. */
export const cardOfRow = (sidecar, store, key) => {
  const r = (sidecar.routes || {})[key];
  if (!r) return () => -1;
  if (Array.isArray(r.f)) { const at = new Map(r.f.map((fp, i) => [fp, i])); return (row) => { const m = store.index.m_sources[row[3]]; return at.get(fnv1a(`${row[1]}|${m ? m.label : ""}`)) ?? -1; }; }
  if (((sidecar.source || {}).joined || {}).store_version !== store.index.store_version) return () => -1;
  const id = (row) => `${row[3]}\u0001${row[0]}\u0001${row[1]}`, at = new Map((store.routesWhole(key) || []).map((row, i) => [id(row), i]));
  return (row) => { const i = at.get(id(row)); return i !== undefined && i < r.c ? i : -1; };
};
/** A sidecar off the disk, its leaders in their places. */
export const readSidecar = (path) => unpackLeaders(JSON.parse(gunzipSync(readFileSync(path)).toString("utf8")));
