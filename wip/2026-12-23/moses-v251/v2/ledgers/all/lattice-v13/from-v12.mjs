// from-v12.mjs: 23 December 2026 AD. Corpus lane (Moses). The lines of build-lattice-ledger-v12.mjs that v13 still uses, letter for letter: the licence classes, the strict transliteration rule, the lemma score.
const LICENCE_CLASS = {
  0: ['public_domain', 'public_domain_document_reformatted_source', 'cc0_public_domain', 'public_domain_strongs_definitions_plus_cc_by_4_0_stepbible_lemma_data'],
  1: ['cc_by_4_0', 'cc_by_4_0_underlying_public_domain'],
  2: ['cc_by_sa_4_0', 'cc_by_sa_gfdl', 'cc_by_sa_4_0_and_gfdl', 'cc_by_sa_3_0', 'cc_by_chosen_from_dual_cc_by_and_gfdl', 'cc_by_sa_4_0_underlying_public_domain'],
  3: ['cc_by_nc_sa_4_0_conservative_current', 'cc_by_nc_4_0', 'cc_by_nc_4_0_noncommercial'],
};
const licenceClassOf = new Map(); for (const [cls, labels] of Object.entries(LICENCE_CLASS)) for (const l of labels) licenceClassOf.set(l, Number(cls));
const licenceClass = lab => licenceClassOf.has(lab) ? licenceClassOf.get(lab) : 4;

const CONS = {
  'א': { alts: [''], canon: '', optional: true },
  'ב': { alts: ['b', 'v'], canon: 'v', dagesh: 'b' },
  'ג': { alts: ['g'], canon: 'g' },
  'ד': { alts: ['d'], canon: 'd' },
  'ה': { alts: ['h'], canon: 'h' },
  'ו': { alts: ['v', 'w'], canon: 'v' },
  'ז': { alts: ['z'], canon: 'z' },
  'ח': { alts: ['ch', 'h', 'kh'], canon: 'ch' },
  'ט': { alts: ['t'], canon: 't' },
  'י': { alts: ['y', 'j'], canon: 'y' },
  'כ': { alts: ['k', 'kh', 'ch', 'c'], canon: 'kh', dagesh: 'k' }, 'ך': { alts: ['k', 'kh', 'ch', 'c'], canon: 'kh', dagesh: 'k' },
  'ל': { alts: ['l'], canon: 'l' },
  'מ': { alts: ['m'], canon: 'm' }, 'ם': { alts: ['m'], canon: 'm' },
  'נ': { alts: ['n'], canon: 'n' }, 'ן': { alts: ['n'], canon: 'n' },
  'ס': { alts: ['s'], canon: 's' },
  'ע': { alts: [''], canon: '', optional: true },
  'פ': { alts: ['p', 'f', 'ph'], canon: 'f', dagesh: 'p' }, 'ף': { alts: ['p', 'f', 'ph'], canon: 'f', dagesh: 'p' },
  'צ': { alts: ['ts', 'tz', 'z', 's'], canon: 'ts' }, 'ץ': { alts: ['ts', 'tz', 'z', 's'], canon: 'ts' },
  'ק': { alts: ['q', 'k'], canon: 'q' },
  'ר': { alts: ['r'], canon: 'r' },
  'ש': { alts: ['sh', 's'], canon: 'sh' },
  'ת': { alts: ['t', 'th'], canon: 't' },
};
const SHEVA = 0x05B0, HATAF_SEGOL = 0x05B1, HATAF_PATAH = 0x05B2, HATAF_QAMATS = 0x05B3, HIRIQ = 0x05B4, TSERE = 0x05B5, SEGOL = 0x05B6, PATAH = 0x05B7, QAMATS = 0x05B8, HOLAM = 0x05B9, HOLAM_VAV = 0x05BA, QUBUTS = 0x05BB, DAGESH = 0x05BC, SHIN_DOT = 0x05C1, SIN_DOT = 0x05C2, QAMATS_QATAN = 0x05C7;
const VOWEL = {
  [SHEVA]: { canon: '', first: 'e', re: 'e?' },
  [HATAF_SEGOL]: { canon: 'e', re: 'e?' }, [HATAF_PATAH]: { canon: 'a', re: 'a?' }, [HATAF_QAMATS]: { canon: 'o', re: 'o?' },
  [HIRIQ]: { canon: 'i', re: '(?:i|ee|y)' }, [TSERE]: { canon: 'e', re: '(?:e|ei|ey)' }, [SEGOL]: { canon: 'e', re: 'e' },
  [PATAH]: { canon: 'a', re: 'a' }, [QAMATS]: { canon: 'a', re: '(?:a|o)' }, [QAMATS_QATAN]: { canon: 'o', re: 'o' },
  [HOLAM]: { canon: 'o', re: 'o' }, [HOLAM_VAV]: { canon: 'o', re: 'o' }, [QUBUTS]: { canon: 'u', re: '(?:u|oo)' },
};
const isVowelMark = (cp) => (cp >= 0x05B0 && cp <= 0x05BB) || cp === QAMATS_QATAN;
const isHebLetter = (cp) => cp >= 0x05D0 && cp <= 0x05EA;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function parseHeadword(hw) {
  const words = []; let cur = null; let hasHeb = false;
  for (const ch of hw) {
    const cp = ch.codePointAt(0);
    if (isHebLetter(cp)) { hasHeb = true; if (!cur) { cur = []; words.push(cur); } cur.push({ letter: ch, marks: [] }); }
    else if (cp >= 0x0591 && cp <= 0x05C7) { if (cur && cur.length) cur[cur.length - 1].marks.push(cp); }
    else if (cp === 0x05BE || /\s|[-–—]/.test(ch)) { cur = null; }
  }
  if (!hasHeb) return null;
  const slots = []; let pointed = false; let nSounding = 0; let canonLen = 0; let minLen = 0; let reParts = [];
  for (const w of words) {
    const wPointed = w.some(s => s.marks.some(isVowelMark));
    if (wPointed) pointed = true;
    for (let i = 0; i < w.length; i++) {
      const s = w[i]; const L = s.letter; const isFinal = i === w.length - 1; const prev = i > 0 ? w[i - 1] : null;
      const vm = s.marks.filter(isVowelMark); const dagesh = s.marks.includes(DAGESH);
      const base = CONS[L]; if (!base) continue;
      let alts = base.alts.slice(); let canon = base.canon; let optional = !!base.optional; let vowelOnly = false; let vre = null;
      if (L === 'ו') {
        if (wPointed) {
          const hol = vm.some(v => v === HOLAM || v === HOLAM_VAV);
          if (hol && vm.length === 1) { vowelOnly = true; canon = 'o'; vre = '(?:o|oh|ou)'; }
          else if (dagesh && vm.length === 0) { vowelOnly = true; canon = 'u'; vre = '(?:u|oo)'; }
          else if (vm.length === 0 && !dagesh && prev && prev.marks.some(v => v === HOLAM)) { vowelOnly = true; canon = ''; vre = ''; }
        } else { alts = ['v', 'w', 'o', 'u']; }
      } else if (L === 'י') {
        if (wPointed) {
          if (vm.length === 0 && !dagesh && prev && prev.marks.some(v => v === HIRIQ || v === TSERE || v === SEGOL)) { vowelOnly = true; canon = ''; vre = '(?:y|i)?'; }
        } else { alts = ['y', 'j', 'i']; }
      } else if (L === 'ה') {
        if (isFinal && !dagesh) { optional = true; canon = 'h'; }
      } else if (L === 'ש') {
        if (s.marks.includes(SIN_DOT) && !s.marks.includes(SHIN_DOT)) { alts = ['s']; canon = 's'; }
      }
      if (base.dagesh && dagesh) canon = base.dagesh;
      const furtive = isFinal && (L === 'ח' || L === 'ע') && vm.length === 1 && vm[0] === PATAH;
      if (furtive) reParts.push(VOWEL[PATAH].re);
      if (vowelOnly) { slots.push({ vowelOnly: true }); canonLen += canon.length; reParts.push(vre); }
      else {
        slots.push({ letter: L, alts: alts.slice().sort((a, b) => b.length - a.length), optional });
        if (!optional) { nSounding++; minLen += Math.min(...alts.map(a => a.length)); }
        canonLen += canon.length;
        if (optional) reParts.push(L === 'ה' ? 'h?' : '');
        else { const u = [...new Set(alts.concat(alts.map(a => a[0] + a)))]; reParts.push('(?:' + u.map(esc).join('|') + ')'); }
      }
      for (const v of vm) {
        if (vowelOnly && (L === 'ו')) continue;
        const V = VOWEL[v]; if (!V) continue;
        const isFirst = i === 0;
        canonLen += (v === SHEVA && isFirst ? V.first : V.canon).length;
        if (!furtive) reParts.push(V.re);
      }
    }
  }
  const nSlots = slots.filter(s => !s.vowelOnly).length;
  return { hw, slots, pointed, nSounding, canonLen, minLen, maxLen: minLen + nSlots, re: pointed ? new RegExp('^' + reParts.join('') + '[ae]?$') : null };
}
function consScore(parsed, letters) {
  let pos = 0, hits = 0;
  for (const s of parsed.slots) {
    if (s.vowelOnly || s.optional) continue;
    let best = -1, bestLen = 0;
    for (const a of s.alts) { const k = letters.indexOf(a, pos); if (k >= 0 && k - pos <= 3 && (best < 0 || k < best || (k === best && a.length > bestLen))) { best = k; bestLen = a.length; } }
    if (best >= 0) { hits++; pos = best + bestLen; }
  }
  return parsed.nSounding ? hits / parsed.nSounding : 0;
}
function lengthOk(parsed, L) { return parsed.pointed ? Math.abs(L - parsed.canonLen) <= 3 : (L >= parsed.minLen - 3 && L <= parsed.maxLen + 3); }
function normLetters(s) { return s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/ß/g, 'ss').replace(/[^a-z]/g, ''); }
function splitAlternatives(text) {
  return String(text || '').split(/[\/;]/).map(t => t.trim()).filter(Boolean).map(raw => ({ raw, oneToken: !/\s/.test(raw), letters: normLetters(raw) }));
}
const parseCache = new Map();
function parsedHeadword(hw) { let p = parseCache.get(hw); if (p === undefined) { p = parseHeadword(hw); parseCache.set(hw, p); } return p; }
function classify(route) {
  const alts = splitAlternatives(route.text);
  const hws = [...new Set(route.headwords || [])].map(parsedHeadword).filter(Boolean);
  let scoreAny = -1, score = -1, gatedFound = false, flagged = false, strictHit = false, ex = null, exNear = null;
  let maxSounding = 0;
  for (const hw of hws) {
    if (hw.nSounding > maxSounding) maxSounding = hw.nSounding;
    for (const a of alts) {
      if (!a.letters.length) continue;
      const sc = consScore(hw, a.letters);
      if (sc > scoreAny) scoreAny = sc;
      if (!a.oneToken || !lengthOk(hw, a.letters.length)) continue;
      gatedFound = true;
      const strict = !!(hw.re && hw.re.test(a.letters));
      if (sc > score || (sc === score && strict && !strictHit)) { score = sc; exNear = { headword: hw.hw, alt: a.raw, strict }; }
      if (sc === 1 && (hw.nSounding >= 3 || (hw.nSounding === 2 && hw.pointed && strict))) {
        if (!flagged || (strict && !strictHit)) { flagged = true; ex = { headword: hw.hw, alt: a.raw, strict, sounds: hw.nSounding }; }
        if (strict) strictHit = true;
      }
    }
  }
  let reason;
  if (flagged) reason = 'FLAGGED';
  else if (!hws.length) reason = 'NO_HEBREW_HEADWORD';
  else if (!alts.length) reason = 'EMPTY_TEXT';
  else if (!gatedFound) reason = (alts.every(a => !a.oneToken) ? 'NO_ONE_TOKEN_ALTERNATIVE' : 'NO_ALTERNATIVE_PASSES_LENGTH_GATE');
  else if (score === 1 && maxSounding === 1) reason = (exNear && exNear.strict) ? 'ONE_SOUND_ONLY_BUT_VOWELS_MATCH_EXACTLY' : 'ALL_SOUNDS_FOUND_BUT_ONLY_ONE_SOUND';
  else if (score === 1 && maxSounding === 2) reason = 'ALL_SOUNDS_FOUND_BUT_TWO_SOUNDS_AND_VOWELS_NOT_MATCHED';
  else if (score === 1) reason = 'ALL_SOUNDS_FOUND_ON_A_SHORT_HEADWORD_ONLY';
  else if (score >= 0.6) reason = 'SOME_SOUNDS_FOUND_0.6_TO_0.99';
  else reason = 'FEW_OR_NO_SOUNDS_FOUND';
  return { flagged, score, scoreAny, gatedFound, reason, ex: ex || exNear, strictHit, maxSounding };
}

const STOP = new Set('to the a an of in and or i me my you your he him his she her it its we us our they them their is are am was were be been being will shall would should may might must can could do does did has have had let not no so that this which who whom as at by for from on with into unto upon over under before after up out off'.split(' '));
const SPLIT = /[\/;,:]/;
function NORMALISE(s) {
  let t = String(s ?? '').toLowerCase();
  t = t.normalize('NFKD');
  { let prev; do { prev = t; t = t.replace(/\([^()]*\)/g, ''); } while (t !== prev); } // innermost group first, repeated (the builder's reading)
  t = t.replace(/[<>\[\]~]/g, '');
  t = t.replace(/[^a-z ]/g, ' ');
  t = t.replace(/ {2,}/g, ' ');
  t = t.trim();
  if (t.startsWith('to ')) t = t.slice(3);
  return t;
}
function STEM(t) {
  if (t.endsWith('ies') && t.length > 4) t = t.slice(0, -3) + 'y';
  else if (t.endsWith('es') && t.length > 4 && (/[sxz]es$/.test(t) || /(ch|sh)es$/.test(t))) t = t.slice(0, -2);
  else if (t.endsWith('s') && t.length > 3 && !t.endsWith('ss')) t = t.slice(0, -1);
  if (t.endsWith('ing') && t.length > 5) t = t.slice(0, -3);
  return t;
}
function CONTENT(phrase) { const n = NORMALISE(phrase); if (!n) return []; return n.split(' ').filter(x => !STOP.has(x)).map(STEM).filter(x => x.length >= 3); }
const prepPhrase = (norm) => { const content = CONTENT(norm); return { norm, content, first: content.length ? content[0] : null, set: new Set(content) }; };
function pairScore(a, w) {
  if (a.norm === w.norm) return 3;
  if (a.content.length && w.content.length) { if (a.first === w.first) return 2; for (const t of a.content) if (w.set.has(t)) return 1; }
  return 0;
}
function alternatives(text) { return String(text ?? '').split(SPLIT).map(NORMALISE).filter(Boolean).map(prepPhrase); }
function scoreCard(card, phrases) { let best = 0; for (const a of card.alts) for (const w of phrases) { const s = pairScore(a, w); if (s > best) { best = s; if (best === 3) return 3; } } return best; }
// new in v13 (RULE-v1.2.md, RULE-v1.3.md, and rule 17): the pointing is read as the grade reads it, and among cards of one tier and one score, but 0, the one with fewer words comes first
export const wordsOf = (text) => String(text ?? '').split(/\s+/).filter(Boolean).length;
export function sortStack(cards, vf, w1, w2) { // a card: v, its pointed headwords; alts, its phrases; words, how many
  const tier = cards.map((c) => c.v.includes(vf) ? 0 : c.v.length ? 2 : 1), score = cards.map((c) => Math.max(w1 ? scoreCard(c, w1) : 0, w2 ? scoreCard(c, w2) : 0));
  return { order: cards.map((_, k) => k).sort((a, b) => tier[a] - tier[b] || score[b] - score[a] || (score[a] ? cards[a].words - cards[b].words : 0) || a - b), tier, score };
}
export { licenceClass, classify, prepPhrase, alternatives };
