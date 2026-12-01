# Ship 32 · helper A · notes

Tree: S/s13 (main 946ce887ea, ship 31), my files only. Nothing committed, pushed to main, shipped or rounded. Server 8971,
stopped at the end. The work is saved as a patch on the notes branch (wip/2026-12-01/ship-32/a.patch); it applies with
`git -C S/s13 apply`. The scripts that make each edit are in S/s32w/a/tools (edit-block.py, edit-zone.py,
edit-zone-run.py, edit-place-lines.py, edit-check-one-place.py, sync-block.py), the measure is
S/s32w/a/tools/measure-senses.mjs (out: S/s32w/a/measure-all.json), the probes cardshot.mjs, kqshot.mjs, kept-probe.mjs.

Files changed: reader/tools/place-card-v1.mjs (the block), carried line for line into reader/place.html and
reader/zone.html (zone +2) by sync-block.py; reader/zone.html (page code); reader/tools/apply-place-lines-v1.mjs and
reader/data/place-answers-v1/place-lines-v1.tsv (item 5, where the resting-lines credit rule lives); checks listed
under CHECKS. Not changed: card-readings-v1.mjs and measure-card-source-fillout-v1.mjs (see below why).

## 1. Senses by stem

The rule as built (block, tools/place-card-v1.mjs):
- Unlocked Hebrew and Aramaic Lexicon: `uhalFirst(e)`, the glosses of its first sense that gives any. `firstLineOf`
  (the pills at rest) and the card's own line (`DRAW.unfoldingword_uhal.first`) both read it, so the pills are the
  card's line, as before; the line's «… (n)» still counts every gloss of the entry. With ?pieces=on every meaning
  stands as before (`meaningsOf` unchanged).
- Unabridged BDB: `stemAt` + `stemOpening`, used in `pillsAt`. The page hands the block `host.stems(book, form)`. In
  zone.html `placeStems` reads the stems the book's lattice sidecar carries for the form's pointed surface
  (data/zones/<book>.lattice.bin, `grades[surface].st`: the corpus lane's binyan ledger, STEP's grammar with MACULA's
  where the two disagree); one stem only is taken, never a choice between two; `placePool` waits for the sidecar as it
  waits for the BSB's file. Where a record held as this word's has stem headings of its own (its blocks' `stems`, the
  record's «Qal», «Niph`al», «Pi`el») and its FIRST heading is not this word's stem, and it has a heading of this stem,
  the pills are the opening of that section: the italics the file classes as a meaning or an opening (main_gloss,
  opening) in the stem's own head after the heading, else in the unit right after it (the section's first point). A
  one-letter outline run («a.», 43 places before I excluded it; the file classes it «opening» there by mistake) is no
  meaning. Stems are compared by their letters, lower case (Pi`el = piel); BDB's abbreviated headings (Po`., Hithpa.)
  match nothing and keep the first line. Where the first heading is this stem, or there is no such section, or no
  meaning opens it: the first line stands. A line that cites this verse still leads, as ruled before.
- Not on the page: STEP's morphology at a place is in no file the tree serves (the place answers' chapter files carry
  no grammar; the projection had it). The lattice sidecar is the only stem the page holds; it is per pointed surface
  per book, so a surface whose places in a book differ in stem gives two and is passed over.
- The section's whole record is in entries/u/ (the tag file holds only the head), so a verb's card now fetches its
  record file (about 32 KB gz, once a file) for its pills.

Measured (S/s32w/a/tools/measure-senses.mjs; live block vs this block, both handed the BSB's cells and the stems; each
word's pills at rest as the reader asks them, whole cell + root cells, then leadPills), 305,431 words, 68,019 change:
- Unlocked lexicon's deeper senses: 197,254 pills leave 65,184 words; none come. As a reader sees them (one pill a
  text, whoever gives it): 141,886 texts leave 62,138 words. Commonest: «towards» 5,436, «all things» 5,409, «against»
  5,371, «into» 5,157, «monument» 2,476, «day of Yahweh» 2,304, «receptacle» 2,037, «place» 2,029, «household affairs»
  2,025, «sign» 1,618.
- The stem's own section: at 3,315 words 3,316 pills come from the unabridged BDB's section of the word's own stem;
  3,549 first-line pills leave 3,282 words. Places by stem: hiphil 2,334, piel 659, niphal 419, hithpael 83, pual 11,
  peil 7, hophal 5, others 7 (13 places whose form carries no stem of its own were pairs/other: «?»). Commonest pills
  that come: «cause to come in, bring in» 431, «send off, away» 202, «bring near, bring, present» 158, «beget» 147,
  «bring up» 141, «take away, snatch away» 127, «give thanks, laud, praise» 100, «cause to» 89 (BDB's own run, cut
  before its Hebrew), «make much» 78, «be given» 76.
- 0 faults (every record file read).

Witnesses (browser, 8971, at rest):
- Genesis 1:1 word 2: the Unlocked lexicon's «cut down» and «be created» leave; «shape, create» (BDB) and «create»
  stand. PASS for the lexicon. «cut down» still stands as a pill: Strong's own one line is «(absolutely) to create;
  (qualified) to cut down (a wood), select, feed», and Strong's names no senses, so its line is its surface. NOT the
  brief's «loses «cut down»»: see DECIDED AGAINST.
- Joshua 17:15 word 11 and 17:18 word 8 (piel): BDB's pill is «cut down:» (BDB's Pi`el 1, which cites the verse; the
  colon is BDB's) and Strong's «cut down» stands. PASS.
- Genesis 1:1 word 3: «God», «rulers», «judges» stand (the lexicon's first sense is «rulers, judges, divine ones,
  angels, gods»). PASS. Genesis 1:1 word 4: «<obj.>», «-», «mark of the accusative», «self», «even», «namely». PASS.
- The rule at work: Ruth 4:19 word 2 (hiphil of ילד) «bear, bring forth, beget» → «beget»; Joshua 3:10 word 9
  (hiphil of ירש) «take possession of, inherit, dispossess» → «cause to possess», its press showing BDB's card.

## 2. The count

zone.html, renderReadings: the label's count is a span (`r-count`) set in `drawPills` from the pills drawn
(`sorted.length`), shown where more than one. Genesis 1:1 word 4: «Readings · 6» over 6 pills (was 7: STEP's brief
lexicon «[Obj.]» is held back by the signs switch). PASS. «-» stays a pill.

## 3. A pill and its card are one entry

Block, `pillsAt`: a BDB line (unabridged) or sense (Open Scriptures) that cites this verse gives a pill only where its
record is one the card holds as this word's under the number (`held`, from `thisWords`, as «In the dictionaries» draws
them). Measured: 119 pills leave 111 words (the brief's «about 50» counted something narrower); at 22 words the held
record's own first line now leads in their place (23 pills: Genesis 3:5 word 13 «moral good» → «pleasant, agreeable,
good»). Witness Leviticus 20:17 word 18: «mercies, deeds of kindness» gone; «shame, reproach» (BDB's II, the card)
stands. PASS. With ?pieces=on the «At this word» row still prints every citing line (the listing), as before.

## 4. Saved choices at rest

zone.html: `KEPT_READ`/`keptAtRest` moved above the sources; every read of a kept choice goes through it: the sources
off, the strip's shelving, the pointing, framed (fh.blobs), the dictionaries that rest shut (fh.kinds), the defaults'
seen stamp, the card numbering, the reader (fh.mode), where the reader was (fh.at.<book>), the way back from a
dictionary's page. At rest nothing kept is read, written over or deleted: the one-time forgettings (the old «keep» of
the pointing, the parked signs and names, the overlays' old switches, the old «scheme») and the defaults' write of the
sources run under ?rail=all alone; at rest the defaults stand in memory every visit. A press still keeps what it
pressed. Probe (kept-probe.mjs; eleven keys kept: English, numbering on, framed off, STEP off, a place, the kinds open,
a shelving, «keep», a scheme, signs printed, a way back): at rest the page is the default (Hebrew, numbering off,
framed on, only the defaults' source off, pointing «only», kinds shut, no way back) and storage is byte for byte what
was kept; under ?rail=all each is read. PASS. sessionStorage's search landing is untouched (a navigation within a tab).

## 5. Credits

The credit of a line is the zone's pieces' source (zone.html placeLine credits pg[].s); 20 words carry MACULA's pieces
of STEP's very words, and 1 pair with no pieces reads a dictionary's row of STEP's words. The rule lives where STEP's
row is laid on a zone: tools/apply-place-lines-v1.mjs (the round's zones step). It learns `--write-credits`: the words
whose line at rest (data/resting-lines/) prints STEP's line at the place letter for letter and whose chip names no
source of STEP's label; they join its list (data/place-answers-v1/place-lines-v1.tsv) under «the line prints STEP's
words; today's credit <who>», and are laid as listed words are. --dry: 145 listed, 21 to lay, 128 already laid. The
round will rewrite 12 zones; linesdiff should show exactly these 21 as credit-only moves, text unchanged:
genesis 9:21 e6, 12:8 e7, 33:4 e6, 35:21 e3; exodus 35:11 e11, 36:21 e1; leviticus 23:13 e10; deuteronomy 27:10 e6;
ruth 3:5 e5, 3:17 e8; i-samuel 18:22 e3; ii-kings 10:2 e1, 19:37 e8, 19:37 e9, 20:13 e7; psalms 106:1 e0; proverbs 6:13
e1, 6:13 e3; jeremiah 31:38 e1; zechariah 2:8 e1 (all PIECE:MACULA → PIECE:TAHOT); i-chronicles 23:9 e2, «Shelomith»
(M9 → PIECE:TAHOT). (e = entry from 0, marks counted; Genesis 9:21 e6 is word 7.) ii-samuel 7:22 e4 «judges» (M9)
stays: STEP gives no line there.

## 8 (my part). Names

- Tab title: zone.html's <title> is «fireandhail.com», and a bare reader names the site so (`SITE` falls back to
  «fireandhail.com», the door's name from CNAME); drawn, the tab reads «בראשית · Genesis · fireandhail.com», the form
  every door page takes once drawn (titleAt, unchanged). The bare reader's home link now draws the wordmark from the
  name. No «Zone reader», no «The Tabernacle» in the title. PASS. (The h1's «Zone reader» placeholder and the home
  link's HTML text «The Tabernacle», which the door builder replaces, are unchanged: not the tab, and B's builder
  matches that link literally.)
- UBS's version: NOT changed, see DECIDED AGAINST.
- «licence»: zone.html's own identifiers (licensePref, LICENSE_COLS, LICENSE_RULES, theirLicense, the switch id
  «license», why «license») and 12 comment lines; the block's comment. Kept byte for byte: the rule ids
  (licence-columns-rule-v1, licence-wording-rule-v1-…), the stored key «fh.licence» (renaming it would lose what a
  device keeps), data fields (w.licence, .licence, licence_text, licence_pd/by/by_sa columns, licence_material,
  HELD_PENDING_LICENCE_REVIEW), a quote of an older wording. No «licence» is reader-visible.

## 9. Two cards

- Daniel 1:8 words 8–9 (zone.html, A RUN'S CARD IS A WORD'S CARD AT REST): a run of the book's words (not a pair's
  branch) takes the whole-word class at rest, so its division and block rows are tabled as a word's are (?pieces=on
  draws them: checked); it opens on the whole run; `placePool` reads the whole run as a word's card reads a word:
  STEP's and MACULA's readings joined, a part the words carry alike once where STEP's one row stands over them; each
  word's dictionaries under its numbers (whole and root cells, by STEP's own letters); the BSB's words for the run
  (a word's «-» beside another's words dropped, alike said once). The listing draws every word of the run, the
  credits once. At rest: «Readings · 9»: «with + [the] delicaci[es] of» [STEP], «with + food» [MACULA], «food»
  [BSB, UBS], «portion», «for king, delicacies» (BDB, cites), «for», «delicacies», «choice», «dainty»; each press
  shows one card, credits once. PASS.
- Genesis 27:3 word 11: the sentence «The line here, «wild game», is today's reading, which no source gives at this
  place» is said only on the half the line reads (the half wearing backs-en, the open half wearing «on";
  `lineReadsThisHalf`), on both of its paths. The written half now shows «food» and the Masorah's note, no sentence of
  ours. PASS.

## CHECKS

- check-place-card-one-place-v1: passes (P1–P20, exit 0), the three copies line for line. P18 taught: a line that
  cites this verse is a must only where its record is one the listing shows under its number (item 3's premise).
- check-word-address-v1: W3 read the word numbers off fh.nums kept at rest; taught to ask ?nums=on by the address. W2
  (a span's card) fails alike on live.
- check-ruled-equals-first-paint-v1, check-ruled-split-fits-v1: «the English reader» kept fh.mode at rest; taught to
  ask ?mode=en. E4 (no split word's card opens on a block) fails alike on live (the tabling of ship 24).
(further results below)

## DECIDED AGAINST THE BRIEF / LEFT FOR THE LEAD

- Genesis 1:1 word 2 keeps a «cut down» pill: Strong's. The rule ruled reads the sources' own labels; Strong's names
  no senses and its one line gives «cut down». Taking it off would need a rule of ours on Strong's wording.
- UBS's version: both are true and both stay. The place card's UBS data (place answers) is read from
  UBSHebrewDic-v0.9.4-en.JSON at revision a15a96cf («Version 0.9.4 Hebrew», data/place-answers-v1/PIN.json,
  sources.json, page/index.json), and its credits in full say so. The store's rows, the default picks («here UBS
  reads …») and the line chips' titles are from UBSHebrewDic-v0.9.2-en.JSON (sources.json's version_note:
  «the file the site today was built from»; data/default-picks receipts). The «v0.9.2» a reader can meet is the
  store's label in two tooltips (the band's UBS pick chip, the rail's declaration button): an identifier the resting
  lines and the page key by. Writing either version over the other would misstate a file; the honest fix is a store
  built from v0.9.4 (the corpus lane's), or printing the card's name without a version in those tooltips.
- A stem-section pill can be a cut italic of BDB's («cause to» 89, «understand:» 59): the source's own run, as the
  cited lines already print.
- The page's other British spellings (summarise etc.) were not in an item.
