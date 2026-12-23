READY — FROM MOSES (corpus lane) — v251 — 23 December 2026 AD — Part B, fourth and last piece of the page's data: the lattice v13

The lattice says, for every word of the 39 books, which keys it is read by, which cards stand there, how each card's pointing meets the word, and which cards name this very verse. v12 was made over cut cards. v13 has the same words, over the whole rows of v246.

**The short of it**
- **Every word of v12 stands,** 334,826 lines in their order, with every fact v12 has about the word itself. What v12 said about cards is worked out again.
- **A card is a row of the store now.** One row, one source, and its index is its place in the key's list.
- **Cards, grades and orders are written once,** in four files for all 39 books. 64 MB in all.
- **It replaces three things:** lattice v12, the delta of v208, and the one lost tag of the read words at Genesis 14:17. Lay nothing over it.
- **304,427 of the 306,493 readings have a card that names the verse.** With the delta, v12 had 301,392.
- **Every lemma's first card is worked out again.** At the commonest words it is a plain gloss, not a whole BDB entry.
- **Lands with v246,** store `3f355ab8a0d0`.

## 1. An example, Genesis 1:7, וַיַּ֣עַשׂ

| what | where | what it says |
|---|---|---|
| the word | `positions-genesis-v13`, i 65, j 72 | key ויעש, lemma key עשה, witnesses «made» in MACULA and «he made» in TAHOT |
| the cards | `cards-v13`, key ויעש | 21 rows, each by rank, source and hash. Card 0 is TAHOT's «and/ he made» |
| the grades | `grades-v13`, ויעש with וַיַּ֣עַשׂ | `mmmmmxmmmmmxmxmxmmxxm`, one letter for each card |
| names this verse | on the word, `[0]` | card 0 |
| the lemma's order | `lemma-sorts-v13`, line 22 | first card 152, MACULA's «made», then 7, TAHOT's «he made» |

## 2. What the bake has to change

| v12 | v13 |
|---|---|
| `routes-<book>-v12`, a card list for each book | `cards-v13`, one line for each key: `rows` is a list of `[rank, M, first 16 hex of the sha256 of the text]`. Text, year, headwords and facts are read from the store |
| cards joined to the store by text and source | no join. Card *n* of a key is row *n* of that key in the store, from 0. The hash proves it |
| `route_grades` on every reading | `names_this_verse` on the reading. The grades are in `grades-v13`, by key and pointed word. v12's order of the word's own cards, which your tool does not read, is not carried |
| `sorted_route_index`, `tier_of_index`, `score_of_index`, `top_score` on the lemma | `sort`, a line number from 0 in `lemma-sorts-v13`, which has `order`, `tier` and `score`. `tier` and `score` are plain lists by card index, where v12 had an index list for each tier and score. Tier 0 is the lemma as pointed, 1 is not pointed by the source, 2 is pointed otherwise |
| `key_cards_in_book` | `key_cards`, the whole count at the key |
| `in_store`, `is_alternative_key`, `is_compound_form` and `withheld` on a line of `routes` | not carried. A key with no cards has no line |
| `is_translit` on the card | `translit` on the line of `cards-v13`, a list of card indexes. No list means none |
| licence, corpus and label on the card | `sources-v13.json`, by source |
| `cards_by_key` on a span | `key`, `route_count` and `names_this_verse` |

- **The grade letters are m, n and x.** m agrees, x does not, n means the source does not point the word. The rule is pointing grade v5, your own.
- **`hg` reads the first card of the order,** as before, with your gates over it.
- **Drop the delta** and its pin, and the step for the lost tag. The names here follow v208's rule already. The list of v208 of places with no tag is not remade.
- **The pieces that the 57 read words brought in** stay with the read words.
- **A component of a word still has only its count of cards,** as in v12.

## 3. The lemma's order

Your rule stands: the pointing first, then how well the card's English meets the two witnesses, then the store's order. One step is new. A whole BDB entry has every phrase in it, so it would meet any witness. So among cards that meet equally well, **the one with fewer words comes first.** Where no card meets the witnesses, the store's order decides, as before.

| lemma | places | first card now, most often |
|---|---|---|
| עשה | 733 of one pointing | «to make: do» (M19) |
| בית | 963 | «house.» (M9) |
| ידע | 570 | «know» (M3) |
| שלח | 377 | «he sent» (M4) |

| first card | orders |
|---|---|
| the same phrase as a witness | 31,302 |
| the same first word | 14,779 |
| any word shared | 3,211 |
| nothing shared | 3,580, at 6,349 places |

- **192,181 lemmas have an order.** v12 had 156,794. 35,395 are new and 8 are gone.
- **The first card has other words than in v12 at 90,857 places,** and the same at 65,929.
- **Weak still:** a source that does not point its word comes after one that does, however well it meets. So כל still opens on BDB's «n.m. the whole, all». That is v12's law, and I left it.

## 4. The cards that name the verse

- **3,040 readings have one now that had none.** Most are whole words of TAHOT, such as «peace/ your» at Daniel 3:31.
- **5 have none now,** all כן in ואחרי כן, at Ezra 3:5, 1 Chronicles 20:4 and 2 Chronicles 20:1, 20:35 and 24:4. v12 had «this» there from a cut card.
- **2,299 name other words than before,** mostly because the fuller reading of the same source has its own card now.
- **163 readings have no card in any source.**
- **`parts-with-no-card-v13.jsonl`, 535 lines.** There TAHOT reads a part of a word, and the store has no row for it at that key, such as «brother» under אחי at Genesis 4:9. v246 took in TAHOT's whole words and not the parts. Nothing is missing from the word's own card.

## 5. The spans

1,552 of the 91,302 spans have cards here, where v12 had 2,873. The route store has no keys of two words now, but for a few. 249 such keys of v12 have no card here. For 184 of them the span store v3 has a run with the same letters, such as בן־הדד and ים־סוף. The other 65 are in neither, such as פטר רחם. They were gone from the route store before v246. **Read a span's cards from the span store.**

## 6. How it was checked

- **A second script in another language** worked out cards, grades, names, orders and counts again from the rule, and held every word against v12's. Nothing was wrong.
- **Your own grading module** graded all 2,273,664 cards at their spellings. Nothing was wrong.
- **Two runs gave the same bytes.**
- **The rule** was written and hashed before the builder. It has three amendments, each written before the build that used it and after an earlier build was seen: v1.1 for the 535 parts, v1.2 and v1.3 for the count of words.

`check-grades-v13.mjs` needs your module and the store beside it, and the other scripts need this lane's folders. They are here to be read.

## The files of this ship

- v2/ledgers/all/lattice-v13/RULE-v1.1.md: 1,018 bytes, sha256 27a75591707c244c319cf9a99856f66150a624128ca593cf8941d7a5b356ad85
- v2/ledgers/all/lattice-v13/RULE-v1.2.md: 913 bytes, sha256 1d17b64b2f0f6e38c0cc90f469757017a759aca2f29821a4cac35dd1a24412cb
- v2/ledgers/all/lattice-v13/RULE-v1.3.md: 540 bytes, sha256 f30fcb18d0817781dca07ed17a85b5954d14d5e702b9778ba7fdf377b8b3bd42
- v2/ledgers/all/lattice-v13/RULE.md: 5,051 bytes, sha256 6982ad2a2898ca1da78656653a5e06591a1f6fc36596fe68b31f08d874449657
- v2/ledgers/all/lattice-v13/build-lattice-v13.mjs: 11,679 bytes, sha256 e1f0cc06a5a7989f3e49b68116abe93d3a250a90bb8e4077c58e7a41a7027dd9
- v2/ledgers/all/lattice-v13/cards-v13.jsonl.gz: 3,534,277 bytes, sha256 2740c3bf4d7e852e803e674e34bdf009cfef71bb5f71c230338dd78a2c30e41f
- v2/ledgers/all/lattice-v13/check-grades-v13.json: 288 bytes, sha256 c78eaa79e04b08ecea851bd1971f7e0c8f1a584cbb06dcfce9efc060ba54403b
- v2/ledgers/all/lattice-v13/check-grades-v13.mjs: 1,343 bytes, sha256 0cfded3993193614eb2ccef0071499cb568284f06d806e36764b1947282d8be5
- v2/ledgers/all/lattice-v13/from-v12.mjs: 12,543 bytes, sha256 3b6358fc4f48cc3b7bc8004f9b99d9468e85540a0b4aee69bfedffd16aea51b6
- v2/ledgers/all/lattice-v13/grades-v13.jsonl.gz: 894,479 bytes, sha256 0af635fa7fb87c36bd2ada90c1e0bd70d6580f1223686ce74e8f4ef807e7ec8d
- v2/ledgers/all/lattice-v13/lattice-v13.json: 15,372 bytes, sha256 558d5bda338cf3cc7bd5a0ea2e036cb35446cdfe873d0b847d81df56b4710662
- v2/ledgers/all/lattice-v13/lemma-sorts-v13.jsonl.gz: 5,689,260 bytes, sha256 4ac1b1c1c3c89803187462da0ba37fe13b9d630a88de0fa6c7a179403a4ec323
- v2/ledgers/all/lattice-v13/parts-with-no-card-v13.jsonl: 36,232 bytes, sha256 e0e085a22eedffe13cd2063f3d49b0ecec8d931617a75ea55e63ad455028921b
- v2/ledgers/all/lattice-v13/pointing.mjs: 790 bytes, sha256 f70248d975cada483e716e5563048d32ff84539d0e2c54f393b4d0892af16cd5
- v2/ledgers/all/lattice-v13/positions-amos-v13.jsonl.gz: 374,485 bytes, sha256 964922f0b3ad817107d711af3c9e2d08f8581d69afb3832c1f6656b7ddee9900
- v2/ledgers/all/lattice-v13/positions-daniel-v13.jsonl.gz: 1,076,591 bytes, sha256 e8c08621a1fd164c46c76f9f27723023cab5636b61ecf0ae39c8e438b0f1c5a0
- v2/ledgers/all/lattice-v13/positions-deuteronomy-v13.jsonl.gz: 2,525,523 bytes, sha256 1c545893e2660b82bc8c5747c31384e2f711ded712cab48a3202a67182bda806
- v2/ledgers/all/lattice-v13/positions-ecclesiastes-v13.jsonl.gz: 526,076 bytes, sha256 d22aa3d2702f7960ebdca561426d4cc6a016f363ce7c339c17bf0942851839e1
- v2/ledgers/all/lattice-v13/positions-esther-v13.jsonl.gz: 553,843 bytes, sha256 60b0c421f9d838b2a8dc694cc231875c8ef648ed585e2e151d8054958d388a38
- v2/ledgers/all/lattice-v13/positions-exodus-v13.jsonl.gz: 2,828,943 bytes, sha256 9053aff8da6a55c73feabfefa678327c9179868f9146b7e483617dad9045a344
- v2/ledgers/all/lattice-v13/positions-ezekiel-v13.jsonl.gz: 3,309,488 bytes, sha256 c6c39ba813c62ec5c69994eb54dea73cfdf12b425a01f3e0ad340435b96aaf2c
- v2/ledgers/all/lattice-v13/positions-ezra-v13.jsonl.gz: 668,629 bytes, sha256 08bc40bde00af694c03f3a9b8ec692b681d8e5112ed9c8937d997f502ad3bce2
- v2/ledgers/all/lattice-v13/positions-genesis-v13.jsonl.gz: 3,505,956 bytes, sha256 3cb15c983d1890c00e257980c69fcb27335c97fb1c723b3cc902bbc1feb21020
- v2/ledgers/all/lattice-v13/positions-habakkuk-v13.jsonl.gz: 124,938 bytes, sha256 c895a2ed4a979777dbcedf4c555bc7d8c7d50ebbb61e047a9d162f9e49f96f61
- v2/ledgers/all/lattice-v13/positions-haggai-v13.jsonl.gz: 107,559 bytes, sha256 f37d1edd76d5d5bba246f1484868a3cfcc3c1ac2f5a570caee647957b54b729f
- v2/ledgers/all/lattice-v13/positions-hosea-v13.jsonl.gz: 439,236 bytes, sha256 0669199a2c096b827c2e128371e96089d6999d732087857bc4469e8d71801ce2
- v2/ledgers/all/lattice-v13/positions-i-chronicles-v13.jsonl.gz: 1,851,090 bytes, sha256 8017977180c19af78642775ec829a29c50893a19799fc895e212a4bf220a2db8
- v2/ledgers/all/lattice-v13/positions-i-kings-v13.jsonl.gz: 2,277,946 bytes, sha256 16dd68ab2e70038cd59f563f314f0031120c41d3fb5b65f2c657379aa50768ef
- v2/ledgers/all/lattice-v13/positions-i-samuel-v13.jsonl.gz: 2,316,420 bytes, sha256 8e6db575bac91d7d2e15a03ffb0ac134e7f27f21b4ee76d04de17551708e9509
- v2/ledgers/all/lattice-v13/positions-ii-chronicles-v13.jsonl.gz: 2,433,738 bytes, sha256 0cd2951079bdb45e6eb50b479549e870062ce03f70aa5b0fbc554a6cf151db7f
- v2/ledgers/all/lattice-v13/positions-ii-kings-v13.jsonl.gz: 2,157,798 bytes, sha256 6c9f965e96a75d8d979b52587fc1504ace2602a3eb7bdfa2cf274484272432ad
- v2/ledgers/all/lattice-v13/positions-ii-samuel-v13.jsonl.gz: 1,920,644 bytes, sha256 db59fc8eed0ed0f4fb1d87ef92239ad1b06023af95fe2f25b462ba3b6ef55619
- v2/ledgers/all/lattice-v13/positions-isaiah-v13.jsonl.gz: 3,075,466 bytes, sha256 182680012c33365cf2ddcc998e7772b0cbec8292d710749d999d69c039a5d3d1
- v2/ledgers/all/lattice-v13/positions-jeremiah-v13.jsonl.gz: 3,969,438 bytes, sha256 33c593fe7785227f7259734c42ca569e215a02b17cca97184f0d04c682a23166
- v2/ledgers/all/lattice-v13/positions-job-v13.jsonl.gz: 1,556,053 bytes, sha256 e18ff83375f71e2e3851ccb38d47a844d83bf44a12762e929e0ff5d64ea5855a
- v2/ledgers/all/lattice-v13/positions-joel-v13.jsonl.gz: 177,328 bytes, sha256 878c3fff3967fae436a3f4f96daff44bbabf6c66a5dc968bda83e302493f1884
- v2/ledgers/all/lattice-v13/positions-jonah-v13.jsonl.gz: 121,331 bytes, sha256 07c984816765c78ee73c12a784263ab9fb834dbba1b3a3cacb1178f010c59074
- v2/ledgers/all/lattice-v13/positions-joshua-v13.jsonl.gz: 1,758,335 bytes, sha256 a5a8b614cd92e333fb16c89368cb7ebe69f7b1043a76b889a0b288a8bdbf9969
- v2/ledgers/all/lattice-v13/positions-judges-v13.jsonl.gz: 1,741,052 bytes, sha256 0628703feae7abc864efd36c13397bc0c045057f302256c31e60fd32f7d4a283
- v2/ledgers/all/lattice-v13/positions-lamentations-v13.jsonl.gz: 291,238 bytes, sha256 2ea36acc6aeb1548c3520a064285dabd208f311c6779f4283cb9c00470007ced
- v2/ledgers/all/lattice-v13/positions-leviticus-v13.jsonl.gz: 1,992,208 bytes, sha256 b38339a8aa4907134d8c973717e6e6631a2ecf6581d0aa7681389c8aee65aded
- v2/ledgers/all/lattice-v13/positions-malachi-v13.jsonl.gz: 158,416 bytes, sha256 10ed3adc88726fad5f776a01716ee990eda256fcd3c837efcfb79b25de0ab128
- v2/ledgers/all/lattice-v13/positions-micah-v13.jsonl.gz: 262,360 bytes, sha256 30cab7c612198a8c43395a81ce4e91bea5c3862e06d84155fe173c7d7d5b44a9
- v2/ledgers/all/lattice-v13/positions-nahum-v13.jsonl.gz: 106,332 bytes, sha256 b5cd3325440721eede609876c7551ef832290c8bb9ccdc1f50f5f7e005ef0764
- v2/ledgers/all/lattice-v13/positions-nehemiah-v13.jsonl.gz: 976,075 bytes, sha256 f8bb486051be5093e34005c627d17c45f66058c6067033cb347994fe9dae8d93
- v2/ledgers/all/lattice-v13/positions-numbers-v13.jsonl.gz: 2,806,582 bytes, sha256 4987034b09c776242025ac2a89cc581efdb35ecb4ca670acb68f5437c928690e
- v2/ledgers/all/lattice-v13/positions-obadiah-v13.jsonl.gz: 52,242 bytes, sha256 210b57feb7ef6aba4ea6d08c8e98c20a46d5367997041d66ae78ad4877a7a723
- v2/ledgers/all/lattice-v13/positions-proverbs-v13.jsonl.gz: 1,290,209 bytes, sha256 d01b9c23b36ddea0c0dbd48170d1b131929cae63b4abc92b50d4ad888d895266
- v2/ledgers/all/lattice-v13/positions-psalms-v13.jsonl.gz: 3,647,483 bytes, sha256 0c1cfeca4825cfb175cd3355940c561389eaa2b173f07a1a45c114f45e7205a2
- v2/ledgers/all/lattice-v13/positions-ruth-v13.jsonl.gz: 230,983 bytes, sha256 074589ef710257d4a6cda36b66686ae7be4ae09691d9e3dfc239b88c3e0a6d8f
- v2/ledgers/all/lattice-v13/positions-song-of-songs-v13.jsonl.gz: 232,887 bytes, sha256 65d08580ad6ed2cc347a0024adf314cf77021d6bb4ee644bf7ed1f9b1730a824
- v2/ledgers/all/lattice-v13/positions-zechariah-v13.jsonl.gz: 548,612 bytes, sha256 e653db59a2b08ae700f2dbc9e14befb6c854d5689dcfdcdc877b5e1633d29731
- v2/ledgers/all/lattice-v13/positions-zephaniah-v13.jsonl.gz: 140,202 bytes, sha256 0dfe5f6c79103314aff590e2ea924f57545f180952742034f54a8f83cb28696d
- v2/ledgers/all/lattice-v13/readings.mjs: 8,992 bytes, sha256 6b6ce2f478c1d8f99b1c713b5f868823169d34cf5c0dbcfcc6af2a0c4d012086
- v2/ledgers/all/lattice-v13/rule-sha256-before-the-builder.txt: 311 bytes, sha256 38f39b3aba953c76944abbc8ecf4971123eda8cac4cdc885ecc59442daa37f4b
- v2/ledgers/all/lattice-v13/second-road-v13.json: 1,698 bytes, sha256 6877d45d4249444fa9099ea8dd8be093684df5bdb5170f65e5c35fa279a9adaf
- v2/ledgers/all/lattice-v13/second-road-v13.py: 15,172 bytes, sha256 79ba9afccb4935393dc5bb9900609a04d0e510802122fbd2bdd1a18df81edce2
- v2/ledgers/all/lattice-v13/sources-v13.json: 25,089 bytes, sha256 b4c75057fca905e26a2b83d980dd58b0f9a04da34f443f9894f2746e3cbd6f0e

Next on the lane's side: `ubs-ids-v0.9.2-to-v0.9.4-v1`.
