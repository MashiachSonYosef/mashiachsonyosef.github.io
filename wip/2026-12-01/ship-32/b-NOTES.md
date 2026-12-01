# Ship 32, helper B: the static pages (items 6, 7, 8 (part), 10)

Tree: $S/s13 (main 946ce887ea). Every change is in a builder, a record of ours or a check; no built page was edited by hand.
The edits are saved as $S/notes-b/wip/2026-12-01/ship-32/b.patch (my files only); `git -C $S/s13 apply` it on a fresh tree.

Files I changed:
- reader/tools/build-front-door-v1.mjs (home page, census, 404, palette, demonstrations, sitemap, chapter and book pages)
- reader/tools/resting-lines-v1.mjs (two small exports both the door and its check read: `isGap`, `cardNameOf`)
- reader/tools/build-toggle-design-v1.mjs (/toggles/)
- reader/data/tabled-v1.json (one label)
- reader/tools/build-zone.mjs (one string)
- checks taught: check-chapter-pages-v3, check-clean-address-v1, check-door-license-in-card-v1, check-door-word-card-v1

How it was verified: helper A's zone.html is in the tree, and the door refuses resting-lines records read off another zone.html, so I built in an overlay ($S/s32w/b/tree: the committed zone.html and place card, this tree's tools and data, symlinked, output into the overlay; s13 untouched), served it on 8972 against $S/old on 8973, and ran each check there alone. **The real round (lines, then door) must run after helper A's zone.html is final.** /toggles/ is not a round step; see "For the lead" below.

## 6. The home page

**Definitions column** (`titleLineAt`, used by `atlasRow` and the curated `bookCard` path; `titleGlossAt` removed).
- Before: the store's oldest reading of the title's letters, matched by spelling, with raw slashes: Genesis «in/ beginning», Exodus «Shamoth», Leviticus «the third book of the Old Testament; …», Numbers «in the/ wilderness», Deuteronomy «bee», Psalms «Psalms», I Kings «king», Chronicles «Dibri», Tanakh «Tanakh (the body of Jewish scripture …)».
- After: the line the reader draws at rest under each title word, read from data/resting-lines/<book>.json.gz (readRecord, creditedIn), the word found in the first verse by the rule already written for titles (28 November: the whole word or its core piece, by STEP's pieces; every word of the title must stand there). The text is the record's own, so pieces are joined «in + beginning». Two-word title: lines joined « · » («[the] song of · the + songs»). The hover says who the line's chip credits, by the card's name: «STEP Bible · CC BY 4.0».
- Numbers: 25 of 39 books show a line (Genesis «in + beginning», Exodus «[are] [the] names of», Leviticus «and + he called», Numbers «in + [the] wilderness of», Deuteronomy «[are] the + words», Joshua «Joshua», Job «[was] Job», Proverbs «[the] proverbs of», Lamentations «how!», Ecclesiastes «Teacher», …). 14 show none, because the title does not stand in the first verse: Judges, I and II Samuel, I and II Kings, Ezekiel, Obadiah, Psalms, Ruth, Esther, Daniel, Ezra, I and II Chronicles. (Ruling to ask the owner, if wanted: the first place anywhere in the book would add Daniel 1:6, Esther 2:7, Ezekiel 1:3, Ezra 7:1, Ruth 1:4; I did not invent that rule.)
- The shelf heads (Tanakh and the 17 waiting corpora) and the 24-book filing's names lose their reading: no word of a book, so the reader draws no line; what stood there was matched by spelling (tabled). Their words still open their card.
- The door no longer reads a kept ruling at rest (`fh.door.ruled`): a stored ruling repainted the column with a spelling-matched reading on every visit. A pill pressed in a card still repaints the row for that visit only; nothing is kept.

**The title card** (the door's `#wcard`). The place card's block cannot draw it faithfully: the block draws a word's whole listing, while the reader shows one card per pressed pill (that logic is zone.html's, not the block's), and 14 titles and every shelf name have no place in the text. So it keeps its look, and loses what was ours or a machine value:
- the stamp «13 readings · oldest first · route-store-rule-v3-declared-reading» (gone, with its `<p class="prov">`);
- the corpus class on each pill's hover («· biblical», «· undeclared»);
- «(FRAME v2.7)» in the band's and the rows' attestation hovers (6 places);
- «S_NO_SOURCE_YEAR» could print in the «more sources» list; a year prints only when there is one.
- Sources are named by the card's names (`srcName`, a label-to-name map built from the store's index with `cardNameOf`): foot «STEP Bible CC BY 4.0» where it said «STEP Bible Translators Amalgamated Hebrew OT aligned component translation». A source the card does not name keeps its label (e.g. «Hebrew Wiktionary …»).
- It opens on the row's reading: «READING [are] the + words» under Deuteronomy, with «STEP Bible · CC BY 4.0» and its terms in the foot, no pill pressed (before: «READING bee»). A name with no reading under it opens with none said and none pressed. A ruled pill still opens selected.

**Commentary fold**: removed from the home page (`commentaryFold` and its place in `sectionsHtml`). Before: «COMMENTARY · 21 books carry it · 7,694 units» and 21 links to /<book>?c=open. After: no link at rest to the tabled commentary. /toggles/ says it is drawn under ?commentary=on or ?c=open.

## 7. Footers and tooltips

- Chapter pages' footers (the porch): each source by the card's name (`cardNameOf` in resting-lines-v1.mjs: the catalog label → its store key → place-card-v1.mjs `credits("titles")`, STEP's and MACULA's files by the card's «step» and «macula», as zone.html's titleOfM does). Before/after, over 929 pages: «STEP Bible Translators Amalgamated Hebrew OT aligned component translation» → «STEP Bible» (929), «MACULA exact Hebrew morph surfaces with Cherith English definitions» → «MACULA Hebrew» (17), «Strong's Hebrew Dictionary via Open Scriptures» → «Strong's dictionary» (2). Licenses were already «CC BY 4.0».
- A word with no reading (its line is only the reader's gap, a zero-width space: `isGap`) prints nothing: before «God · ​¹ · the + light», after «God · the + light». Readings listed: 305,425 → 298,841 (6,584 fewer).
- Home page: «text: Miqra according to the Masorah · CC-BY-SA» → «· CC BY-SA 4.0», read from data/license-postures-v1.json base_texts (the name the reader's masthead prints). Tooltips: the reading's hover names the card's source; the attestation chips name the card's name where the card names the source (e.g. the unabridged BDB), else the catalog label.

## 8. Numbers and names (my part)

- /toggles/ «The other works of the library, about 3,400 of them» → «4,007 of them», computed (`OTHER_WORKS`): data/corpus-atlas-v1.json totals.works (4,047) less the books served (39) less the works held or tabled (data/work-status-v1.json: 1). The record's label now holds `{other_works}`; the builder refuses an unfilled placeholder. This is the census's own count: its families' «not yet served» (3,913) plus the 94 under review. Note: the lead's «3,871» is the home page's fold «corpuses with nothing readable yet · 17 groups · 3,871 works», which leaves out the Tanakh corpus's 43 other works and the 94 under review, and includes the held work.
- Census: the held Tikkunei Zohar is counted apart (`censusFamily`): «53 works not yet served · 69,704 units» → «52 works not yet served · 69,410 units · 1 held».
- Site name: 404 link «The door» → «fireandhail.com» (SITE_NAME, as every other page names home); /toggles/ h1 «The Tabernacle · the switches» → «fireandhail.com · the switches», title «the switches» → «the switches · fireandhail.com»; the 8 demonstration pages' title «Zone reader · The Tabernacle» → «<the rule's title> · fireandhail.com» («Qere and ketiv · fireandhail.com»).
- «licence»: /toggles/ anchor `#licence` → `#license`, picture shots/row-licence.png → row-license.png (`pageId`; the switch's own id «licence» is zone.html's, helper A's file, and so is its device key `fh.licence`, which check-card-opens-on-the-line-v1 and check-form-of-v1 name: not changed); tools/build-zone.mjs «rights per the edition's own licence» → «license» (the zones carry the old words until they are next built); a comment in the porch code. Source field names (licence_family, licence_text, posture keys) untouched.

## 10. Small text faults

- /palette/ title «The rules of the frame · fireandhail.com» → «The Color Channels · fireandhail.com».
- Census description: its own, «Every work the catalog lists that does not serve yet.» (it wore the home page's).
- Census prose: «The state of the library: of the 39 books serving, 39 carry witnessed Hebrew titles — their own opening words, claimed from their own records — and 0 read plainly by their recorded ids. Besides them, 1 work is held off the site for now, listed on /toggles/; it keeps its row below. The editorial and machine-pointer title registers are built and empty: nothing on this site is guessed.» → «The state of the library: of the 39 books serving, 39 carry witnessed Hebrew titles.» (a count of none, the held work and the empty registers print only when they are something). The sub «Every work the bridge records …» → «Every work the catalog lists …». «— every row says on its own card what it awaits» cut from all 18 family summaries.
- Census links to tabled things: one left, the held row's own («The Tikkunei Zohar is held off this site for now. Listed on /toggles/.»); the paragraph's /toggles/ link is gone with its sentence.
- Sitemap: /demonstrations/ and its 8 pages leave it (979 → 970 addresses): they open fixture passages whose lines are matched by spelling. The pages still answer.
- /toggles/: the three rows the reader offers only on the older card (zone.html CARD_ONLY, parsed, not typed: «the line reads», «names», «word senses») link `?rail=all&card=spelling#rail`; the duplicated phrase «it offers · the source here · oldest first · the source here · oldest first» (positions read again out of that switch's now()) → read from its declared `positions:` list only. The commentary placeholder no longer says «the door's own way in».
- zone.html?b=tikkunei-zohar (helper A's; read on the previous container, the bin is not on this disk now): masthead «HOME: The Tabernacle · BOOK TITLE · LISTED IN THE CATALOG AS · Zone reader · No book is published on this page yet — no walk has landed. The page takes its name from the zone when one arrives; nothing is shown, and nothing is named, that has not come through the pipeline.», the rail's pills «English reader · right to left · framed · card numbering · reset · default», and the noncommercial footer. The held page (/tikkunei-zohar/, title «Held · fireandhail.com») says «The Tikkunei Zohar is held off this site for now. It is listed on /toggles/, with everything else the site has set aside.» and links /toggles/#tabled-tikkunei-zohar and «fireandhail.com» (/).
- Census titles: left (tabled by the owner).

## Checks (each alone, in the overlay)

- check-chapter-pages-v3: taught (P3 names by the card and lists no gap line; L1 a gap line is no reading). Passes: 929 pages, 298,841 readings, L1–L3 on 39 chapters.
- check-clean-address-v1: taught (the door offers no commentary entry; each book's ?c=open still opens its commentary). Passes.
- check-door-license-in-card-v1: taught L2b (the reading under a book's name is the reader's line at its title, credited as its chip credits it). Passes: 25 lines, 14 none; L3 25 cards.
- check-door-word-card-v1: taught (the card's stamp, which named the store by its rule id, is gone; routes are still there). Passes.
- Run as they stand, all pass in the overlay: check-door-find-v1 (F8 «beginning» finds Genesis; 25 meanings), check-catalog-case-v1, check-front-door-three-counts-v1, check-work-status-v1 (W2: the held work keeps its census row, saying so), check-demonstrations-v1, check-hebrew-is-red-v1 (H5 census), check-nothing-hand-typed-v1, check-fixture-never-served-v1; on the ship tree itself (static): check-scope-derived-v1, check-no-import-side-effects-v1 (resting-lines-v1.mjs now imports place-card-v1.mjs).
- check-front-door-opens-title-v1 L6 («0 reading(s) on daniel») is red, the same on live (/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/old): the reader's ?t=open, not my files.
- Not run on s13's pages: they are the round's to rebuild (the door refuses records read off another zone.html while helper A's is in the tree). The gate should run these again after the round.

## For the lead

- Round order: lines (helper A's zone.html), then door. The door's way home is matched to zone.html's literal `<a href="/" class="home">The Tabernacle</a>`; if helper A renames that text, the door refuses and `homeText` in build-front-door-v1.mjs must follow.
- /toggles/ is built by hand, not by the round: from reader/, `node tools/build-toggle-design-v1.mjs` after zone.html is final, then `git rm toggles/shots/row-licence.png` (the builder writes row-license.png and deletes nothing). Built here into $S/s32w/b/toggles-after: the page diff is exactly the items above; the pictures look the same as live (re-encoded bytes).
- Seen, not changed (outside my items): the census's record card (#bkcard) still prints «counted by corpus-atlas-v1» and «C0 rows · first row»; /palette/ carries `<link rel="canonical" href="/demonstrations/">`; the home page's 39/24 filing pick is still read from the device (`fh.door.filing`); /toggles/ shots row-order.png and row-suggested.png are unreferenced leftovers; «HELD FOR REVIEW · the corpus lane's own review markers» on the census is jargon; on this disk the door writes the held page at 1 address (the bin that named its 296 chapters is not here), the 296 committed pages stay.
