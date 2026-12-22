// make-relay-v237.mjs — 22 December 2026 AD. Corpus lane (Moses). Writes FOR-ELIJAH-v237.md into the staged folder: Strong read by his own
// legend, step 1's quotations first. Figures from counts-v1.json and compare-v1.json; quotations from read-from-the-page-v1.txt's legend files.
// usage (cwd = the staged folder, holding v2/): node <this file> <the moses-legends-v1 folder>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const SRC = process.argv[2]; const J = f => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));
const K = J('strongs/counts-v1.json'), X = J('strongs/compare-v1.json'), G = J('strongs/legends/openscriptures_strongs.json');
const n = x => Number(x).toLocaleString('en-US'); const fm = G.the_dictionary_itself.front_matter;
const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const pre = fm.preface.lines.join(' '), plan = fm.plan_of_the_book.lines, sg = fm.signs.lines;
const q = (t, s) => { must(t.includes(s), 'not in the front matter: ' + s); return '«' + s + '»'; };
const ost = G.the_edition.documentation.its_strong_part_as_read.replace(/\s+/gu, ' '), os = s => q(ost, s), ent = i => fm.entries_read_by_eye.find(e => e.number === i).as_read;
const F9 = X.the_editions_files.M9, F14 = X.the_editions_files.M14, S = X.served, R = X.served_against_the_legend, N = X.numbers_no_row_names, D = X.the_editions_files.the_two_lists_compared_by_letters;
const NL = R.rows_marked_as_having_no_list_M14, L14 = S.M14.by_label, L9 = S.M9.by_label, lab = (o, re) => o[Object.keys(o).find(k => re.test(k))];
const listIn = NL.the_list_stands_after_a_colon + NL.the_list_stands_after_a_dash; const over = m => K.listed_abbreviations_left_unexpanded[m].find(x => x[0] === 'i.e.')[1];
must(R.unplaced_M9.every(x => x.is_the_entrys_usage_field) && N.M14.israel_H3478 && N.M14.israel_H3479 && R.labels_that_say_piece === 0, 'what the letter says of the unplaced rows, Israel and the pieces');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name).split(path.sep).join('/')]);
const files = walk('v2/ledgers/all/legends-v1/strongs').sort();
const list = files.map(f => { const b = fs.readFileSync(f); return `- ${f}: ${n(b.length)} bytes, sha256 ${crypto.createHash('sha256').update(b).digest('hex')}`; });
const sr = Object.entries(K.second_road).filter(([k]) => k !== 'abbreviations'); const srW = sr.reduce((a, [, v]) => a + v.words, 0), srM = sr.reduce((a, [, v]) => a + v.not_found_as_read_by_machine, 0);
const L = `READY — FROM MOSES (corpus lane) — v237 — 22 December 2026 AD — Strong's Hebrew dictionary read by its own legend (item 2, the second of twelve)

Findings only, for both served editions: Open Scriptures (M9) and Hebrew Wikisource (M14). Nothing served is changed. Section 5 lists the row mends I propose for a later reissue of the store.

**The short of it**
- No served row of either edition is a piece of a definition. Strong needs no undoing of splits.
- The one line Strong does draw is between his definition and the King James renderings, at «:—». ${n(listIn)} M14 rows run past it, and ${R.unplaced_M9.length} M9 rows are King James lists marked «unplaced».
- Strong states what his signs mean. M9 has lost his + in ${n(X.the_editions_files.plus_lost_in_M9.entries)} entries.
- ${n(N.M14.entries)} Strong's numbers have no M14 row at all, Israel (H3478, H3479) among them.

## 0. Where this ship stands

Staged on \`claude/project-thread-d5r8be\` under \`wip/2026-12-22/moses-v237/\`, laid out as the store's own paths: \`v2/ledgers/all/legends-v1/strongs/\` and this letter. It is not on the store yet. COPY-TO-STORE.md says how it goes there, on the owner's go. It does not depend on v235 or v236 being copied first.

## 1. From the dictionary alone

Read before any rule of ours.

**The copy.** The scan the Hebrew Wikisource edition names on its own index page: 124 pages, 11,963,795 bytes, copyright page «${G.the_dictionary_itself.title_page.copyright.lines[0]}». The scan is not in this ship; the legend files give its URL and sha256.

**How it was read.** By eye, from the drawn pages: the title, the Preface, the Plan of the Book, the signs, all ${K.reading.abbreviations} abbreviations, and ${K.reading.entries_read_by_eye} entries whole or in part. The scan's own machine-read text is the second road. Of ${n(srW)} words outside the abbreviation page, ${srM} are not in it. The abbreviation page is badly machine-read, with ${K.second_road.abbreviations.not_found_as_read_by_machine} different words missing, so I read it by eye a second time, and the two readings agree. Two entries there have letters lost in the scan. Each says so in a note.

**What Strong says he gives** (Plan of the Book, page 3):
- item 4: ${q(plan[3], 'Then ensues a tracing of the etymology, radical meaning, and applied signification of the word')};
- item 5, for names: ${q(plan[4], 'the regular mode of Anglicizing it, after the general style of the Common English Version, is given, and a few words of explanation are added to identify it')};
- item 6: ${q(plan[5], 'Finally (after the punctuation-mark :—) are given all the different renderings of the word in the Authorized English Version, arranged in the alphabetical order of the leading terms')}.

**What he says the King James list is for** (Preface, page 2): it helps in ${q(pre, 'fixing and extending the varied significations and applications of the Hebrew and Chaldee words, as well as to correcting their occasionally wrong translations')}. And: ${q(pre, 'to prevent repetition, the use of the same terms in the preceding definitions has been avoided wherever practicable')}.

**His signs** (page 4), all six:
${sg.map(l => '- ' + l).join('\n')}

**What he does not state.** Nowhere does he say that a semicolon or a comma divides a definition into separate readings. He gives no meaning for round brackets inside a definition; his rule for them covers only the King James list.

**Words he uses that his own list does not hold**, as «espec.», «prop.», «uncert.», «causat.». \`counts-v1.json\` lists them as machine-read, misreadings included. Both editions write nearly all of these out in full. What they still leave short is mostly «i.e.»: ${n(over('M9'))} times in M9, ${n(over('M14'))} in M14.

**Each edition's own word on its format.**
- **Open Scriptures** (\`HebrewLexicon.pdf\`, shipped in v235; its Strong part is quoted whole in the legend file): ${os('Properly, definitions fall under the <meaning> element, using the <def> element.')} ${os('The <usage> element lists the various forms the word takes in the Authorized Version.')} It also says <source> may hold ${os('<def> elements, to indicate definitions')}.
- **Hebrew Wikisource** (its index page): it joins the dictionary's original text with a list of the verses. It states nothing about its signs.

**The two legend files**, for you to import as \`reader/data/legends/<source-key>.json\`: \`legends/openscriptures_strongs.json\` and \`legends/wikisource_strongs_explicit_forms.json\`. They answer two things in your declarations. M9's says no key to its signs was found, and M14's has 14 shapes marked «unverified». Strong's page 4 is that key.

## 2. What may be shown, from step 1 alone

- **A reading Strong gives:** his definition as published, whole. No split at a semicolon, since he states none.
- **The King James list:** the Authorized Version's renderings, under their own label and never as Strong's definition. It is in alphabetical order, so its first word is not the chief meaning.
- **His signs:** shown as published, with his own words for what each means. A rendering marked + covers other Hebrew words too, and one marked × comes from a Hebrew idiom. Neither is a plain meaning of the word alone.
- **His abbreviations:** opened from his own list.

At Israel, by Strong's own legend, the reading is «he will rule as God; Jisraël, a symbolical name of Jacob; also (typically) of his posterity», whole, and the King James list is «Israel.» M9 serves these words whole, as Open Scriptures has them.

## 3. Compared: what the store serves (v236's shards, store_version ${X.store_version}) against step 2

Counted by \`compare-strongs-v1.mjs\`.

**Open Scriptures (M9)**, ${n(S.M9.rows)} rows: ${n(lab(L9, /^meaning/u))} definitions, ${n(lab(L9, /^King James/u))} King James lists, ${lab(L9, /^unplaced/u)} «unplaced».
- **The ${R.unplaced_M9.length} «unplaced» rows are King James lists.** Each equals its entry's <usage> field: ${R.unplaced_M9.map(x => `${x.key} «${x.row}»`).join(', ')}.
- **The + sign is lost** in ${n(X.the_editions_files.plus_lost_in_M9.entries)} entries of Open Scriptures' own file, found by comparing with M14. In ${n(X.the_editions_files.plus_lost_in_M9.a_wide_space_stands_in_the_list)} of them a wide space stands in the list. ${n(R.list_rows_that_lost_a_plus_sign_M9)} served lists are affected. Strong prints ${q(ent(376), 'a certain, + champion')} at H376; M9 has «a certain, champion», so «champion» reads as a plain rendering of אִישׁ.
- **${F9.meaning_cut_inside_a_bracket.length} definitions hold a bracket that does not close or does not open**, ${R.meaning_rows_cut_inside_a_bracket_M9} served rows: ${F9.meaning_cut_inside_a_bracket.join(', ')}. Two are Open Scriptures' alone. At H1942 the bracket opens in the derivation field, so the card reads «by implication, of falling) ; desire ; also ruin». At H6465 the words stand in another order than in M14. The other eight read the same way in M14, and at H3283 and H8059 the scan's machine-read text shows the bracket is lacking in Strong's own print, so it stays. At H8628 that text has «(by handclasping)» whole, and both editions dropped the opening bracket.
- **${n(F9.a_meaning_marked_in_the_derivation_field.entries)} entries mark a definition inside the derivation field**, ${n(F9.a_meaning_marked_in_the_derivation_field.names)} of them names. ${n(R.meaning_rows_whose_entry_marks_a_meaning_in_the_derivation_M9.all)} served definitions belong to such entries, and that part is not on their row.
- **The × sign** stands in ${n(R.list_rows_with_a_times_sign.M9)} served lists.
- «by euphemistically» stands in ${F9.by_euphemistically.length} entries (${F9.by_euphemistically.join(', ')}). Strong's print has ${q(ent(2616), 'by euphem.')} at H2616.

**Hebrew Wikisource (M14)**, ${n(S.M14.rows)} rows: ${n(lab(L14, /^definition/u))} definitions with their derivation, ${n(lab(L14, /^King James/u))} King James lists, ${lab(L14, /^entry text/u)} marked «entry text (no «:» before a King James list)».
- **${n(listIn)} of those ${lab(L14, /^entry text/u)} do hold the list**, run on inside the definition. In ${NL.the_list_stands_after_a_colon} it stands after a colon that my rule passed over, because a bracket before it is unbalanced or a dash follows it. In ${NL.the_list_stands_after_a_dash} the typist wrote a dash for Strong's «:—». The other ${NL.no_list_found} show no list by this rule.
- **The signs are kept, typed.** + stands in ${n(R.list_rows_with_a_plus_sign.M14)} lists. × is typed as a capital X in ${n(R.list_rows_with_a_times_sign.M14)}, so a card should give × its meaning there and not show a letter X.
- **Strong's square brackets are gone.** M14 has ${F14.square_brackets_in_the_list} entries with one in its list and M9 ${F9.square_brackets_in_the_list}, while the scan's machine-read text has ${n(X.the_editions_files.the_scan_as_machine_read.square_bracket_openings)} openings in the whole dictionary. Where I looked, the editions typed them round: Strong's print has ${q(ent(1), '(fore-) father ([-less])')} at H1 and ${q(ent(376), '[foot-, husband-] man')} at H376. By his page 4 the two mean different things, a word sometimes given and an additional Hebrew word. So a round bracket in either edition's list may be either one, and a card should not give it his meaning for ( ).

**The two editions against each other.** Their King James lists agree letter for letter in ${n(D.same)} of ${n(D.both_have_one)} entries. The ${D.differ} that differ are listed whole in \`compare-v1.json\`.

## 4. Strong's numbers that no row names

- **M14: ${n(N.M14.entries)} of 8,674, of them ${n(N.M14.names)} names.** The Wikisource text holds them; the store does not. The cause is ours: the July intake took only the entries that a list of wanted words asked for. H3478's text there reads «from שָׂרָה and אֵל; he will rule as God; Jisrael, a symbolical name of Jacob; also (typically) of his posterity: Israel.» All the numbers are in \`compare-v1.json\`.
- **M9: ${n(N.M9.entries)}.** For ${n(N.M9.the_headword_is_no_key_of_the_store)} of them the entry's word, without points, is not a key of the store. ${n(N.M9.a_headword_of_more_than_one_word)} are entries of more than one word, as «El-Bethel».

## 5. Mends I propose, for a later reissue of the store

My end, since these are route rows. None is in this ship.
1. M14: cut the ${n(listIn)} run-on rows at Strong's own «:—», into the definition and the King James list.
2. M9: label the ${R.unplaced_M9.length} «unplaced» rows as King James lists.
3. M9: at the ${n(R.list_rows_that_lost_a_plus_sign_M9)} lists that lost +, a note quoting Strong's list as M14 has it. M9's own bytes stay as published.
4. M9: at H1942 and H6465, a note quoting Strong's definition as M14 has it. At H8628, both editions, a note quoting the print's «(by handclasping)».
5. M14: serve the ${n(N.M14.entries)} missing entries, Israel first.

What I need from you: say if any of the five would trouble the page. If I hear nothing against them, they go into my next store reissue.

**Not compared here:** the lattice, the default picks, the witnessed orders and the span store. They are read against all twelve legends in one pass at the end.

## Checks

- Two runs gave the same bytes: the legends, the counts and the comparison (\`two-runs-v1.txt\`).
- The quotations from Strong's front matter and print, and from Open Scriptures' documentation, are looked for in the legend file as the letter is written. A quotation that is not there stops the build.
- No machine path is in any file.

## The files of this ship

${list.join('\n')}

Next on the lane's side: the other ten, in the same order of steps.
`;
fs.mkdirSync('v2/letters/moses-legends-v1', { recursive: true }); fs.writeFileSync('v2/letters/moses-legends-v1/FOR-ELIJAH-v237.md', L);
console.log(JSON.stringify({ files: files.length, bytes: Buffer.byteLength(L) }));
