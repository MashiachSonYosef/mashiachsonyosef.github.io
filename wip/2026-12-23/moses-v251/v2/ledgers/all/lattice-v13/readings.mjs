// readings.mjs: 23 December 2026 AD. Corpus lane (Moses). What TAHOT (M4) and MACULA (M3) read in each verse, as the delta of v208 read them (its lines, less its counts).
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const stop = (why, d) => { throw new Error(why + (d === undefined ? '' : ' ' + JSON.stringify(d).slice(0, 900))); };
const must = (ok, why, d) => { if (!ok) stop(why, d); };
// ---- characters, built from code points (no typed escapes)
const ch = (n) => String.fromCodePoint(n);
const NL = ch(10), TAB = ch(9), BS = ch(92), SEP = ch(1);
const U = (cp) => BS + 'u' + cp.toString(16).toUpperCase().padStart(4, '0');
const RX = (s, f) => new RegExp(s, f);
const BIDI = U(0x200E) + U(0x200F) + U(0x202A) + '-' + U(0x202E) + U(0x2066) + '-' + U(0x2069);
const LET = U(0x5D0) + '-' + U(0x5EA);
const HAS_LETTER = RX('[' + LET + ']', 'u');
const VOW = U(0x5B0) + '-' + U(0x5BB);
const MAQAF = ch(0x5BE);

// ---- the catalog builder's text lines (RULE §1)
const RX_BIDI = RX('[' + BIDI + ']', 'gu'), RX_WS = RX(BS + 's+', 'gu');
const cleanText = (v) => String(v ?? '').replace(RX_BIDI, '').replace(RX_WS, ' ').trim();
const RX_ESK = RX('[' + U(0x591) + '-' + U(0x5BD) + U(0x5BF) + U(0x5C1) + '-' + U(0x5C2) + U(0x5C4) + '-' + U(0x5C5) + U(0x5C7) + ']', 'gu');
const RX_PASEQ_SOF = RX('[' + U(0x5C0) + U(0x5C3) + ']', 'gu');
const exactSourceKey = (v) => String(v ?? '').trim().normalize('NFD').replace(RX_ESK, '').replace(RX_BIDI, '').replace(RX_PASEQ_SOF, '').replace(RX_WS, ' ').normalize('NFC');
const RX_NORM = RX('^norm:', 'u');
const placementFold = (v) => String(v ?? '').replace(RX_NORM, '').normalize('NFD').replace(RX_ESK, '').replace(RX_BIDI, '').replace(RX_PASEQ_SOF, '').replace(RX_WS, '').normalize('NFC');
const RX_PLACEHOLDER = RX('^(?:no gloss|unknown|tbd|n' + BS + '/a)$', 'iu');
const readable = (v, max) => { const t = cleanText(v); return t.length >= 1 && t.length <= max && /[A-Za-z]/u.test(t) && !RX_PLACEHOLDER.test(t); };

// ---- MACULA's holds (deriveRoute)
const RX_M_MIXED = RX('[A-Za-z0-9' + BS + 'p{Script=Arabic}' + BS + 'p{Script=Cyrillic}' + BS + 'p{Script=Greek}]', 'u');
const RX_M_PUNCT = RX('[' + BS + '/|=,;()' + BS + '[' + BS + ']{}<>]', 'u');
const RX_M_OTHER = RX('[^' + U(0x590) + '-' + U(0x5FF) + "'" + '"' + U(0x2018) + U(0x2019) + U(0x201C) + U(0x201D) + U(0x2010) + '-' + U(0x2015) + BS + '-]', 'u');
const hebrewHeld = (v) => { const t = cleanText(v); if (!HAS_LETTER.test(t)) return true; if (/\s/u.test(t)) return true; if (RX_M_MIXED.test(t)) return true; if (RX_M_PUNCT.test(t)) return true; if (RX_M_OTHER.test(t)) return true; return false; };
const RX_E_SCRIPT = RX('[^' + U(0x20) + '-' + U(0x7E) + U(0xA0) + '-' + U(0x24F) + U(0x2010) + '-' + U(0x2027) + U(0x2030) + '-' + U(0x205E) + ']', 'u');
const RX_E_PLACE = RX('^(?:unknown|no gloss|n' + BS + '/?a|tbd|null|nil|' + BS + '?+|[-' + U(0x2013) + U(0x2014) + ']+)$', 'iu');
const englishHeld = (v) => { const t = cleanText(v); if (!t) return true; if (!/[A-Za-z]/u.test(t)) return true; if (RX_E_SCRIPT.test(t)) return true; if (t.length > 400) return true; if (RX_E_PLACE.test(t)) return true; return false; };

const STEP_BOOK = { Gen: 'genesis', Exo: 'exodus', Lev: 'leviticus', Num: 'numbers', Deu: 'deuteronomy', Jos: 'joshua', Jdg: 'judges', Rut: 'ruth', '1Sa': 'i-samuel', '2Sa': 'ii-samuel', '1Ki': 'i-kings', '2Ki': 'ii-kings', '1Ch': 'i-chronicles', '2Ch': 'ii-chronicles', Ezr: 'ezra', Neh: 'nehemiah', Est: 'esther', Job: 'job', Psa: 'psalms', Pro: 'proverbs', Ecc: 'ecclesiastes', Sng: 'song-of-songs', Isa: 'isaiah', Jer: 'jeremiah', Lam: 'lamentations', Ezk: 'ezekiel', Eze: 'ezekiel', Dan: 'daniel', Hos: 'hosea', Jol: 'joel', Joe: 'joel', Amo: 'amos', Oba: 'obadiah', Jon: 'jonah', Mic: 'micah', Nam: 'nahum', Nah: 'nahum', Hab: 'habakkuk', Zep: 'zephaniah', Hag: 'haggai', Zec: 'zechariah', Mal: 'malachi' };
const MACULA_BOOK = { GEN: 'genesis', EXO: 'exodus', LEV: 'leviticus', NUM: 'numbers', DEU: 'deuteronomy', JOS: 'joshua', JDG: 'judges', RUT: 'ruth', '1SA': 'i-samuel', '2SA': 'ii-samuel', '1KI': 'i-kings', '2KI': 'ii-kings', '1CH': 'i-chronicles', '2CH': 'ii-chronicles', EZR: 'ezra', NEH: 'nehemiah', EST: 'esther', JOB: 'job', PSA: 'psalms', PRO: 'proverbs', ECC: 'ecclesiastes', SNG: 'song-of-songs', ISA: 'isaiah', JER: 'jeremiah', LAM: 'lamentations', EZK: 'ezekiel', DAN: 'daniel', HOS: 'hosea', JOL: 'joel', AMO: 'amos', OBA: 'obadiah', JON: 'jonah', MIC: 'micah', NAM: 'nahum', HAB: 'habakkuk', ZEP: 'zephaniah', HAG: 'haggai', ZEC: 'zechariah', MAL: 'malachi' };
const TNAMES = ['TAHOT Gen-Deu', 'TAHOT Jos-Est', 'TAHOT Job-Sng', 'TAHOT Isa-Mal'];
const RX_TREF = /^((?:[1-3][A-Z][a-z]|[A-Z][a-z]{2}))\.(\d+)\.(\d+)(?:\((\d+)\.(\d+)\))?#\d+=/u;
// the spans of one record, as the catalog builder cuts them
const tahotSpans = (hebrew, translation) => {
  const H = hebrew.split('/'), E = translation.split('/'); if (H.length !== E.length) return null;
  const atoms = []; H.forEach((h, k) => { const [base, ...punct] = h.split(BS); if (HAS_LETTER.test(base)) atoms.push({ hebrew: base, sem: k }); for (const p of punct) for (const c of p) if (c === MAQAF) atoms.push({ hebrew: c, sem: null }); });
  const out = []; const seen = new Set();
  for (let s = 0; s < atoms.length; s++) for (let e = s; e < atoms.length; e++) { const sel = atoms.slice(s, e + 1); const sem = sel.filter((a) => a.sem !== null); if (!sem.length) continue;
    const tr = E.slice(sem[0].sem, sem[sem.length - 1].sem + 1).join('/').trim(); const head = sel.map((a) => a.hebrew).join(''); const nk = placementFold(head);
    if (!HAS_LETTER.test(nk) || !readable(tr, 1200)) continue; const id = nk + SEP + cleanText(tr); if (seen.has(id)) continue; seen.add(id);
    const key = exactSourceKey(head).trim(); const text = cleanText(tr); if (!HAS_LETTER.test(key) || !readable(text, 1200)) continue; out.push([key, text, sem.length === atoms.filter((a) => a.sem !== null).length]); }
  return out; };
// -> Map('book|ref' -> Map(key -> Map(text -> Set('M4' | 'M3'))))
export function readings(NUM, SRC, BOOKS, count) {
  const sha = (b) => crypto.createHash('sha256').update(b).digest('hex'), S = SRC + '/stepbible-data-2026-07-14/', M = SRC + '/macula-hebrew-2026-07-15/', out = Object.assign(new Map(), { whole: new Set() }), tie = new Map();
  const add = (v, key, text, m) => { let a = out.get(v); if (!a) out.set(v, a = new Map()); let b = a.get(key); if (!b) a.set(key, b = new Map()); let c = b.get(text); if (!c) b.set(text, c = new Set()); c.add(m); };
  const at = (k, v) => { if (!tie.has(k)) tie.set(k, new Set()); tie.get(k).add(v); };
  for (const b of BOOKS) for (const l of fs.readFileSync(NUM + '/' + b + '.jsonl', 'utf8').split(NL)) { if (!l) continue; const w = JSON.parse(l), v = b + '|' + w.ref; for (const t of (w.tahot && w.tahot.tied) || []) at(t.file + '|' + t.line, v); for (const x of w.macula_xml_ids || []) at(x, v); }
  const man = JSON.parse(fs.readFileSync(S + 'acquisition-manifest.json', 'utf8')).files.filter((f) => TNAMES.some((n) => path.basename(f.repository_path).startsWith(n + ' '))); must(man.length === 4, 'four TAHOT files');
  for (const f of man) { const buf = fs.readFileSync(S + f.repository_path), label = TNAMES.find((n) => path.basename(f.repository_path).startsWith(n + ' ')); must(sha(buf) === f.sha256, label + ' is not the bytes its manifest names');
    buf.toString('utf8').split(NL).forEach((raw, k) => { const m = RX_TREF.exec(raw); if (!m) return; const c = raw.replace(/\r$/, '').split(TAB); if (c.length < 6 || !HAS_LETTER.test(c[1])) return; must(STEP_BOOK[m[1]], 'a book not of the 39', m[1]); count('TAHOT records'); const verses = tie.get(label + '|' + (k + 1)); if (!verses) return count('TAHOT records no word ties');
      for (const [key, text, whole] of tahotSpans(c[1].trim(), c[3].trim()) || []) for (const v of verses) { add(v, key, text, 'M4'); if (whole) out.whole.add([v, key, text].join(TAB)); count('TAHOT readings placed'); } }); }
  const art = JSON.parse(fs.readFileSync(M + 'source-manifest-v1.json', 'utf8')).artifacts.find((x) => path.basename(x.path) === 'macula-hebrew.tsv'), buf = fs.readFileSync(M + 'macula-hebrew.tsv'); must(sha(buf) === art.sha256, 'MACULA is not the bytes its manifest names');
  const lines = buf.toString('utf8').split(NL), ix = Object.fromEntries(lines[0].replace(/\r$/, '').split(TAB).map((c, i) => [c, i]));
  for (let k = 1; k < lines.length; k++) { if (!lines[k]) continue; const c = lines[k].split(TAB); count('MACULA rows'); const verses = tie.get(cleanText(c[ix['xml:id']])); if (!verses) { count('MACULA rows no word ties'); continue; }
    const form = cleanText(c[ix.text]); if (hebrewHeld(form) || cleanText(c[ix.class]) === 'x' || englishHeld(c[ix.english])) continue; const key = exactSourceKey(form).trim(), text = cleanText(c[ix.english]); if (HAS_LETTER.test(key) && readable(text, 400)) for (const v of verses) { add(v, key, text, 'M3'); count('MACULA readings placed'); } }
  return out;
}
