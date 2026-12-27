// crawl-v1.mjs: 27 December 2026 AD. Corpus lane (Moses). Every chapter of THOT from STEP's own program running on this computer.
// usage: node crawl-v1.mjs <out dir> <switches>. VUPEA for the pieces: V verse numbers, U vowels, P accents, E English vocabulary, A Hebrew vocabulary. VUPN for the plain page with its notes.
import fs from 'node:fs'; const [OUT, SW] = process.argv.slice(2), base = 'http://localhost:8989/rest/search/masterSearch/'; let ref = 'Gen.1', n = 0; const list = [], seen = new Set();
while (ref && !seen.has(ref)) {
  seen.add(ref); const r = await fetch(base + encodeURIComponent(`version=THOT|reference=${ref}`) + '/' + SW); if (r.status !== 200) { console.error(ref, r.status); process.exit(1); }
  const t = await r.text(), j = JSON.parse(t); if (j.errorMessage || !j.value) { console.error(ref, t.slice(0, 300)); process.exit(1); }
  fs.writeFileSync(`${OUT}/${ref}.html`, j.value); list.push([ref, j.reference, j.osisId, j.nextChapter?.osisKeyId]); n++;
  const next = j.nextChapter?.osisKeyId; if (next === ref) break; ref = next; if (n % 200 === 0) console.log(n, ref);
}
fs.writeFileSync(`${OUT}/../chapters-${SW}.json`, JSON.stringify(list)); console.log(n, 'chapters, last', list.at(-1));
