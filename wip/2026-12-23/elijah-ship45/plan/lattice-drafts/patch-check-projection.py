import sys
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
src=open(S+'/s45/reader/tools/check-lattice-projection-v1.mjs',encoding='utf8').read()
def sub(a,b,n=1):
    global src
    c=src.count(a)
    if c!=n: print('MISS',c,repr(a[:100])); sys.exit(1)
    src=src.replace(a,b)
def cut(a,b,new):
    global src
    if src.count(a)!=1: print('MISS cut',src.count(a),repr(a[:100])); sys.exit(1)
    i=src.index(a); j=src.index(b,i); src=src[:i]+new+src[j:]
# ---- header
sub('// The lattice (moses-ledgers/lattice-v12/) is projected over a zone by\n// tools/project-lattice-v12-v1.mjs: three small fields on the word (hg, hm,\n// ld), a typed receipt','// The lattice (v13, relay v251, pinned in data/lattice-v13/) is projected over a zone by\n// tools/project-lattice-v13-v1.mjs: small fields on the word (hg, ld), a typed receipt')
sub('//   L3  hg stands only on a word that carries a headword, with its M, and\n//       that M is a source the served store still holds (rule 1: a card the\n//       store does not hold is never shown); the receipt\'s counts are the\n//       zone\'s counts, recounted\n','''//   L3  hg stands only on a word that carries a headword, and names a leader of
//       the sidecar's list that is a row of that headword in the served store,
//       word for word, of the source and the year it is credited to (rule 1: a
//       card the store does not hold is never shown); the receipt's counts are
//       the zone's counts, recounted
''')
cut('//       own verse. Where\n' if False else "//       verse. Without the lattice that half says it was not judged. Where",'//   L4d','//       verse. Without the lattice that half says it was not judged.\n//   L4e a card\'s letter is its row\'s own grade: g[n] is what the headwords of\n//       row n of the key say of the surface (pointing-grade-rule-v5), and with\n//       the lattice on this machine it is the lattice\'s own line for the key\n//       and the surface\n')
cut('//   L5  the fingerprints join the store','//   L6','''//   L5  a card is a row of the store: card n of a key carries the fingerprint of
//       row n of that key, and no row is left over, where the store served is
//       the one the lattice names. Where the store has moved since, every card
//       with a fingerprint finds its row, and the cards with no row and the
//       rows with no card are the counts the sidecar says
''')
sub("//   L6  the sidecar's sources are the lattice files the corpus lane sealed,\n//       by hash, as the receipt records them","//   L6  the sidecar's sources are the lattice files the corpus lane sealed, by\n//       the sha256 its pinned receipt gives each, and the zone's receipt says\n//       the same")
# ---- imports
sub('import { readFileSync, readdirSync, existsSync, createReadStream } from "node:fs";\nimport { gunzipSync, createGunzip } from "node:zlib";\nimport { createInterface } from "node:readline";\n','import { readFileSync, readdirSync, existsSync } from "node:fs";\nimport { gunzipSync } from "node:zlib";\n')
sub('import { fnv1a, LATTICE_RULE_ID, SIDECAR_SCHEMA } from "./lattice-lib-v1.mjs";','import { fnv1a, LATTICE_RULE_ID, SIDECAR_SCHEMA, unpackLeaders } from "./lattice-lib-v1.mjs";')
sub('import { LATTICE_DELTA_HOME, readLatticeDelta } from "./lattice-delta-v1.mjs";','import { LATTICE_HOME, CORPUS_FILES, positionsFile, readLatticePin, openLattice, readPositions } from "./lattice-v13-v1.mjs";')
cut('// the lists of the delta over it, where this machine','const PROJECTOR','')
sub('project-lattice-v12-v1.mjs");','project-lattice-v13-v1.mjs");')
sub('includes("project-lattice-v12-v1"))) note(l2','includes("project-lattice-v13-v1"))) note(l2')
sub('console.log(`\\n— ${layered.length} zones carry the lattice layer —`);\n','''console.log(`\\n— ${layered.length} zones carry the lattice layer —`);
// the pinned receipt every file of the lattice is named by, and the lattice's whole-corpus files where they are here
let pinned = null, lat = null, pinFault = null;
try { pinned = readLatticePin(join(K3, LATTICE_HOME, "PIN.json")); if (LATTICE && existsSync(LATTICE)) lat = openLattice(LATTICE, pinned.receipt, null); } catch (e) { if (!(e instanceof PinFault)) throw e; pinFault = e.message; }
''')
sub('const l2 = [], l3 = [], l4 = [], l4b = [], l4c = [], l4d = [], l5 = [], l6 = [], l8 = [];','const l2 = [], l3 = [], l4 = [], l4b = [], l4c = [], l4d = [], l4e = [], l5 = [], l6 = [], l8 = [];\nif (pinFault) note(l6, pinFault);\nlet lettersHeld = 0, linesRead = 0;')
sub('let hgAll = 0, ldAll = 0, surfacesAll = 0, joinRows = 0, joinHits = 0,','let hgAll = 0, ldAll = 0, surfacesAll = 0, joinRows = 0, joinHits = 0, cardsAll = 0, rowsLeft = 0,')
# ---- L3
sub('  const s = load(`${slug}.lattice.bin`);','  const s = unpackLeaders(load(`${slug}.lattice.bin`));')
cut('  let hg = 0, ld = 0, hgNoH = 0, hgNoM = 0, hgNotHeld = 0;','  if (t.counts.hg !== hg','''  let hg = 0, ld = 0, hgNoH = 0, hgNoM = 0, hgNotHeld = 0;
  const heldAs = new Map();   // headword and leader -> whether a row of the headword is it
  for (const sec of z.sections || []) for (const w of sec.words || []) {
    if (w.ld) ld += 1;
    if (w.hg === undefined) continue;
    hg += 1;
    if (!w.h) { hgNoH += 1; continue; }
    const lead = Number.isInteger(w.hg) ? (s.leads || [])[w.hg] : null;
    if (!Array.isArray(lead) || lead.length !== 4 || !lead[1] || !lead[2]) { hgNoM += 1; continue; }
    const id = `${w.h}\\t${w.hg}`;
    if (!heldAs.has(id)) heldAs.set(id, (store.routesWhole(w.h) || []).some((row) => String(row[1]) === lead[0] && labelOfRow(row) === lead[1] && (store.index.m_sources[row[3]] || {}).licensePosture === lead[2] && (/^\\d{4}$/u.test(String(row[4])) ? Number(row[4]) : null) === lead[3]));
    if (!heldAs.get(id)) hgNotHeld += 1;
  }
  if (hgNoH) note(l3, `${slug}: ${hgNoH} words carry hg without a headword`);
  if (hgNoM) note(l3, `${slug}: ${hgNoM} words carry an hg that names no leader of the sidecar`);
  if (hgNotHeld) note(l3, `${slug}: ${hgNotHeld} words carry an hg that is no row of their headword in the served store`);
''')
# ---- L4c, the lattice itself
cut('  // ... and against the lattice itself, place by place, where it is here','  if (badLen) note(l4,','''  // ... and against the lattice itself, place by place, where it is here
  if (lat) {
    booksRead += 1;
    let wrong = 0;
    try {
      await readPositions(LATTICE, pinned.receipt, slug, (p) => {
        if (p.c0 !== "ON") return;
        for (const m of p.megacompspan || []) {
          const gr = grades[m.surface], r = routes[m.key];
          if (!gr || !r || gr.k !== m.key) continue;
          placesRead += 1;
          const ours = gr.v && Object.prototype.hasOwnProperty.call(gr.v, p.ref) ? gr.v[p.ref].n : (gr.n || []);
          if (JSON.stringify(m.names_this_verse || []) !== JSON.stringify(ours)) wrong += 1;
        }
      });
    } catch (e) { if (!(e instanceof PinFault)) throw e; note(l4c, `${slug}: ${e.message}`); }
    if (wrong) note(l4c, `${slug}: ${wrong} graded word places read another verse's citing cards`);
  }
''')
# ---- L4: a key with no card; L4e
sub('    const r = routes[gr.k];\n    if (!r || r.f.length !== gr.g.length) { badLen += 1; continue; }','    // a key the store has no row under carries no card, and its surface is recorded with none\n    const r = routes[gr.k] || (store.routesWhole(gr.k) ? null : { f: [] });\n    if (!r || r.f.length !== gr.g.length) { badLen += 1; continue; }')
cut('  // L5 — the join, sampled','  // L6\n','''  // L5 — a card is a row of the store; L4e — and its letter is that row's own grade
  {
    const j = (s.source || {}).joined || {}, sameStore = pinned && store.index.store_version === pinned.receipt.store_version;
    const rowOfCard = new Map();
    let notTheRow = 0, noRow = 0, left = 0;
    for (const [k, r] of Object.entries(routes)) {
      const rows = store.routesWhole(k) || [], fps = rows.map((row) => fnv1a(`${row[1]}|${labelOfRow(row)}`));
      cardsAll += r.f.length; joinRows += rows.length;
      if (sameStore) { if (r.f.length !== rows.length || r.f.some((fp, n) => fp !== fps[n])) notTheRow += 1; else joinHits += rows.length; rowOfCard.set(k, rows); continue; }
      const at = new Map(fps.map((fp, n) => [fp, rows[n]])), has = new Set(r.f);
      if (r.f.some((fp) => fp && !at.has(fp))) notTheRow += 1;
      noRow += r.f.filter((fp) => !fp).length; left += fps.filter((fp) => !has.has(fp)).length; joinHits += fps.filter((fp) => has.has(fp)).length;
      rowOfCard.set(k, r.f.map((fp) => at.get(fp) || null));
    }
    rowsLeft += left;
    if (notTheRow) note(l5, `${slug}: the cards under ${notTheRow} key(s) are not the store's rows${sameStore ? ", in their order" : ""}`);
    if (!sameStore && (j.cards_with_no_row !== noRow || !(j.rows_with_no_card >= left))) note(l5, `${slug}: the sidecar says ${j.cards_with_no_row} card(s) with no row and ${j.rows_with_no_card} row(s) with no card; a recount gives ${noRow} and ${left}`);
    let offRow = 0, offLine = 0;
    for (const [surface, gr] of Object.entries(grades)) {
      const rows = rowOfCard.get(gr.k); if (!rows) continue;
      rows.forEach((row, n) => { if (!row) return; lettersHeld += 1; const own = gradeRow(row, surface, true); if (own !== "-" && own !== gr.g[n]) offRow += 1; });
      if (lat && gr.g.length) { linesRead += 1; if (lat.gradesOf(gr.k, surface) !== gr.g) offLine += 1; }
    }
    if (offRow) note(l4e, `${slug}: ${offRow} letter(s) are not what the row's own headwords say`);
    if (offLine) note(l4e, `${slug}: ${offLine} surface(s) carry other letters than the lattice's line`);
  }
''')
cut('  const src = s.source || {};\n  for (const part of ["positions", "routes"]) {','}\n\ncheck("L2','''  const src = s.source || {};
  const files = pinned ? pinned.receipt.files : {};
  for (const [part, file] of [["positions", positionsFile(slug)], ...Object.entries(CORPUS_FILES)]) {
    const a = src[part] && src[part].sha256, b = t.source && t.source[part] && t.source[part].sha256;
    if (!a || a !== (files[file] || {}).sha256) note(l6, `${slug}: ${part} is not the file the lattice's receipt names`);
    if (a !== b) note(l6, `${slug}: ${part} sha256 differs between sidecar and receipt`);
  }
  if (pinned && (src.receipt || {}).sha256 !== pinned.pin.receipt.sha256) note(l6, `${slug}: the sidecar names another receipt of the lattice than the pin`);
''')
# ---- the says
sub("L3  hg stands only on a word with a headword, with its M, a source the store holds; the counts are recounted","L3  hg stands only on a word with a headword, and names a row of it in the store, its words, its source and its year; the counts are recounted")
cut('if (booksNotReadForTheDelta) console.log(','check("L5  the fingerprints join the store"','''check("L4e each card's letter is what its row's own headwords say of the surface, and the lattice's own", !l4e.length,
  l4e.length ? few(l4e) : `${lettersHeld.toLocaleString("en-US")} letters${lat ? `; ${linesRead.toLocaleString("en-US")} lines the lattice's` : ""}`);
if (!lat) console.log(`  --  L4c's second half and L4e's were not judged here: the corpus lane's lattice is not on this machine (--lattice <dir> or LATTICE_DIR), so no word place was read against the lattice's own list for its verse`);
''')
cut('check("L5  the fingerprints join the store"','check("L6','''check("L5  a card is a row of the store", !l5.length && joinHits > 0, l5.length ? few(l5) : `${cardsAll.toLocaleString()} cards, ${joinHits.toLocaleString()} of ${joinRows.toLocaleString()} rows with a card${rowsLeft ? `; ${rowsLeft.toLocaleString()} rows landed since the lattice, graded by their own headwords` : ""}`);
''')
sub('"positions and routes sha256 agree on every layered zone"','`the words of each book and the ${Object.keys(CORPUS_FILES).length} files of the whole corpus, by the pinned receipt`')
open(S+'/v45/plan/lattice-drafts/tools/check-lattice-projection-v1.mjs','w',encoding='utf8').write(src); print('ok')
