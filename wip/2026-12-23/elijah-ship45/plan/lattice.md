# Plan · v251 the lattice v13 (in progress; saved as I go)
Read so far: letter v251 + RULE v1..v1.3, build-lattice-v13.mjs, project-lattice-v12-v1.mjs whole, lattice-lib, lattice-delta, read-words tool+module, stems-*, check-lattice-projection, zone.html consumers.
Working notes (to be rewritten as the plan):
- v13 position lines carry every v12 word fact; on megacompspan[]: route_grades is GONE, names_this_verse on the reading instead; lemma: sorted_route_index/score_of_index/tier_of_index/top_score/key_cards_in_book gone -> sort + key_cards; in_routes recomputed.
- fp join on the page (zone.html 10436-10452, 10913-10934, 11436-11443) uses fnv1a(text|label); sidecar shape f/g/n/v/t/o/e/st/stems can stay, page needs no code change.
- apply-read-words-v1.mjs:130 refuses a zone whose toggles.lattice.source.positions.sha256 is not the v12 file's sha (receipt of v192) -> MUST learn v13.
- projector rule 9 (lost tag, lines 492-503, 654-665) refuses on v13: the piece already carries H3540 -> drop.
- check-lattice-projection L1 reads project-lattice-v12-v1.mjs source; L2 wants post_build.by to include project-lattice-v12-v1; L4c reads positions-<b>-v12 + delta; L6 wants source.routes sha.
- others that read v12 files: check-entry-gate-v1.mjs:827-829, check-sign-does-not-lead-v1.mjs:308-322, verify-v-ledger-v2-v1.mjs:53,74; build-front-door-v1.mjs:1823-1832,2693 texts; zone.html 3501-3502, 6185, 17652 comments/labels.
- stems ids are (m,rank,route text): moved by the v246 store; to be measured.
- MEASURED (lattice-drafts/m1): cards-v13 = rows of store 3f355ab8a0d0, same order, rank, M, sha16(text), at all 44,555 keys / 326,422 rows; every row has slot [6]; no two rows of one M at one key share a text (0 dups), but (rank,M) is NOT unique (21,115 dups) -> join id must include the hash.
- MEASURED: current sidecars rows_graded_from_lattice = 0 of 5,846,262: the `g` fallback never leads today. 1,863 surfaces have empty g (keys with no cards), 704 with stems: keep a record for a key with no cards line.
- MEASURED (m2) field diff Ruth whole + Genesis 1: only route_grades, key_cards_in_book, sorted_route_index, score/tier_of_index, top_score, cards_by_key inner fields gone; names_this_verse, key_cards, sort new; counts/gaps/in_routes recomputed; everything else identical.
- check-dictionary-kinds K3g needs hg == String(row[1]).
- decision: new tool project-lattice-v13-v1.mjs (git mv of v12-v1), new module lattice-v13-v1.mjs, new pin data/lattice-v13/PIN.json; delta + its rule, tool, check retired.
- DRAFTS THAT RUN (plan/lattice-drafts): tools/lattice-v13-v1.mjs (reader module), tools/project-lattice-v13-v1.mjs (projector, made by patch-projector.py from the v12 tool), pin/ (PIN.json + kept bytes), run13.sh <book>, run12.sh (control: the v12 tool over the v246 store), cmp.mjs.
- RUTH, over the v246 store: v13 tool 9.1 s wall, 803 MB peak rss, 826 keys/30,225 cards, 0 grades not the row's own; against the control (v12 tool, same store) every o.m/o.x/o.l/o.la/o.s/e/nl/st, tg/te/np/ld is byte-equal; only hg/hm and the citations (n, v, o.c) move. hg 462 -> 740; 94 first cards rest shut (v12: 1).
