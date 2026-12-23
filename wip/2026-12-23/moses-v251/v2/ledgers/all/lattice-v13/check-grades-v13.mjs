// check-grades-v13.mjs: 23 December 2026 AD. Corpus lane (Moses). Every grade of the lattice v13 against the page's own module, reader/tools/pointing-grade-v1.mjs (rule 21).
// usage: node check-grades-v13.mjs <the page's module> <reissue run folder> <run folder of this build> <out json>
import fs from 'node:fs'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url'; import path from 'node:path';
const [MOD, RUN, HERE, OUT] = process.argv.slice(2), page = await import(pathToFileURL(path.resolve(MOD)).href), D = RUN + '/route-store/shards/', store = new Map(), C = { rule: page.POINTING_GRADE_RULE_ID, lines: 0, grades: 0, wrong: 0 }, bad = [];
for (const f of fs.readdirSync(D)) for (const [k, q] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(D + f))))) store.set(k, q);
for (const l of zlib.gunzipSync(fs.readFileSync(HERE + '/grades-v13.jsonl.gz')).toString('utf8').split(String.fromCharCode(10))) { if (!l) continue; const o = JSON.parse(l), q = store.get(o.key); C.lines++;
  const g = q.map((r) => page.gradeRow(r[6] ? r : Object.assign([...r], { 6: [] }), o.surface)).join(''); C.grades += q.length; if (g !== o.grades) { C.wrong++; if (bad.length < 9) bad.push([o.key, o.surface, g, o.grades]); } }
console.log(C, bad); fs.writeFileSync(OUT, JSON.stringify(C, null, 1) + String.fromCharCode(10));
