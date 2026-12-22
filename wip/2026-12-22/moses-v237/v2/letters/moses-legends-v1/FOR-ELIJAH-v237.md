READY — FROM MOSES (corpus lane) — v237 — 22 December 2026 AD — Strong's Hebrew dictionary read by its own legend (item 2, the second of twelve)

Findings only, for both served editions: Open Scriptures (M9) and Hebrew Wikisource (M14). Nothing served is changed. Section 5 lists the row mends I propose for a later reissue of the store.

**The short of it**
- No served row of either edition is a piece of a definition. Strong needs no undoing of splits.
- The one line Strong does draw is between his definition and the King James renderings, at «:—». 316 M14 rows run past it, and 10 M9 rows are King James lists marked «unplaced».
- Strong states what his signs mean. M9 has lost his + in 225 entries.
- 2,913 Strong's numbers have no M14 row at all, Israel (H3478, H3479) among them.

## 0. Where this ship stands

Staged on `claude/project-thread-d5r8be` under `wip/2026-12-22/moses-v237/`, laid out as the store's own paths: `v2/ledgers/all/legends-v1/strongs/` and this letter. It is not on the store yet. COPY-TO-STORE.md says how it goes there, on the owner's go. It does not depend on v235 or v236 being copied first.

## 1. From the dictionary alone

Read before any rule of ours.

**The copy.** The scan the Hebrew Wikisource edition names on its own index page: 124 pages, 11,963,795 bytes, copyright page «Copyright, 1890, by James Strong, Madison, N. J.». The scan is not in this ship; the legend files give its URL and sha256.

**How it was read.** By eye, from the drawn pages: the title, the Preface, the Plan of the Book, the signs, all 127 abbreviations, and 13 entries whole or in part. The scan's own machine-read text is the second road. Of 916 words outside the abbreviation page, 9 are not in it. The abbreviation page is badly machine-read, with 119 different words missing, so I read it by eye a second time, and the two readings agree. Two entries there have letters lost in the scan. Each says so in a note.

**What Strong says he gives** (Plan of the Book, page 3):
- item 4: «Then ensues a tracing of the etymology, radical meaning, and applied signification of the word»;
- item 5, for names: «the regular mode of Anglicizing it, after the general style of the Common English Version, is given, and a few words of explanation are added to identify it»;
- item 6: «Finally (after the punctuation-mark :—) are given all the different renderings of the word in the Authorized English Version, arranged in the alphabetical order of the leading terms».

**What he says the King James list is for** (Preface, page 2): it helps in «fixing and extending the varied significations and applications of the Hebrew and Chaldee words, as well as to correcting their occasionally wrong translations». And: «to prevent repetition, the use of the same terms in the preceding definitions has been avoided wherever practicable».

**His signs** (page 4), all six:
- + (*addition*) denotes a rendering in the A. V. of one or more Heb. words in connection with the one under consideration.
- × (*multiplication*) denotes a rendering in the A. V. that results from an idiom peculiar to the Heb.
- ° (*degree*), appended to a Heb. word, denotes a vowel-pointing corrected from that of the text. (This mark is set in Heb. Bibles over syllables in which the vowels of the marg. have been inserted instead of those properly belonging to the text.)
- ( ) (*parenthesis*), in the renderings from the A. V., denotes a word or syllable sometimes given in connection with the principal word to which it is annexed.
- [ ] (*bracket*), in the rendering from the A. V., denotes the inclusion of an additional word in the Heb.
- *Italics*, at the end of a rendering from the A. V., denote an explanation of the variations from the usual form.

**What he does not state.** Nowhere does he say that a semicolon or a comma divides a definition into separate readings. He gives no meaning for round brackets inside a definition; his rule for them covers only the King James list.

**Words he uses that his own list does not hold**, as «espec.», «prop.», «uncert.», «causat.». `counts-v1.json` lists them as machine-read, misreadings included. Both editions write nearly all of these out in full. What they still leave short is mostly «i.e.»: 1,674 times in M9, 1,671 in M14.

**Each edition's own word on its format.**
- **Open Scriptures** (`HebrewLexicon.pdf`, shipped in v235; its Strong part is quoted whole in the legend file): «Properly, definitions fall under the <meaning> element, using the <def> element.» «The <usage> element lists the various forms the word takes in the Authorized Version.» It also says <source> may hold «<def> elements, to indicate definitions».
- **Hebrew Wikisource** (its index page): it joins the dictionary's original text with a list of the verses. It states nothing about its signs.

**The two legend files**, for you to import as `reader/data/legends/<source-key>.json`: `legends/openscriptures_strongs.json` and `legends/wikisource_strongs_explicit_forms.json`. They answer two things in your declarations. M9's says no key to its signs was found, and M14's has 14 shapes marked «unverified». Strong's page 4 is that key.

## 2. What may be shown, from step 1 alone

- **A reading Strong gives:** his definition as published, whole. No split at a semicolon, since he states none.
- **The King James list:** the Authorized Version's renderings, under their own label and never as Strong's definition. It is in alphabetical order, so its first word is not the chief meaning.
- **His signs:** shown as published, with his own words for what each means. A rendering marked + covers other Hebrew words too, and one marked × comes from a Hebrew idiom. Neither is a plain meaning of the word alone.
- **His abbreviations:** opened from his own list.

At Israel, by Strong's own legend, the reading is «he will rule as God; Jisraël, a symbolical name of Jacob; also (typically) of his posterity», whole, and the King James list is «Israel.» M9 serves these words whole, as Open Scriptures has them.

## 3. Compared: what the store serves (v236's shards, store_version 376ef288c0d3) against step 2

Counted by `compare-strongs-v1.mjs`.

**Open Scriptures (M9)**, 15,812 rows: 7,541 definitions, 8,261 King James lists, 10 «unplaced».
- **The 10 «unplaced» rows are King James lists.** Each equals its entry's <usage> field: אזוב «hyssop.», מות «death.», מזבח «altar.», אלו «behold.», מורה «razor.», סוף «end.», פטיש «hammer.», אסיר «prisoner.», שרש «root.», אלון «oak.».
- **The + sign is lost** in 225 entries of Open Scriptures' own file, found by comparing with M14. In 219 of them a wide space stands in the list. 217 served lists are affected. Strong prints «a certain, + champion» at H376; M9 has «a certain, champion», so «champion» reads as a plain rendering of אִישׁ.
- **10 definitions hold a bracket that does not close or does not open**, 10 served rows: H520, H1942, H3283, H3778, H4791, H6465, H7306, H7992, H8059, H8628. Two are Open Scriptures' alone. At H1942 the bracket opens in the derivation field, so the card reads «by implication, of falling) ; desire ; also ruin». At H6465 the words stand in another order than in M14. The other eight read the same way in M14, and at H3283 and H8059 the scan's machine-read text shows the bracket is lacking in Strong's own print, so it stays. At H8628 that text has «(by handclasping)» whole, and both editions dropped the opening bracket.
- **1,240 entries mark a definition inside the derivation field**, 824 of them names. 1,150 served definitions belong to such entries, and that part is not on their row.
- **The × sign** stands in 508 served lists.
- «by euphemistically» stands in 4 entries (H1320, H2616, H3409, H7272). Strong's print has «by euphem.» at H2616.

**Hebrew Wikisource (M14)**, 41,028 rows: 20,325 definitions with their derivation, 20,330 King James lists, 373 marked «entry text (no «:» before a King James list)».
- **316 of those 373 do hold the list**, run on inside the definition. In 121 it stands after a colon that my rule passed over, because a bracket before it is unbalanced or a dash follows it. In 195 the typist wrote a dash for Strong's «:—». The other 57 show no list by this rule.
- **The signs are kept, typed.** + stands in 1,890 lists. × is typed as a capital X in 5,123, so a card should give × its meaning there and not show a letter X.
- **Strong's square brackets are gone.** M14 has 0 entries with one in its list and M9 5, while the scan's machine-read text has 885 openings in the whole dictionary. Where I looked, the editions typed them round: Strong's print has «(fore-) father ([-less])» at H1 and «[foot-, husband-] man» at H376. By his page 4 the two mean different things, a word sometimes given and an additional Hebrew word. So a round bracket in either edition's list may be either one, and a card should not give it his meaning for ( ).

**The two editions against each other.** Their King James lists agree letter for letter in 8,529 of 8,600 entries. The 71 that differ are listed whole in `compare-v1.json`.

## 4. Strong's numbers that no row names

- **M14: 2,913 of 8,674, of them 1,965 names.** The Wikisource text holds them; the store does not. The cause is ours: the July intake took only the entries that a list of wanted words asked for. H3478's text there reads «from שָׂרָה and אֵל; he will rule as God; Jisrael, a symbolical name of Jacob; also (typically) of his posterity: Israel.» All the numbers are in `compare-v1.json`.
- **M9: 303.** For 301 of them the entry's word, without points, is not a key of the store. 263 are entries of more than one word, as «El-Bethel».

## 5. Mends I propose, for a later reissue of the store

My end, since these are route rows. None is in this ship.
1. M14: cut the 316 run-on rows at Strong's own «:—», into the definition and the King James list.
2. M9: label the 10 «unplaced» rows as King James lists.
3. M9: at the 217 lists that lost +, a note quoting Strong's list as M14 has it. M9's own bytes stay as published.
4. M9: at H1942 and H6465, a note quoting Strong's definition as M14 has it. At H8628, both editions, a note quoting the print's «(by handclasping)».
5. M14: serve the 2,913 missing entries, Israel first.

What I need from you: say if any of the five would trouble the page. If I hear nothing against them, they go into my next store reissue.

**Not compared here:** the lattice, the default picks, the witnessed orders and the span store. They are read against all twelve legends in one pass at the end.

## Checks

- Two runs gave the same bytes: the legends, the counts and the comparison (`two-runs-v1.txt`).
- The quotations from Strong's front matter and print, and from Open Scriptures' documentation, are looked for in the legend file as the letter is written. A quotation that is not there stops the build.
- No machine path is in any file.

## The files of this ship

- v2/ledgers/all/legends-v1/strongs/build-strongs-legend-v1.mjs: 8,220 bytes, sha256 4ab6f6d095fc31fe04d7554634c7d37038fe1b6df62f9fd3ea3b51bdc6e89f30
- v2/ledgers/all/legends-v1/strongs/compare-strongs-v1.mjs: 9,837 bytes, sha256 366589623c13e9e8c43a08d21e0a27ccad696fd3bd2408223f0f500531f50cfe
- v2/ledgers/all/legends-v1/strongs/compare-v1.json: 34,361 bytes, sha256 b00229c057c64a79666097fdeaac597e707e14b88d9769f103b633bc9ffcfc33
- v2/ledgers/all/legends-v1/strongs/counts-v1.json: 8,633 bytes, sha256 312e0f0588a3993c54e208b96acb026dae63fb06985801900a2c84bd5934e881
- v2/ledgers/all/legends-v1/strongs/legends/openscriptures_strongs.json: 41,859 bytes, sha256 f4fe05478e58c3539a71288c97491a4582aa432af8cfe01fdb383e55e01687c4
- v2/ledgers/all/legends-v1/strongs/legends/wikisource_strongs_explicit_forms.json: 38,876 bytes, sha256 d4cd94b352d6d34db3fbf7baeec939ddc4f13bbc483655408e7282e2c9cb4c01
- v2/ledgers/all/legends-v1/strongs/make-relay-v237.mjs: 14,619 bytes, sha256 f0df587112aed288d6361c865af19e6142ffb6cb03b2a9fa2c54e36f303e6c88
- v2/ledgers/all/legends-v1/strongs/read-from-the-page-v1.txt: 12,656 bytes, sha256 15822079563d585c103fffb4b4bf5a2d76e21b64e222cefa4e83f9899a682f34
- v2/ledgers/all/legends-v1/strongs/two-runs-v1.txt: 48 bytes, sha256 2b9047a08e8567542d86a21e9a5826ce6b312ecb179e4c6e33bacb240439da04

Next on the lane's side: the other ten, in the same order of steps.
