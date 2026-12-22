// read-v236.mjs — 22 December 2026 AD. Corpus lane (Moses). What the v236 builder and the list builders both read: the stores, the
// two BDB files entry by entry, the Strong's entries, row entries v1.2, and the carry of its entries from the pieces to the whole rows.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
export const must = (ok, why, d) => { if (!ok) { console.error('stop: ' + why + (d !== undefined ? ' ' + JSON.stringify(d).slice(0, 600) : '')); process.exit(2); } };
export const arg = n => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : null; };
export const sha = b => crypto.createHash('sha256').update(b).digest('hex'), sha16 = t => sha(Buffer.from(String(t), 'utf8')).slice(0, 16);
export const WS = t => String(t ?? '').replace(/\s+/gu, '');
const SEP = String.fromCharCode(1);
export const id = (...x) => x.join(SEP);
export const readStore = dir => { const names = fs.readdirSync(path.join(dir, 'shards')).filter(f => /^[0-9a-f]{2}\.bin$/u.test(f)).sort(); const keys = new Map(); const h = crypto.createHash('sha256'); let bytes = 0;
  for (const n of names) { const b = fs.readFileSync(path.join(dir, 'shards', n)); h.update(b); bytes += b.length; for (const [k, rows] of Object.entries(JSON.parse(zlib.gunzipSync(b)))) keys.set(k, { shard: n, rows }); }
  return { names, keys, version: h.digest('hex').slice(0, 12), bytes }; };
// character references as the source wrote them, read once: each is replaced in one pass, so a doubled reference stays a reference
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: String.fromCharCode(39), nbsp: ' ', emsp: ' ', ensp: ' ', thinsp: ' ' };
export const unref = t => String(t).replace(/&(#x[0-9A-Fa-f]+|#[0-9]+|[A-Za-z]+);/gu, (m, x) => x[0] === '#' ? String.fromCodePoint(/^#x/iu.test(x) ? parseInt(x.slice(2), 16) : parseInt(x.slice(1), 10)) : (NAMED[x] ?? m));
export const plain = t => unref(t.replace(/<[^>]*>/gu, '')).replace(/\s+/gu, ' ').trim();
// rule 5: the headword's own opening, left off where it stands alone
const NEXT_FORM = /^\s*(?:[,;]|&amp;|(?:and|or|with|also)\b|(?:Kt|Qr)\b|<[^>]*>\s*(?:<[^>]*>\s*)?(?:Kt|Qr)\b|[[(]?<(?:w|bdbheb|bdbarc)\b|\])/u;
function opening(body, o, closes) {
  const whole = plain(body); if (!o) return { text: whole, opening: null, kept: 'no headword opens it' };
  const rest = body.slice(o[0].length); const text = plain(rest);
  if (!closes) return { text: whole, opening: null, kept: 'its bracket does not close at the headword' };
  if (NEXT_FORM.test(rest)) return { text: whole, opening: null, kept: 'another headword or form follows' };
  if (!/[\p{L}\p{N}]/u.test(text)) return { text: whole, opening: null, kept: 'nothing else would be left' };
  return { text, opening: plain(o[0]), kept: null };
}
const closed = (a, b) => a === '[' ? b === ']' : a === '' && b === '';
// ---- BDB via Open Scriptures: entry id -> its text whole, its opening headword, its first part of speech
export const readM5 = file => { const x = fs.readFileSync(file, 'utf8').normalize('NFC'); const out = new Map();
  for (const m of x.matchAll(/<entry\b([^>]*)>([\s\S]*?)<\/entry>/gu)) {
    const eid = m[1].match(/\bid="([^"]+)"/u)?.[1]; must(eid && !out.has(eid), 'an entry of the BDB file has no id of its own', m[1]);
    const raw = m[2]; const body = raw.replace(/<status\b[^>]*>[\s\S]*?<\/status>/gu, '').replace(/<sense\b/gu, ' <sense');
    const o = body.match(/^\s*([[(]?)<w\b[^>]*>[^<]*<\/w>([\])]?)(?:\s*\d+(?![\d:.,\p{L}]))?/u);
    out.set(eid, { whole: plain(body), ...opening(body, o, o && closed(o[1], o[2])), pos: plain(raw.match(/<pos\b[^>]*>([\s\S]*?)<\/pos>/u)?.[1] ?? ''),
      empty_pointers: (raw.match(/<w\b[^>]*\/>/gu) || []).length, entry_ids_as_text: (plain(body).match(/(?<![A-Za-z.])[a-z]{1,2}\.[a-z]{2}\.[a-z]{2}(?![A-Za-z.])/gu) || []).length, letters_named_only: (raw.match(/<foreign\b[^>]*>(?:Arabic|Syriac|Ethiopic)<\/foreign>/gu) || []).length });
  } return out; };
// ---- the unabridged BDB: record id -> the same
export const readM46 = file => { const out = new Map(); const lines = fs.readFileSync(file, 'utf8').normalize('NFC').split(/\r?\n/u);
  for (const l of lines) { const c = l.split('\t'); if (!/^BDB\d+$/u.test(c[0])) { must(l === '' || l === lines[0], 'a line of the BDB csv is no record', l.slice(0, 80)); continue; }
    const D = c.slice(2).join('\t'); must(!out.has(c[0]), 'a record id stands twice', c[0]);
    const m = D.match(/^\s*<h1>([\s\S]*?)<\/h1>\s*<div class="navigation">[\s\S]*?<\/div>([\s\S]*)$/u); must(m, 'a record does not open with its h1 and navigation line', D.slice(0, 200));
    const body = m[2].replace(/<\/?(?:p|div|hr|br|table|tr|td|ul|li)\b[^>]*>/gu, ' ').replace(/<sup>(?=[^<]*<ref\b)/gu, ' <sup>');
    const o = body.match(/^\s*(?:[IVX]+\.\s*)?([[(]?)<(bdbheb|bdbarc)>[^<]*<\/\2>([\])]?)(?:\s*<sub>[^<]*<\/sub>)?/u);
    out.set(c[0], { whole: plain(body), ...opening(body, o, o && closed(o[1], o[3])), pos: [...m[2].matchAll(/<b>([\s\S]*?)<\/b>/gu)].map(x => plain(x[1]).replace(/^[\d.\s]+/u, '')).find(Boolean) ?? '', numbers: [...new Set([...m[1].matchAll(/sn\(\W*(H\d+[a-z]?)\W*\)/gu)].map(x => x[1]))],
      placeholders: (D.match(/<placeholder\d*\/>/gu) || []).length, checking: (D.match(/<checkingNeeded\/>/gu) || []).length, removed_refs: (D.match(/<wrongReferenceRemoved\/>/gu) || []).length });
  } return out; };
export const kindM5 = pos => { const p = pos.replace(/\s+/gu, ''); return !p ? 'none' : p.includes('gent') ? 'people' : /^n\.\[?pr/u.test(p) ? 'name' : 'word'; };
export const kindM46 = pos => { const p = pos.toLowerCase(); return !p ? 'none' : p.includes('people') ? 'people' : p.startsWith('proper name') ? 'name' : 'word'; };
// ---- Strong's entries (Open Scriptures), number -> kind by its own part of speech (names v2's clause) and its text
export const readStrong = file => { const x = fs.readFileSync(file, 'utf8').normalize('NFC'); const out = new Map();
  for (const m of x.matchAll(/<entry\b[^>]*\bid="(H\d+[a-z]?)"[^>]*>([\s\S]*?)<\/entry>/gu)) {
    const w = m[2].match(/<w\b([^>]*)>/u)?.[1] ?? ''; const pos = w.match(/\bpos="([^"]*)"/u)?.[1] ?? '', xpn = /xml:lang="x-pn"/u.test(w); const k = new Set();
    for (const t of pos.split(/\s+/u).filter(Boolean)) k.add(t.startsWith('n-pr') ? 'name' : t.includes('gent') ? 'people' : t === 'np' ? 'other' : 'word'); if (!k.size) k.add('none');
    if (xpn && !k.has('name') && !k.has('people')) { k.delete('word'); k.delete('none'); k.add('pn'); }
    const part = t => { const a = m[2].indexOf('<' + t), b = m[2].indexOf('</' + t + '>'); return a > -1 && b > a ? m[2].slice(m[2].indexOf('>', a) + 1, b) : ''; };
    out.set(m[1], { kind: [...k].sort().join('+'), mark: `pos ${pos}${xpn ? ' x-pn' : ''}`, units: ['source', 'meaning', 'usage'].map(part).map(plain), text: plain(m[2]) });
  } return out; };
// ---- Strong's (Wikisource edition), from the page's dictionary store: number -> its text
export const readM14 = dir => { const out = new Map(); const wiki = t => plain(t.replace(/\[\[[^\]|]*\|([^\]]*)\]\]/gu, '$1').replace(/\[\[([^\]]*)\]\]/gu, '$1').replace(/\x27\x27\x27?/gu, ''));
  for (const f of fs.readdirSync(dir).sort()) { const b = fs.readFileSync(path.join(dir, f)); let o; try { o = JSON.parse(zlib.gunzipSync(b)); } catch { o = JSON.parse(b); }
    for (const v of Object.values(o)) for (const r of v.records || []) if (String(r.m) === 'M14') { let n = null; for (const l of r.D.normalize('NFC').split('\n')) { const h = l.match(/^==\s*(\d+)\s*==/u); if (h) { n = 'H' + h[1]; continue; } if (n && l.trim()) { const t = out.get(n) || out.set(n, { lines: new Set() }).get(n); t.lines.add(wiki(l)); } } } }
  for (const t of out.values()) { t.units = []; for (const l of t.lines) { const i = l.indexOf('):'); const b = i > -1 ? l.slice(i + 2).trim() : l; t.units.push(b, l); for (let j = b.lastIndexOf(':'); j > 0; j = b.lastIndexOf(':', j - 1)) t.units.push(b.slice(0, j), b.slice(j + 1)); } t.text = [...t.lines].join(' '); }
  return out; };
// ---- row entries v1.2 (relay v197): (key, rank, m, sha16 of the text) -> [entries, numbers, road]
export const readLedger = file => { const led = new Map(); for (const l of fs.readFileSync(file, 'utf8').split('\n')) { if (!l) continue; const o = JSON.parse(l); for (const r of o.rows) led.set(id(o.k, r[0], r[1], r[2]), [r[4], r[5] || [], r[3]]); } return led; };
// the store before v230 and v230.1's own unit lines: which pieces each whole row was made from, and the entries they name
export const CHANGED = new Set(['M9', 'M14', 'M17', 'M23', 'M97']);
export const carry = (pre, base, led, unitsFile) => { const by = new Map();
  for (const l of zlib.gunzipSync(fs.readFileSync(unitsFile)).toString('utf8').split('\n')) { if (!l) continue; const x = JSON.parse(l); if (!CHANGED.has(x[1])) continue; const n = id(x[0], x[2], x[1]); (by.get(n) || by.set(n, []).get(n)).push(x[6].map(u => u[0])); }
  const seen = new Map(), out = new Map(); let noline = 0;
  for (const [k, { rows: P }] of pre.keys) { const B = base.keys.get(k)?.rows; must(B, 'a key before is a key after', k); const was = new Set(P.map(p => id(p[0], p[3], sha16(p[1]))));
    const get = new Map(B.filter(r => CHANGED.has(r[3]) && !was.has(id(r[0], r[3], sha16(r[1])))).map(r => [r, []]));
    for (const p of P) { if (!CHANGED.has(p[3])) continue; const n = id(k, p[0], p[3]), i = seen.get(n) || 0; seen.set(n, i + 1); if (!get.size) continue; const us = by.get(n)[i]; const L = led.get(id(k, p[0], p[3], sha16(p[1]))) || (p[3] === 'M14' && p[10]?.n ? [p[10].n, p[10].n, 'landed since, its own numbers'] : undefined);
      const h = us.filter(u => WS(u).includes(WS(p[1]))); const hold = us.length === 1 || !h.length ? us : h;
      for (const [b, l] of get) if (b[3] === p[3] && hold.some(u => WS(u) === WS(b[1]))) { l.push([p, L]); if (!L) noline++; } }
    for (const [b, l] of get) out.set(id(k, b[0], b[3], sha16(b[1])), { entries: [...new Set(l.flatMap(x => x[1]?.[0] || []))], numbers: [...new Set(l.flatMap(x => x[1]?.[1] || []))], pieces: l.length, roads: [...new Set(l.map(x => x[1]?.[2] ?? 'no line'))], names: [...new Set(l.map(x => x[0][10]?.name || 0))] }); }
  return { map: out, noline }; };
