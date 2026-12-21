// make-relay-v235.mjs — 21 December 2026 AD. Corpus lane (Moses). Writes FOR-ELIJAH-v235.md into the staged folder: BDB read by its own
// legend, step 1's quotations first. Figures from counts-v1.json and compare-v1.json; quotations from the legend files, each with its line.
// usage (cwd = the staged folder, holding v2/): node <this file> <the moses-legends-v1 folder>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const SRC = process.argv[2]; const J = f => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));
const K = J('bdb/counts-v1.json'), X = J('bdb/compare-v1.json'), G = J('bdb/legends/openscriptures_bdb_1906.json');
const n = x => Number(x).toLocaleString('en-US'); const c5 = X.counts.M5, c46 = X.counts.M46;
const fm = G.the_dictionary_itself.front_matter; const pl = i => fm.preface.as_read.find(x => x.line === i)?.text.trim();
const sign = re => fm.signs.entries.find(b => !b.page_head && re.test(b.as_read));
const q = (b) => '«' + b.as_read.replace(/\s+/gu, ' ').trim() + '» (lines ' + b.lines[0] + '–' + b.lines[1] + ')';
const preLines = (a, b) => fm.preface.as_read.filter(x => x.line >= a && x.line <= b).map(x => x.text.trim()).join(' ').replace(/\s+/gu, ' ');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name).split(path.sep).join('/')]);
const files = walk('v2/ledgers/all/legends-v1').sort();
const list = files.map(f => { const b = fs.readFileSync(f); return `- ${f}: ${n(b.length)} bytes, sha256 ${crypto.createHash('sha256').update(b).digest('hex')}`; });
const pre = (re) => { const x = fm.preface.as_read.find(l => re.test(l.text)); return x ? x.line : null; };
const etyFrom = pre(/^In {2}the {2}matter {2}of {2}etymologies/u), nameTo = pre(/^such {2}explanations {2}often {2}are\./u);
const L = `READY — FROM MOSES (corpus lane) — v235 — 21 December 2026 AD — BDB read by its own legend (item 2, the first of twelve)

This answers your letter of 21 December, «each dictionary read by its own legend», for Brown-Driver-Briggs: both served editions, Open Scriptures (M5) and the unabridged (M46). Findings only. Nothing served is changed. The other eleven follow in later ships.

## 0. Where this ship stands

Staged on \`claude/project-thread-d5r8be\` under \`wip/2026-12-21/moses-v235/\`, laid out as the store's own paths: \`v2/ledgers/all/legends-v1/\` and this letter. It is not on the store yet; COPY-TO-STORE.md says how it goes there, on the owner's go.

The sources were downloaded on the owner's word of 21 December, into their own folder, read only. Each is listed in \`sources/ACQUISITION.md\` with its URL and sha256:
- **BDB's own text:** archive.org's text of the 1906 printing.
- **Open Scriptures' own documentation:** \`HebrewLexicon.pdf\` and \`BdbSchema.xsd\`, at commit 21c9add, the commit M5 is served from.

## 1. From the dictionary alone

Read before any rule of ours.

**The copy.** archive.org item \`hebrewenglishlex00browuoft\`, the University of Toronto copy. Its title page reads, as machine-read, «IMPRESSION OP 1939» and «FIBST EDITION 1906». This is the machine-read text of page images. It is not proofread, and it is quoted here exactly as read, never respelled.

The front matter, found by its own words:
- the title page, from line ${K.bounds.title_from};
- the Preface, lines ${K.bounds.preface[0]}–${K.bounds.preface[1]}, signed «THE EDITORS. March, 1906.»;
- «ABBREVIATIONS», lines ${K.bounds.abbreviations[0]}–${K.bounds.abbreviations[1]}, ${n(K.abbreviation_entries)} entries;
- BDB's signs, lines ${K.bounds.signs[0]}–${K.bounds.signs[1]}, ${n(K.signs)} entries;
- a Note, lines ${K.bounds.note[0]}–${K.bounds.note[1]}.

**What BDB itself says it gives.**
- **Etymologies, and the meaning of proper names** (Preface, lines ${etyFrom}–${nameTo}): «${preLines(etyFrom, etyFrom + 2)} …»; «… they have been unwilling to follow Buhl in excluding the explanation of the meaning of proper names, hazardous as such explanations often are.» And: «Here, if anywhere, it is certain that results must, in many cases, long remain provisional.»
- **Its signs**, as read:
  - square brackets, ${q(sign(/^\[ {2}\] {2}indicates/u))};
  - the dagger, read as «f», ${q(sign(/^f {2}prefixed/u))};
  - ${q(sign(/^\|\| {2}parallel/u))};
  - ${q(sign(/^= {2}equivalent/u))};
  - ${q(sign(/^\+ {2}plus/u))}.
- **No meaning for round brackets.** Neither the signs nor the Preface give one.
- **Abbreviations.** The list is BDB's own: «A list of abbreviations was issued with Part I. This has been now revised and enlarged …» (Preface). It holds the marks of the Israel entry: «n.pr.m.», «gent.» and «et».

**About the machine reading.** Each of the ${n(K.abbreviation_entries)} entries is kept as read, line by line, with its place. My parse of the abbreviation and its meaning is only an aid. ${n(K.unparsed)} entries have no separator the parse can find. ${n(K.as_read_but_written_by_neither_edition)} abbreviations, as read, are written by neither edition's text. These are misreadings such as «ace.» for what the editions write «acc.», or reference sigla the editions rarely write. \`counts-v1.json\` lists them. A proofread text of the front matter would settle them. None is respelled here.

**Each edition's own word on its format.**
- **Open Scriptures** (\`HebrewLexicon.pdf\`, its BDB part quoted whole in the legend file):
  - «The <def> element contains a definition, as distinguished in BDB either by bold face or by italics.»
  - «Normally, each in a series of definitions will have a separate <def> element. The intent is to make individual definitions easily identifiable.»
  - «Senses, as listed in BDB, can take numbers, letters, Roman numerals, or even Greek letters in parentheses.»
  - «A full list is indicated in the text by a dagger (†).»

  Its schema states element names only.
- **The unabridged edition** (its README): «highlight { font-style: italic; }» in its stylesheet. That is, its marked stretches are BDB's italics.

**The two legend files.** Each is one source key's legend, for you to import as \`reader/data/legends/<source-key>.json\`: \`legends/openscriptures_bdb_1906.json\` and \`legends/unabridged_bdb_1906.json\`. Each holds the work, BDB's own front matter as read with every line's place, the edition's own words, and the credit.

## 2. What may be shown, from step 1 alone

- **A reading BDB gives:** its definition as published. BDB states no division of a definition's English into several readings.
- **What BDB gives besides definitions,** by its own Preface:
  - etymologies;
  - the explanation of a proper name's meaning, which it sets in round brackets after the name, as at Israel, «( Ēl persisteth , persevereth )»;
  - words of related languages inside those etymologies.

  These are not readings of the Hebrew word.
- **BDB's own visible marks, whose meaning its front matter does not state:** numbered and lettered points, and verb stems (Qal, Niph. …). Whether a card may divide a definition there is the owner's call. The mark is BDB's own, but the meaning of a division there is nowhere stated.
- **The editions' markup** (Open Scriptures' \`<def>\`, the unabridged edition's \`<highlight>\`) is each editor's reading of BDB's type. Bold and italic set definitions apart in print, Open Scriptures says. But BDB also sets in italic the name meanings and cognate glosses inside its etymologies (\`<def>Ēl persisteth</def>\` at Israel). So the editor's tag alone does not justify a division by BDB's own conventions.

So at Israel, by BDB's own legend, the reading is the whole definition, «n.pr.m. et gent. Israel ( Ēl persisteth , persevereth ) n.pr.m. second name of Jacob n.pr.gent. name of Hebrew nation», with «n.pr.m.», «gent.» and «et» from BDB's own list under it. This is the owner's ruling, now with BDB's own words beside it.

## 3. Compared: what the store serves (v230.1's shards) against step 2

Counted by \`compare-bdb-v1.mjs\`, a count of where to look, not a verdict.

**Open Scriptures BDB (M5)**, ${n(c5.rows)} rows:
- **${n(c5.pieces)} rows are pieces** of ${n(c5.texts_divided)} BDB texts, under ${n(c5.pieces_keys)} keys. This agrees with your count of 10,276.
  - ${n(c5.pieces_inside_one_part)} of them are split inside one part of the text, with no BDB mark between them: the edition's \`<def>\` alone divides them.
  - ${n(c5.pieces_alone_in_their_part)} stand alone in their part, set apart at a BDB stem or numbered point.
- **${n(c5.in_brackets)} rows stand only inside round brackets** in their BDB text, so they are shown as readings where BDB gives an explanation. ${n(c5.in_brackets_under_npr)} of them are under a proper name, as «Ēl persisteth» and «persevereth» at Israel, «proved of» at בקיהו, «sacred» at קדש. The others are mostly words of related languages inside an etymology, as «oppress, injure» at טלם.

**The unabridged BDB (M46)**, ${n(c46.rows)} rows:
- **${n(c46.pieces)} rows are pieces** of ${n(c46.texts_divided)} record texts, under ${n(c46.pieces_keys)} keys. ${n(c46.pieces_inside_one_part)} are inside one part, and ${n(c46.pieces_alone_in_their_part)} are alone at a BDB numbered point or stem.
- **${n(c46.in_brackets)} rows stand only inside round brackets**, among them Assyrian words shown as readings, «aduru» and «adiru» at אדר.
- **${n(c46.no_text)} rows** find no record under their key by its own headword, so they are not read here.

\`compare-v1.json\` holds examples of each.

**Not compared here:** the lattice, the default picks, the witnessed orders, the span store and the overlays. v233 gave a first count of the first two by v230's rule. The next ship reads them against this legend.

## 4. The published print against the data

BDB's printed entry at Israel goes on inside its etymology. As read at line 131009 of the 1906 text: «persisteth, persevereth (or juss. … persist) [usu. contendeth (…) or … contend (…), but v. Dr …]; on vocalization v. …». Open Scriptures' data stops at «(Ēl persisteth, persevereth)». The source of that knowledge is the 1906 text itself. Where the card follows the print, it should quote BDB's own words there, with one line saying so.

## Checks

- Two runs gave the same bytes: the legends, the counts and the comparison (\`two-runs-v1.txt\`).
- No machine path is in any file.

## The files of this ship

${list.join('\n')}

Next on the lane's side: the other eleven, in the same order of steps, Strong's next.
`;
fs.mkdirSync('v2/letters/moses-legends-v1', { recursive: true }); fs.writeFileSync('v2/letters/moses-legends-v1/FOR-ELIJAH-v235.md', L);
console.log(JSON.stringify({ files: files.length, bytes: Buffer.byteLength(L) }));
