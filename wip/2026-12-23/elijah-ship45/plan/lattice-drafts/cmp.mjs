// compare two projections of one book: word fields and sidecar records
import fs from 'node:fs'; import zlib from 'node:zlib';
const [a, b, book] = process.argv.slice(2), g = (p) => JSON.parse(zlib.gunzipSync(fs.readFileSync(p)));
const A = g(`${a}/${book}.bin`), B = g(`${b}/${book}.bin`), sa = g(`${a}/${book}.lattice.bin`), sb = g(`${b}/${book}.lattice.bin`);
const C = {}, inc = (k) => { C[k] = (C[k] || 0) + 1; }, ex = {};
const J = JSON.stringify;
A.sections.forEach((s, i) => s.words.forEach((w, j) => { const x = B.sections[i].words[j]; for (const f of new Set([...Object.keys(w), ...Object.keys(x)])) if (J(w[f]) !== J(x[f])) { inc(`word.${f} ${w[f] === undefined ? 'new' : x[f] === undefined ? 'gone' : 'other'}`); (ex[f] ||= []).push([s.label, w.h, w[f], w.hm && w.hm.m.slice(0, 20), x[f], x.hm && x.hm.m.slice(0, 20)]); } }));
for (const k of new Set([...Object.keys(sa.grades), ...Object.keys(sb.grades)])) { const x = sa.grades[k], y = sb.grades[k]; if (!x || !y) { inc(`surface ${x ? 'gone' : 'new'}`); continue; } inc('surfaces');
  for (const f of ['k', 'st', 'nl', 'e', 'n', 'v']) if (J(x[f]) !== J(y[f])) inc(`grades.${f} other`);
  for (const f of ['m', 'x', 'c', 'l', 'la', 's']) if (J(x.o[f]) !== J(y.o[f])) { inc(`grades.o.${f} ${!x.o[f] ? 'new' : !y.o[f] ? 'gone' : 'other'}`); (ex['o.' + f] ||= []).push([k, x.o[f] && x.o[f].slice(0, 2), y.o[f] && y.o[f].slice(0, 2)]); } }
C.stems_equal = J(sa.stems) === J(sb.stems); console.log(C); for (const k of Object.keys(ex)) console.log(k, J(ex[k].slice(0, 6)));
