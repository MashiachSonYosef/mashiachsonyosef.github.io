// step-places.mjs: 22 December 2026 AD. Corpus lane (Moses). For every reading of STEP's that the default picks hold: STEP's own word there, letter for letter, and its words as published.
// The picks name a place by our word numbering. The numbering names a line of the STEP file it was made from. That line's own address (Gen.1.1#01=L) is then looked up in the pinned STEP.
import fs from 'node:fs'; import path from 'node:path';
const BS = String.fromCharCode(92), rd = f => fs.readFileSync(f, 'utf8').trim().split('\n').map(l => JSON.parse(l));
export const letters = s => s.normalize('NFD').replace(/[^א-ת]/gu, ''), fold = s => s.replace(/\s+/gu, ' ').trim();
const files = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(path.join(d, e.name)) : [path.join(d, e.name)]).filter(f => /^TAHOT .*txt$/u.test(path.basename(f)));
const lines = f => fs.readFileSync(f, 'utf8').split('\n').map(l => l.replace(/\r$/u, ''));
export function readTahot(dir) { const m = new Map(); for (const f of files(dir)) for (const l of lines(f)) { const c = l.split('\t'); if (c[0].includes('#') && c[3] !== undefined && !m.has(c[0])) m.set(c[0], c); } return m; }
export const parts = w => w.split('/').map(p => p.split(BS)[0]);           // a word's own parts, without the marks STEP sets after a backslash
export function readPlaces({ picks, numbering, older, pin }) {
  const V1 = path.join(picks, 'default-picks-v1'), A = readTahot(pin), O = new Map(files(older).map(f => [path.basename(f).split(' - ')[0].trim(), lines(f).map(l => l.split('\t')[0])]));
  const table = [...rd(path.join(V1, 'rows-v1.jsonl')), ...['1.1', '1.2'].flatMap(v => rd(path.join(picks, `default-picks-v${v}`, `rows-added-v${v}.jsonl`)))];
  const over = new Map(); for (const v of ['1.1', '1.2']) for (const o of rd(path.join(picks, `default-picks-v${v}`, `step-mend-v${v}.jsonl`))) if (o.step) over.set(o.book + ' ' + o.p, o.step);
  const out = [], untied = [];
  for (const f of fs.readdirSync(V1).filter(f => f.endsWith('.jsonl') && f !== 'rows-v1.jsonl').sort()) {
    const b = f.slice(0, -6), num = new Map(rd(path.join(numbering, f)).filter(x => x.address).map(o => [o.address.replace(/\.(?=[^.]*$)/u, ':'), o]));
    for (const g of rd(path.join(V1, f))) for (const s of over.get(b + ' ' + g.p) || g.step || []) {
      if (s[1] !== 'r') continue;
      const o = num.get(g.p), tied = (o?.tahot?.tied || []).map(t => A.get(O.get(t.file)?.[t.line - 1])).filter(Boolean), c = tied.find(c => fold(c[3]) === fold(s[4]));
      if (!c) { untied.push([b, g.p, s, tied.map(c => c.slice(0, 5))]); continue; }
      out.push({ book: b, p: g.p, n: s[2], words: c[3], key: letters(parts(c[1]).join('')), word: parts(c[1]).join(''), tags: c[4], address: c[0], names: s[5].map(i => table[i]) });
    }
  }
  return { out, untied, tahot: A };
}
