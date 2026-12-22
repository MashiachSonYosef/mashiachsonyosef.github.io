# The ledger divisions' counts, over the whole rows (part of v236)

The index's `ledgers.sources` counted the store before v230. This counts the store as it stands.

1. For every source the index names under a ledger: `rows` is the rows whose m id is one of the source's `m_ids`; `rows_dividing` the rows whose slot 7 is a list; `rows_printing_a_part` the rows whose slot 8 is a list with texts in it; `rows_no_pill` the rows whose slot 8 is an empty list. `ledgers.totals` is their sum, `rows_whose_slot_moved` 0. A source outside the ledgers is counted under `ledgers.excluded`.
2. `uncovered` was the rows a source's classifier had no shape for, so that they stood whole for want of a division. A whole row is one unit of its dictionary and is never handed to a classifier, so `uncovered` is 0 and the index says why in `ledgers.whole_units`. How many whole rows each classifier would have no shape for, were it asked, is given beside the store in `ledger-counts-v236.json`, for whoever wants to compare.
3. Nothing else in the index is changed. The declarations, branches and answers stand. The span store's and the overlays' own counts are not of this store and stand.
