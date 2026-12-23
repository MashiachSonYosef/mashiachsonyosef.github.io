// what the headword's first card is, by source, open or shut, with and without a step past the shut rows
import { openRouteStore, factsOf, opensWithStrongSign } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s45/reader/tools/gloss-store-v1.mjs";
import { readLatticePin, openLattice, readPositions, rowsOfCards } from "./run/lattice-v13-v1.mjs";
const S = "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad", D = S + "/v45/plan/lattice-drafts", L = S + "/mo/moses-v251/v2/ledgers/all/lattice-v13";
const { receipt } = readLatticePin(D + "/pin/PIN.json"), lat = openLattice(L, receipt, null), store = openRouteStore(D + "/tree/data/route-store", { atRest: true, signLast: true });
const C = { lemmas: 0, open: 0, shut: 0, shutThenOpen: 0, shutAllOfTier: 0, shutScoreKept: 0, none: 0, plain: 0 }, first = {}, shutBy = {}, thenBy = {}, long = { over8: 0, over20: 0, over60: 0 }, ex = [];
const stacks = new Map(), stack = (k) => { if (!stacks.has(k)) stacks.set(k, rowsOfCards(lat.cards.get(k).rows, store.routesWhole(k)).rows); return stacks.get(k); };
for (const book of process.argv.slice(2)) await readPositions(L, receipt, book, (p) => { if (p.c0 !== "ON") return; const e = (p.megacompspan || []).find((m) => m.lemma); const l = e && e.lemma; if (!l || !Number.isInteger(l.sort)) return; C.lemmas++;
  const o = lat.sortOf(l.sort), rows = stack(l.key); const signed = (ix) => opensWithStrongSign(rows[ix][1]);
  let top = o.order[0]; if (signed(top)) top = o.order.find((ix) => !signed(ix)) ?? top;
  first[rows[top][3]] = (first[rows[top][3]] || 0) + 1;
  let use = top;
  if (store.restsOff(rows[top])) { C.shut++; shutBy[rows[top][3]] = (shutBy[rows[top][3]] || 0) + 1; use = o.order.find((ix) => !signed(ix) && !store.restsOff(rows[ix])); if (use === undefined) { C.none++; return; } C.shutThenOpen++; if (o.tier[use] === o.tier[top] && o.score[use] === o.score[top]) C.shutScoreKept++; thenBy[rows[use][3]] = (thenBy[rows[use][3]] || 0) + 1; if (ex.length < 14 && C.shut % 37 === 1) ex.push([p.ref, l.macula, JSON.stringify(l.witnesses), rows[top][3], rows[top][1].slice(0, 40), o.tier[top] + o.score[top], rows[use][3], rows[use][1].slice(0, 60), o.tier[use] + o.score[use]]); } else C.open++;
  const n = rows[use][1].split(/\s+/).length; if (n > 8) long.over8++; if (n > 20) long.over20++; if (n > 60) long.over60++; });
console.log(C, { first, shutBy, thenBy, long }); for (const x of ex) console.log(x.join(" | "));
