// build-legend-v1.mjs: 22 December 2026 AD. Corpus lane (Moses). Writes legends/macula_hebrew_cherith_surface_english_2022.json: what Macula Hebrew states of its English and its senses.
// Every line quoted is looked for in the held files, blanks folded to one, or the build stops. usage (cwd = this folder): node build-legend-v1.mjs <macula-hebrew folder>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const D = process.argv[2], sha = x => crypto.createHash('sha256').update(x).digest('hex'), fold = s => s.replace(/\s+/gu, ' ');
const file = f => { const b = fs.readFileSync(path.join(D, f)); return { f, b, t: fold(b.toString('utf8')) }; }, src = o => ({ file: o.f, bytes: o.b.length, sha256: sha(o.b) });
const L = file('LICENSE.md'), R = file('TSV-README.md'), T = file('macula-hebrew.tsv'), must = (o, s) => { if (!o.t.includes(s)) { console.error('stop: not in ' + o.f + ': ' + s); process.exit(2); } return s; }, l = s => must(L, s), r = s => must(R, s);
const legend = { schema_version: 'SOURCE_LEGEND_V1', source_key: 'macula_hebrew_cherith_surface_english_2022', m_id: 'M3', work: 'MACULA Hebrew Linguistic Datasets, Biblica; the English from the Cherith Glosses for the Hebrew Old Testament, by Andi Wu', rule: 'each dictionary read by its own legend (the owner, 21 December 2026): every convention the dictionary states, quoted with where it says so',
  the_dictionary_itself: {
    source: { url: 'https://github.com/Clear-Bible/macula-hebrew', files: [L, R, T].map(src), read_from: 'LICENSE.md, which lists what the datasets hold, and TSV-README.md, which says how the table is made' },
    whose_english: [l("English and Mandarin glosses taken from Cherith's glosses."), l('Cherith Glosses for the Hebrew Old Testament, by Andi Wu, Copyright (C) 2022 by Cherith Analytics')],
    the_unit: l('Identifiers for orthographic words and morphs.'),
    the_senses: l('Word Senses (see `@SenseNumber`) that are distinct from the Semantic Dictionary of Biblical Hebrew word senses.'),
    the_domains: [l('Semantic domains and word senses drawn from the Semantic Dictionary of Biblical Hebrew'), l('©2000-2021 United Bible Societies. Used with permission.')],
    the_table: r('is used to generate `macula-hebrew.tsv`.'),
    what_it_does_not_state: 'How the column gloss differs from the column english. What a sense number means, and any name for a sense. What ~, round brackets, X, a slash, a leading full stop or a sum of numbers stand for in the English. The folder of Cherith\'s own glosses, to which the licence file points, is not held here.' },
  read_from_the_table: {
    the_unit: '475,911 rows, each one Hebrew piece at one place: a word, or a prefix, root or suffix of one. 459,024 have English in the column english, which is the column served.',
    the_two_columns: 'gloss puts the piece itself into English, with full stops between the words and supplied words in square brackets, as he.made.fall. english has no such stops or brackets, and reads as part of the sentence, as «caused ~ tofall».',
    the_senses: '180,502 rows have a sense number: nouns, verbs and adjectives, and 3 adverbs. It counts within a Strong\'s number. 6,174 numbers have one, 11,493 senses in all, and 4,240 of those numbers have a single sense. Prefixes, suffixes, particles and most names have none.',
    the_tilde: 'In 2,862 rows. It stands where other words of the sentence come between, as «make ~ wise».',
    letters_run_together: '«toanger» and «tofall» are printed so.' },
  the_edition: { served: 'commit 47db250bd55d0d8577f2a94fba114ef16c35b23c, held since 15 July 2026', year: '2022, the copyright year of the Cherith glosses' },
  credit: { licence: 'CC BY 4.0', words: [l('"MACULA Hebrew Linguistic Datasets, available at https://github.com/Clear-Bible/macula-hebrew/"').slice(1, -1), l('Cherith Glosses for the Hebrew Old Testament, by Andi Wu, Copyright (C) 2022 by Cherith Analytics')], and: 'The domains and the sdbh column are the United Bible Societies\' and are used there by permission, so they are not passed on here.' } };
fs.mkdirSync('legends', { recursive: true }); const s = JSON.stringify(legend, null, 1) + '\n'; fs.writeFileSync('legends/' + legend.source_key + '.json', s); console.log(Buffer.byteLength(s), sha(s));
