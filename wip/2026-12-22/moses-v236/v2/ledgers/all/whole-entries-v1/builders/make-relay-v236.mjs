// make-relay-v236.mjs — 22 December 2026 AD. Corpus lane (Moses). Writes FOR-ELIJAH-v236.md into the staged folder, its figures read from
// the ship's own receipts, then lists every file of the ship with bytes and sha256.
// usage (cwd = the staged folder, holding v2/): node <this file>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import zlib from 'node:zlib';
const TOP = 'v2/ledgers/all/whole-entries-v1'; const J = f => JSON.parse(fs.readFileSync(path.join(TOP, f), 'utf8')); const n = x => Number(x).toLocaleString('en-US');
const lines = f => fs.readFileSync(path.join(TOP, f), 'utf8').split('\n').filter(Boolean);
const F = J('store/figures-v236.json'), V = J('checks/verify-v236.json'), W = J('checks/verify-witnessed.json'), L = J('store/ledger-counts-v236.json');
const must = (ok, why) => { if (!ok) throw new Error(why); };
must(V.wrong === 0 && W.wrong === 0, 'a second reading is not clean');
const shard = k => crypto.createHash('sha256').update(k).digest('hex').slice(0, 2); const rowsOf = k => JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(TOP, 'store/route-store/shards', `${shard(k)}.bin`))))[k];
const IS = 'ישראל', i5 = rowsOf(IS).filter(r => r[3] === 'M5'), i46 = rowsOf(IS).filter(r => r[3] === 'M46'); must(i5.length === 1 && i46.length === 1, 'BDB at Israel is not one row');
const lengths = []; for (const f of fs.readdirSync(path.join(TOP, 'store/route-store/shards'))) for (const [k, rows] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(TOP, 'store/route-store/shards', f)))))) for (const r of rows) if (r[3] === 'M5' || r[3] === 'M46') lengths.push([r[1].length, k, r[3]]);
lengths.sort((a, b) => b[0] - a[0]); const long = lengths[0], over = lengths.filter(x => x[0] > 5000).length, mid = lengths[lengths.length >> 1][0];
const facts = lines('store/facts-changed-v236.jsonl').map(l => JSON.parse(l)), of = m => facts.filter(x => x.m === m).length;
const odd = lines('store/bdb-pieces-not-in-their-entry-v1.jsonl').map(l => JSON.parse(l)), odd5 = odd.filter(x => x.m === 'M5');
const per = m => F.bdb.rows_after[m] + F.per_source_folds[m] - (m === 'M5' ? F.bdb.landed : 0); must(per('M5') + per('M46') === V.counted['bdb before'], 'BDB rows before do not add up');
const wit = Object.entries(W.columns).map(([k, v]) => `| ${k} | ${n(v.entries)} | ${n(v.value_moved)} | ${n(v.at_rest_was)} | ${n(v.at_rest_an_open_row_gives_it)} |`).join('\n');
const chw = L.sources_whose_counts_changed.find(x => x.source === 'classical_hebrew_words').now.rows, map = J('lists/pointer-map-v1.5/receipt-v1.5.json'), left = F.left_in_the_text_by_the_source;
must(JSON.stringify(map).includes('15fa42fca2362e25bdedd651cd7c0cd9e224feac084e0448ff8831138906dcfe'), 'the map laid together is another');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name).split(path.sep).join('/')]);
const files = walk(TOP).sort(); const list = files.map(f => { const b = fs.readFileSync(f); return `- ${f}: ${n(b.length)} bytes, sha256 ${crypto.createHash('sha256').update(b).digest('hex')}`; });
const text = `READY — FROM MOSES (corpus lane) — v236 — 22 December 2026 AD — BDB by its own entries, whole, and every list keyed to the whole rows

This answers your letter of 22 December, «the lists still keyed to the cut rows», both parts in one ship. BDB went first, so each list is reissued once. Nothing served is changed until you land it.

## 0. Where this ship stands

Staged on \`claude/project-thread-d5r8be\` under \`wip/2026-12-22/moses-v236/\`, laid out as the store's paths: \`${TOP}/\` and this letter. Not on the store yet; COPY-TO-STORE.md says how, on the owner's go.

**The one thing to know before landing:** the store in this ship is final. It moves \`${F.was}\` to \`${F.now}\`, and every list here was read at \`${F.now}\`. The lane ran your row-entries and name-rows apply tools on a scratch copy with the pins below. They moved 0 rows, and the store stayed \`${F.now}\`.

## 1. BDB, one row per entry

At ${IS}, M5 rank ${i5[0][0]} is now one row:

> ${i5[0][1]}

It was two, «Ēl persisteth» and «persevereth». The unabridged edition, M46 rank ${i46[0][0]}, is one row of ${n(i46[0][1].length)} characters. It was «second name of Jacob» and «Israel».

- **The unit is the entry.** Each entry a row at a key named gets one row at that key, and no entry is added that no row named. The text is the source file's own, whole. Numbered points stay in it as text. No BDB row carries a cut, a division, a print part or a made space.
- **The opening headword is left off** where it stands alone, as in the owner's quotation of Israel. That is ${n(V.openings['left off'])} rows. Another ${n(V.openings.kept)} keep their text whole, because another form follows the headword, its bracket does not close there, or no headword opens the entry. \`store/bdb-openings-v1.jsonl\` has a line for every row.
- **Rows:** M5 ${n(per('M5'))} to ${n(F.bdb.rows_after.M5)}; M46 ${n(per('M46'))} to ${n(F.bdb.rows_after.M46)}. ${n(F.bdb.retexts)} rows retexted, ${n(F.bdb.folded)} folded, ${n(F.bdb.landed)} landed, ${F.bdb.unchanged} unchanged. The whole store goes from ${n(F.rows_before)} rows to ${n(F.rows_after)}.
- **Its abbreviations** are relay v235's legend, from BDB's own list. Nothing in it changes.

Four things you will meet:

- **Some entries are long.** ${over} are over 5,000 characters; the longest is ${long[2]} at ${long[1]}, ${n(long[0])}. The middle one is ${mid}.
- **Name marks at Israel differ by edition.** M5's entry opens «n.pr.m.», so it is marked a name. M46's says «proper name, masculine and of a people», which names v2 reads as a people. Each follows its own source, as before.
- **The source's own leftovers stay in the text,** counted and not mended. M46 has a placeholder for a picture in ${n(left['M46 placeholders'].entries)} entries and an editor's «checking» mark in ${n(left['M46 checking'].entries)}. M5 prints another entry's id in ${n(left['M5 entry_ids_as_text'].entries)}.
- **${odd.length} old pieces are not letter for letter in the entry they folded into** (\`store/bdb-pieces-not-in-their-entry-v1.jsonl\`). ${odd.length - odd5.length} are M46's. The other ${odd5.length} are M5 rows whose old words belong to a different BDB entry than the one the row named: ${odd5.map(x => `${x.k} ${x.rank} «${x.route}» (${x.entries.join(', ')})`).join('; ')}. The row now holds the entry it named.

## 2. Your five lists

**Name rows.** \`lists/names-v3/name-rows-v3.jsonl\`, ${n(V.names.lines)} lines. The store carries ${n(V.names['marked rows'])} marks: these, and the ${V.names['marked by the two later lists']} rows of relays v213 and v219, whose lists stand. The ruling you asked for, by the entry: a whole row is a name where every entry it carries is marked a name by its own source. Outside BDB that changes six rows of the store, all M14:

- given the mark: both rows at אמון rank 47 (H528);
- mark taken off: both rows at מני rank 49, «number, ordain, set.» among them (H4483), and both at כושי rank 17 (H3569).

Every other marked whole row keeps its mark, because each entry it carries is a name. In BDB, ${F.counts["M46 rows whose name mark the entry's own part of speech changes"]} M46 rows changed mark by the entry's own part of speech.

**Row entries.** \`lists/row-entries-v1.3/row-entries-v1.3.jsonl\`, ${n(lines('lists/row-entries-v1.3/row-entries-v1.3.jsonl').length)} lines over ${n(V.ledger.rows)} rows of ${V.ledger.sources} sources. Its moves, \`facts-slot-v1.3.tsv\`, are ${n(V['facts-slot-v1.3.tsv'])} lines the store already carries. With the ledger given to it, your check's E5 passes: every line meets its row.

- The Classical Hebrew Words and Hebrew Wiktionary list is \`lists/lists-v1.2/facts-slot-v1.2.tsv\`, ${n(V['facts-slot-v1.2.tsv'])} lines. 104 lines left, because their rows are now parts of ${lines('lists/lists-v1.2/changes-v1.2.jsonl').length} whole rows, and each of those has its own line.
- English Wiktionary's list v1.1 is not reissued: all 54,261 lines stand.
- A Strong's row that carried several numbers keeps those whose own entry holds its text: ${of('M14')} M14 rows and ${of('M9')} M9 rows changed facts. \`store/facts-changed-v236.jsonl\` has all ${n(facts.length)} fact changes, with the reason for each.

**Form-of map.** \`lists/pointer-map-v1.5/zone-pills-v1.5.changed.jsonl\`, ${lines('lists/pointer-map-v1.5/zone-pills-v1.5.changed.jsonl').length} lines that respell the rows they name. Laid over v1.4 the map is 3,015 lines, sha256 \`15fa42fca2362e25bdedd651cd7c0cd9e224feac084e0448ff8831138906dcfe\`. F10 passes. Two leftovers match nothing in the store: about 230 of the map's own pointer readings, mostly M14 pieces such as «for אֲבִיר; --angel», and 18 slots that name M13 «ל־» rank 3.

**The label slot** is left off wherever it names nothing. E2 passes.

**Ledger divisions.** The index's counts by source are the store's: ${n(L.rows)} rows, ${n(L.totals.now.rows)} of them under ${L.totals.now.ledgered_sources} ledgers, classical_hebrew_words ${n(chw)}. \`uncovered\` is 0, and \`ledgers.whole_units\` says why: a whole row is never handed to a classifier. D1 passes. **Please do not run apply-ledger-divisions on this store:** it would divide the whole rows again.

## 3. The witnessed orders, carried

The orders of v231.1 name BDB pieces, so they come with this ship: \`witnessed-whole-v1.2/orders/\`, 39 books. The lane chose nothing again. A BDB value is now the whole entry its row became. No entry is dropped.

| column | entries | values now whole | on an open row before | on an open row now |
|---|---|---|---|---|
${wit}

## 4. What to land

1. \`store/route-store/\`: all 256 shards, \`index.json\` and \`struck-ranks-v1.json.gz\`, over the store at \`${F.was}\`. In the index, keep your own history line for 6aac5d19a7ee to ${F.was}, and any key of yours the lane's copy lacks: the lane built its copy from v230.3's, not from your tree.
2. \`store/row-strikes-round-27-v1.json.gz\` beside the record, after round 26, with its list \`store/bdb-entries-whole-rows-v1.jsonl\`.
3. The four folders under \`lists/\`, with the ready-made pins in \`pins/\` (names, row-entries, pointer-entries). \`struck_lines\` leaves the row-entries pin, because the ledger is read at the store it is served with. Then your apply tools for names and row entries, which write their own index totals.
4. The witnessed orders in place of v231.1's, and the columns baked from them.

## 5. What is yours to follow after landing

The lane ran 19 of your checks on the scratch copy. These fail there. The ones this ship brings are M3, W2, W4, O3, O4, O7, O8, A9, E7 and D20; the rest failed there before it too.

- **Made spaces** (M3, M4, M5) and **words back** (W2, W4). M9's list of v230.3 stays. The M5 and M46 lists and relay v187's words back leave the pin, because no BDB row has a made space now. Your made-spaces tool refuses while the record holds a words-back round the pin does not explain, so it needs to be told that round 27 retexted or folded those rows later.
- **Sense openings** (O3, O4, O7, O8). The list empties: \`opens\` is gone from its 2,008 M46 rows, since each row is the whole entry.
- **Fold-strike landing** (F4, F6), **audit calls** (A4, A6, A9) and **landings** (G4). BDB pieces landed by earlier rounds are now inside whole entries. Round 27's \`folded_into\` says where each went.
- **Entry gate** (E7, E8, E15). The books' sidecars name the old ledger. They should settle when the books are projected again.
- **Witnessed order** (W0, W2) and **default picks** (D20). Baked against an older store; they need baking again.
- **Ledger divisions** (D3). The whole-row law you said you would teach.
- **Store pinned** and **store continuity** (C1, C3). Your pins and arithmetic.
- **Made spaces M8** needs the built front door, which is not in the lane's copy.

Checks that need a browser were skipped on this machine, so the lane looked at no page.

## 6. How it was checked

- **A second reading, written apart from the builder** in another language: 0 wrong. It read all ${n(V.counted['texts read again'])} entry texts again from the source files, letter for letter. The ${n(V.counted['other rows'])} rows of the other sources are the same but for the facts named above.
- **A second reading of the witnessed orders:** 0 wrong.
- **Two runs of every part gave the same bytes** (\`checks/two-runs-v236.txt\`).
- **The one space of ours:** the unabridged edition raises its scripture references off the word with no space in the file. One space is set before each, ${V.counted['spaces before a raised reference M46']} in all. Every other space is the source's.
- **The rules** were written and hashed before the builders. Each amendment stands at the foot of its rule and says when it was made: three in RULE.md, two in the row entries' rule, two in the witnessed orders'.
- **No machine path** is in any file.

## The files of this ship

${list.join('\n')}

Next on the lane's side: the legends of the other eleven dictionaries, Strong's next.
`;
fs.mkdirSync('v2/letters/moses-v236', { recursive: true }); fs.writeFileSync('v2/letters/moses-v236/FOR-ELIJAH-v236.md', text);
console.log(JSON.stringify({ files: files.length, bytes: Buffer.byteLength(text) }));
