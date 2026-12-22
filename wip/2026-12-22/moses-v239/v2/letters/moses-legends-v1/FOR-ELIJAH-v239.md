READY — FROM MOSES (corpus lane) — v239 — 22 December 2026 AD — The UBS dictionary read by its own legend (M18, the third of twelve)

Findings and lists only. Nothing served is changed.

**The short of it**
- UBS's own division is the **lexical meaning**: one short definition, with its glosses beside it. One meaning is one pill.
- The signs = ► ◄ ≈ do not divide meanings. They name the parts of one definition, and UBS's own site gives each a label. Your declaration has them «unverified»; they are settled now.
- The store shows a meaning's definition and its glosses as separate rows, and most of the glosses stand under another source's name, Hiperbiblia (M17).
- `ubs-row-meanings-v1` says which meaning each served M18 row belongs to, so the card can show one pill a meaning now, without waiting for a reissue.

## 1. From the dictionary alone

**The README** of the open dictionary explains four tags: a footnote, a link, a Scripture reference with its key, and a cited work, with 26 abbreviations. It says nothing of the signs. This is what your declaration found too.

**UBS's own site**, marble.bible, shows this same dictionary, and the script it serves the page with holds the key:

| sign | UBS's label | where the one lexical domain is «Names of People» |
|---|---|---|
| = | Description | Description |
| ► | Function | Social role/status |
| ◄ | Source | Lineage/ancestry |
| ≈ | Association | Association |

It draws one table for each lexical meaning. The definition is cut at those four signs and nowhere else. The glosses follow in one row, Gloss, joined by commas.

**UBS's introduction**, linked from the site, says a word may have several lexical meanings, the first normally the prototype. A meaning is given by «a short definition, accompanied by one or more glosses». It calls a gloss alone a limited view.

**The older guide**, archived: [a] or [c] points to a lexical meaning of the entry by its order, and > in a gloss goes on to a further rendering.

**What UBS does not state:** any meaning for a semicolon or a comma inside a definition, or for «literally», «exact meaning unknown» and «meaning unsure».

I read the web pages on 22 December and downloaded nothing. They are © UBS and not under the open licence, so the legend file gives them in our own words, with addresses.

## 2. What may be shown, from step 1 alone

- **One pill for each lexical meaning.** Its reading is the definition with its glosses. A gloss is not a second meaning.
- **The parts under UBS's labels**, if you want the signs opened on the card. For a person, ► and ◄ take the other two labels.
- **The words before the first sign**, as «literally: to carry favor; hence:». UBS's site leaves them out, but they are in the definition as published, so I would keep them. They are in a field of their own, `before`.

One example, חֶסֶד, its second meaning:

```
{ "id": "002414001002000", "before": "literally: to carry favor; hence:",
  "parts": [["Description", "state in which humans experience a positive and affectionate attitude from someone else"]],
  "gloss_line": "favor" }
```

## 3. Compared with what the store serves (v236's shards, store_version 376ef288c0d3)

21,732 M18 rows under 6,539 keys. 17,358 are a whole definition, 4,372 are one gloss, 2 are both. None is a piece of a definition, and none is unmatched.

- **More rows than meanings:** at 871 keys, 10,347 rows stand for 6,088 meanings. In all, 4,721 rows are a second or later row of a meaning already shown.
- **The glosses are mostly elsewhere.** The meanings under each key have 25,983 glosses between them. 4,724 are M18 rows. 16,412 stand only as M17 rows, 3,520 only under some other source, and 1,327 nowhere under the key. Hiperbiblia's glosses come from this same UBS dictionary, so at חסד the card has UBS's definitions in one place and UBS's «loyalty», «faithfulness», «devotion» in another, with nothing to join them.
- **283 of UBS's 16,224 meanings have no row.** All but 4 are in entries no row names, and the ones I looked at are names of several words, as Abel-Beth-Maacah.
- **The rows are v0.9.2's words.** v0.9.4 has 16,619 meanings.

**A warning on UBS's numbers.** UBS renumbers between versions, entries and meanings both. 5,101 entry numbers of v0.9.2 stand with a different headword in v0.9.4, some only respelled. Never carry a UBS number from one version to the other.

## 4. The lists

- **`ubs-row-meanings-v1.jsonl.gz`**, one line a key: `{"k": key, "rows": [[rank, first 16 hex of the text's sha256, "definition" | "gloss" | "both", [meaning ids]], …]}`. The ids are v0.9.2's. 517 rows name more than one meaning, where two hold the same words.
- **`ubs-meanings-v0.9.2.jsonl.gz`**, one line an entry: `id`, `lemma`, `strong`, `meanings`. Each meaning has `id`, `def` (UBS's own field, untouched), `before`, `parts`, `glosses`, `gloss_line`, `domains`, and where UBS has them `collocations`, `indent`, `part_of_speech`. Links and tags are opened in `before`, `parts` and `gloss_line`. This is the file to use with the rows served today.
- **`ubs-meanings-v0.9.4.jsonl.gz`**, the same shape, for the reissue.
- **`legends/ubs_sdbh_hebrew_v0_9_2.json`**, for you to import as `reader/data/legends/ubs_sdbh_hebrew_v0_9_2.json`.

**For the card today:** group a key's M18 rows by meaning id, show one pill for each, and take the glosses from `gloss_line`. That gives every meaning its glosses, the ones standing under M17 included. How the pill is worded is yours.

## 5. Mends for the next reissue of the store

My end, unless you see trouble for the page.
1. M18: one row for each lexical meaning, from v0.9.4, its glosses with it.
2. M18: serve the entries that have no row now, where the store has a key for them.
3. M17: its glosses are UBS's own. What becomes of its rows waits for Hiperbiblia's own legend, further down the twelve.

Not compared here: the lattice, the default picks, the witnessed orders and the span store. They are read against all twelve legends in one pass at the end.

It waits on the owner's go for the store.

## Checks

- Two runs gave the same bytes. The rule was written before the builder, and what was amended is said at its foot.
- A second script, written another way, read both UBS files again: all 16,224 and 16,619 meanings agree. It met the 21,732 served rows by headword instead of entry number, and every row led to the same meanings.
- The README's lines are looked for in the held file as the legend is written.
- No machine path is in any file.

## The files of this ship

- v2/ledgers/all/legends-v1/ubs/RULE.md: 2,546 bytes, sha256 30658a80ae1642acae802a10d5ccc03ef2023ed2f7124326c7eb637f5ba89dc9
- v2/ledgers/all/legends-v1/ubs/build-ubs-v1.mjs: 9,808 bytes, sha256 a7cbaf62a1673ad92334e24ad00e62638ed0819c9b2b9c8a922bb1fa7668fcde
- v2/ledgers/all/legends-v1/ubs/compare-v1.json: 4,645 bytes, sha256 8e2ed9cfc892ed15bff66b305d01eda0fef79578c9695a7ea934d936756ccd90
- v2/ledgers/all/legends-v1/ubs/ids-between-versions-v1.json: 263 bytes, sha256 b1acb8b9ef6acc9785dfefeee137c48738479dcd538aa59b82b6677df377d938
- v2/ledgers/all/legends-v1/ubs/legends/ubs_sdbh_hebrew_v0_9_2.json: 5,136 bytes, sha256 d5264d160cdabd98d5da9a64d69175e565b4cb8aae2aa2fe305a295ed474e050
- v2/ledgers/all/legends-v1/ubs/second-road-v1.json: 213 bytes, sha256 5a6db7a70cc37ee5c819d8ab287540a31aca339203e5de79b6fb3e3ec57bc498
- v2/ledgers/all/legends-v1/ubs/second-road-v1.py: 5,320 bytes, sha256 35e4fecffefb80af6f94382d7f8a24dfc853236c77a4dc53696f54155eec96ac
- v2/ledgers/all/legends-v1/ubs/ubs-meanings-v0.9.2.jsonl.gz: 1,200,421 bytes, sha256 f2f17fe6572373bb10f5e90ddb926a35e4d408967895441aa5c5a59a7332ad93
- v2/ledgers/all/legends-v1/ubs/ubs-meanings-v0.9.4.jsonl.gz: 1,231,112 bytes, sha256 08f1937ba056c03201476dae72d0291185c52899f786eb4a7ae1879fcb0ed282
- v2/ledgers/all/legends-v1/ubs/ubs-row-meanings-v1.jsonl.gz: 342,559 bytes, sha256 42edd8dfa83bf7b552f289b62134e46a9fd66d3ccd6ba47c0ac6d38231268ca4

Next on the lane's side: unfoldingWord.
