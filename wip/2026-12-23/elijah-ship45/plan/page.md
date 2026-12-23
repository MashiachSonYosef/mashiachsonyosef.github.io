# Ship 45 · the page itself (plan, area «page») · DRAFT, saved as it grows

Paths are under S/s45/reader unless said. Z = zone.html, P = place.html, PC = tools/place-card-v1.mjs.
Measurement scripts: S/v45/plan/page-tools/.

## 0. Measured (page-tools/slots.py, 5 s, reads both stores whole)
| | served now (2882324f8ff3) | v246 (3f355ab8a0d0) |
|---|---|---|
| rows / keys | 653,353 / 122,601 | 528,388 / 123,971 |
| shards, gzip, all 256 | 16,759,169 | 19,871,661 (+18.6 %) |
| shards, JSON, all 256 | 134,726,715 | 105,196,490 (-22 %) |
| median shard, gzip / JSON | 65,243 / 521,472 | 75,500 / 401,715 |
| largest shard, gzip | 85,368 (01) | 131,584 (63), 127,873 (b1), 117,200 (82) |
| largest shard, JSON | 768,233 (01) | 588,549 (63) |
| most rows at a key | 446 (dalet-bet-resh) | 302 (lamed) |
| most text at a key, chars | 14,508 (yod-dalet) | 55,596 (lamed), 52,783, 49,436, 43,652, 38,410 |

## Notes as found (to be folded into the tables below)
- The place card at rest (39 books) takes its pills from data/place-answers-v1 (Z:10473-10745 placePool, PC pillsAt), NOT the store. The store is read at rest by: the Experimental card (Z:11870-11893), a word of a commentary (opts.bin), the masthead/door title names, the baked lines (zone.gloss, gloss_orders), the span store's joined line (Z:5996 spanLineRow), the lattice sidecar's text join (Z:10918-10931, 11440-11451, 10441-10452).
- Joins by text in the page: fnv1a(`row[1]|label`) at Z:10929, 11449, 10451; stems id `M\u0001rank\u0001text` at Z:11016; heldAt [M, text] at Z:10900; form-of map (key, M, text) at Z:4216-4224 and 11239-11262.
- spanJoin (Z:4148) turns every "/" of a printed text into " + " and drops one closing period: right for STEP pieces, wrong for a whole BDB/UBS/Strong text that holds a "/".
- span rows are cut at nine slots (Z:7317 `r.slots.slice(0, 9)`): v3's facts (slot 10) and label (11) are lost on the page.
- Export under the place card (Z:8584 placeCite) asks placePool only, never the store: safe. The store is asked by attributionFor (Z:8487) for: a word with no place card (commentary words are not exported? check), ?card=spelling, runs, masthead (everyKind). There `ownText = readingsOfRow(lead)`, `piece` (Z:8535) compare text through spanJoin.
- The record box (Z:14824-15200) prints `spanJoin(whole)` / `spanJoin(text)`: a "/" inside a whole entry prints as " + ".
- makePill (Z:15236) prints `spanJoin(route.text)`: whole entry as a pill; title carries label+year.
- senseOpened/notesLine (Z:3244, 11070, 14598): v246 drops `opens` from M46 (2,008 rows had it, 0 now): code becomes idle, no harm.
- MEASURED: the resting line of the 39 books is safe: 305,424 of 305,425 recorded lines are STEP's own words at the place (PIECE:TAHOT 304,637, M4 787); one, II Samuel 7:22 word 5 «judges» (M9), is read from the store and will move (page-tools/resting.py).
- MEASURED: regloss-zone run over v246 (page-tools/sim, --store) on obadiah.commentary: 162 of 276 first readings move, and the file goes 37,281 to 308,515 bytes gzip (8.3x), because the oldest-first line is now a WHOLE BDB or Strong entry. This is the quiet fault of the area: the line under every Targum word.
- The new line of the commentary words, samples (obadiah.commentary, old => new): alef-lamed-hey-yod-mem «judges» => 207 characters of Strong's definition; bet «in» => 16,718 characters of BDB (M5); alef-tav «sign» => «a portent»; bet-yod-tav «house» => «Bajith»; alef-kaf-lamed «food» => «Ucal». Lines over 60 characters: 3 before, 87 of 278 after.
- MEASURED search index over v246 (sim, 22 s): pairs 482,313 => 378,086; files 5.63 MB => 8.28 MB (+47%); largest en shard 50,109 => 66-78 KB. Whole entries become search keys no one can type; the cut pieces and the UBS glosses that were keys are gone.
- FACT the brief does not say: v246 stands on the whole-units store, so NOT ONLY THE TWELVE are whole. Every dictionary's division marks (slot 7, 68,232 rows; slot 8 prints, 2,697 rows, 112 left) are gone: English Wiktionary (M25 31,832 rows, M11 11,546, M13 5,516, M50, M69, M60 1,194), Classical Hebrew Words, PanLex, Wikidata. Their texts are byte for byte the same rows (72,138 of 72,138 for M25), but each now prints as ONE pill where the page drew several (page-tools/slots789.py, per_m.py). Slot 11 is new on 81,953 rows and names the field («King James usage list …, not a definition», «meaning (<meaning>), whole», «the entry, whole», «definition with its derivation …»). Slot 9 (made spaces) stands on 4,865 M9 rows only. Slot 5 = 1 on 18 M9 rows, 1,142 M1, 1 M37.
- MEASURED: with a line rule «a row that is an entry, a definition or a list (slot 11 names it so) follows every row that is a gloss, and UBS reads its glosses», the same file goes 37 KB => about 38 KB of table again (gloss 5,835 => 5,825 characters) and the line reads MACULA/STEP/UBS glosses: better than today's («bet: in», «man: men»). page-tools/sim/tools-b has the ten-line patch that was measured.
- MEASURED THE LARGEST WEIGHT FAULT: the zone file every reader fetches. regloss as it stands over v246 (witnessed columns aside): genesis.bin 951,293 => 2,632,272 gzip; obadiah.bin 52,735 => 502,518. Nearly all of it is the column gloss_orders.licence_pd, which would hold whole BDB entries (up to 45,591 characters each) that no page at rest reads. With the line rule alone genesis is 2,017,694; the license columns need the rule too.
- MEASURED THE FIX: line rule + license columns that never take an entry: genesis.bin 885,251 (today 951,293), obadiah.bin 46,745 (52,735), obadiah.commentary 35,448 (37,281), isaiah.commentary 547,380 (572,646). So with the rule the zones get LIGHTER than today; without it the reader's first load of Genesis is 2.8x heavier.
- Keys whose every row is an entry or a list: 105 of 129,068 book keys (121 words, none of them a resting line: STEP's place pieces read those) and 105 of 37,772 commentary keys; lengths p50 37-64, max 271-316 characters (page-tools/entry_only.mjs).
- Masthead «commonly read as <title>» (Z:20971 attributionFor everyKind): checked for the 39 books over v246 (page-tools/titles.mjs): every title is still attested; the lead witness moves at 20 books (Strong's 1890 list or MACULA in place of BDB/Hiperbiblia). Ezekiel, Hosea, Isaiah, Micah and Zechariah rest on MACULA alone.
- (rank, M) is NOT unique inside a key any more: an M14 entry stands as two rows at one rank (definition, King James list). Any join by rank|M must add the text or the row's place in the key's list. Z:15018 `dCard.dataset.row = rank|M` is read by checks only.
- M14 row[2] (definition_text) is the entry WITH its list, on both rows of the pair: the record box (recordPrinted) shows the whole entry under either pill. M46 texts open after their headword («: 247 noun masculine …»): the headword stands in row[6] and in v246's store/bdb-openings-v1.1.jsonl.
- PC (tools/place-card-v1.mjs) and P (place.html): no line of either reads a route-store row (grep of route-store, m_sources, shards, slots: see below). They read data/place-answers-v1/page/ alone. May stay whole; the three copies must not be touched for this ship by this area.
- Held places (Z:10900 joins [M, text]): all 36 held rows on the commentary zones are met byte for byte in v246 (they are English Wiktionary's). May stay.
- Span store v3, joined line at Ruth 1:19 (bet-yod-tav lamed-het-mem): slots[1] of the first row goes «Bethlehem» => «town; ◄ territory of Judah; ► ancestral town of King David». Every reader of `row.slots[1]` as the line must move to the reading: Z:11527, 13526, 14680, 16090 (text) and Z:13581, 16093 (credit). Not at rest (words stand alone), but one press away (?maqaf=written, runs).
- Span store weight, all 39 books + index: raw 1,442,293 => 2,541,419; gzip on the wire 228 KB => 418 KB; the largest book (Joshua) 20.5 => 41.6 KB gzip. Fetched at every book's load.
- Lattice sidecar (Genesis, 1,583,277 gzip recompressed here): the text fingerprints alone (routes[].f) are 589,734 bytes of it (37 %). v13 joins by the row's place in the key's list, so `f` can go and the sidecar gets lighter by a third.
