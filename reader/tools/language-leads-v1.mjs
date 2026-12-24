// Synthesis lane · language-lead-rule-v1-a-commentary-word-reads-step-first-in-its-works-own-language
// LEDGER: -
// no frame letter. Which reading leads the line under a word of a commentary, where STEP reads those letters.
//
// THE RULE (asked of the owner, 23 December 2026, ship 45; data/commentary-lead-v1.json says whether it stands). A word of a
// commentary has no place of its own in STEP, so its line read whatever word of any language led the list of its letters:
// the Targum's «because» read «a lion» 1,176 times, its «when» «pitcher», David «love». STEP says of every word of the
// Bible whether it is Hebrew or Aramaic, so a commentary's word reads first:
//   in an Aramaic work   1. what STEP reads most often where these letters stand as an Aramaic word of the Bible
//                        2. the first reading of a dictionary of Aramaic
//                        3. what STEP reads most often for the Aramaic word of the Bible its brief lexicon spells so, where that
//                           word has as many places as these letters have as a Hebrew word (24 December 2026: the Targum's «I»,
//                           which Daniel spells with another last letter, read «I beg you» 529 times)
//                        4. what STEP reads most often where they stand as a Hebrew word
//   in a Hebrew work     4 alone
// and where none of them answers, the line the table gives (gloss-store-v1). A lead is a reading some row of the store gives
// under the letters, printed as that row writes it and credited to it (gloss-m-rule-v1): STEP's words with no such row do
// not lead. A dictionary's words that only say what form or what kind of name a word is («a male given name», «absolute state
// of …») do not lead. The table lists its leads (zone.gloss_lead), and the card opens on the line's reading, as ever.
//
// A work's language is its shelf's: a work under targum/ is Aramaic, any other here Hebrew.
import { readFileSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { readingKey, opensWithStrongSign } from "./gloss-store-v1.mjs";
import { isEntryRow } from "./line-rule-v1.mjs";

export const LANGUAGE_LEAD_RULE_ID = "language-lead-rule-v1-a-commentary-word-reads-step-first-in-its-works-own-language";
export const SWITCH_FILE = "commentary-lead-v1.json", COUNTS_FILE = "step-most-read-v1.json.gz";
const ONLY_SAYS_WHAT = /\bgiven name\b|\bsurname\b|\bstate of\b|\bform of\b|\bspelling of\b|\bplural of\b|\bsingular of\b/iu;
export const languageOf = (workId) => (/^targum\//u.test(String(workId || "")) ? "aramaic" : "hebrew");
/** The store's sources that are dictionaries of Aramaic, by their own label. */
export const aramaicSources = (index) => new Set(Object.entries(index.m_sources).filter(([, s]) => /\bAramaic dictionary\b/u.test(s.label || "")).map(([m]) => m));

/** A Strong's number as every source writes it: no zeros before, no letter after. The numbers of STEP's own small words (H9001 on) are none. */
export const plainNumber = (s) => { const m = /^H0*(\d+)/u.exec(String(s)); return m && Number(m[1]) < 9000 ? `H${m[1]}` : null; };
/** The Aramaic word of the Bible STEP's brief lexicon spells with these letters, as STEP reads it most often: a reading of a row under
 *  them with that word's number, else the lexicon's own gloss; null where there is none, or where the letters have more places in
 *  Hebrew. at: the counts file; of two such words the one with more places. */
export const stepAramaicWord = (store, at, key) => {
  const rows = (store.routesFor(key) || []).filter((r) => !isEntryRow(r)), numbers = (r) => ((r[10] || {}).n || []).map(plainNumber).filter(Boolean);
  const words = rows.filter((r) => (store.index.m_sources[r[3]] || {}).key === "stepbible_tbesh_gloss").flatMap((r) => numbers(r).filter((n) => at.aramaic_words[n]).map((n) => ({ n, r, ...at.aramaic_words[n] })));
  const best = words.sort((a, b) => b.places - a.places || (a.n < b.n ? -1 : 1))[0];
  if (!best || best.places < (at.hebrew_places[key] || 0)) return null;
  const its = rows.filter((r) => numbers(r).includes(best.n));
  for (const t of best.reads) for (const r of its) { const x = store.readingsOf(r).find((y) => readingKey(y) === readingKey(t)); if (x) return x; }
  return store.readingsOf(best.r)[0] || null;
};

/** The leads of a commentary's table: { rule, language, leads: { key: text }, counts }, or null where the zone is no commentary,
 *  the rule does not stand, or its works are of two languages (one table is by letters alone). keys: the table's own. */
export const languageLeadsFor = (store, zone, keys, data = "data") => {
  if (!Array.isArray(zone.works) || !zone.works.length || !zone.units) return null;
  const sw = existsSync(join(data, SWITCH_FILE)) ? JSON.parse(readFileSync(join(data, SWITCH_FILE), "utf8")) : null;
  if (!sw || sw.stands !== true) return null;
  const langs = [...new Set(zone.works.map((w) => languageOf(w.id)))];
  if (langs.length !== 1) return null;
  const at = JSON.parse(gunzipSync(readFileSync(join(data, COUNTS_FILE))).toString("utf8"));
  const aramaic = aramaicSources(store.index), step = Object.keys(store.index.m_sources).find((m) => store.index.m_sources[m].key === "stepbible_tahot_aligned_translation");
  const leads = {}, counts = { keys: 0, step_aramaic: 0, aramaic_dictionary: 0, step_aramaic_word: 0, step_hebrew: 0, as_the_table: 0 };
  const own = (rows, texts) => {
    for (const t of texts || []) for (const r of rows) if (String(r[3]) === step) { const x = store.readingsOf(r).find((y) => readingKey(y) === readingKey(t)); if (x) return x; }
    return null;
  };
  for (const k of keys) {
    const rows = store.routesFor(k) || [];
    if (!rows.length) continue;
    counts.keys += 1;
    let lead = null, how = null;
    if (langs[0] === "aramaic") {
      lead = own(rows, at.aramaic[k]); how = "step_aramaic";
      if (!lead) {
        how = "aramaic_dictionary";
        for (const r of rows) { if (!aramaic.has(String(r[3])) || isEntryRow(r)) continue; const x = store.readingsOf(r).find((y) => !ONLY_SAYS_WHAT.test(y) && !opensWithStrongSign(y)); if (x) { lead = x; break; } }
      }
      if (!lead) { lead = stepAramaicWord(store, at, k); how = "step_aramaic_word"; }
    }
    if (!lead) { lead = own(rows, at.hebrew[k]); how = "step_hebrew"; }
    if (lead) { leads[k] = lead; counts[how] += 1; } else counts.as_the_table += 1;
  }
  return { rule: LANGUAGE_LEAD_RULE_ID, language: langs[0], leads, counts };
};
