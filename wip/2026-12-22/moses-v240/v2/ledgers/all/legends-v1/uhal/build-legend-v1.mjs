// build-legend-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). Writes legends/unfoldingword_uhal.json: what unfoldingWord states of its own lexicon.
// Every line quoted is looked for in the held files, blanks folded to one, or the build stops. usage (cwd = this folder): node build-legend-v1.mjs <en_uhal folder> <HebrewLexicon.pdf.text.txt of v235>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const D = process.argv[2], sha = x => crypto.createHash('sha256').update(x).digest('hex'), fold = s => s.replace(/\s+/gu, ' ');
const rb = fs.readFileSync(path.join(D, 'README.md')), lb = fs.readFileSync(path.join(D, 'LICENSE'));
const must = (t, s, w) => { if (!fold(t).includes(s)) { console.error(`stop: not in ${w}: ${s}`); process.exit(2); } return s; };
const q = s => must(rb.toString('utf8'), s, 'the README'), l = s => must(lb.toString('utf8'), s, 'the licence');
const e = fs.readFileSync(path.join(D, 'content/H2617.md')), f = s => must(e.toString('utf8'), s, 'H2617');
const g = s => must(fs.readFileSync(process.argv[3], 'utf8'), s, 'the Open Scriptures document');
const L = { schema_version: 'SOURCE_LEGEND_V1', source_key: 'unfoldingword_uhal', m_id: 'M7', work: 'Unlocked Hebrew & Aramaic Lexicon (UHAL), unfoldingWord',
  rule: 'each dictionary read by its own legend (the owner, 21 December 2026): every convention the dictionary states, quoted with where it says so',
  the_dictionary_itself: {
    source: { file: 'README.md of the lexicon', url: 'https://git.door43.org/unfoldingWord/en_uhal', bytes: rb.length, sha256: sha(rb) },
    what_it_holds: [q('Glosses (English translation equivalents in one or a few words)'), q('Definitions (explanation of what the word or phrases can mean)'), q('Examples (examples of verses where this meaning is found in the OT or extra-biblical Hebrew or Aramaic sources)')],
    where_its_words_come_from: [q('The starting point for the lexicon will be The Brown-Driver-Briggs Hebrew and English Lexicon (BDB), specifically the [Open Scriptures Hebrew Lexicon]'), q('The first major stage of the revision process will be to update the glosses found in BDB and Strongs to reflect modern English and modern Hebrew and Aramaic scholarship.')],
    spellings: q("Unlike the Strong's lexicon, terms that appear to be alternate spellings of the same word will all be listed under one and the same lexical entry and number."),
    the_entry_files: { every_entry_opens_with: f('Status: S2="NeedsEdits"'), names_its_BDB_entry: f('BDB Reference: [חֶ֫סֶד](rc://en/bdb/dict/h.ed.ab)'), a_sense_has: ['Definition', 'Glosses', 'Explanation', 'Citations'].map(x => f(`#### ${x}:`)), shown_from: 'content/H2617.md' },
    what_it_does_not_state: 'Nothing in its documents says what a semicolon in a Glosses line divides, nor what the numbers of the senses (1.0, 2.0) stand for.' },
  read_from_the_entries: {
    state: 'All 7,088 entries held (H1 to H7472) are marked NeedsEdits. Definition and Explanation are empty in every sense.',
    its_words: '7,085 of the 7,088 entries hold, word for word and sense by sense, the words marked <def> in the BDB entry they name, in the Open Scriptures Hebrew Lexicon. Only H215, H216 and H3974 are unfoldingWord\'s own.',
    its_sense_numbers: 'One number for each sense of the BDB entry in the order they open, inner senses included. So a sense that holds inner ones repeats their words. BDB\'s own numbers, letters and stems are left out.',
    a_semicolon: { stands: 'where one <def> of the Open Scriptures entry ends and the next begins. BDB itself states no such division.', the_makers_of_that_mark_say: g('Normally, each in a series of definitions will have a separate <def> element.'), where: 'HebrewLexicon.pdf, Open Scriptures, its text at v2/ledgers/all/legends-v1/read/HebrewLexicon.pdf.text.txt (v235)' } },
  the_edition: { served: 'the copy of 12 July 2026', H_numbers: 'H1 to H7472' },
  credit: { licence: 'CC BY-SA 4.0', licence_file_sha256: sha(lb), words: l('Original work available at https://door43.org/.') } };
const s = JSON.stringify(L, null, 1) + '\n'; fs.mkdirSync('legends', { recursive: true }); fs.writeFileSync('legends/unfoldingword_uhal.json', s); console.log(Buffer.byteLength(s), sha(s));
