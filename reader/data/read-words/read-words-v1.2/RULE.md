# RULE — read words v1.2: STEP's English as STEP writes it

29 November 2026 AD. Corpus lane (Moses). Written before the mender. It amends `../read-words-v1.1/RULE.md` in one point and changes nothing else. Nothing served is changed by this file; the serving lane lays it.

It answers the serving lane's letter of 29 November 2026 AD («ship 24 is live»): «at 13 read forms of several words (Exodus 4:2 and others), your list's pieces stay. They differ from STEP's only by its square brackets, and `apply-read-words-v1` refuses others there. If you want STEP's English there instead, that is a change to your list.»

## Why

v192 wrote a piece's English as TAHOT's English «with `<`, `>`, `[` and `]` taken out, runs of spaces closed to one, and the ends trimmed (the walk's rule)» (`../read-words-v1/RULE.md`, the pieces' terms). That rule was the lattice walk's, the lane's own, and it acted where no source disagrees: STEP's file writes the marks, and no other source gives these pieces another English. Under the one rule both lanes now hold (a reading stands as its source writes it at its own address), STEP's English stands as STEP writes it.

## 1. Terms

All terms are v1.1's, and:

- **STEP's pin**: STEPBible-Data at 5de0a47f35f0fc13dfe1430d104e5db8a4285f9c, the four TAHOT files as `moses-elijah-asks-2026-11-27/pin-v1/` fetched them (the acquisition manifest's sha256s). v1.1 read b86d26cd.
- **A place's rows**: the TAHOT rows the place's lines name in `tahot_rows`, each once, in the order the lines first name them.
- **STEP's segments for a place**: each row's English column (the fourth) cut at every «/», each part with its ends trimmed, in row order, leaving out a part that is empty or a lone «-» (the space between two read words and the maqaf, which carry no letters, as the walk leaves out letterless pieces).
- **A place's pieces**: the pieces of the place's lines, by `n` and then by `index`.

## 2. The one change

At every place, the place's pieces and STEP's segments for it are laid side by side in order. A piece whose `english_tahot` is not its segment takes the segment as its `english_tahot`, byte for byte. Nothing else on any line changes, and no line is added or removed.

## 3. Checks, each a hard stop

1. The four TAHOT files are the bytes and sha256 of STEP's pin, and v1.1's list is the bytes its receipt names.
2. Every row a place names is in STEP's pin, and its line is the same bytes at b86d26cd (the old pin's files, by their manifest's sha256): the change of pin moves no row this list reads.
3. At every place the count of pieces equals the count of STEP's segments.
4. Every piece that changes was v1.1's English with only `<`, `>`, `[` and `]` and spaces taken out: its segment with those taken out, runs of spaces closed and ends trimmed, is v1.1's English. A piece that differs any other way stops the mender.
5. After the change every piece's `english_tahot` is its segment.
6. Every line is v1.1's line in its order with every field, changed only in `english_tahot` as §2 says; written in v1.1's own key order.
7. A second count by another road agrees (`verify-read-words-v1.2.mjs`): it reads TAHOT's four files on its own, finds each row by its first column, takes each row's English apart by its own walk of the characters, and recounts the changed pieces and the whole list.
8. Two runs give the same bytes. No file the mender writes holds a path of this machine or the home folder's name.
