// build-rows-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). Rule 11 to 17: which abbreviations stand in each BDB row, and where.
// node build-rows-v1.mjs <the list's own folder> <store with shards/> <the edition's csv> <row entries v1.4> <out>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { readStore, readLedger, id, sha16, must } from '../../moses-week-2026-12-20/v236/read-v236.mjs'; import { readBodies, align } from './read-m46-marks-v1.mjs';
const [LIST, STORE, CSV, LED, OUT] = process.argv.slice(2); const json = f => JSON.parse(fs.readFileSync(f, 'utf8')); const here = f => json(new URL(f, import.meta.url));
const T = here('./tables-v1.json'), R = here('./treatment-v1.1.json'); const L = json(path.join(LIST, 'bdb-abbreviations-v1.json')).lines; const KEYS = json(path.join(LIST, 'keys-of-the-unabridged-edition-v1.json')).keys;
const kindOf = n => L[n - 1].kind; const SIGNS = T.signs_of_the_edition;
// ---- the forms: base -> its lines, base -> its raised forms
const LINES = new Map(), RAISED = new Map(); const push = (m, k, v) => { const a = m.get(k) || m.set(k, []).get(k); if (!a.some(x => String(x) === String(v))) a.push(v); };
for (const o of L) if (o.kind !== 'sign') for (const [b, r] of o.forms_read || o.forms) { if (!b) continue; push(LINES, b, [o.n, r === null]); if (r !== null) push(RAISED, b, [r, o.n]); }
for (const [b, n] of Object.entries(R.aliases)) push(LINES, b, [n, true]);
const bareLine = b => { const a = LINES.get(b); return (a.find(x => x[1]) || a[0])[0]; };
const fold = t => t.normalize('NFD').toLowerCase().replace(/[^\p{L}\p{Nd}§]/gu, '');
const isLetter = c => c !== undefined && /[\p{L}\p{M}]/u.test(c), isDigit = c => c !== undefined && /\p{Nd}/u.test(c);
const at = (t, i) => i < t.length && i >= 0 ? String.fromCodePoint(t.codePointAt(i)) : undefined;
const before = (t, i) => { if (i <= 0) return undefined; const c = t.charCodeAt(i - 1); return c >= 0xdc00 && c < 0xe000 ? t.slice(i - 2, i) : t[i - 1]; };
// ---- rule 13: the longest raised form of one of these bases that opens the stretch from i to end
function raised(t, i, end, bases, sameCase) { let best = null;
  for (const b of bases) for (const [r, n] of RAISED.get(b) || []) { const want = fold(r); let got = '', j = i, first = null;
    while (j < end && got.length < want.length) { const c = at(t, j), f = fold(c); if (f && first === null) first = c; got += f; if (!want.startsWith(got)) break; j += c.length; }
    if (!want || got !== want) continue; if (r.endsWith('.') && j < end && t[j] === '.') j++;
    const next = j < end ? at(t, j) : undefined;
    if (want !== '§') { if (isDigit(want.at(-1)) && isDigit(next)) continue; if (!/^\d+$/u.test(want) && isLetter(next) && !(r.endsWith('.') && want.length >= 3)) continue; }
    if (sameCase && first !== at(r, 0)) continue; if (!best || want.length > best.w) best = { w: want.length, n, j }; }
  return best; }
// ---- the forms as they are looked for in the open text
const ESC = /[.*+?^$()|[\]\\{}]/gu; const FIRST = new Map(); const NAMES = new Set([...LINES].filter(([, a]) => a.some(x => kindOf(x[0]) === 'name')).map(x => x[0]));
for (const e of ['M5', 'M46']) for (const b of Object.keys(R[e].forms)) must(LINES.has(b), 'a form of the treatment is not in the list', b);
for (const b of LINES.keys()) { let s = ''; for (let i = 0; i < b.length; i++) { const c = b[i]; s += c === ' ' ? ' ?' : c.replace(ESC, x => '\\' + x); if (/\d/u.test(c) && /\p{L}/u.test(b[i + 1] || '')) s += ' ?'; if (c === '.' && /\p{L}/u.test(b[i + 1] || '')) s += ' ?'; }
  push(FIRST, at(b, 0), [b, new RegExp(s, 'uy')]); }
for (const a of FIRST.values()) a.sort((x, y) => y[0].length - x[0].length || (x[0] < y[0] ? -1 : 1));
const BESIDE = /[\p{L}\p{M}`‰‡ʾʿ’']/u;
const wordBefore = (t, i, a) => { let j = i; while (j > a && isLetter(before(t, j))) j -= before(t, j).length; return t.slice(j, i); }, wordAfter = (t, i, e) => { let j = i; while (j < e && isLetter(at(t, j))) j += at(t, j).length; return t.slice(i, j); };
const DIGIT_BEFORE = new Set(['f', 'ff', 't.', 'f.']);
function scan(t, a, e, out, road) { let i = a;
  while (i < e) { const c = at(t, i), list = FIRST.get(c), p = i > a ? before(t, i) : undefined;
    if (!list || (p !== undefined && BESIDE.test(p)) || (p === '-' && !NAMES.has(wordBefore(t, i - 1, a)))) { i += c.length; continue; }
    let hit = null; for (const [b, rx] of list) { if (isDigit(p) && !DIGIT_BEFORE.has(b)) continue; rx.lastIndex = i; const m = rx.exec(t); if (!m || i + m[0].length > e) continue; const z = i + m[0].length, q = z < e ? at(t, z) : undefined;
      if (q !== undefined) { if (/\p{M}/u.test(q)) continue; if (!b.endsWith('.') && (isLetter(q) || /[`‰‡ʾʿ]/u.test(q) || /^[’'](?!s(?!\p{L}))\p{L}/u.test(t.slice(z, e)))) continue; if (q === '-' && z + 1 < e && isLetter(at(t, z + 1)) && !NAMES.has(wordAfter(t, z + 1, e))) continue; }
      hit = { a: i, z, b, road }; break; }
    if (!hit) { const m = /^[JEPDHR]{2,3}(?![\p{L}\p{M}])/u.exec(t.slice(i, Math.min(e, i + 6))); if (m && !isDigit(p)) hit = { a: i, z: i + m[0].length, b: m[0], letters: true, road }; }
    if (hit) { out.push(hit); i = hit.z; } else i += c.length; } }
// ---- the conditions
const STEM = /(?:Qal|Niph[`'’]?(?:al)?|Pi[`'’]?(?:el)?|Pu[`'’]?(?:al)?|Hiph[`'’]?(?:il)?|Hoph[`'’]?(?:al)?|Hithp?[`'’]?(?:a[`'’]?el)?|Po[`'’]?(?:lel|lal|el|al)?|Pt|act|pass|[Pp]articiple|reflexive|reflex|refl)\.?,? (?:and |or |& )?$/u;
const ORDINAL = /(?:^|[ (])(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|half|one|two|three|a|in|A)[ -]$/u;
const ONLY = /^(?:(?:both|all|chiefly|only|and|so|or)(?!\p{L})|[ &,;+?]|[JEPDHR](?!\p{Ll}))+$/u, OPENS = /^(?:(?:both|all|chiefly|only|so) )?[JEPDHR]+(?: [JEPDHR]+)*[;,]/u, OPENING = /^(?:(?:both|all|chiefly|only|so) )?[JEPDHR ]*$/u;
const bracket = (t, i) => { let d = 0, a = -1; for (let j = i - 1; j >= 0; j--) { if (t[j] === ')' || t[j] === ']') d++; else if (t[j] === '(' || t[j] === '[') { if (d) d--; else { a = j + 1; break; } } } if (a < 0) return null; d = 0;
  for (let j = i; j < t.length; j++) { if (t[j] === '(' || t[j] === '[') d++; else if (t[j] === ')' || t[j] === ']') { if (d) d--; else return { a, s: t.slice(a, j) }; } } return { a, s: t.slice(a) }; };
const TO_A_VERSE = new RegExp('^ ?(?:(?:' + Object.keys(T.books_of_the_edition).join('|') + ') ?)?[0-9]', 'u');
const GAP = /^(?: |, | & |-|; )?$/u;
const store = readStore(STORE), led = readLedger(LED), bodies = readBodies(CSV); const out = [], over = [], DISPLAY = new Map(); const N = { rows: {}, with_a_piece: {}, pieces: {}, doubts: {} }; const inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };

function read(k, r) { const M = r[3], t = r[1], X = R[M]; const P = [], Q = []; let marks = [], sups = [];
  if (M === 'M46') { const l = led.get(id(k, r[0], M, sha16(t))); const w = align(t, (l?.[0] || []).filter(e => /^BDB/u.test(e)), bodies); must(w, 'a row does not meet its entry', [k, r[0]]);
    marks = w.marks.map(({ key, a, b }) => { b = Math.min(b, t.length); while (a < b && t[a] === ' ') a++; while (b > a && t[b - 1] === ' ') b--; return { key, a, b }; }).filter(m => m.b > m.a).sort((x, y) => x.a - y.a || y.b - x.b);
    sups = w.sups.map(s => ({ a: s.a, b: Math.min(s.b, t.length) })).filter(s => s.b > s.a); }
  const holding = i => sups.find(s => s.a <= i && i < s.b);
  const taken = []; const free = i => !taken.some(([a, z]) => a <= i && i < z);
  const signTail = (sign, i) => { for (const [q, n] of T.raised_of_the_signs[sign] || []) { const g = t.slice(i).match(/^:? ?/u)[0].length; if ((q.length > 1 || !g) && t.startsWith(q, i + g) && !isLetter(at(t, i + g + q.length))) return [n, i + g + q.length]; } return null; };
  // rule 12 and 13: the marks
  for (const m of marks) { const s = holding(m.a) ? null : sups.find(s => s.a > m.a && s.a <= m.b); let z = s && s.a < m.b ? s.a : m.b; while (z > m.a && t[z - 1] === ' ') z--; const shown = t.slice(m.a, z); const key = KEYS[m.key]; must(key !== undefined, 'a key not known', m.key);
    const sign = Object.keys(SIGNS).find(x => shown.startsWith(x)); let line, bases = [], end = z, special = false;
    if (sign) { line = SIGNS[sign][1]; const q = signTail(sign, m.a + sign.length); if (q) { [line, end] = q; special = true; } }
    else { const f = [shown, shown.replace(/\.$/u, ''), shown + '.', shown.replace(/[’']s$/u, '')].find(x => LINES.has(x)); const have = f ? LINES.get(f).map(x => x[0]) : [];
      const under = T.displayed_under_key.find(x => x[0] === shown && x[1] === m.key), hand = under ? under[2] : T.displayed[shown];
      line = hand ?? (Array.isArray(key.line) || !f || have.includes(key.line) ? key.line : bareLine(f));
      bases = [...new Set([f, m.key, ...(hand ? [...LINES].filter(([, a]) => a.some(x => x[0] === hand)).map(x => x[0]) : [])])].filter(x => RAISED.has(x));
      const q = s ? raised(t, s.a, s.b, bases, false) : null; if (q) { line = q.n; end = q.j; special = true; } }
    taken.push([m.a, Math.max(z, end)]); const D = DISPLAY.get(m.key + ' | ' + shown) || DISPLAY.set(m.key + ' | ' + shown, { n: 0, key: key.line, line: null, special: 0 }).get(m.key + ' | ' + shown); D.n++; if (special) D.special++; else D.line = line;
    if (Array.isArray(line)) Q.push([t.slice(m.a, end), m.a, end - m.a, line]); else if (line !== null) P.push([line, t.slice(m.a, end), m.a, end - m.a, 'mark']); }
  // rule 14: the edition's signs that stand unmarked; then everything else, cut at every edge
  if (M === 'M46') for (const x of Object.keys(SIGNS)) for (let i = t.indexOf(x); i > -1; i = t.indexOf(x, i + 1)) { if (!free(i)) continue; const [line, end] = signTail(x, i + x.length) || [SIGNS[x][1], i + x.length]; taken.push([i, end]); if (line !== null) P.push([line, t.slice(i, end), i, end - i, holding(i) ? 'raised' : 'read']); }
  const C = []; const E = [...new Set([0, t.length, ...sups.flatMap(s => [s.a, s.b]), ...taken.flat()])].sort((x, y) => x - y);
  for (let i = 0; i + 1 < E.length; i++) if (free(E[i])) scan(t, E[i], E[i + 1], C, holding(E[i]) ? 'raised' : 'read');
  const names = P.map(p => ({ a: p[2], z: p[2] + p[3], kind: kindOf(p[0]) }));
  const reach = z => sups.find(s => s.a <= z && z <= s.b)?.b ?? z;
  const beside = (c, all) => all.some(o => { const [x, y] = o.a >= c.z ? [c, o] : o.z <= c.a ? [o, c] : []; return x && (GAP.test(t.slice(x.z, y.a)) || (reach(x.z) <= y.a && GAP.test(t.slice(reach(x.z), y.a)))); });
  const accept = (c, line) => { c.done = true; let end = c.z; const s = M === 'M46' && c.road === 'read' ? sups.find(s => s.a === c.z) : null;
    let q = s ? raised(t, s.a, s.b, [c.b], false) : M === 'M5' && at(t, c.z) === ' ' ? raised(t, c.z + 1, t.length, [c.b], true) : null;
    if (M === 'M5' && at(t, c.z) === ' ') { const w = wordAfter(t, c.z + 1, t.length), own = R.raised_that_are_names[w], special = own && (RAISED.get(c.b) || []).find(([x]) => fold(x) === fold(w));
      if (special && (!q || q.j <= c.z + 1 + w.length)) { q = null; drop(c.z + 1, c.z + 1 + w.length); Q.push([w, c.z + 1, w.length, [own, special[1]]]); } }
    if (q) { end = q.j; line = q.n; drop(c.z, end); }
    P.push([line, t.slice(c.a, end), c.a, end - c.a, c.road]); names.push({ a: c.a, z: end, kind: kindOf(line) }); };
  // what stands inside a raised form that was read with its base is not read a second time
  const drop = (a, z) => { for (const o of C) if (o.a >= a && o.a < z) o.done = true; for (const A of [P, Q]) for (let i = A.length - 1; i >= 0; i--) { const s = A === P ? A[i][2] : A[i][1]; if (s >= a && s < z) A.splice(i, 1); } for (let i = names.length - 1; i >= 0; i--) if (names[i].a >= a && names[i].a < z) names.splice(i, 1); };
  const doubt = (c, lines) => { c.done = true; Q.push([t.slice(c.a, c.z), c.a, c.z - c.a, lines]); };
  const judge = c => { const left = t.slice(Math.max(0, c.a - 40), c.a), right = t.slice(c.z, c.z + 12); let w = c.letters ? 'sigla' : (c.road === 'raised' ? X.raised_road.forms[c.b] : undefined) ?? X.forms[c.b] ?? (kindOf(bareLine(c.b)) === 'book' ? X.book : 'yes');
    if (w.but) w = w.but.find(x => (!x.left || new RegExp(x.left, 'u').test(left)) && (!x.right || new RegExp(x.right, 'u').test(right)))?.then ?? w.else;
    const own = T.doubts_at.find(x => x[0] === c.b && x[1].includes(k)); const lines = own && own[2].length > 1 ? own[2] : Array.isArray(w) ? w : null; if (lines) return lines.length > 1 ? doubt(c, lines) : accept(c, lines[0]);
    const line = c.letters ? null : bareLine(c.b), when = ok => { if (ok) accept(c, line); else c.done = true; };
    switch (w) {
      case 'yes': return when(true);
      case 'no': return when(false);
      case 'digit_after': return when(/^ ?\d/u.test(right));
      case 'digit_before': return when(/\d ?$/u.test(left) && !(c.b === 'f' && left.endsWith(' ') && /^ [a-z](?![\p{L}.])/u.test(right)));
      case 'range_after': return when(/^ ?\d+:\d/u.test(right));
      case 'stem_before': return when(STEM.test(left));
      case 'septuagint_before': return when(/(?:𝔊|ᵐ5)(?: ?[AB])? ?$/u.test(left));
      case 'not_ordinal_before': return when(!ORDINAL.test(left));
      case 'not_note': return when(!/[\d§] ?$/u.test(left));
      case 'not_locus': return when(!/1\. ?$/u.test(left));
      case 'verse_or_see': return TO_A_VERSE.test(right) ? doubt(c, [813, 814]) : accept(c, 814);
      case 'gender_or_following': return accept(c, /\d ?$/u.test(left) ? 259 : 258);
      case 'with_point': return when(right[0] === '.');
      case 'not_deuteronomy': return /^ ?\d+:\d/u.test(right) ? doubt(c, [169, 212]) : accept(c, line);
      case 'near': if (beside(c, names.filter(x => x.kind === 'name'))) accept(c, line); return;
      case 'book': if (/^ ?\d/u.test(right) || beside(c, names.filter(x => x.kind === 'book'))) accept(c, line); return;
      case 'sigla': { const b = bracket(t, c.a); const inside = b && (ONLY.test(b.s) || (OPENS.test(b.s) && OPENING.test(t.slice(b.a, c.a)))); const letter = o => (o.letters || 'JEPDHR'.includes(o.b)) && t[o.z] !== '.';
        if (t[c.z] === '.' || !(inside || C.some(o => o !== c && letter(o) && beside(c, [o])) || /(?:^|[ (])in $/u.test(left))) return when(false);
        if (!c.letters) return accept(c, line); c.done = true; [...c.b].forEach((x, i) => P.push([bareLine(x), x, c.a + i, 1, c.road])); return; }
      default: must(false, 'a condition not known', w); } };
  // HP and the like, in brackets that hold nothing but the letters of the sources, are read letter by letter
  for (const c of C) if (/^[JEPDHR]{2,3}$/u.test(c.b)) { const b = bracket(t, c.a); if (b && ONLY.test(b.s)) c.letters = true; }
  for (let was = -1, now = C.length; now !== was;) { was = now; for (const c of C) if (!c.done) judge(c); now = C.filter(c => !c.done).length; }
  P.sort((x, y) => x[2] - y[2] || y[3] - x[3]); Q.sort((x, y) => x[1] - y[1]);
  for (const p of P) must(t.slice(p[2], p[2] + p[3]) === p[1], 'a piece is not at its place', p);
  const all = [...P.map(p => [p[2], p[3], p[1]]), ...Q.map(p => [p[1], p[2], p[0]])].sort((x, y) => x[0] - y[0]); for (let i = 1; i < all.length; i++) if (all[i][0] < all[i - 1][0] + all[i - 1][1]) over.push([k, r[0], all[i - 1], all[i]]);
  return [P, Q]; }

for (const [k, { rows }] of [...store.keys].sort((x, y) => x[0] < y[0] ? -1 : 1)) for (const r of rows) { const M = r[3]; if (M !== 'M46' && M !== 'M5') continue;
  const [P, Q] = read(k, r); inc(N.rows, M); for (const p of P) inc(N.pieces, M + ' ' + p[4]); inc(N.doubts, M, Q.length); if (P.length) inc(N.with_a_piece, M); out.push(JSON.stringify([k, r[0], M, sha16(r[1]), P, Q])); }
if (process.env.LOOK) fs.writeFileSync(process.env.LOOK, JSON.stringify({ display: [...DISPLAY], over }));
must(process.env.LOOK || !over.length, 'pieces lie over one another', over.slice(0, 4));
fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, 'bdb-abbreviations-in-the-rows-v1.jsonl.gz'), zlib.gzipSync(out.join('\n') + '\n', { level: 9 }));
fs.writeFileSync(path.join(OUT, 'counts-v1.json'), JSON.stringify({ store: store.version, ...N }, null, 1) + '\n'); console.log(JSON.stringify({ store: store.version, ...N, over: over.length }));
