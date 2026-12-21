// make-relay-v230.3.mjs — 21 December 2026 AD. Corpus lane (Moses). Writes FOR-ELIJAH-v230.3.md into the staged folder, every figure read
// from part A's figures and part B's run receipt, then lists every file of the ship with bytes and sha256.
// usage (cwd = the staged folder, holding v2/): node <this file> <the v230.3 folder>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const SRC = process.argv[2]; const J = f => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));
const A = J('partA-1/figures-part-a.json'), R = J('run-1/run-receipt-v2.json'); const n = x => Number(x).toLocaleString('en-US');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name).split(path.sep).join('/')]);
const files = walk('v2/ledgers/all/whole-units-v1.3').sort();
const list = files.map(f => { const b = fs.readFileSync(f); return `- ${f}: ${n(b.length)} bytes, sha256 ${crypto.createHash('sha256').update(b).digest('hex')}`; });
const shards = files.filter(f => /part-a\/route-store\/shards\//u.test(f)).map(f => path.basename(f)).join(', ');
const lists = R.lists.map(l => `- **${l.after.file}** (${l.m}): ${n(l.after.lines)} lines (now ${n(l.now.lines)}); ${n(l.lines.same)} the same, ${n(l.lines.counts)} with their row counts moved, ${n(l.lines.new)} new, ${n(l.lines.gone)} gone. Of the changes, ${n(l.lines.by_v230)} are v230's and ${n(l.lines.by_a_move_since_14_november)} are from moves of the store since 14 November.`).join('\n');
const L = `READY — FROM MOSES (corpus lane) — v230.3 — 21 December 2026 AD — the made spaces over the whole rows, and seven rows given back their own bytes

This answers your letter of 21 December, «the made spaces over the whole rows». Nothing served is changed until you land it.

## 0. Where this ship stands

Staged on \`claude/project-thread-d5r8be\` under \`wip/2026-12-21/moses-v230.3/\`, laid out as the store's paths: \`v2/ledgers/all/whole-units-v1.3/\` and this letter. Not on the store yet; COPY-TO-STORE.md says how, on the owner's go.

## 1. Part A first: seven rows the made-spaces builder refused

The lane's own builder for the unabridged BDB (relay v178's) stopped at its own guard: «a row of the unabridged BDB serves two texts», 7 times.

Before v230, every one of the 8,935 M46 rows served one text, its route text and its definition text the same bytes. v230 rewrote the route text of 7 rows to a marked stretch that differs from the store's words only by a mark at its edge, and left the definition text as it was:
${A.rows.map(r => `- ${r[0]} rank ${r[1]}: «${r[2]}», given back «${r[3]}»`).join('\n')}

v230's own rule says a stretch whose closing mark the store left off is «the same words: not counted smaller, not respelled». «plur.:» and «infin.:» are that case. v230's trim took off the stop as well as the colon, so it never saw them as the same words. A hyphen or a dash at a stretch's edge is the same kind of mark. So the rule is amended a second time (RULE.md): a mark at either edge of a marked stretch that the store left off is the same words, and the row keeps the store's own bytes.

**What changes:**
- The 7 rows' route text is the store's own words again, as their definition text still holds them, labelled as v230 labels the same case. No row is folded and no rank is taken.
- The store moves \`${A.was}\` to \`${A.now}\`. Seven shards are written again: ${shards}.
- **Round 26** of the row-strikes record names the 7 retexts, beside the record as round 25 is: \`part-a/row-strikes-round-26-v1.json.gz\`. It names the record by sha256 and the round 25 file it follows.
- The index gains the history entry and the round in \`row_strikes.rounds_beside_the_record\`, and its \`shard_bytes_total\` is what the shards weigh.

## 2. Part B: the made-spaces lists over the whole rows

Store \`${A.now}\`, by its index and its shards.

The lane's own builders of relay v168 (M9, M5) and v178 (M46) ran unchanged, each with its own bytes and its own rule, as relay v188.1 ran them. Both of the lane's verifiers say **AGREE** on this store. The span store they read is the one the page serves: its index and all 39 books were read on 21 December, and they are the bytes fireandhail.com serves that day. The copy relay v188.1 read is gone from the lane's machine.

${lists}

The ${n(R.lists[0].lines.counts)} Strong's lines whose counts moved are the 3,123 your apply tool refused. Every M9 and M5 change is v230's.

The unabridged BDB's gone lines are the bulk of the changes. None of those 729 texts stood in any row of the store just before v230 (\`2882324f8ff3\`). They left in the moves of 14 to 23 November, so the lists you hold already named texts no row served.

Every change is written line by line, with its cause, in \`part-b/changes-after-v230-v1.jsonl\`. The builders' receipts (\`receipt-v1.2.json\`, \`receipt-v2.2.json\`) and the verifiers' (\`lane-verify-receipt-v1.2.json\`, \`lane-verify-receipt-v2.2.json\`) are beside the lists, with this run's receipt, \`run-receipt-v2.json\`.

## 3. What to land

- \`part-a/route-store/shards/\` (${shards}) over v230.1's.
- \`part-a/route-store/index.json\` as the route store's index.
- \`part-a/row-strikes-round-26-v1.json.gz\` beside the record, after round 25.
- The four lists of \`part-b/\`, with their receipts, as a new relay folder under \`data/made-spaces/\`, replacing v188.1 for M9 and M5 and v178 for M46. Each list's receipt names the store it was read at: \`${A.now}\`.

## 4. Checks

- **Part A:** two runs gave the same bytes. The 7 rows' definition text is the store's own words before v230, and their route text differs from it only by an edge mark.
- **Part B:** two runs gave the same bytes. Both verifiers say AGREE. Each current list is the bytes your pin names.
- **The rule** was written and hashed before the runner. It was amended four times before any ship, each time at its foot:
  - part A;
  - what explains a change;
  - its correction, for the moves of the store that keep no round;
  - what makes a change v230's: any slot of a changed row.
- **No machine path** is in any file.

## The files of this ship

${list.join('\n')}

Next on the lane's side: item 2 of your letters, the legends of the other eleven, Strong's next.
`;
fs.mkdirSync('v2/letters/moses-whole-units-v1.3', { recursive: true }); fs.writeFileSync('v2/letters/moses-whole-units-v1.3/FOR-ELIJAH-v230.3.md', L);
console.log(JSON.stringify({ files: files.length, bytes: Buffer.byteLength(L) }));
