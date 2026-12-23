// build-ubs-ids-v1.mjs — 23 December 2026 AD. Corpus lane (Moses). The meanings of UBS v0.9.2 and the same ones in v0.9.4, by RULE.md.
// usage: node build-ubs-ids-v1.mjs <UBSHebrewDic-v0.9.2-en.JSON> <UBSHebrewDic-v0.9.4-en.JSON> <out folder>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const [F2, F4, OUT] = process.argv.slice(2), sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const HOLAM = String.fromCharCode(0x5B9), VAV = String.fromCharCode(0x5D5), NL = String.fromCharCode(10);
const same = (s) => (s || '').replaceAll(HOLAM + VAV, VAV + HOLAM).split(/\s+/u).filter(Boolean).join(' ');
const STRONG = /^[HA]\d{4}[a-z]?$/u;
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^﻿/u, '')).map((e) => ({
  id: e.MainId, headword: e.Lemma, word: same(e.Lemma), strong: [...new Set(e.StrongCodes)].sort(),
  meanings: e.BaseForms.flatMap((b) => b.LEXMeanings.map((m) => {
    const s = m.LEXSenses.find((x) => x.LanguageCode === 'en'), d = [same(s.DefinitionShort), same(s.DefinitionLong)];
    return { id: m.LEXID, def: JSON.stringify(d), hasDef: Boolean(d[0] || d[1]), glosses: JSON.stringify((s.Glosses || []).map(same)), shown: s.Glosses || [], refs: new Set(m.LEXReferences || []) };
  })),
}));
const A = read(F2), Z = read(F4), C = {}, inc = (k) => { C[k] = (C[k] || 0) + 1; };
const ids4 = new Set(Z.flatMap((e) => e.meanings.map((m) => m.id)));
const byKey = new Map(), byWord = new Map();
for (const e of Z) {
  const k = e.word + '|' + e.strong;
  if (byKey.has(k)) throw new Error('two entries of v0.9.4 with one word and one set of numbers: ' + e.id);
  byKey.set(k, e); byWord.set(e.word, [...(byWord.get(e.word) || []), e]);
}
const shared = (x, y) => { let n = 0; for (const r of x.refs) if (y.refs.has(r)) n++; return n; };
const PASS = [
  ['definition and glosses', (x, y) => x.def === y.def && x.glosses === y.glosses],
  ['definition', (x, y) => x.hasDef && x.def === y.def],
  ['glosses', (x, y) => x.glosses === y.glosses && shared(x, y) > 0],
];
const lines = [], used = new Set(), taken = new Set();
for (const e of A) {
  let t = byKey.get(e.word + '|' + e.strong), how = 'word and numbers';
  if (!t && !e.strong.some((s) => STRONG.test(s))) { const w = byWord.get(e.word) || []; if (w.length === 1) { t = w[0]; how = 'word alone'; } }
  inc(t ? `entries joined by ${how}` : 'entries with none');
  if (t) { if (taken.has(t.id)) throw new Error('two entries ask for ' + t.id); taken.add(t.id); }
  const join = new Map(), open = new Set(e.meanings), left = new Set(t ? t.meanings : []), undecided = new Set();
  for (const [by, is] of PASS) {
    const asks = [];
    for (const x of open) {
      const l = [...left].filter((y) => is(x, y)).map((y) => ({ x, y, n: shared(x, y) })).sort((p, q) => q.n - p.n);
      if (!l.length) continue;
      if (l.length > 1) { inc('more than one the same in a pass'); if (l[0].n === l[1].n) { undecided.add(x); continue; } }
      asks.push(l[0]);
    }
    for (const a of asks) {
      const rivals = asks.filter((o) => o !== a && o.y === a.y);
      if (rivals.length) inc('asked for one that another asks for');
      if (rivals.some((o) => o.n > a.n)) continue;
      if (rivals.some((o) => o.n === a.n)) { undecided.add(a.x); continue; }
      join.set(a.x, { y: a.y, by, n: a.n }); open.delete(a.x); left.delete(a.y); undecided.delete(a.x);
    }
  }
  for (const x of e.meanings) {
    const o = { from: x.id, to: null, by: null, word: e.headword, strong: e.strong.filter((s) => STRONG.test(s)), glosses: x.shown }, j = join.get(x);
    if (j) {
      o.to = j.y.id; o.by = j.by; o.references = [x.refs.size, j.y.refs.size, j.n]; used.add(j.y.id);
      inc('joined by ' + j.by); if (o.to === o.from) inc('joined, same number'); if (!j.n) inc('joined, no reference shared'); if (x.refs.size === j.n && j.y.refs.size === j.n) inc('joined, all references the same');
    } else {
      inc('null'); if (undecided.has(x)) { o.undecided = true; inc('null, undecided'); }
      const c = [...left].map((y) => ({ y, n: shared(x, y) })).filter((q) => q.n).sort((p, q) => q.n - p.n)[0];
      if (c) { o.candidate = { id: c.y.id, glosses: c.y.shown, references: [x.refs.size, c.y.refs.size, c.n] }; inc('null, with a candidate'); if (c.n === x.refs.size && c.n === c.y.refs.size) inc('null, with a candidate that has the same references'); }
    }
    if (o.to !== o.from && ids4.has(o.from)) inc('the number stands in v0.9.4 on another meaning');
    lines.push(o);
  }
}
const fresh = Z.flatMap((e) => e.meanings.filter((m) => !used.has(m.id)).map((m) => ({ id: m.id, word: e.headword, strong: e.strong, glosses: m.shown, references: m.refs.size, entry: taken.has(e.id) ? 'in both versions' : 'new' })));
C['meanings of v0.9.2'] = lines.length; C['meanings of v0.9.4'] = ids4.size; C['meanings of v0.9.4 that no line names'] = fresh.length; C['of them in a new entry'] = fresh.filter((f) => f.entry === 'new').length;
fs.mkdirSync(OUT, { recursive: true });
const files = {}, put = (f, l) => { const b = Buffer.from(l.map((x) => JSON.stringify(x)).join(NL) + NL); fs.writeFileSync(path.join(OUT, f), b); files[f] = { lines: l.length, bytes: b.length, sha256: sha(b) }; };
put('ubs-ids-v0.9.2-to-v0.9.4-v1.jsonl', lines); put('ubs-meanings-only-in-v0.9.4-v1.jsonl', fresh);
fs.writeFileSync(path.join(OUT, 'ubs-ids-v1.json'), JSON.stringify({
  name: 'UBS meanings, v0.9.2 to v0.9.4', written: '23 December 2026 AD', lane: 'corpus lane (Moses)',
  licence: 'UBS Dictionary of Biblical Hebrew, © United Bible Societies, 2023. Adapted from the Semantic Dictionary of Biblical Hebrew © 2000-2023 United Bible Societies. CC BY-SA 4.0. The join is this lane\'s.',
  rule: sha(fs.readFileSync(path.join(path.dirname(process.argv[1]), 'RULE.md'))),
  sources: { [path.basename(F2)]: sha(fs.readFileSync(F2)), [path.basename(F4)]: sha(fs.readFileSync(F4)) },
  counts: Object.fromEntries(Object.entries(C).sort()), files,
}, null, 1) + NL);
console.log(C);
