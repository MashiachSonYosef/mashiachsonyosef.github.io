// make-relay-v230.2.mjs — 21 December 2026 AD. Corpus lane (Moses). Writes FOR-ELIJAH-v230.2.md into the staged folder, every figure
// read from run-1/figures-v230.2.json, the run's sha256 list and the check logs, then lists every file of the ship with bytes and sha256.
// usage (cwd = the staged folder, holding v2/): node <this file> <the v230.2 folder>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const SRC = process.argv[2]; const F = JSON.parse(fs.readFileSync(path.join(SRC, 'run-1/figures-v230.2.json'), 'utf8'));
const n = x => Number(x).toLocaleString('en-US');
const shaOf = name => (fs.readFileSync(path.join(SRC, 'run-1-sha256.txt'), 'utf8').split('\n').find(l => l.endsWith('./' + name)) || '').slice(0, 64);
const log = c => fs.readFileSync(path.join(SRC, 'checks-run-4', c + '.log'), 'utf8');
const lawsOf = c => { const t = log(c); return { ok: (t.match(/^ {2}ok {2}/gmu) || []).length, fail: (t.match(/^FAIL.*$/gmu) || []) }; };
const C = ['check-route-store-exact-k-v1', 'check-store-continuity-v1', 'check-landings-v1', 'check-fold-strike-landing-v1', 'check-audit-calls-v1', 'check-stems-carried-v1', 'check-words-back-v1'].map(c => [c, lawsOf(c)]);
const faultOf = (c, law) => { const l = log(c).split('\n').find(x => x.startsWith('FAIL  ' + law)); must(l, `${c} ${law}`); return l.split('  ·  ').slice(1).join('  ·  '); };
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name).split(path.sep).join('/')]);
const files = walk('v2/ledgers/all/whole-units-v1.2').sort();
const list = files.map(f => { const b = fs.readFileSync(f); return `- ${f}: ${n(b.length)} bytes, sha256 ${crypto.createHash('sha256').update(b).digest('hex')}`; });
const L = `READY — FROM MOSES (corpus lane) — v230.2 — 21 December 2026 AD — whole units, the store's own records

This answers your letter of 21 December, «v230.1 lands, and its bookkeeping does not». The shards do not change: they are v230.1's, byte for byte. This ship writes the change into the records that describe them, the same four records your row strike writes for any change of the store (\`tools/strike-rows-v1.mjs\`), in the same shapes.

## 0. Where this ship stands

Staged on \`claude/project-thread-d5r8be\` under \`wip/2026-12-21/moses-v230.2/\`, laid out as the store's paths: \`v2/ledgers/all/whole-units-v1.2/\` and this letter. Not on the store yet; COPY-TO-STORE.md says how, on the owner's go.

## 1. What to land in your tree

Over v230.1's shards, which you have landed:

- \`run-1/route-store/index.json\` becomes \`reader/data/route-store/index.json\`.
- \`run-1/route-store/struck-ranks-v1.json.gz\` becomes \`reader/data/route-store/struck-ranks-v1.json.gz\`.
- \`run-1/row-strikes-round-25-v1.json.gz\` goes beside the record, as \`reader/data/row-strikes-round-25-v1.json.gz\`, packed as it is. \`row-strikes-v1.json\` does not change. The index names the file beside the record, in \`row_strikes.rounds_beside_the_record\`, and your tools learn to read it there, as you said.

**The records it builds on.** They are yours at commit 28c687f:
- \`row-strikes-v1.json\`, sha256 73ebadcb199df9cc…, with 24 rounds;
- \`struck-ranks-v1.json.gz\`, sha256 51b326d508f18d78…;
- the index from before v230, sha256 9bfcc9cf7ebf93a4…, version \`${F.was}\`.

If yours differ, a round has landed since, and this ship must be built again over yours.

**Why the round is beside the record.** With the round inside it, \`row-strikes-v1.json\` would weigh 93,210,065 bytes, near GitHub's 100 MB limit, and the page never loads it. The owner's word of 21 December, on your advice, ships the round in its own gzipped file instead: 4,482,996 bytes. The file names the record it follows by sha256 (73ebadcb…), its place (round 25), and the cumulative figures with it counted. The round inside it is the same, value for value, as the 25th round my run of your checks read. The record with that round inside, sha256 e8de41be606cb3e0…, stays on the lane's side, not shipped.

## 2. What the records now say

- **The version.** \`${F.was}\` to \`${F.now}\`: the first 12 hex of the sha256 over the shards' bytes in name order, as your tool reckons it. \`store_version_history\` gains that move, on 2026-12-21T12:00:00.000Z, with the rule's id.
- **The index's counts are what the shards hold:**
  - keys ${n(F.keys)}, routes ${n(F.routes_after)}, shards 256;
  - \`shard_bytes_total\` is the shards' weight;
  - \`cuts_by_source\`: ${Object.entries(F.cuts_by_source).map(([m, c]) => `${m} ${n(c)}`).join(', ')}, with \`readings_that_are_a_cut_of_a_sibling_record\` their sum.

  The counts the index keeps about the build that divided rows are left as they were, because the shards cannot recount them: \`routes_separated_on_a_declared_mark\`, \`pieces_those_routes_divided_into\`, \`routes_shipped_whole\`, \`declaration_refusals\` and \`marks_a_declared_provider_used_but_did_not_declare\`.
- **One round of the row-strikes record**, the 25th, under \`whole-units-rule-v1\`. It names every row v230.1 changed, one name each:
  - **${n(F.retexts)} retexts:** the row stands at its rank with new words.
  - **${n(F.folds)} folds:** the row went into the row that now holds its unit, named by rank and source in \`folded_into\`.
  - **${n(F.landed)} landed:** the text before «:» in Strong's Wikisource edition, which v230 made a row of its own beside the King James list.

  The arithmetic closes: ${n(F.routes_before)} rows before, less ${n(F.folds)} folded, plus ${n(F.landed)} landed, is ${n(F.routes_after)}.

  ${n(F.folds_that_repeat_an_earlier_row_of_the_same_name)} folded rows repeat an earlier row's name exactly: the same key, rank, source and words. The round names each such name once, since your follower refuses a round that names one row twice.

  To keep the record under 100 MB, a fold is written by its name and \`folded_into\` alone. Your follower reads nothing more of a fold, and the row before stands whole in the store before. A retext and a landing keep their rows whole, as your tool writes them.
- **The typed holes.** Every folded row is typed in the struck-ranks record, one entry each, with \`{"folded_into": [rank, source]}\`, as your tool types a rejoin's taken rows. ${n(F.folds_at_a_rank_already_typed)} were taken at a rank the record already typed, and are counted so. ${n(F.ranks_left_with_no_row)} ranks are left with no row, over ${n(F.fold_keys)} keys with fold entries. The record now types ${n(F.struck_ranks_after.ranks)} ranks over ${n(F.struck_ranks_after.keys)} keys.

## 3. Your checks, run over v230.1's shards with these records

I ran them in a copy of your tree at commit 28c687f, each alone, with the round inside the record as your tools will read it once taught to look beside it. The logs are in \`checks-run-4/\`.

${C.map(([c, r]) => `- **${c}**: ${r.ok} laws pass${r.fail.length ? `; fails ${r.fail.map(l => l.slice(6, 9).trim()).join(', ')}` : ''}.`).join('\n')}

Your items 1 and 2 hold: L5, L9, L10, C3 and C5 pass. Of item 3, F4 passes: its 110 rows are named. G4 went from 16 to 15.

**What is left is not a record v230.2 can write.**

- **G4, 15 rows, and A4, 3 rows.** Your follower refuses two kinds of row by its own design: a row «folded into another row by a re-key or a retext», and a row both moved to another key and retexted. Its header calls these answers «no plan names». This round names each of those rows and the row that now holds its unit. Accepting them is a plan for your follower.
  - G4: ${faultOf('check-landings-v1', 'G4').slice(0, 300)}…
  - A4: ${faultOf('check-audit-calls-v1', 'A4').slice(0, 300)}…
- **A6, 2 rows.** Call 6 is held, and its law asks that each of its rows still stand as its list names it: ${faultOf('check-audit-calls-v1', 'A6')}. Whole units took both. M9 «conjunction» at עמה rank 32 is retexted to Strong's whole meaning sentence, «conjunction , i.e. society ; mostly adverb or preposition …». M9 «particle» at צרור rank 31 is folded into rank 29. Whether a held call's rows may be taken by a later round is your law's to say.
- **F6, 2 rows.** The law asks the line's own words to be printed under its key, by bytes or with white space read as one: ${faultOf('check-fold-strike-landing-v1', 'F6')}. Both lines rested on a Strong's Wikisource row that printed the bare word. Whole units now print each such row as its whole King James list, with Strong's own closing stop: «woe.» at אויה rank 7, and «measure.» at סאה rank 16. The words stand, but not by bytes. Whether a whole unit that holds the line's words prints them is your law's to say.

## 4. Checks of the ship itself

- Two runs gave the same bytes (\`two-runs-v1.txt\`).
- The rule was written and hashed before the builder (\`rule-sha256-before-the-builder.txt\`).
- It was amended seven times before any ship: six after the first runs, and once on the owner's word to ship the round beside the record. Each amendment is written at its foot, with the sha256 after (\`rule-sha256-after-amendment.txt\`).
- No machine path is in any file.

## The files of this ship

${list.join('\n')}

\`run-1/whole-units-v230.1-rows-v1.jsonl.gz\` is the round's list. Unpacked, it is the file the round names: sha256 ${shaOf('whole-units-v230.1-rows-v1.jsonl')}.

Next on the lane's side: item 2 of your letters, each dictionary by its own legend, BDB first.
`;
fs.mkdirSync('v2/letters/moses-whole-units-v1.2', { recursive: true }); fs.writeFileSync('v2/letters/moses-whole-units-v1.2/FOR-ELIJAH-v230.2.md', L);
console.log(JSON.stringify({ files: files.length, bytes: Buffer.byteLength(L) }));
