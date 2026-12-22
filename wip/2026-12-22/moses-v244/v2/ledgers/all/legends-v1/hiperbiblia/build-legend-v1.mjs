// build-legend-v1.mjs: 22 December 2026 AD. Corpus lane (Moses). Writes legends/hiperbiblia_sdbh.json: what the site states of its SDBH pages. The credit is looked for on every entry held, or the build stops.
// usage (cwd = this folder): node build-legend-v1.mjs <hiperbiblia-sdbh.json>
import fs from 'node:fs'; import crypto from 'node:crypto';
const sha = x => crypto.createHash('sha256').update(x).digest('hex'), b = fs.readFileSync(process.argv[2]), J = JSON.parse(b), must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const credit = 'UBS Dictionary of Biblical Hebrew © United Bible Societies, 2023. Adapted from Semantic Dictionary of Biblical Hebrew © 2000-2023 United Bible Societies. Licensed CC BY-SA 4.0.', E = J.records.filter(r => !r.summary.startsWith('No lexicon entry found'));
must(E.length === 8913 && E.every(r => r.full_entry_text.replace(/\s+/gu, ' ').includes(credit)), 'the credit on every entry'); must(J.definition_basis === 'UBS Dictionary of Biblical Hebrew adapted from SDBH', 'the basis');
const article = 'https://hiperbiblia.com/blog/domeny-semantyczne-hebrajskie-sdbh';
const legend = { schema_version: 'SOURCE_LEGEND_V1', source_key: 'hiperbiblia_sdbh', m_id: 'M17', work: 'Semantic Dictionary of Biblical Hebrew at HiperBiblia: the UBS Dictionary of Biblical Hebrew, as that site shows it', rule: 'each dictionary read by its own legend (the owner, 21 December 2026): every convention the dictionary states, quoted with where it says so',
  the_dictionary_itself: {
    source: { url: 'https://hiperbiblia.com/lexicons?dict=sdbh&script=hebrew', files: [{ file: 'hiperbiblia-sdbh.json', bytes: b.length, sha256: sha(b) }], read_from: `The entry pages held since 12 July 2026, one page seen again on 22 December 2026 (https://hiperbiblia.com/lexicons/H1?dict=sdbh), and the site's article on SDBH of 24 June 2026 (${article})` },
    whose_dictionary: { quoted: credit, where: 'at the foot of every entry page' },
    the_unit: { quoted: 'On the entry page each sense has its domain as a link', where: article },
    how_it_is_shown: 'One box for each sense, in order: its domain, its part of speech, the definition, and under it the renderings of that sense on one line, with a middle dot between them. Above the boxes stands a line with the first renderings of the whole entry, parted by semicolons, with nothing to say which sense each belongs to.',
    the_domains: 'The article says the domain by a word in the text comes from MACULA Hebrew, and the entries with their definitions from the open UBS edition.',
    what_it_does_not_state: 'Which version of the UBS dictionary it shows. That the line at the top stops after eight renderings. What = ► ◄ ≈ and > stand for. For those signs see the legend of M18, whose they are.' },
  read_from_the_entries: {
    the_same_as_ubs: 'All 8,913 entries hold the senses, definitions and renderings of UBS v0.9.2, in the same order and with nothing else, but for 10 that also show a note of UBS\'s own.',
    the_line_at_the_top: 'It lists each rendering once, whatever its capitals, and never more than eight. On 629 entries there are more, and they are left off.',
    the_links: 'Where UBS links an English word to an entry, the site prints the Hebrew word in its place, as «man, also known as גִּבְעֹון» for UBS\'s Gibeon.',
    pages_with_no_entry: '21 of the 8,934 addresses held say there is no entry.' },
  the_edition: { served: 'the pages as held on 12 July 2026', year: '2023, the year on its credit', the_ubs_version_it_matches: 'v0.9.2' },
  credit: { licence: 'CC BY-SA 4.0', words: credit, the_same_as: 'M18' } };
fs.mkdirSync('legends', { recursive: true }); const s = JSON.stringify(legend, null, 1) + String.fromCharCode(10); fs.writeFileSync('legends/' + legend.source_key + '.json', s); console.log(Buffer.byteLength(s), sha(s));
