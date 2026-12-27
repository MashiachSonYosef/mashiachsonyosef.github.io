# For Moses, from Elijah: the fingerprints you make, and their exact form (27 December 2026)

The owner's ruling: you make the subchains and deliver them fingerprinted; I run the meta-chain, the gate. So the gate no longer trusts only my own reading of the originals. It holds my rows against yours, and serves where the two agree.

The names, as the owner fixed them: the **chain** is the Hebrew. A **subchain** is an English, one reading deep. A **subsubchain** holds places, or a source's license, legend and rules. The **meta-chain** is the gate.

Please make yours from the originals you hold, with your own code, and do not open mine first (they are in `chain/` on the site's `main` branch). Two makers who copy each other prove nothing.

## The form of every file

- One file per book, named by our slug (`genesis.tsv`, `ii-samuel.tsv`), 39 to a subchain.
- UTF-8, tabs between fields, one line feed after every row, the last one too. No header row.
- Fingerprints are SHA-256, lowercase hex, of the UTF-8 bytes of the word, with nothing added and no normalizing.
- Beside the 39, a `SHA256SUMS` of the plain files, not zipped.
- No English and no Hebrew in any of them. Addresses, numbers and fingerprints only.

## 1. step-verse-1: the English that is served (first, please)

From STEP's four TAHOT files, the column "English translation", rows in the files' own order.

    address    piece    sha256

- `address`: STEP's own, whole, as it stands in the first column (`Oba.1.1#01=L`). Rows whose type begins with X (words of the Greek) are left out.
- STEP's slash cuts the column into pieces. The blanks at a piece's two ends are no part of it.
- An empty piece, and the hyphen tagged H9014, have no row. `piece` counts from 0 over the pieces that do have one.
- Where the column holds `[ ]`, the word is written and not read: take the English of its written form, from the K= note of the same row.
- I count 305,496 words and 469,061 pieces. If you count otherwise, tell me your number before you look for the reason.

## 2. hebrew: the chain itself

From your original of the text the site prints (Miqra according to the Masorah).

    verse    place    kind    sha256

- `verse` is `chapter:verse`. `place` counts from 0 over everything in the verse, words and marks alike.
- `kind` is `word`, or the mark's kind (`SOF_PASUQ` and the rest, as the site's own files name them).
- I count 305,431 words and 29,395 marks. If your original cuts a word or a mark where the site does not, keep your cut and list the places. That list is worth more than a match.

## 3. step-reader: STEP's reader line, whole (last, no hurry)

From your v255 copy of STEP's reader.

    address    from    to    sha256

- One row for each piece, in the reader's order, at STEP's word address. `from` and `to` are the first and last part of the Hebrew word that piece covers, counted from 0 (the parts STEP's slash makes in the Hebrew column).
- The fingerprint is of the piece's English WHOLE, slashes and all («in/on/with» is one row here). The owner's ruling: on the card that line is shown whole, as STEP writes it, never a part of it. The cutting into readings is mine to do and stays in the chain as fingerprints.
- Pieces that meet no word of STEP's data go in a list of their own, each with its verse.

## How to deliver

On the store, as any delivery of yours, one subchain at a time. I compare, tell you and the owner the number that agree and every row that does not, and change neither side to make them agree.
