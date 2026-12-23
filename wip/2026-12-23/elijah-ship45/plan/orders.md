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
