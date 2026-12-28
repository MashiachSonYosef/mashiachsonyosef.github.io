// check-v1.mjs: 28 December 2026 AD. Corpus lane (Moses). The second road: the dump read again by its own BSON reader, every count and row of the build made again from RULE.md and held against it.
// usage: node check-v1.mjs <serve-gate-receipt> <works in the bridge> <N ledger> <texts.bson> <build>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const [GATE, WORKS, NL, TEXTS, B] = process.argv.slice(2); let wrong = 0, checks = 0;
const ck = (ok, ...a) => { checks++; if (!ok) { wrong++; if (wrong < 30) console.log(...a.map(x => String(typeof x === 'string' ? x : JSON.stringify(x)).slice(0, 300))); } };
const sha = s => crypto.createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex');
// BSON, by its format
function parse(b, i, skip) {
  const n = b.readInt32LE(i), end = i + n - 1, o = {}; i += 4;
  while (i < end) {
    const t = b[i++], j = b.indexOf(0, i), k = b.toString('utf8', i, j); i = j + 1; let v;
    if (t === 3 || t === 4) { const m = b.readInt32LE(i); if (skip && k === skip) { o[k] = null; i += m; continue; } v = parse(b, i); i += m; if (t === 4) v = Object.keys(v).map(x => v[x]); }
    else if (t === 2) { const m = b.readInt32LE(i); v = b.toString('utf8', i + 4, i + 3 + m); i += 4 + m; }
    else if (t === 1) { v = b.readDoubleLE(i); i += 8; } else if (t === 7) { v = b.toString('hex', i, i + 12); i += 12; } else if (t === 8) { v = b[i] === 1; i += 1; }
    else if (t === 9 || t === 18 || t === 17) { v = Number(b.readBigInt64LE(i)); i += 8; } else if (t === 10) v = null; else if (t === 16) { v = b.readInt32LE(i); i += 4; }
    else throw new Error('type ' + t);
    o[k] = v;
  }
  return o;
}
const fd = fs.openSync(TEXTS, 'r'), size = fs.fstatSync(fd).size, docAt = off => { const h = Buffer.alloc(4); fs.readSync(fd, h, 0, 4, off); const b = Buffer.alloc(h.readInt32LE(0)); fs.readSync(fd, b, 0, b.length, off); return b; };
const meta = []; for (let off = 0; off < size;) { const b = docAt(off); meta.push([off, parse(b, 0, 'chapter')]); off += b.length; }
// the inputs
const g = JSON.parse(fs.readFileSync(GATE, 'utf8')), zones = [...new Set([...g.passed, ...Object.keys(g.refused)])].sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
const bridge = fs.readFileSync(WORKS, 'utf8').split('\n').map(s => s.trim()).filter(s => s && s !== 'work_id'), byName = {};
for (const w of bridge) (byName[w.split('/').pop()] ??= []).push(w);
function csv(t) { const rows = []; let r = [], f = '', q = false; for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { r.push(f); f = ''; } else if (c === '\n') { r.push(f.replace(/\r$/, '')); rows.push(r); r = []; f = ''; } else f += c; } if (f || r.length) { r.push(f); rows.push(r); } return rows; }
const nr = csv(fs.readFileSync(NL, 'utf8').replace(/^﻿/, '')), nh = nr.shift(), N = {}; for (const r of nr) { const o = Object.fromEntries(nh.map((h, i) => [h, r[i] ?? ''])); N[o.n_work_id_seed] = o; }
const shelfIds = new Set(zones.filter(z => byName[z]?.length === 1).map(z => byName[z][0])), extra = bridge.filter(w => !shelfIds.has(w) && !zones.some(z => (byName[z] ?? []).includes(w))).sort((a, b) => a < b ? -1 : 1);
const cnt = {}; for (const w of extra) cnt[w.split('/').pop()] = (cnt[w.split('/').pop()] ?? 0) + 1; const zs = new Set(zones);
const entries = [...zones.map(z => [z, byName[z]?.length === 1 ? byName[z][0] : null, true]), ...extra.map(w => { const l = w.split('/').pop(); return [cnt[l] === 1 && !zs.has(l) ? l : w.replaceAll('/', '--'), w, false]; })];
const T = {}; meta.forEach(([off, d], k) => (T[d.title] ??= []).push([k, off, d]));
const titles = Object.keys(T).sort((a, b) => b.length - a.length), low = {}, lett = {}; for (const t in T) (low[t.toLowerCase()] ??= []).push(t);
const letters = s => s.replaceAll("'", '').replaceAll('’', '').normalize('NFKD').replace(/[^\x00-\x7f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
for (const t in T) (lett[letters(t)] ??= []).push(t);
function titleOf(z, w) {
  const n = N[w]; if (n) { const m = /^https?:\/\/www\.sefaria\.org\/api\/texts\/([^?]+)/.exec(n.source_url_sample); if (m) { const p = decodeURIComponent(m[1]).replaceAll('_', ' '); for (const t of titles) if (p === t || p.startsWith(t + ' ') || p.startsWith(t + ',')) return [t, 'n_ledger_address']; }
    const s = low[n.n_title_seed.toLowerCase()] ?? []; if (s.length === 1) return [s[0], 'n_ledger_title']; }
  const s = lett[z] ?? []; return s.length === 1 ? [s[0], 'zone_letters'] : [null, null];
}
const WS = new Set([9, 10, 11, 12, 13, 32, 0x85, 0xA0, 0x1680, 0x2000, 0x2001, 0x2002, 0x2003, 0x2004, 0x2005, 0x2006, 0x2007, 0x2008, 0x2009, 0x200A, 0x2028, 0x2029, 0x202F, 0x205F, 0x3000]); // Unicode's White_Space, and nothing else
function leaves(x, node = [], nums = [], out = []) { if (typeof x === 'string') { if ([...x].some(c => !WS.has(c.codePointAt(0)))) out.push([node, nums, x]); } else if (Array.isArray(x)) x.forEach((y, i) => leaves(y, node, [...nums, i + 1], out)); else if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) leaves(y, k === 'default' ? node : [...node, k], nums, out); return out; }
const OPEN = new Set(['Public Domain', 'PD', 'CC0', 'CC-BY', 'CC-BY-SA', 'CC-BY-NC', 'CC-BY-NC-SA']), MI = /\bmachine\b|\bgoogle translate\b|\bchatgpt\b|\bchat gpt\b|\bgpt\b|\bclaude\b|\bllm\b|\bartificial intelligence\b/i, MA = /(?<![\p{L}\p{N}_'’])AI(?![\p{L}\p{N}_'’])/u;
const L = f => fs.readFileSync(path.join(B, f), 'utf8').trim().split('\n').map(l => JSON.parse(l)), works = L('works-v1.jsonl'), versions = L('versions-v1.jsonl');
const key = (a, b) => JSON.stringify([a, b]); let vi = 0, rowsSeen = 0, files = 0;
ck(works.length === entries.length, 'works', works.length, entries.length);
entries.forEach(([z, w, shelf], wi) => {
  const W = works[wi]; ck(W.zone === z && W.work_id === w && W.on_the_shelf === shelf, 'entry', W, z, w); const [t, by] = w ? titleOf(z, w) : [null, null]; ck(W.sefaria_title === t && W.title_by === by, z, 'title', W.sefaria_title, t);
  if (!t) return; const V = T[t], he = V.filter(v => v[2].language === 'he' && v[2].actualLanguage === 'he'), en = V.filter(v => v[2].actualLanguage === 'en');
  const named = (N[w] ?? {}).source_he_version_title ?? '', H = he.filter(v => v[2].versionTitle === named); let hv = null, hby = null;
  if (H.length) { hv = H[0]; hby = 'n_ledger'; } else if (he.length) { hv = [...he].sort((a, b) => (b[2].priority ?? 0) - (a[2].priority ?? 0) || a[0] - b[0])[0]; hby = 'dump_first_ranked'; }
  ck(W.english_versions === en.length && (W.hebrew_version ?? null) === (hv ? hv[2].versionTitle : null) && (W.hebrew_by ?? null) === hby, z, 'hebrew or count', W, hv?.[2].versionTitle);
  if (!en.length || !hv) return; const HL = leaves(parse(docAt(hv[1]), 0).chapter), hk = new Map(HL.map(([a, b, s]) => [key(a, b), s]));
  for (const [k, off, d] of en) {
    const v = versions[vi++], EL = leaves(parse(docAt(off), 0).chapter), ek = new Map(EL.map(([a, b, s]) => [key(a, b), s]));
    const parts = hk.size, eng = [...hk.keys()].filter(x => ek.has(x)).length, outside = [...ek.keys()].filter(x => !hk.has(x)).length, lic = d.license, why = [];
    if (lic == null || lic === '' || lic === 'unknown') why.push('no_licence_stated'); else if (!OPEN.has(lic)) why.push('licence_not_open');
    if (!(parts && eng === parts)) why.push('not_whole');
    const mach = ['versionTitle', 'shortVersionTitle', 'versionNotes'].some(f => MI.test(d[f] ?? '') || MA.test(d[f] ?? '')); if (mach) why.push('made_by_a_machine');
    ck(v.zone === z && v.version === d.versionTitle && v.licence === (('license' in d) ? lic : null) && v.link === d.versionSource && v.parts === parts && v.english === eng && v.english_outside === outside && v.passes === !why.length && JSON.stringify(v.kept_out) === JSON.stringify(why) && v.dump_place === k, z, d.versionTitle, 'version', v, [parts, eng, outside, why]);
    if (why.length) continue; files++;
    const want = [...EL, ...HL.filter(([a, b]) => !ek.has(key(a, b)))].map(([a, b]) => { const h = hk.get(key(a, b)), e = ek.get(key(a, b)); return { node: a, n: b, he_sha256: h != null ? sha(h) : '', en: e ?? '', en_sha256: e != null ? sha(e) : '' }; });
    const got = fs.readFileSync(path.join(B, 'rows', v.file), 'utf8').split('\n'); ck(got.pop() === '' && got.length === want.length, v.file, 'rows', got.length, want.length);
    got.forEach((l, i) => { rowsSeen++; ck(JSON.stringify(JSON.parse(l)) === JSON.stringify(want[i]), v.file, i, l.slice(0, 120)); });
    const ab = JSON.parse(fs.readFileSync(path.join(B, 'rows', v.file.replace(/\.jsonl$/, '.about.json')), 'utf8')); ck(ab.licence === lic && ab.link === d.versionSource && ab.version === d.versionTitle && ab.rows === want.length && ab.hebrew_version === hv[2].versionTitle, v.file, 'about');
  }
});
ck(vi === versions.length, 'versions', vi, versions.length);
const onDisk = fs.readdirSync(path.join(B, 'rows')).flatMap(z => fs.readdirSync(path.join(B, 'rows', z)).filter(f => f.endsWith('.jsonl'))).length; ck(onDisk === files, 'row files', onDisk, files);
console.log(`${entries.length} works, ${versions.length} English versions, ${files} row files, ${rowsSeen} rows, ${checks} checks, ${wrong} wrong`); process.exit(wrong ? 1 : 0);
