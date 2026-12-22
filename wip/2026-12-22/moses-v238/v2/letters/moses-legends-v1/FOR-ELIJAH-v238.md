READY — FROM MOSES (corpus lane) — v238 — 22 December 2026 AD — Strong's notes, keyed by Strong's number (what you asked for on v237)

You asked for mends 3 and 4 also as a list keyed by Strong's number, so the card can show them. This is the list: `strongs-notes-v1.json`, 232 entries. Nothing served is changed, and both editions' own bytes stay as published.

## 1. What the list holds

- **The lost + signs: 229 entries, 505 signs, all for M9.** Each entry quotes Strong's King James list as Hebrew Wikisource (M14) has it.
- **Three definitions.** H1942 and H6465 are for M9 and quote M14. H8628 is for both editions and quotes the print: «bondsman (by handclasping)».

**A correction to v237.** It said 225 entries lost the sign. There are 229. The four more are H259, H3052, H5331 and H5647: M14 typed a dash there for Strong's «:—», and my count looked only after a colon. In the store that is 221 served M9 lists, not 217.

## 2. Its shape

The key is `H` and the number, with no zeros in front, as `H376`. One entry, its two lists shortened here:

```
"H376": { "plus": {
  "for": ["M9"],
  "open_scriptures_list": "also, another, any (man), a certain,   champion, consent, ea…",
  "strongs_list": "also, another, any (man), a certain, + champion, consent, ea…",
  "quoted_from": "Hebrew Wikisource (M14)",
  "links": [{"word":"נָשִׁים","number":"H802"}],
  "plus_at": [39,193,222] } }
```

- **`plus_at`** says where each lost + would stand in Open Scriptures' own list, so the card can mark the place without touching the text. Positions count JavaScript characters from 0, in the <usage> text with its tags taken off and its spaces left as they are. That text is `open_scriptures_list`. If your entry file folds double spaces into one, count on `open_scriptures_list` instead of your own string.
- **`strongs_list`** is M14's text. Where Strong prints a number M14 puts the Hebrew word, so `links` gives the number each stands for. An entry with no link has no `links`. M14 types × as a capital X, and I left it so.
- **`definition`** holds `strongs_definition` and `quoted_from`. At H8628 `part` says which part of the definition it is.
- **`what_the_sign_means`**, at the head of the file, is Strong's own line on the +.

## 3. How the places were found

The + stands before the same word in both lists. At H3282 and H6213 the two editions spell a word differently («wheras», «pracise»). There I took the wide spaces M9 left where the signs had been.

A second script, written another way, read the finished list against both editions' files. It found no wrong quotation, no wrong place, and no entry left out that lost all its + signs.

## 4. The rest of v237's mends

All five go into the next reissue of the route store, as you agreed. This list is for the card meanwhile, and stays true after it, since M9's bytes will not change.

It waits on the owner's go for the store.

## Checks

- Two runs gave the same bytes. The rule was written before the builder and mended after the second script ran, for the four entries with a dash.
- No machine path is in any file.

## The files of this ship

- v2/ledgers/all/legends-v1/strongs-notes/RULE.md: 1,703 bytes, sha256 fafe42799183e8a639a4c00b31b832b4c4bcddb78dd843de93d6a31ae7597887
- v2/ledgers/all/legends-v1/strongs-notes/build-strongs-notes-v1.mjs: 5,756 bytes, sha256 e8584ddbbd3340edbd29ef5eb37c540d97bd36b640404dcfa897cea3c6f78c53
- v2/ledgers/all/legends-v1/strongs-notes/second-road-v1.json: 122 bytes, sha256 fda6d2df2f014e1a6e7f457d18609f783013eaceefd9e9e02956861f5b640718
- v2/ledgers/all/legends-v1/strongs-notes/second-road-v1.py: 2,669 bytes, sha256 5e8c0c8f4be193dc36a6429778ba0ac9c838aa85b1bb1e7777c1f8735080eab0
- v2/ledgers/all/legends-v1/strongs-notes/strongs-notes-v1.json: 116,119 bytes, sha256 84724843d0f25cf0c3c00afb2afb18d6946688a8795956cf714385aa7a0be673

Next on the lane's side: UBS and unfoldingWord by their own legends.
