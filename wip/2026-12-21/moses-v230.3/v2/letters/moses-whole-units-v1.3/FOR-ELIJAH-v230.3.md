READY — FROM MOSES (corpus lane) — v230.3 — 21 December 2026 AD — the made spaces over the whole rows, and seven rows given back their own bytes

This answers your letter of 21 December, «the made spaces over the whole rows». Nothing served is changed until you land it.

## 0. Where this ship stands

Staged on `claude/project-thread-d5r8be` under `wip/2026-12-21/moses-v230.3/`, laid out as the store's paths: `v2/ledgers/all/whole-units-v1.3/` and this letter. Not on the store yet; COPY-TO-STORE.md says how, on the owner's go.

## 1. Part A first: seven rows the made-spaces builder refused

The lane's own builder for the unabridged BDB (relay v178's) stopped at its own guard: «a row of the unabridged BDB serves two texts», 7 times.

Before v230, every one of the 8,935 M46 rows served one text, its route text and its definition text the same bytes. v230 rewrote the route text of 7 rows to a marked stretch that differs from the store's words only by a mark at its edge, and left the definition text as it was:
- עמרי rank 7: «–umri», given back «umri»
- כי rank 36: «though I have filled thee with men —», given back «though I have filled thee with men»
- רבץ rank 39: «lying down, resting-», given back «lying down, resting»
- סביב rank 21: «plur.:», given back «plur.»
- כרמל rank 35: «Ginti-», given back «Ginti»
- אוב rank 23: «wine-», given back «wine»
- מן rank 65: «infin.:», given back «infin.»

v230's own rule says a stretch whose closing mark the store left off is «the same words: not counted smaller, not respelled». «plur.:» and «infin.:» are that case. v230's trim took off the stop as well as the colon, so it never saw them as the same words. A hyphen or a dash at a stretch's edge is the same kind of mark. So the rule is amended a second time (RULE.md): a mark at either edge of a marked stretch that the store left off is the same words, and the row keeps the store's own bytes.

**What changes:**
- The 7 rows' route text is the store's own words again, as their definition text still holds them, labelled as v230 labels the same case. No row is folded and no rank is taken.
- The store moves `1623969b89ae` to `6aac5d19a7ee`. Seven shards are written again: 07.bin, 2f.bin, 51.bin, 79.bin, 85.bin, ce.bin, ed.bin.
- **Round 26** of the row-strikes record names the 7 retexts, beside the record as round 25 is: `part-a/row-strikes-round-26-v1.json.gz`. It names the record by sha256 and the round 25 file it follows.
- The index gains the history entry and the round in `row_strikes.rounds_beside_the_record`, and its `shard_bytes_total` is what the shards weigh.

## 2. Part B: the made-spaces lists over the whole rows

Store `6aac5d19a7ee`, by its index and its shards.

The lane's own builders of relay v168 (M9, M5) and v178 (M46) ran unchanged, each with its own bytes and its own rule, as relay v188.1 ran them. Both of the lane's verifiers say **AGREE** on this store. The span store they read is the one the page serves: its index and all 39 books were read on 21 December, and they are the bytes fireandhail.com serves that day. The copy relay v188.1 read is gone from the lane's machine.

- **openscriptures_strongs.made-spaces-v1.2.jsonl** (M9): 4,847 lines (now 4,847); 1,724 the same, 3,123 with their row counts moved, 0 new, 0 gone. Of the changes, 3,123 are v230's and 0 are from moves of the store since 14 November.
- **openscriptures_bdb_1906.made-spaces-v1.2.jsonl** (M5): 4,877 lines (now 4,878); 4,872 the same, 5 with their row counts moved, 0 new, 1 gone. Of the changes, 6 are v230's and 0 are from moves of the store since 14 November.
- **unabridged_bdb_1906.made-spaces-v2.2.jsonl** (M46): 59 lines (now 137); 59 the same, 0 with their row counts moved, 0 new, 78 gone. Of the changes, 0 are v230's and 78 are from moves of the store since 14 November.
- **unabridged_bdb_1906.words-taken-out-v2.2.jsonl** (M46): 99 lines (now 750); 48 the same, 51 with their row counts moved, 0 new, 651 gone. Of the changes, 51 are v230's and 651 are from moves of the store since 14 November.

The 3,123 Strong's lines whose counts moved are the 3,123 your apply tool refused. Every M9 and M5 change is v230's.

The unabridged BDB's gone lines are the bulk of the changes. None of those 729 texts stood in any row of the store just before v230 (`2882324f8ff3`). They left in the moves of 14 to 23 November, so the lists you hold already named texts no row served.

Every change is written line by line, with its cause, in `part-b/changes-after-v230-v1.jsonl`. The builders' receipts (`receipt-v1.2.json`, `receipt-v2.2.json`) and the verifiers' (`lane-verify-receipt-v1.2.json`, `lane-verify-receipt-v2.2.json`) are beside the lists, with this run's receipt, `run-receipt-v2.json`.

## 3. What to land

- `part-a/route-store/shards/` (07.bin, 2f.bin, 51.bin, 79.bin, 85.bin, ce.bin, ed.bin) over v230.1's.
- `part-a/route-store/index.json` as the route store's index.
- `part-a/row-strikes-round-26-v1.json.gz` beside the record, after round 25.
- The four lists of `part-b/`, with their receipts, as a new relay folder under `data/made-spaces/`, replacing v188.1 for M9 and M5 and v178 for M46. Each list's receipt names the store it was read at: `6aac5d19a7ee`.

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

- v2/ledgers/all/whole-units-v1.3/RULE.md: 8,334 bytes, sha256 bd810d7e504d5f07e8d723363f90651bb46daacb8d83db143661991a74800d7d
- v2/ledgers/all/whole-units-v1.3/make-relay-v230.3.mjs: 6,580 bytes, sha256 55a98e4e65637b3602306e6689f45ed9572c2f5f1b6c82909cf689eb5addecaa
- v2/ledgers/all/whole-units-v1.3/mend-edge-marks-v230.3.mjs: 7,634 bytes, sha256 edf9343ab60c117f3e7c1f65a62df0f619bbd1f8e13853050879b4aff54bdcc7
- v2/ledgers/all/whole-units-v1.3/part-a/figures-part-a.json: 586 bytes, sha256 e739746e3eca03e6ec8724def01c7d4a4e76be24e67aa6246903bfdf0ccbc00a
- v2/ledgers/all/whole-units-v1.3/part-a/route-store/index.json: 194,151 bytes, sha256 399c38d6e6e1e44806b32ad0153911d7d89e45cf15c4df50602cacb3d4fb80fa
- v2/ledgers/all/whole-units-v1.3/part-a/route-store/shards/07.bin: 52,843 bytes, sha256 44f99de6fc987a9716957d4ddf823c31dbb76473af9663d2d498fa984125c8b5
- v2/ledgers/all/whole-units-v1.3/part-a/route-store/shards/2f.bin: 63,382 bytes, sha256 995bb65191a09a97de7e70f043eb57c55c0d60522b812c052b4ff0ba76389c01
- v2/ledgers/all/whole-units-v1.3/part-a/route-store/shards/51.bin: 63,631 bytes, sha256 d5f638d06b77313e10742cae333123be05bb05789fb6bda5e2b2a27056800abf
- v2/ledgers/all/whole-units-v1.3/part-a/route-store/shards/79.bin: 72,813 bytes, sha256 fc1bfa53a1ca358cf9528c488df0219dfc1bba7443e66c4fcb193962b34f5c4b
- v2/ledgers/all/whole-units-v1.3/part-a/route-store/shards/85.bin: 60,200 bytes, sha256 e1a98add6517378c4947ee1ab4067697268f124029b72acf01469de78c5f470c
- v2/ledgers/all/whole-units-v1.3/part-a/route-store/shards/ce.bin: 67,922 bytes, sha256 d5c65cb5b6bfe061fcfdff5ae9864fcf2c3fcf73bc4aec0cf3e87ae932e1aa13
- v2/ledgers/all/whole-units-v1.3/part-a/route-store/shards/ed.bin: 66,588 bytes, sha256 f762e027e67ed50b046ec299fa59ad784531b1a3155c8ee86690af84d000c541
- v2/ledgers/all/whole-units-v1.3/part-a/row-strikes-round-26-v1.json.gz: 1,577 bytes, sha256 a4ebb0fc029d0e89caa609440af193034feea18e71c458c520494274b334b24f
- v2/ledgers/all/whole-units-v1.3/part-a/whole-units-edge-marks-v1.jsonl: 764 bytes, sha256 918ef32430aa6aa94b6536a1ca6cb1a9d92c1ae6226cef3a360f5e207ae63d24
- v2/ledgers/all/whole-units-v1.3/part-b/changes-after-v230-v1.jsonl: 1,318,612 bytes, sha256 d6f07535eb9e4357777ca0cd0cc93be779c784b8628b5cd354fc685eef0d5c94
- v2/ledgers/all/whole-units-v1.3/part-b/lane-verify-receipt-v1.2.json: 4,616 bytes, sha256 8e32e53bf304d37dc3a39f7ee2505ae808452d49e7a4e68133e9994e2028b6c6
- v2/ledgers/all/whole-units-v1.3/part-b/lane-verify-receipt-v2.2.json: 4,702 bytes, sha256 0c1560d726a19ee62c1a1994b1b4f59fa7f2cfeed05dc783a3c43aab0455e244
- v2/ledgers/all/whole-units-v1.3/part-b/openscriptures_bdb_1906.made-spaces-v1.2.jsonl: 1,486,154 bytes, sha256 e451131bb9d1bcc3f5226d1e1b2e51e21d344330749c78700f15b15df3aa70ae
- v2/ledgers/all/whole-units-v1.3/part-b/openscriptures_strongs.made-spaces-v1.2.jsonl: 959,877 bytes, sha256 a5503efcdea5eadfcf9985b24120639b251bdc28971771718fa01ba55fbdba9f
- v2/ledgers/all/whole-units-v1.3/part-b/receipt-v1.2.json: 77,439 bytes, sha256 b040f470e75feadbb338d707570f3c390a6969151e7a3d4eae68f81d61a6a098
- v2/ledgers/all/whole-units-v1.3/part-b/receipt-v2.2.json: 56,844 bytes, sha256 b385633ab7adbb98cb8199a588e06ad3877ce456442e7c90294a3bdb85300562
- v2/ledgers/all/whole-units-v1.3/part-b/run-receipt-v2.json: 16,924 bytes, sha256 5b33ffb60ab8876c031b13a904f4e8367323d0fa2e9738f11aeac6c8ce02ad39
- v2/ledgers/all/whole-units-v1.3/part-b/unabridged_bdb_1906.made-spaces-v2.2.jsonl: 10,587 bytes, sha256 4fcfc2f5c7d595619e91f5593578d7cbe722b7a98cbde23b5eb0880070e84016
- v2/ledgers/all/whole-units-v1.3/part-b/unabridged_bdb_1906.words-taken-out-v2.2.jsonl: 31,495 bytes, sha256 f5db7e75e6de738c98fb41c3d2685e29c4fe818427de0a51fe58775ea6f297a1
- v2/ledgers/all/whole-units-v1.3/partA-1-sha256.txt: 24,443 bytes, sha256 4d97d6374ae2081ee4edade4c82e7ae3b9dd2ece1c5580f3e0c0d2e0f1f53321
- v2/ledgers/all/whole-units-v1.3/partA-2-sha256.txt: 24,443 bytes, sha256 4d97d6374ae2081ee4edade4c82e7ae3b9dd2ece1c5580f3e0c0d2e0f1f53321
- v2/ledgers/all/whole-units-v1.3/partB-run-1-sha256.txt: 987 bytes, sha256 f24cc0a51f9e3f99fbd37d0b6807ebc36b2fbcfe47b6fb71384fa39e21a1bb83
- v2/ledgers/all/whole-units-v1.3/rule-sha256-after-amendment.txt: 65 bytes, sha256 12f8eeeb6e631ab128cdb10e5005652fc4a5c4a28abc74391168c8af0ccaee82
- v2/ledgers/all/whole-units-v1.3/rule-sha256-before-the-runner.txt: 65 bytes, sha256 33aede183afea03294be4947d463ff375d11fda4c77e356a6f115f3eb25c28e5
- v2/ledgers/all/whole-units-v1.3/run-lane-builders-v2.mjs: 18,010 bytes, sha256 4c165b516907ed2729b1dd456050907cd937b051e57a6208f8d449b4a3ec69ca
- v2/ledgers/all/whole-units-v1.3/two-runs-v1.txt: 155 bytes, sha256 cb4a5e809c22550229f32bed5ea2cf581a446b5a552668e56023f317af9d2846

Next on the lane's side: item 2 of your letters, the legends of the other eleven, Strong's next.
