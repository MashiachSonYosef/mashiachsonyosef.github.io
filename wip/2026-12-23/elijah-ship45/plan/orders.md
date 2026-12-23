# Plan: v249, the witnessed orders v1.3 (area "orders")
STATUS: in progress (started 23 December 2026). Sections are filled as they are learned.

## Notes so far (raw, to be folded into the plan)
- Live today: data/witnessed-orders-v2.7 (store 2882324f8ff3 line of stores, 25 September build), 39 books, entries same-place 36,322, entry 38,333, lists 32,341. v1.3: 35,949 / 37,640 / 31,909 (letter section 4). The reader never landed v1.1 or v1.2.
- m_entries v1.3 fields: lic, m, y, wy?, row [rank,M,h16], by, works, words? (1 entry), alt? {text, lic, m, y, wy?, row, by, works}, alt_by_work? (same shape or null, 3 nulls), built_from_row. Root `text` gone; `alt.text` and `alt_by_work.text` STAY.
- `works` equals the page unit (m_sources[id].work || .key || id) on every one of the 105,498 entries (measured, drafts/look.py: 0 disagreements).
- Only 8 M ids carry `work` in the v246 index: M4,M19 STEP; M5,M46 BDB; M9,M14 Strong; M17,M18 UBS. The served index carries none.
- Tools that read gloss_m_orders/m_entries: regloss-zone, bake, check-witnessed-order, check-sign-does-not-lead (W path at :106, :378-394), check-dictionary-kinds :646-650, type-witnessed-drops, check-orders-registered-together, build-zone :740.
- Page: gloss_m[k].by/.alt read at zone.html 7491-7511, 11696-11700, 16101-16105, 17741-17807, 18620-18677 (applyGlossOrder), 18815-18825 (partNeedsLive), 18901-18902.
- Counts by edition on the page: zone.html:15173 («also given by N more sources»), :15150, export :8525-8557/:8980.
- CRITICAL SIZE: v1.3 is 35.8 MB gz over 39 books (v2.7: 2.0 MB). The values are whole rows, and a whole BDB (M46) row runs to 45,591 characters. Baked into the zones as today, Amos goes 202 KB -> ~700 KB, Genesis 1.03 MB -> ~2.7 MB, for positions a reader at rest cannot reach. => sidecar.
- AT REST: 12,051 of 81,837 alts and 2,686 of 8,194 alt_by_work stand on a row the dictionary-kinds record rests shut (the lane built them over the whole shelf). Must be re-derived at rest.
- alt open but != the pool's lead: 9,243 (merge rule: our pool groups same words, taking min year+min rank; the lane sorts rows singly).
- rowOfText(k,text,by) finds another row than `row` names in 4,326 entries of «entry and lists» (M9 for M14, same words) => bake must use `row`.
- 277 entries' row prints no pill today (row[8]=[]: "[will belong] to/ Beth-", "-caci[es] of"); 2,459 refused for Strong's sign.
- 2 keys (Daniel \u05e0\u05d2\u05d5, Numbers \u05d5\u05d1\u05d7\u05de\u05e9\u05d4) are not in zone.gloss until regloss has run over the new store: the bake runs BEFORE regloss, so a first round refuses them and a second bakes them.
- SLIM INPUT PROVED LOSSLESS (drafts/slim.mjs): keeping only [row, by, alt ref, alt_by_work ref, words] per key and re-expanding over store 3f355ab8a0d0 meets the lane's order_sha256 AND m_sha256 on all 117 columns. 2.77 MB instead of 35.8 MB in the repository.
- A page sidecar (each text once, each credit once) is 19.4 MB over 39 books (Amos 290 KB, Genesis 911 KB, Isaiah 1.08 MB), fetched only when a witnessed position is pressed.
- Positions reachable only under ?rail=all with the older card (CARD_ONLY zone.html:5472; heldWaits :6733; keptAtRest).
- MEASURED on Amos over the v246 store: the license column `licence_pd` alone is 824 KB gz (556 of 630 values over 200 characters, max 45,591), against a 202 KB zone today; `gloss` 13.8 -> 52 KB, gloss_m 21 -> 87 KB. So the columns leave the zone together (sidecar), not the witnessed three alone. page.md measured the same fault on a Targum sidecar (37 -> 309 KB).
- Words of the 39 books whose line under «witnessed here» would be over 1,000 characters: 52,081 (over 5,000: 37,808); «in entry» 65,265; «in lists» 4,567. Nearly all M46.
- words (positions) where a count by source says two and by work one: «in lists» 19,486; more than one work: 1,274 («in entry» 4,630).
- TRIAL with today's tools, unchanged, over the v246 store (drafts/sim): bake accepts v1.3 as it is (amos 354/355, 393/394, 338/373 with 34 refused for the sign). Then regloss: amos.bin 202,535 -> 1,727,321 bytes; daniel.bin 409,007 -> 2,093,301 bytes. The zone is what every reader downloads at rest.
- Live receipts today (39 books): shipped 36,322/38,333/32,341; baked 34,838/36,293/28,826; refused «no served row accounts» 370/690/426, «prints as a note» 1,003/1,251/545, «no pill» 108/96/67, sign 1/1/2,475, not a key 2/2/2; rests_shut_recredited 120/114/194; struck re-credited 57/92/201.
- Baseline suite44: check-witnessed-order W4 and W5 already FAIL (place card), W0-W3 hold; check-source-switch already fails S1,S1f,S2,S3,S4,S5,S7; orders-registered 3 ok; sign-does-not-lead 5 ok; line-follows-card 7 ok.
- Today's tools take the lane's v1.3 bins as they are: over drafts/sim, check-witnessed-order --node is GREEN on W0-W2 for Amos (1,122 keys, 108 re-credited at rest) and Daniel (2,425, 246 re-credited). What is lost is only what the re-credit drops (row, works, alt_by_work) and the size.
- Zone sizes over v246 (gz): amos 1,727 KB whole; 235 KB without the order columns; 157 KB without the table's alts too (today 202 KB). daniel 2,094 / 416 / 320 (today 409). Sidecar with everything taken out: amos 992 KB, daniel 1,066 KB.
- PAINT WEIGHT: Genesis under «witnessed here» would paint 49.8 million characters under its words (all books 607 M; «in entry» 718 M; «in lists» 37 M). Clipping a value to its first 200 characters + [rank, M] makes the three columns 3.2 MB over all 39 books. => the lead must rule what a LINE prints when its reading is a whole entry (page.md has the same fault at rest on Targum lines).
- .gitignore:24 ignores reader/data/zones/*.bin: a new sidecar needs `git add -f`, the page refuses a bin the zone-store record does not pin (fetchBin zone.html:3086-3107), and SIDECAR_SUFFIXES (tools/zones-on-disk-v1.mjs:43-48) must name it.
