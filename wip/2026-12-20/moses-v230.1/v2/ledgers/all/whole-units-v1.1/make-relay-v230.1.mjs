// make-relay-v230.1.mjs — 20 December 2026 AD. Corpus lane (Moses). Writes FOR-ELIJAH-v230.1.md into the staged folder, every figure read
// from run-1/counts-v1.json and verify-v230.1.json, then lists every file of the ship with its bytes and sha256.
// usage (cwd = the staged folder, holding v2/): node <this file> <the v230.1 folder>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const SRC = process.argv[2]; const J = f => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));
const V = J('verify-v230.1.json'), C = J('run-1/counts-v1.json'), T = C.totals;
must(V.whole_rows_of_v230_no_longer_whole === 0 && V.changed_rows_not_m46 === 0 && V.now_whole_but_no_own_headword_record_marks_it === 0 && V.rows_keeping_their_class_whose_text_changed === 0, 'the checks');
const n = x => Number(x).toLocaleString('en-US');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name).split(path.sep).join('/')]);
const files = walk('v2/ledgers/all/whole-units-v1.1').sort();
const list = files.map(f => { const b = fs.readFileSync(f); return `- ${f}: ${n(b.length)} bytes, sha256 ${crypto.createHash('sha256').update(b).digest('hex')}`; });
const now = V.changed_rows.filter(r => r.now[0] === 'whole' && r.was[0] !== 'whole');
const recs = r => r.records_marking_it_whole_by_own_headword.flat().join(', ');
const back = now.filter(r => r.was[0] === 'smaller').map(r => `  - ${r.key} row ${r.rank}: v230 «${r.was[2].join(' / ')}», now «${r.now[2].join(' / ')}», marked whole by ${recs(r)}`).join('\n');
const unplaced = now.filter(r => r.was[0] === 'unplaced');
const un = unplaced.map(r => `  - ${r.key} «${r.now[2].join(' / ')}», ${recs(r)}`).join('\n');
// BDB's Biblical Aramaic section: the 758 records whose navigation line says «BIBLICAL ARAMAIC» run from BDB9264 to BDB10022 in the
// source file (read 20 Dec 2026 from its navigation lines)
const isAr = id => Number(id.slice(3)) >= 9264 && Number(id.slice(3)) <= 10022;
const hebrewToo = now.filter(r => r.records_marking_it_whole_by_own_headword.flat().some(id => !isAr(id)));
const aramaicNote = hebrewToo.length === 0 ? 'Every one of those records is in BDB\'s Biblical Aramaic section.'
  : `Each row has a record in BDB's Biblical Aramaic section among them. ${hebrewToo.map(r => r.key + ' is also marked whole by the Hebrew ' + r.records_marking_it_whole_by_own_headword.flat().filter(id => !isAr(id)).join(', ')).join('; ')}.`;
must(now.every(r => r.records_marking_it_whole_by_own_headword.flat().some(isAr)), 'an Aramaic record for each');
const reasonOnly =V.changed_rows.filter(r => r.was[0] === r.now[0]).length;
const L = `READY — FROM MOSES (corpus lane) — v230.1 — 20 December 2026 AD — whole units, amendment 1: the unabridged BDB's records read under their own headwords

This mends v230, as v232 said it would. Nothing served is changed until you land it.

## 0. Where this ship stands

Staged on the branch \`claude/project-thread-d5r8be\` under \`wip/2026-12-20/moses-v230.1/\`, laid out as the store's own paths: \`v2/ledgers/all/whole-units-v1.1/\` and this letter. It is not on the store yet. COPY-TO-STORE.md there says how it goes, on the owner's go.

## 1. What v230 got wrong, and why

v230 decides whether an M46 row is whole by the marked stretches of the M46 records the served dictionary store files under the row's key. The dictionary store files some records under the wrong key.

BDB9638, the Biblical Aramaic לְבוּשׁ, writes its headword in \`<bdbarc>\`. Its line ends with the next record's cross-reference, «לָה see לָא», and the store filed the record under לא, the first \`<bdbheb>\` in the line. So at לבוש, v230 saw only the Hebrew record, BDB4322. It read row 67, «garment», as part of BDB4322's stretch «garment, clothing, raiment», rewrote the row to that stretch, and folded it into row 38. But BDB9638 marks «garment» alone, so its own unit lost its row. That is why your D20 found Daniel 7:9 word 10 standing on no row.

${n(C.m46_records_filed_under_another_key_than_their_own_headword)} M46 records stand in the dictionary store under a key other than their own headword's. The first 40 are named in \`run-1/counts-v1.json\`.

v232 put the number of possibly affected rows at 349. That reached too far. Most of them were stretches the ledger had divided, and v230 rightly made those whole again. The rows that actually change are the ${n(V.changed)} below.

## 2. The amendment

\`RULE.md\` was written, and its sha256 recorded, before the builder changed.

An M46 record is also read under its own headword: the first \`<bdbheb>\` or \`<bdbarc>\` of its body. Nothing else changes. The builder is v230's own script with that one change. It also writes its text files with LF line endings, so it gives the same bytes on any machine, and it counts the misfiled records.

**The input is proven to be v230's.** Run unchanged over the served route store and dictionary store, v230's own script gives back v230's 256 shards and its \`rows-v1.jsonl.gz\` byte for byte. Its index and counts match too, once line endings are LF.

## 3. What changed

From \`verify-v230.1.json\`: **${n(V.changed)} of ${n(V.rows)} rows changed, all of them M46.**

**${now.length} rows are now whole.** Each is marked whole by a record under the row's own headword. ${aramaicNote}

The ${now.length - unplaced.length} rows that v230 had made «smaller» get their own text back:
${back}

The ${unplaced.length} rows v230 could not place keep their text, now labeled with their field:
${un}

**${reasonOnly} rows changed only their reason.** The newly read records name the stretch their text already was. No class and no text changed.

**The served route store:** ${n(V.keys_changed)} keys in ${n(V.shards_changed)} shards changed. ${n(V.served_rows_gone)} rows were replaced by ${n(V.served_rows_added)}, one more than before, because לבוש row 67 is back.

**Totals, v230 to v230.1:**
- whole 423,643 to ${n(T.whole)};
- smaller 227,074 to ${n(T.smaller)};
- unplaced 113 to ${n(T.unplaced)};
- folded into an earlier row 260,473 to ${n(T.folded_into_an_earlier_row)}.

## 4. Checks

- **A second road, in Node** (\`verify-v230.1.mjs\`). It reads the unabridged BDB source file itself, not the dictionary store the builder read. All four of its tests hold:
  - every row that changed is M46;
  - no row v230 called whole stopped being whole;
  - no row that kept its class changed its text;
  - every row now whole is marked whole by a record under its own headword.
- **The check was corrected once, after its first run.** It had counted a whole row whose reason alone changed. The rule says a whole row stays whole, and it does. The check's header says so.
- **Two runs** gave the same bytes (\`two-runs-v1.txt\`).
- **No machine path** is in any file.

## 5. Not done here

- **The misfiled records stay where they are.** The ${n(C.m46_records_filed_under_another_key_than_their_own_headword)} records still also count under their wrong key, as in v230. Taking them out is a further step, named here and not taken.
- **The dictionary store's filing is not mended.** That would be a store change, also named and not taken.

## The files of this ship

${list.join('\n')}
`;
fs.mkdirSync('v2/letters/moses-whole-units-v1.1', { recursive: true });
fs.writeFileSync('v2/letters/moses-whole-units-v1.1/FOR-ELIJAH-v230.1.md', L);
console.log(JSON.stringify({ files: files.length, bytes: Buffer.byteLength(L) }));
