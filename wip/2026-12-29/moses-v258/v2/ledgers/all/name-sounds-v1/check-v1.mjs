// check-v1.mjs: 29 December 2026 AD. Corpus lane (Moses). The second road: both zips read again by their own layout, every line made again from RULE.md and held against the build.
// usage: node check-v1.mjs <names-to-find.tsv> <ISBE.zip> <Smith.zip> <bsb_tables.tsv> <build>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const [NAMES, ISBE, SMITH, TAB, B] = process.argv.slice(2); let wrong = 0, checks = 0;
const ck = (ok, ...a) => { checks++; if (!ok) { wrong++; if (wrong < 30) console.log(...a.map(x => JSON.stringify(x).slice(0, 300))); } };
function unzip(f) { const b = fs.readFileSync(f), e = b.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06])), n = b.readUInt16LE(e + 10); let i = b.readUInt32LE(e + 16); const out = {};
  for (let k = 0; k < n; k++) { const m = b.readUInt16LE(i + 10), cs = b.readUInt32LE(i + 20), fl = b.readUInt16LE(i + 28), el = b.readUInt16LE(i + 30), cl = b.readUInt16LE(i + 32), lo = b.readUInt32LE(i + 42), name = b.toString('utf8', i + 46, i + 46 + fl);
    const s = lo + 30 + b.readUInt16LE(lo + 26) + b.readUInt16LE(lo + 28), d = b.subarray(s, s + cs); out[name] = m === 8 ? zlib.inflateRawSync(d) : d; i += 46 + fl + el + cl; }
  return out; }
const key = (b, o) => { const j = b.indexOf(10, o); let k = b.subarray(o, j); if (k.at(-1) === 13) k = k.subarray(0, -1); return [k, j + 1]; };
function zld(z, base) { const idx = z[base + '.idx'], dat = z[base + '.dat'], zdx = z[base + '.zdx'], zdt = z[base + '.zdt'], cache = new Map(), out = [];
  for (let i = 0; i < idx.length; i += 8) { const o = idx.readUInt32LE(i), [k, j] = key(dat, o), bl = dat.readUInt32LE(j), en = dat.readUInt32LE(j + 4);
    if (!cache.has(bl)) cache.set(bl, zlib.inflateSync(zdt.subarray(zdx.readUInt32LE(bl * 8), zdx.readUInt32LE(bl * 8) + zdx.readUInt32LE(bl * 8 + 4)))); const x = cache.get(bl);
    let t = x.subarray(x.readUInt32LE(4 + en * 8), x.readUInt32LE(4 + en * 8) + x.readUInt32LE(8 + en * 8)); let e = t.length; while (e && t[e - 1] === 0) e--; out.push([k.toString('utf8'), t.subarray(0, e).toString('utf8')]); }
  return out; }
function rawld(z, base) { const idx = z[base + '.idx'], dat = z[base + '.dat'], out = [];
  for (let i = 0; i < idx.length; i += 6) { const o = idx.readUInt32LE(i), n = idx.readUInt16LE(i + 4), [k, j] = key(dat, o); out.push([k.toString('latin1'), dat.subarray(j, o + n).toString('latin1')]); }
  return out; }
const I = zld(unzip(ISBE), 'modules/lexdict/zld/isbe/isbe'), S = rawld(unzip(SMITH), 'modules/lexdict/rawld/smith/smith');
const proper = new Map();
for (const l of fs.readFileSync(TAB, 'utf8').replace(/^﻿/, '').split('\r\n').slice(1)) { const r = l.split('\t'); if (r.length < 23 || !['Hebrew', 'Aramaic'].includes(r[4]) || !r[5]) continue;
  const caps = new Set(r[18].match(/[A-Z][\p{L}\p{N}_\-’']*/gu) ?? []), p = r[8].includes('proper'); for (const w of caps) { const c = proper.get(w) ?? [0, 0]; c[p && caps.size === 1 ? 0 : 1]++; proper.set(w, c); } }
const W = "[a-z'`\\-]+", SOUND = new RegExp(`^${W}(?:(?:, ?| or )${W})*,?$`), WORD = new RegExp(`^${W}$`);
function said(t) { const m = /<p>([\s\S]*?)<\/p>/.exec(t), p = m ? m[1].replace(/<[^>]*>/g, '') : '', s = /^[^(:;.]*/.exec(p)[0].replace(/^[\s]+|[\s]+$/g, ''), first = s ? s.split(' ')[0].replace(/,+$/, '') : '';
  return [s, s && SOUND.test(s) ? 'sound' : first && WORD.test(first) && /['`\-]/.test(first) ? 'sound_and_words' : 'none']; }
function index(E) { const d = new Map(), K = new Map(E); for (const [k, t] of E) for (const part of new Set(k.split('; '))) { const n = /^(.*?)(?: \((\d+)\))?$/s.exec(part)[1]; if (!d.has(n)) d.set(n, []); d.get(n).push([k, t]); } return [d, K]; }
const [DI, KI] = index(I), [DS, KS] = index(S);
function look(name, D, K, mod) { return (D.get(name.toUpperCase()) ?? []).map(([k, t]) => { const [s, kind] = said(t), row = [k, s, kind, `${mod}, ${k}, first paragraph`, '', '', ''];
  const p = /<p>([\s\S]*?)<\/p>/.exec(t), m = p && /^\s*See <ref target="[^":]+:([^"]+)">[^<]*<\/ref>\.?\s*$/.exec(p[1]); if (kind === 'none' && m && K.has(m[1])) { const [s2, k2] = said(K.get(m[1])); row[4] = m[1]; row[5] = s2; row[6] = k2; } return row; }); }
const names = fs.readFileSync(NAMES, 'utf8').split('\n').filter(Boolean).slice(1).map(l => l.split('\t')), rows = [], other = [];
for (const [n, times] of names) { const p = proper.get(n), label = p && p[0] ? 'a proper name in the Berean tables' : p ? 'never alone beside a proper name in the Berean tables' : 'not in the Berean tables';
  let hits = look(n, DI, KI, 'ISBE').map(h => ['ISBE', ...h]); if (!hits.some(h => h[3] !== 'none' || (h[7] && h[7] !== 'none'))) hits = hits.concat(look(n, DS, KS, 'Smith').map(h => ['Smith', ...h]));
  const t = label.startsWith('a proper') ? rows : other; if (!hits.length) t.push([n, times, label, 'missing', '', '', '', '', '', '', '']); else for (const h of hits) t.push([n, times, label, ...h]); }
for (const [f, R] of [['sounds-v1.tsv', rows], ['sounds-not-names-v1.tsv', other]]) { const got = fs.readFileSync(path.join(B, f), 'utf8').split('\n'); got.pop(); got.shift(); ck(got.length === R.length, f, got.length, R.length); got.forEach((l, i) => ck(l === R[i]?.join('\t'), f, i, l, R[i])); }
ck(S.every(([k, t]) => said(t)[1] === 'none'), 'Smith has a sound');
console.log(`${names.length} names, ${I.length} ISBE entries, ${S.length} Smith entries, ${rows.length + other.length} lines, ${checks} checks, ${wrong} wrong`); process.exit(wrong ? 1 : 0);
