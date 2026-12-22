// build-legend-v1.mjs: 22 December 2026 AD. Corpus lane (Moses). Writes three files in legends/: what the lexical index, biblicaltools and Davidson each state of their own work.
// Every line quoted is looked for in the held files, blanks folded to one, or the build stops. usage (cwd = this folder): node build-legend-v1.mjs <source-cache> <text of HebrewLexicon.pdf> <biblicaltools page as fetched>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const [C, PDF, PAGE] = process.argv.slice(2), sha = x => crypto.createHash('sha256').update(x).digest('hex'), fold = s => s.replace(/\s+/gu, ' ').replace(/&amp;/g, '&');
const file = (p, strip) => { const b = fs.readFileSync(p), t = b.toString('utf8'); return { f: path.basename(p), b, t: fold(strip ? t.replace(/<[^>]*>/g, '') : t) }; };
const O = path.join(C, 'openscriptures-hebrewlexicon-2026-07-14'), V = path.join(C, 'davidson-2026-07-12'), P = file(PDF), X = file(path.join(O, 'LexicalIndex.xml')), W = file(PAGE, true), J = file(path.join(C, 'biblicaltools-2026-07-12-hebrew-word-of-day.json')), A = file(path.join(V, 'analyticalhebrew00davi_djvu.txt'));
const must = (o, s) => { if (!o.t.includes(s)) { console.error('stop: not in ' + o.f + ': ' + s); process.exit(2); } return s; }, p = s => must(P, s), w = s => must(W, s), a = s => must(A, s), src = o => ({ bytes: o.b.length, sha256: sha(o.b) });
const base = { schema_version: 'SOURCE_LEGEND_V1' }, rule = 'each dictionary read by its own legend (the owner, 21 December 2026): every convention the dictionary states, quoted with where it says so';
const repo = 'https://github.com/openscriptures/HebrewLexicon';

const index = { ...base, source_key: 'openscriptures_lexical_index', m_id: 'M33', work: 'Lexical Index of the Open Scriptures Hebrew Lexicon', rule,
  the_dictionary_itself: {
    source: { url: repo, files: [{ file: 'LexicalIndex.xml', ...src(X) }], read_from: 'HebrewLexicon.pdf, the documentation in the same repository, its chapter Lexical Index' },
    what_it_is_for: p('The main function of the lexical index is as a lookup table for the other data. My goal, however, was to make it a little more informative.'),
    the_definition: [p('The <def> element contains a simple definition.'), p('It generally will be the first BDB definition, except in the case of proper names, where the first Strong usage is taken.'), p('Problematic cases are decided on their own merit.')],
    the_links: [p('The <xref> element is really the heart of the lexical index.'), p('the id of the corresponding BDB entry.'), p('the id of the corresponding Strong entry.')],
    the_part_of_speech: p('This is meant to give the most common part of speech, in the case where more than one applies.'),
    what_it_does_not_state: 'Which definitions are the problematic cases. What a definition that ends in Compare or See points to. No year.' },
  read_from_the_entries: {
    entries: '10,221, of which 917 have no definition.',
    words: '6,794. The definition is the first of the BDB entry in 6,274, a later one of it in 25, in Strong only in 409, and in neither in 86. Most of the 86 join two halves of a BDB definition, as «act treacherously».',
    names: '2,510. The definition opens the King James usage in Strong in 2,473, stands elsewhere in Strong or in BDB in 24, and in neither in 13.',
    the_cut_tail: '104 definitions end in Compare, Compare also, See or See also. In all 104 Strong has the same words with a reference after them, so the reference was lost and the pointing word was left.' },
  the_edition: { served: 'commit 21c9add13bc727d3a951361778e97e3ff7afd1ce, held since 14 July 2026', year: 'None is stated for the definitions.' },
  credit: { licence: 'CC BY 4.0', words: [p('These files are released under the Creative Commons Attribution 4.0 International license.'), p('remain in the public domain.'), p('For attribution purposes, credit the Open Scriptures Hebrew Bible Project.')] } };

const tools = { ...base, source_key: 'biblicaltools_living_lexicon', m_id: 'M45', work: 'Living Lexicon, Bible Ministries International', rule,
  the_dictionary_itself: {
    source: { url: 'https://biblicaltools.org/hebrew-lexicon', data: { url: 'https://biblicaltools.org/data/hebrew-word-of-day.json?v=20260703', ...src(J) }, read_from: 'the foot of the page, and the labels it puts on an entry' },
    where_its_words_are_from: [w("definitions and glosses from Strong's Concordance (public domain) with TWOT index numbers"), w('lemma data from STEPBible')],
    the_two_labels: 'An entry shows its meaning after the label Meaning, and then the others after the label Alternate meanings.',
    what_it_does_not_state: 'Which words are from which source. What a bracket, a slash or a quotation mark in a meaning stands for. How the first meaning was chosen. The Open Scriptures Hebrew Lexicon is not named, only the tagging of the same project.' },
  read_from_the_entries: {
    entries: '8,640, each with one meaning. 3,620 alternate meanings in all.',
    the_meaning: '8,603 of the 8,640 are the definition of the Open Scriptures lexical index for the same Strong\'s number, 74 of them without its cut tail. Of the other 37, 5 stand in Strong only, 24 in STEP\'s brief lexicon, and 8 in none of the three.',
    the_alternates: '3,294 of the 3,620 are a gloss of STEP\'s brief lexicon for the same number, or a part of one. 302 are in the lexical index or in Strong and not in STEP. 24 are in none of the three, some of them the Hebrew word in English letters, as «asah».',
    what_that_shows: 'The same words under the same number. It does not show who copied whom.' },
  the_edition: { served: 'the data file as fetched on 12 July 2026', year: 'None is stated for the meanings.' },
  credit: { licence: "Strong's in the public domain; STEPBible lemma data CC BY 4.0", words: [w('Tyndale House Cambridge (CC BY 4.0)')], and: 'Where the words are those of the lexical index, that index asks for its own credit: the Open Scriptures Hebrew Bible Project, CC BY 4.0.' } };

const davidson = { ...base, source_key: 'davidson_1855_manual_source_image_reviewed_v1', m_id: 'M97', work: 'Benjamin Davidson, The Analytical Hebrew and Chaldee Lexicon (London: Samuel Bagster and Sons)', rule,
  the_dictionary_itself: {
    source: { url: 'https://archive.org/details/analyticalhebrew00davi', machine_reading: src(A), read_from: 'The Object and Plan, and the List of Abbreviations; the articles were read from the page images' },
    where_the_meanings_are: a('A full explanation of the various meanings of the words will be found under their respective Roots, in their alphabetical place.'),
    whose_definitions: a('In preparing the Lexicography, Gesenius has been chiefly relied on for definitions') + '; ' + a('but the works of Dr. Lee, Winer, Biesenthal,') + ' Fürst, ' + a('and others, have been compared throughout.'),
    a_form_and_its_root: a('Each word thus arranged is concisely and fully parsed, its composition is explained, and its simple form and root given.'),
    abbreviations: { list_begins: a('LIST OF ABBREVIATIONS'), some: { 'Niph.': 'Niphal', 'Pi.': a('Piel'), 'Pu.': a('Pual'), 'Hiph.': a('Hiphil'), 'Chald.': a('Chaldee'), 'prop.': a('properly'), 'metaph.': a('metaphorically'), 'pref.': a('prefix'), 'i. q.': a('id quod'), 'q. v.': a('quod vide'), 'R.': 'Root' } },
    square_brackets: a('[ ] inclose forms which do not actually occur in the Scriptures.'),
    what_it_does_not_state: 'What the numerals I., II. and the letters (a), (b) stand for, and what the round brackets after a name stand for. No year is printed on the title leaf; 1855 is the date in the catalogues.' },
  read_from_the_articles: {
    articles: '45 of them, on three pages: the first two of the lexicon and page DCXCIII. The first bears no number; the second bears II.',
    numerals: 'A numeral opens a sense and a letter a part of one. A stem of a verb is named before its own meanings.',
    names: 'After a name, the round brackets hold what the name means, and who bears it follows outside them.',
    a_phrase: 'Hebrew words inside an article are followed by the English of just those words, as the forms with a prefix under של.' },
  the_edition: { served: 'the copy of the Internet Archive, item analyticalhebrew00davi, held since 12 July 2026', year: '1855, by the catalogues' },
  credit: { licence: 'public domain', words: ['Benjamin Davidson, The Analytical Hebrew and Chaldee Lexicon, 1855. Copy: Internet Archive, analyticalhebrew00davi.'] } };
fs.mkdirSync('legends', { recursive: true });
for (const L of [index, tools, davidson]) { const s = JSON.stringify(L, null, 1) + '\n'; fs.writeFileSync('legends/' + L.source_key + '.json', s); console.log(L.source_key, Buffer.byteLength(s), sha(s)); }
