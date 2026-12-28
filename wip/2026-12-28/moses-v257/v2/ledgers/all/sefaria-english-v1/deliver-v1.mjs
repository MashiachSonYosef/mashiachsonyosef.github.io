// deliver-v1.mjs: 28 December 2026 AD. Corpus lane (Moses). Each book that passes goes to the store in the letter's order, never over anything, and the one running letter is written again after each.
// usage: node deliver-v1.mjs <build> <rclone.conf>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { execFileSync } from 'node:child_process';
const [B, CONF] = process.argv.slice(2), STORE = 'r2:mishkan/v2/sources/received/sefaria-english', LETTER = 'r2:mishkan/v2/letters/moses-sefaria-english-v1/DELIVERED.md';
const R = (...a) => execFileSync('rclone', ['--config', CONF, '--s3-no-check-bucket', ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const L = f => fs.readFileSync(path.join(B, f), 'utf8').trim().split('\n').map(l => JSON.parse(l)), V = L('versions-v1.jsonl'), T = JSON.parse(fs.readFileSync(path.join(B, 'totals-v1.json'), 'utf8'));
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'), n = x => x.toLocaleString('en-US');
const pass = V.filter(v => v.passes), byZone = {}; for (const v of pass) (byZone[v.zone] ??= []).push(v);
const first = ['pirkei-avot'], mishnah = Object.keys(byZone).filter(z => /^Mishnah /.test(byZone[z][0].sefaria_title)).sort((a, b) => byZone[a][0].parts - byZone[b][0].parts || (a < b ? -1 : 1));
const named = ['mesillat-yesharim', 'kuzari', 'perek-shirah'], done = new Set([...first, ...mishnah, ...named]);
const rest = Object.keys(byZone).filter(z => !done.has(z)).sort((a, b) => byZone[a][0].parts - byZone[b][0].parts || (a < b ? -1 : 1)), order = [...first, ...mishnah, ...named, ...rest];
if (R('lsf', STORE + '/').trim()) { console.error('stop: the store path is not empty'); process.exit(2); }
const log = [], letter = () => {
  const head = `# STEP's peers in English: the books delivered

The running letter of the corpus lane (Moses), written again after each book. Each book below is on the store at \`v2/sources/received/sefaria-english/<name>/\`, one \`.jsonl\` of rows and one \`.about.json\` with the licence, link and credit for each version. Take each as it appears.

**The count** is at \`v2/sources/received/sefaria-english/count-v1/\`: \`works-v1.jsonl\` (a row for each of our ${n(T.entries)} works: the ${n(T.shelf)} zones of the shelf and ${n(T.works_of_the_bridge_off_the_shelf)} works of the bridge that no zone names), \`versions-v1.jsonl\` (a row for each of the ${n(T.english_versions)} English versions, with why it is kept out) and \`totals-v1.json\`.

- **${n(T.versions_passing)} versions of ${n(T.works_with_a_passing_english)} works pass:** whole, with a licence that lets a free site serve them unchanged, and not said by the dump to be made by a machine.
- **Kept out, each version with all its reasons:** not whole ${n(T.kept_out_by_reason.not_whole ?? 0)}, no licence stated ${n(T.kept_out_by_reason.no_licence_stated ?? 0)}, made by a machine ${n(T.kept_out_by_reason.made_by_a_machine ?? 0)}, licence not open ${n(T.kept_out_by_reason.licence_not_open ?? 0)}.
- **Perek Shirah has no version that passes.** Its fullest, by Aharon N. Varady and Rabbi Natan Slifkin, has English for 97 of its 100 parts.
- **A row:** \`node\` and \`n\` are the part's address as the dump stores it, then \`he_sha256\`, \`en\` byte for byte, and \`en_sha256\`. A part with no Hebrew or no English has that sha256 empty.

| # | name | title | version | licence | parts | rows file | sha256 |
|---|---|---|---|---|---|---|---|
`;
  return head + log.map((r, i) => `| ${i + 1} | ${r.zone} | ${r.title} | ${r.version.replaceAll('|', '/')} | ${r.licence} | ${n(r.parts)} | ${r.file} | ${r.sha256} |`).join('\n') + `\n\n${log.length} of ${pass.length} versions delivered, ${new Set(log.map(r => r.zone)).size} of ${order.filter(z => byZone[z]).length} books.${log.length === pass.length ? ' All delivered.' : ''}\n`;
};
const LET = path.join(B, 'DELIVERED.md');
R('copy', '--immutable', path.join(B, 'count'), STORE + '/count-v1'); fs.writeFileSync(LET, letter()); R('copyto', LET, LETTER);
for (const z of order) {
  if (!byZone[z]) continue;
  R('copy', '--immutable', path.join(B, 'rows', z), `${STORE}/${z}`);
  for (const v of byZone[z]) log.push({ zone: z, title: v.sefaria_title, version: v.version, licence: v.licence, parts: v.parts, file: v.file, sha256: sha(path.join(B, 'rows', v.file)) });
  fs.writeFileSync(LET, letter()); R('copyto', LET, LETTER); console.log(new Date().toISOString(), log.length, z);
}
fs.writeFileSync(path.join(B, 'delivered-v1.jsonl'), log.map(r => JSON.stringify(r) + '\n').join('')); console.log('done', log.length);
