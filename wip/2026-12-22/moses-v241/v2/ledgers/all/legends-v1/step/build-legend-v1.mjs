// build-legend-v1.mjs: 22 December 2026 AD. Corpus lane (Moses). Writes legends/stepbible_tahot_aligned_translation.json and legends/stepbible_tbesh_gloss.json: what STEP states of its own two files.
// Every line quoted is looked for in the held files, blanks folded to one, or the build stops. usage (cwd = this folder): node build-legend-v1.mjs <stepbible-data folder>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const D = process.argv[2], sha = x => crypto.createHash('sha256').update(x).digest('hex'), fold = s => s.replace(/\s+/gu, ' ');
const file = (d, n) => { const f = fs.readdirSync(path.join(D, d)).find(x => x.startsWith(n)), b = fs.readFileSync(path.join(D, d, f)); return { f, b, t: fold(b.toString('utf8')) }; };
const A = file('Translators Amalgamated OT+NT', 'TAHOT Gen-Deu'), others = ['TAHOT Jos-Est', 'TAHOT Job-Sng', 'TAHOT Isa-Mal'].map(n => file('Translators Amalgamated OT+NT', n)), X = file('Lexicons', 'TBESH'), R = file('', 'README.md');
const must = (o, s) => { if (!o.t.includes(s)) { console.error('stop: not in ' + o.f + ': ' + s); process.exit(2); } return s; }, a = s => must(A, s), x = s => must(X, s), r = s => must(R, s);
const url = 'https://github.com/STEPBible/STEPBible-Data', src = o => ({ file: o.f, bytes: o.b.length, sha256: sha(o.b) });
const base = { schema_version: 'SOURCE_LEGEND_V1' }, rule = 'each dictionary read by its own legend (the owner, 21 December 2026): every convention the dictionary states, quoted with where it says so';
const credit = q => ({ licence: 'CC BY 4.0', words: [q('Attribute the data to Tyndale House and STEPBible.org, and include a link to STEPBible.github.io/STEPBible-Data as the source of this data.'), q('Include any part of this data in software or publications and send it to AI servers without requesting permission')], the_repository_asks: [r('Make changes to the data and record the differences')] });
const edition = { served: 'commit 5de0a47f of STEPBible-Data, held since 27 November 2026', year: 'None is stated for the renderings or the glosses.' };
const tahot = { ...base, source_key: 'stepbible_tahot_aligned_translation', m_id: 'M4', work: 'Translators Amalgamated Hebrew OT (TAHOT), STEPBible.org and Tyndale House, Cambridge', rule,
  the_dictionary_itself: {
    source: { url, files: [A, ...others].map(src), read_from: 'the head of the first file' },
    what_it_is: a('This data aims to represents the text actually used by Bible translators'),
    the_slash: a('Forward slash ( / ) separates the translation to mirror the prefixes, root and suffixes in Hebrew. This means the order of English words follows the order within the Hebrew word.'),
    angle_brackets: a('Words in <angle brackets> are in the Hebrew but are best not included in a translation.'),
    square_brackets: a("Words in [square brackets] aren't in the Hebrew but are implied and are best included in a translation."),
    the_sense_of_each_word: [a('Lexical tags for each element of the Hebrew words, including prefixes and suffixes, with the Root in {curly brackets}.'), a('A "+" indicates the same tag also covers the next Hebrew word.'), a('These disambiguated Strong numbers (dStrong) are defined at TinyURL.com/STEP-Disambiguated.')],
    the_long_tags: a('Each tag is accompanied by the lexical form in Heberew, an English gloss, and its sub-meaning after " » " where appropriate.'),
    readings_of_other_witnesses: [a('Meaning variant'), a('These are significant variants that are adopted by standard Bible translations which can result in a different translation.'), a('These spelling differences have no effect on the meaning, and are not recorded in the Interlinear layout.')],
    what_it_does_not_state: 'What ¿, ? and ! stand for in the English. What to do with letters, as against words, in angle brackets (1,690 places, such as master<s>). No year.' },
  read_from_the_entries: {
    the_unit: 'one Hebrew word at one place: 305,648 of them, 145,688 with a slash. Hebrew, English and tags have the same number of parts in every one.',
    order: 'In 140 of the 862 Aramaic words that end in the letter for «the», the English <the> stands before the word and not after it.',
    square_brackets_inside_a_word: 'year[s], animal[s]: letters too are supplied this way.' },
  the_edition: edition, credit: credit(a) };
const tbesh = { ...base, source_key: 'stepbible_tbesh_gloss', m_id: 'M19', work: 'Translators Brief lexicon of Extended Strongs for Hebrew (TBESH), STEPBible.org and Tyndale House, Cambridge', rule,
  the_dictionary_itself: {
    source: { url, ...src(X), read_from: 'the head of the file' },
    the_gloss: x('Gloss These were created by Tyndale scholars'),
    one_entry_one_sense: x('These Disambiguated Strong numbers differentiates distinct sub-meaning of words, and distinct indivuduals with the same name'),
    one_word: x('These Unified Strong numbers link together dStrong numbers that can be regarded as a single word, such as Aramaic & Hebrew versions or different spellings of the same word, and alternate names of the same individual or place.'),
    the_meaning_column_is_not_ours_to_serve: x('They are for guidance only. Permission should be gained from Online Bible before these are applied in any project.'),
    what_it_does_not_state: 'What a colon, a slash, a round or square bracket or a grave accent in a Gloss stands for. No year.' },
  read_from_the_entries: {
    entries: '11,682, each with one Gloss.',
    the_colon: '590 glosses have one, as «to take: marry». They belong to 186 Strong\'s numbers, and in 157 of those the words before the colon are the same through every entry. 458 of the 590 are marked «a Meaning of» and name the entry they belong to. So the entries read as word, then sub-meaning. STEP does not say so in words.' },
  the_edition: edition, credit: credit(x) };
fs.mkdirSync('legends', { recursive: true });
for (const L of [tahot, tbesh]) { const s = JSON.stringify(L, null, 1) + '\n'; fs.writeFileSync('legends/' + L.source_key + '.json', s); console.log(L.source_key, Buffer.byteLength(s), sha(s)); }
