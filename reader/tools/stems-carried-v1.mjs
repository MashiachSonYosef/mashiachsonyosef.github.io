// Synthesis lane · stems-carried-rule-v1-a-key-carries-its-rows-stems-only-where-a-card-of-the-book-can-ask-them
// LEDGER: -
// no frame letter. Which keys of a book its lattice sidecar carries the rows'
// stems for: the one rule the projector writes by and the checks hold it to.
//
// THE STEMS A CARD CAN ASK (13 November 2026). The page asks a row's stems on
// one kind of card only: one whose word, or half of a word written one way and
// read another, has a pointed surface whose places in the book have a known
// stem (the sidecar's grades[surface].st), under that form's own key (zone.html,
// poolFor: askedWord gives the pointed surface only where the key asked is
// the form's own, and the stem gate asks grades[that surface].st first). The
// projector asks them for the leaders it bakes under the same condition,
// under the graded surface's own key (grades[surface].k). A key no such card
// or leader is asked under is never asked its rows' stems, so the sidecar
// does not carry them. Measured before this was written: 13,791 of the 51,971
// keys that carried stems, 427,331 of their 937,350 rows, 5.25 MB of the
// 37.4 MB the lattice sidecars weighed gzipped. Nothing the page draws or
// withholds moves.
//
// The pairs are taken wide, so no key a card asks is ever left out: a word's
// surface and key; each half's, as the zone writes it and without its
// brackets, as the read half is graded; and each piece's, though a piece's
// card asks no stem today.
export const STEMS_CARRIED_RULE_ID = "stems-carried-rule-v1-a-key-carries-its-rows-stems-only-where-a-card-of-the-book-can-ask-them";

/** A surface without the brackets a read half is written in. */
const unbracket = (s) => {
  let a = 0, b = s.length;
  while (a < b && s[a] === "[") a += 1;
  while (b > a && s[b - 1] === "]") b -= 1;
  return s.slice(a, b);
};

/** Whether the sidecar's grades give this pointed surface a known stem in the book. */
export const stemsKnownAt = (grades, s) => typeof s === "string" && !!grades && !!grades[s] && Array.isArray(grades[s].st) && grades[s].st.length > 0;

/** The surface and key pairs a word of the zone is asked under: its own, each half's (as written and unbracketed), each piece's. */
export const pairsOfWord = (w) => {
  const pairs = [[w.s, w.k]];
  for (const h of Array.isArray(w.w) ? w.w : []) if (h && typeof h.s === "string") pairs.push([h.s, h.k], [unbracket(h.s), h.k]);
  for (const p of Array.isArray(w.pg) ? w.pg : []) if (p) pairs.push([p.s, p.k]);
  return pairs;
};

/** The keys of one word a card asks its rows' stems under, given the sidecar's grades. */
export const keysAskedAtWord = (w, grades) => {
  const out = new Set();
  for (const [s, k] of pairsOfWord(w)) if (typeof k === "string" && k && stemsKnownAt(grades, s)) out.add(k);
  return out;
};

/** Every key of a book its rows' stems are asked under: the zone's words, halves and pieces, and the graded surfaces' own keys. */
export const keysAskedWithStems = (zone, grades) => {
  const out = new Set();
  for (const [s, g] of Object.entries(grades || {})) if (stemsKnownAt(grades, s) && g && typeof g.k === "string" && g.k) out.add(g.k);
  for (const sec of (zone && zone.sections) || []) for (const w of sec.words || []) {
    if (w.mark) continue;
    for (const k of keysAskedAtWord(w, grades)) out.add(k);
  }
  return out;
};

// A ROW THAT BECAME A WHOLE ENTRY DOES NOT KEEP ONE SENSE'S STEM (ship 45,
// relays v236 and v246). The binyan files name a row by the words it served
// when they were made, and a retext since is followed to the words it serves
// now. Round 27 gave 624 rows of Brown-Driver-Briggs that had each been ONE
// SENSE of an entry the WHOLE entry (kind "bdb_entry"): the entry reads under
// every stem the source gives it, so one sense's stem would withhold it at the
// places of its other stems. Such a retext is not followed; a row whose stems
// no file names is never another stem's.
export const WHOLE_ENTRY_KINDS = Object.freeze(["bdb_entry"]);
/** Whether a retext of the row-strikes record left the row the sense it was. */
export const keepsItsSense = (x) => !WHOLE_ENTRY_KINDS.includes(x && x.kind);

// THE STEMS FOLLOW THE ROWS, ROUND BY ROUND (ship 6, 16 November 2026, for a
// retext; ship 45 for a fold). Three things a round of the row-strikes record
// does to a row the files name by key, source, rank and words:
//   a retext  leaves it at its rank under other words: its stems go with it,
//             but for the whole entries above;
//   a fold    takes it off the store because another row says its words. The
//             other row then stands for both, so where its own stems are known
//             it takes the folded row's as well, and stands at every place
//             either stood at. Measured over the reissue: 358 of the UBS and
//             SDBH rows folded name a stem the row they fold into does not
//             (SDBH's «to divide», qal among its stems, into the UBS meaning
//             named piel and niphal). A row whose stems no file names stays so;
//   a re-key  moves it to another key: not followed, as before.
// Then a name of no row the store serves is let go: nothing asks it.
/** `stemsByKey`: key -> { "m\u0001rank\u0001route": [stem] }, changed in place. `rowsAt(key)`: the store's rows of a
 *  key. `ours(m)`: whether the store serves the source (a row of a dictionary beside it is not the record's to move).
 *  `moved(key, from, to)` is told of each name followed, to null where it is let go. Returns the counts. */
export const followStems = (stemsByKey, record, rowsAt, ours, moved = () => {}) => {
  const said = { followed: 0, folded_into: 0, let_go: 0 }, events = new Map(), SEP = "\u0001";
  for (const r of (record || {}).rounds || []) for (const x of r.rows || []) {
    if (x.action !== "retext" || !keepsItsSense(x) || !Object.prototype.hasOwnProperty.call(stemsByKey, x.key)) continue;
    (events.get(x.key) || events.set(x.key, []).get(x.key)).push(x);
  }
  for (const [k, held] of Object.entries(stemsByKey)) {
    const taken = new Map();   // "m\u0001rank" of a row that stands for others -> the stems of the rows folded into it
    for (const x of events.get(k) || []) {
      const at = `${x.m}${SEP}${x.rank}`, id = `${at}${SEP}${x.route}`;
      if (x.folded_into) {
        const gives = [...(held[id] || []), ...(taken.get(at) || [])];
        if (!gives.length) continue;
        for (const f of [].concat(x.folded_into)) { const to = `${f.m}${SEP}${f.rank}`; if (to !== at) taken.set(to, new Set([...(taken.get(to) || []), ...gives])); }
        taken.delete(at);
        continue;
      }
      if (!held[id] || typeof x.to_text !== "string" || x.to_text === x.route) continue;
      const to = `${at}${SEP}${x.to_text}`;
      if (Object.prototype.hasOwnProperty.call(held, to)) throw new Error(`the stems of ${x.m} rank ${x.rank} under \u00ab${k}\u00bb follow a retext onto words another line of the binyan files names`);
      held[to] = held[id]; delete held[id]; moved(k, id, to); said.followed += 1;
    }
    const served = new Set((rowsAt(k) || []).map((r) => `${r[3]}${SEP}${r[0]}${SEP}${r[1]}`));
    for (const id of Object.keys(held)) {
      const [m, rank] = id.split(SEP);
      if (ours(m) && !served.has(id)) { delete held[id]; moved(k, id, null); said.let_go += 1; continue; }
      const more = [...(taken.get(`${m}${SEP}${rank}`) || [])].filter((s) => !held[id].includes(s));
      if (more.length) { held[id] = [...held[id], ...more]; said.folded_into += 1; }
    }
    if (!Object.keys(held).length) delete stemsByKey[k];
  }
  return said;
};
