// davidson-hand.mjs: 22 December 2026 AD. Corpus lane (Moses). Where Davidson's 45 articles are cut into his own numbered senses, written by hand from the articles as v242 typed them.
// usage: node davidson-hand.mjs <davidson-articles-by-hand-v1.json> <out davidson-senses-v1.json>
import fs from 'node:fs'; const [A, OUT] = process.argv.slice(2), arts = JSON.parse(fs.readFileSync(A, 'utf8'));
const HAND = { // [head, [sense, stem, text, more]…] where his numerals alone do not say it
  7: ['', ['the name', null, 'father of glory, הוּד i. q. הוֹד', { name: 1, after: 'm. 1 Ch. 8. 3.' }]],
  25: ['', ['the name', null, 'father of a great multitude, lit. father great of (i. e. as to) multitude, for אַב רַב הָם see הָם, R. הָמָה', { name: 1 }], ['the only one', null, 'the Father and founder of the Hebrews, called אַבְרָם (father of height) before the covenant by circumcision, Ge. 17. 5.', { name: 1, head: 'masc.' }]],
  20: ['', ['the name', null, 'father of song, שׁוּר i. q. שִׁיר', { name: 1 }], ['the only one', null, 'a man of the posterity of Judah.', { name: 1 }]],
  27: ['masc.', ['the only one', null, 'green ears of corn.'], ['the only one', null, 'חֹדֶשׁ הָאָבִיב month of green ears, viz. the month in which the earing of the barley took place, beginning with the new moon of April.', { phrase: 'חֹדֶשׁ הָאָבִיב' }]],
  28: ['fut. יֹאבַד', ['I', null, 'to stray, wander, be lost.'], ['II', null, 'to perish, const. with לְ and מִן of the person.'], ['I', 'Piel', 'to cause to stray, to disperse.'], ['II', 'Piel', 'to cause to perish, to destroy.'], ['the only one', 'Hiph.', 'הֶאֱבִיד fut. once, אֹבִידָה (q. v.) causat. of Kal i. q. Piel.']],
  29: ['masc.', ['the only one', null, 'destruction, ruin. Nu. 24. 20, 24.']],
  33: ['Kal not used; cogn. רָצַץ.', ['the only one', 'Po.', 'to break in pieces, to destroy, Je. 5. 17.'], ['the only one', 'Pu.', 'pass. Mal. 1. 4.']],
  35: ['less frequently שַׁ· (before gutturals dag. forte is omitted, once שָׁ) and rarely שְׁ, a pref. i. q. אֲשֶׁר fr. which it is abbreviated, אֲ being dropped by aphaeresis and ר assimilated to the next letter.',
    ['I a', null, 'who, which, what;', { head: 'a relative pronoun' }], ['I b', null, 'as a mere sign of relation, as שָׁם—שֶׁ· whither, comp. Ec. 1. 7;', { head: 'a relative pronoun' }], ['I c', null, 'followed by לְ, שֶׁלְּ equivalent to the genitive, Ca. 1. 6; 3. 7.', { head: 'a relative pronoun' }],
    ['II a', null, 'that; עַד שֶׁ· till that; כִּמְעַט שֶׁ· scarcely that;', { head: 'as a relative conj.' }], ['II b', null, 'so that, Ec. 3. 14;', { head: 'as a relative conj.' }], ['II c', null, 'because that, for; שַׁלָּמָה for why?', { head: 'as a relative conj.' }],
    ['III', null, 'with prefixes, בְּשֶׁ· because that; כְּשֶׁ· as, also as, when.']],
  36: ['', ['the only one', 'Pi.', 'to make boil, Eze. 24. 5.'], ['the only one', 'Pu.', 'to boil, metaph. for to be agitated, Job 30. 27.'], ['the only one', 'Hiph.', 'i. q. Pi. Job 41. 23.']],
  37: ['masc. d. 6 (§ 35. r. 5)', ['the only one', null, 'a boiling, Eze. 24. 5.']],
  38: ['', ['the only one', null, 'to bind, yoke, or harness, Mi. 1. 13.']],
  39: ['masc. (pl. רְתָמִים)', ['the only one', null, 'the broom, Spanish retama. Jerome the juniper.']],
  40: ['', ['the only one', 'Niph.', 'to be bound, Ec. 12. 6, Keri.'], ['the only one', 'Pu.', 'id. Na. 3. 10.']],
  41: ['masc.', ['the only one', null, 'a chain, Eze. 7. 23.']],
  42: ['fem. pl.', ['the only one', null, 'chains, Is. 40. 19.']],
  44: ['fut. יִשְׁאַב', ['the only one', null, 'to draw water.']],
  45: ['masc. only pl. מַשְׁאַבִּים', ['the only one', null, 'watering-troughs, or watering places, Ju. 5. 11.']] };
const NAME = new Set(['32 IV', '34 I', '34 III']), out = [], left = [], stop = (m, x) => { console.error('stop:', m, x); process.exit(2); };
arts.forEach((a, i) => { if (a.as) { out.push({ article: i, key: a.key, as: a.as }); return; }
  const P = a.printed; let head, senses;
  if (HAND[i]) { const [h, ...l] = HAND[i]; head = h; senses = l.map(([sense, stem, text, more]) => ({ sense, ...(stem ? { stem } : {}), text, head: h, ...more })); }
  else { const p = P.split(/—(?:Hence, )?([IVX]+)\. /u), nm = p[0].match(/^\(([^()]*)\) ?(.*)$/u); senses = []; head = nm ? nm[2] : p[0];
    if (nm) senses.push({ sense: 'the name', text: nm[1], name: 1 });
    if (p.length === 1) { const g = head.match(/^((?:masc|fem|m)\.) (.+)$/u); if (!g) stop('no sense', [i, P]); senses.push({ sense: 'the only one', text: g[2], head: g[1], ...(nm ? { name: 1 } : {}) }); }
    else for (let k = 1; k < p.length; k += 2) senses.push({ sense: p[k], text: p[k + 1], head, ...(nm || NAME.has(i + ' ' + p[k]) ? { name: 1 } : {}) }); }
  let at = 0, rest = ''; for (const s of senses) { if (!s.head) delete s.head; const n = P.indexOf(s.text, at); if (n < 0) stop('a sense is not as printed', [i, s.text]); rest += P.slice(at, n) + '|'; at = n + s.text.length; } rest += P.slice(at); left.push([i, rest]);
  out.push({ article: i, key: a.key, word: a.word, leaf: a.leaf, page: a.page, column: a.column, senses }); });
fs.writeFileSync(OUT, '[\n' + out.map(o => JSON.stringify(o)).join(',\n') + '\n]\n'); for (const l of left) console.log(l[0], l[1]); console.log('senses', out.reduce((a, o) => a + (o.senses?.length || 0), 0));
