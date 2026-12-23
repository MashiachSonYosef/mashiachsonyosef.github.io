# makes the draft project-lattice-v13-v1.mjs from the tree's v12 tool: every replacement must hit exactly once
import sys
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
src=open(S+'/s45/reader/tools/project-lattice-v12-v1.mjs',encoding='utf8').read()
def sub(a,b,n=1):
    global src
    c=src.count(a)
    if c!=n: print('MISS',c,repr(a[:90])); sys.exit(1)
    src=src.replace(a,b)
def cut(a,b,new):  # from the start of a up to the start of b
    global src
    if src.count(a)!=1: print('MISS cut a',src.count(a),repr(a[:90])); sys.exit(1)
    i=src.index(a); j=src.index(b,i)
    src=src[:i]+new+src[j:]
# ---- imports
sub('import { createReadStream','import { createReadStream',0)
sub('import { readFileSync, writeFileSync, createReadStream, statSync, existsSync } from "node:fs";','import { readFileSync, writeFileSync, statSync, existsSync } from "node:fs";')
sub('import { gzipSync, gunzipSync, createGunzip } from "node:zlib";\nimport { createInterface } from "node:readline";\n','import { gzipSync, gunzipSync } from "node:zlib";\n')
sub('import { LATTICE_DELTA_RULE_ID, LATTICE_DELTA_HOME, readLatticeDelta, namesFault, gradesFault, sameChanges } from "./lattice-delta-v1.mjs";\nimport { READ_WORDS_HOME, readReadWords, lostTagsOf } from "./read-words-v1.mjs";\n','import { LATTICE_HOME, CORPUS_FILES, positionsFile, readLatticePin, openLattice, readPositions, rowsOfCards } from "./lattice-v13-v1.mjs";\n')
sub('const GRADE_CHAR = { VOWEL_MATCH: "m", NORMALIZED: "n", VOWEL_MISMATCH: "x" };\n','')
# ---- the files
cut('const files = {\n','// the store, for the reading pool','''const sha256File = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");
// the lattice's pin and receipt, kept in the tree: every file of the lattice is read only as the bytes the receipt names
const dataDir = join(zonePath.replace(/data\\/zones\\/.*$/u, ""), "data");
const latticeRefused = (e) => { console.error(`REFUSED — the lattice: ${String((e && e.message) || e)}`); process.exit(1); };
let lattice = null;
try { lattice = readLatticePin(join(dataDir, LATTICE_HOME.replace(/^data\\//u, ""), "PIN.json")); } catch (e) { latticeRefused(e); }
const latticeReceipt = lattice.receipt;

''')
# ---- the routes
cut('// ---- the routes, streamed, kept for the wanted keys only','// ---- the binyan ledger','''// ---- the cards of the wanted keys, each the store's own row -----------------
// CARD N OF A KEY IS ROW N OF THE KEY in the store the lattice names, and the hash of the row's words proves it. Where
// the store served now is that store and a key's rows are not its cards, this is not the lattice of this store: refused.
// Where the store has moved since (its version says so), a card finds its row by its source, its rank and that hash;
// one with no row is counted and never shown, and a row with no card is graded by its own headwords and named nowhere.
let opened = null;
try { opened = openLattice(latticeDir, latticeReceipt, wanted); } catch (e) { latticeRefused(e); }
const sameStore = store.index.store_version === latticeReceipt.store_version;
const labelOfM = (m) => (store.index.m_sources[m] || {}).label || "";
const routes = new Map();   // key -> [{ row, fp, tr }], in the lattice's order
const ixOfRow = new Map();  // a store row -> its card's number at its key
const joined = { store_version: store.index.store_version, the_lattices_store: latticeReceipt.store_version, keys: 0, keys_with_no_card: 0, cards: 0, cards_with_no_row: 0, rows_with_no_card: 0 };
for (const k of wanted) {
  const c = opened.cards.get(k), whole = store.routesWhole(k) || [];
  if (!c) { if (sameStore && whole.length) latticeRefused(`the store ${store.index.store_version} has ${whole.length} row(s) under ${k}, and the lattice made over it has no card there`); joined.keys_with_no_card += 1; joined.rows_with_no_card += whole.length; continue; }
  const { rows, inPlace } = rowsOfCards(c.rows, whole);
  if (sameStore && !inPlace) latticeRefused(`the cards under ${k} are not the rows of the store ${store.index.store_version} in their order`);
  const tr = new Set(c.translit);
  // the fingerprint a page finds a row's card by, from the row's own words and its source's label; none where no row stands
  routes.set(k, rows.map((row, n) => { if (row) ixOfRow.set(row, n); return { row, fp: row ? fnv1a(`${row[1]}|${labelOfM(row[3])}`) : "", tr: tr.has(n) }; }));
  joined.keys += 1; joined.cards += rows.length; joined.cards_with_no_row += rows.filter((r) => !r).length; joined.rows_with_no_card += whole.filter((r) => !ixOfRow.has(r)).length;
}
const NO_CARDS = [];

// ---- the positions, grouped by verse, ON only, in file order --------------
const byRef = new Map();
let posLines = 0, posOn = 0;
try {
  posLines = await readPositions(latticeDir, latticeReceipt, slug, (p) => {
    if (p.c0 !== "ON") return;      // rule 1 of the lattice: join on kind, not rule; an ink mark is not a word
    posOn += 1;
    if (!byRef.has(p.ref)) byRef.set(p.ref, []);
    byRef.get(p.ref).push(p);
  });
} catch (e) { latticeRefused(e); }

''')
# ---- stats of retired gates, delta and lost tags
sub('hg_skipped_source_not_held: 0, ...(listedRowsAloneLabels.size ? { hg_skipped_no_listed_row_of_its_source: 0 } : {}), ...(atRest','hg_skipped_card_has_no_row: 0, ...(atRest')
sub('verses_held_j_not_sound: 0,\n','verses_held_j_not_sound: 0, grades_not_the_rows_own: 0,\n')
cut("// ---- the corpus lane's delta over the lattice (rule 8)",'// what the sidecar prints of a reading','')
# ---- cites
cut('    const fpIx = new Map(list.map((c, ix) => [c.fp, ix]));\n    const ixOf','    citeGroupsByKey.set','')
sub('return { text: grp.text, first: carriers[0] || null, cards: carriers.map(ixOf).filter((ix) => ix >= 0) };','return { text: grp.text, first: carriers[0] || null, cards: carriers.map((row) => ixOfRow.get(row) ?? -1).filter((ix) => ix >= 0) };')
sub('const citeGroupsOf = (key, list) => {','const citeGroupsOf = (key) => {')
sub('const citesLeader = (key, list, names) => {','const citesLeader = (key, names) => {')
sub('const hit = citeGroupsOf(key, list).find','const hit = citeGroupsOf(key).find')
sub('citesLeader(m.key, list, names)','citesLeader(m.key, names)',2)
# ---- the lost tag, the entries
cut("    // rule 9: a piece that lost TAHOT's tag",'    // the entry at the place: the tags of its core pieces','    const pieces = p.pieces || [];\n')
cut('    for (const [ei, m] of (p.megacompspan || []).entries()) {','      // the surface is graded already','''    for (const m of p.megacompspan || []) {
      if (!m.key) continue;
      // a key the store has no row under has no card: its surface is recorded all the same, for its stems and its leaders beside the store
      const list = routes.get(m.key) || NO_CARDS;
      const names = (m.names_this_verse || []).filter((ix) => ix < list.length);
''')
cut("        // rule 8: a grade repeats wherever the surface does, so this verse's line",'        const base = grades[m.surface];','')
cut('      const g = new Array(list.length).fill("-");','      // THE LINE MOVES, NOT ONLY THE CARD','''      const letters = list.length ? opened.gradesOf(m.key, m.surface) : "";
      if (letters === null || letters.length !== list.length) latticeRefused(`${slug} ${sec.label}: ${m.surface} under ${m.key} has ${list.length} card(s), and the lattice's grades give it ${letters === null ? "no line" : `${letters.length} letter(s)`}`);
      const g = [...letters];
      // the lattice grades by the page's own rule: a letter that is not what the row's own headwords say is counted (0 by the lane's check)
      for (const [ix, c] of list.entries()) if (c.row) { const own = gradeRow(c.row, m.surface, true); if (own !== "-" && own !== g[ix]) stats.grades_not_the_rows_own += 1; }
''')
sub('''      const fpIx = new Map(list.map((c, ix) => [c.fp, ix]));
      const rowIx = (row) => { const src = store.index.m_sources[row[3]]; const ix = src ? fpIx.get(fnv1a(`${row[1]}|${src.label}`)) : undefined; return ix === undefined ? -1 : ix; };
''','''      const rowIx = (row) => ixOfRow.get(row) ?? -1;
''')
# ---- hg
cut('    else if (!L.in_routes || !Array.isArray(L.sorted_route_index)','    // rule 3 · ld','''    else if (!Number.isInteger(L.sort) || !routes.get(L.key)) stats.hg_skipped_lemma_not_in_routes += 1;
    else {
      // the lemma's order is written once for its key, its pointing and the two witnesses at the place (rule 18 of the lattice)
      const order = opened.sortOf(L.sort), stack = routes.get(L.key);
      if (order.key !== L.key || order.lemma !== L.macula || order.order.length !== stack.length) latticeRefused(`${slug} ${sec.label}: the lemma ${L.macula} names order ${L.sort}, which is of ${order.lemma} over ${order.order.length} card(s)`);
      // rule 7: on a book whose store puts Strong's sign last, the first card of the stack, in the stack's own order,
      // whose text does not open with the sign; the top card where every card does. The gates below ask that card
      const textAt = (ix) => (stack[ix].row ? String(stack[ix].row[1]) : null);
      const first = order.order[0];
      const plainAt = store.signLast && textAt(first) !== null && opensWithStrongSign(textAt(first)) ? order.order.find((ix) => textAt(ix) !== null && !opensWithStrongSign(textAt(ix))) : undefined;
      const top = stack[plainAt === undefined ? first : plainAt];
      if (plainAt !== undefined) stats.hg_stepped_past_a_signed_card += 1;
      // RULE 1 HOLDS FOR THE HEADWORD TOO: a card with no row in the served store is counted and never shown; the line
      // under "the headword" then reads the headword's own baked column, as at every other word without one
      if (!top.row) stats.hg_skipped_card_has_no_row += 1;
      // and on a book at rest, a card whose row rests shut is not the line under the headword either (rule 6)
      else if (atRest && store.restsOff(top.row)) stats.hg_skipped_rests_shut += 1;
      // THE CREDIT IS THE ROW'S: its source's label and license, and the year of its own words, said only where the row states one
      else {
        const src = store.index.m_sources[top.row[3]], y = String(top.row[4] ?? "");
        // written once in the sidecar's list of leaders (ZONE_LATTICE_V2): a whole entry on every word of a headword more than doubled the zone
        const year = /^\\d{4}$/u.test(y) ? Number(y) : null;
        w.hg = leaders.numberOf([String(top.row[1]), src.label, src.licensePosture, year]);
        stats.hg += 1; if (year === null) stats.hm_year_unsaid += 1;
      }
    }
''')
# ---- the stems follow a retext that keeps the row's sense, and a name of no served row gives nothing
sub('import { STEMS_CARRIED_RULE_ID, keysAskedWithStems } from "./stems-carried-v1.mjs";','import { STEMS_CARRIED_RULE_ID, keysAskedWithStems, keepsItsSense } from "./stems-carried-v1.mjs";')
sub('import { RECORD_FILE } from "./row-strikes-follow-v1.mjs";','import { RECORD_FILE, readRowStrikes } from "./row-strikes-follow-v1.mjs";')
sub('// the row off the store, and a re-key moved it to another key and rank:\n// neither is followed here. A name followed onto another name either file\n// gives is refused.\nlet stemsFollowed = 0;\n','// the row off the store, and a re-key moved it to another key and rank:\n// neither is followed here. A name followed onto another name either file\n// gives is refused.\n//\n// A RETEXT THAT GAVE A ROW ITS WHOLE ENTRY IS NOT FOLLOWED (ship 45, relays v236 and v246): BDB\'s row had been one\n// sense of an entry, and its stems are that sense\'s; the row is the whole entry now, which reads under every stem BDB\n// gives it. A row whose stems no source names is never another stem\'s, so it stands (keepsItsSense, stems-carried-v1).\n//\n// A NAME OF NO ROW GIVES NOTHING: a line that names a row the store no longer serves (folded, struck, re-keyed) is let\n// go, so the sidecar carries no stems nothing asks. The rows of a dictionary beside the store are not the store\'s to ask.\nlet stemsFollowed = 0, stemsLetGo = 0;\n')
sub('  const recordPath = join(storeDir, "..", RECORD_FILE);\n','')
cut('  if (existsSync(recordPath)) {','  for (const [k, held] of Object.entries(stemsByKey)) {','''  for (const r of (readRowStrikes(join(storeDir, "..")) || {}).rounds || []) for (const x of r.rows || []) {
    if (x.action !== "retext" || x.folded_into || typeof x.to_text !== "string" || !keepsItsSense(x) || !Object.prototype.hasOwnProperty.call(stemsByKey, x.key)) continue;
    const at = `${x.key}\\u0001${x.m}\\u0001${x.rank}`;
    (retextsOf.get(at) || retextsOf.set(at, []).get(at)).push([x.route, x.to_text]);
  }
''')
sub("      stemsFollowed += 1;\n    }\n  }\n}\n","""      stemsFollowed += 1;
    }
  }
  for (const [k, held] of Object.entries(stemsByKey)) {
    const served = new Set((store.routesWhole(k) || []).map((r) => stemsId(r[3], r[0], r[1]))), ext = extensionIdsByKey.get(k);
    for (const id of Object.keys(held)) if (store.index.m_sources[id.slice(0, id.indexOf("\\u0001"))] && !served.has(id)) { delete held[id]; if (ext) ext.delete(id); stemsLetGo += 1; }
    if (!Object.keys(held).length) { delete stemsByKey[k]; extensionIdsByKey.delete(k); }
  }
}
""")
sub('const stemsCarriedSaid = { rule: STEMS_CARRIED_RULE_ID, ','const stemsCarriedSaid = { rule: STEMS_CARRIED_RULE_ID, names_of_no_served_row: stemsLetGo, ')
sub('if (stemsFollowed) console.log(`  stems: ${stemsFollowed}','if (stemsLetGo) console.log(`  stems: ${stemsLetGo} line(s) on this book\'s keys name a row the store no longer serves, let go`);\nif (stemsFollowed) console.log(`  stems: ${stemsFollowed}')
# ---- the list of leaders
sub('import { LATTICE_RULE_ID, SIDECAR_SCHEMA, fnv1a } from "./lattice-lib-v1.mjs";','import { LATTICE_RULE_ID, SIDECAR_SCHEMA, fnv1a, leadersTable, packLeaders } from "./lattice-lib-v1.mjs";')
sub('const grades = {};          // pointed surface','const leaders = leadersTable();   // each leader once, and each headword\'s first reading (ZONE_LATTICE_V2)\nconst grades = {};          // pointed surface')
sub('writeFileSync(sidecarPath, gzipSync(Buffer.from(JSON.stringify(sidecar)), { level: 9 }));','writeFileSync(sidecarPath, gzipSync(Buffer.from(JSON.stringify(packLeaders(sidecar, leaders))), { level: 9 }));')
sub('  grade_chars: {','  leads_say: "each leader once, [reading, source label, license key, year]: o.m, o.x, o.c, o.s and v[...].c name one by its number; o.l, o.la, e[...].l and e[...].la are [its number, the sorted ids of the kept rows carrying it]; and a word\'s hg on the zone is a number of the same list, the headword\'s first reading (unpackLeaders, tools/lattice-lib-v1.mjs)",\n  grade_chars: {')
# ---- the sidecar
cut('  source: { ledger: "moses-ledgers/lattice-v12/"','  fingerprint:','''  source: { ledger: "v2/ledgers/all/lattice-v13/", relay: lattice.pin.relay, pin: `${LATTICE_HOME}/PIN.json`, schema: latticeReceipt.name, generated: latticeReceipt.written, store_version: latticeReceipt.store_version,
    positions: { path: positionsFile(slug), sha256: latticeReceipt.files[positionsFile(slug)].sha256, bytes: latticeReceipt.files[positionsFile(slug)].bytes },
    ...Object.fromEntries(Object.entries(CORPUS_FILES).map(([k, f]) => [k, { path: f, sha256: latticeReceipt.files[f].sha256, bytes: latticeReceipt.files[f].bytes }])),
    receipt: { path: lattice.pin.receipt.file, sha256: lattice.pin.receipt.sha256 }, joined },
''')
sub('"fnv1a-32 over the UTF-16 code units of `${text}|${primary_source}`, 8 hex digits; the store row\'s text and its source\'s label make the same string"','"fnv1a-32 over the UTF-16 code units of `${text}|${label}`, 8 hex digits, of the store row the card is: its text and its source\'s label. An empty string is a card with no row in the store served"')
sub('counts: { keys: Object.keys(sideRoutes).length, cards: routeCards, transliteration_cards: trCards, surfaces_graded: Object.keys(grades).length, lattice_route_lines: routeLines, lattice_positions','counts: { keys: Object.keys(sideRoutes).length, cards: joined.cards, transliteration_cards: trCards, surfaces_graded: Object.keys(grades).length, lattice_positions')
cut("  // rule 8: the corpus lane's delta read over the lattice; absent",'  entry: { rule: ENTRY_GATE_RULE_ID','')
sub('${routeCards.toLocaleString()} cards (${trCards}','${joined.cards.toLocaleString()} cards (${trCards}')
cut('if (delta) console.log(','console.log(`  places:','console.log(`  cards: ${joined.keys.toLocaleString()} keys, card for row${joined.cards_with_no_row || joined.rows_with_no_card ? ` · ${joined.cards_with_no_row} card(s) with no row, ${joined.rows_with_no_card} row(s) with no card` : ""} · grades not the row\'s own: ${s.grades_not_the_rows_own}`);\n')
sub('· ${s.hg_skipped_source_not_held} source not held${atRest','· ${s.hg_skipped_card_has_no_row} card with no row${atRest')
src=src.replace('project-lattice-v12-v1.mjs','project-lattice-v13-v1.mjs')
open(S+'/v45/plan/lattice-drafts/tools/project-lattice-v13-v1.mjs','w',encoding='utf8').write(src)
print('ok',len(src))
