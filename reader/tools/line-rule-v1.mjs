// Synthesis lane · line-rule-v1-a-line-under-a-word-is-a-reading-never-an-entry
// LEDGER: -
// no frame letter. The one home of the question the line rule asks of a row,
// and of the order it puts a line's pool in. It reads what it is handed and
// writes nothing.
//
// THE RULE (the lead's decisions 1 and 3 of 23 December 2026 AD, ship 45). A
// line under a word is a reading, never an entry. Since the reissued store
// (relay v246) a row is its source's whole entry, so the oldest row of a key is
// often a page of a dictionary. A row that is an entry, a definition or a list
// stands behind every row that is a gloss, on every line; among glosses the
// order is what it was. Where nothing but entries stands, the line reads what
// the same order gives.
//
// HOW A ROW SAYS WHAT IT IS. The corpus lane names the field a row's text
// came from in slot 11: «the entry, whole» (Brown-Driver-Briggs), «meaning
// (<meaning>), whole», «definition with its derivation …» and «King James
// usage list …, not a definition» (Strong's), «the synset's definition …»
// (the two wordnets). Two of its names are glosses: «gloss (…)» and «one
// expansion of the abbreviation». A row with none is what it was, a gloss as
// its source gives it. A row of the UBS dictionary carries its definition as
// its text and its glosses beside it (slot 10, ubs), and reads on a line by
// its glosses, which is the store's to give (readingsOf,
// tools/gloss-store-v1.mjs); it names no field, so it stands among the
// glosses. Where UBS gives its meaning no gloss yet («NO DATA YET», ten rows
// of relay v246) the row reads its definition, and a definition is no gloss.
// Davidson's rows (M97) name no field, and the source names itself: its label
// in the store's index is «Davidson 1855 Analytical Hebrew and Chaldee Lexicon
// ... exact English definitions v1» («father of a great multitude, lit. father
// great of (i. e. as to) multitude ...» under Abraham), so its rows are
// definitions.
//
// A MEANING OF ANOTHER WORD IS NO READING OF THIS ONE (23 December 2026, ship
// 45; the review of the letters). unfoldingWord's lexicon takes its meanings
// from Brown-Driver-Briggs, and where the entry behind a row opens with
// another word than the row's own, the corpus lane says which in the row's
// facts (slot 10, bdb_word; 210 rows of relay v246). Dated 1906, those rows led
// 399 lines: the Targum's «arm» read «Ethan the Ezrahite, and Heman, and
// Calcol, and Darda, the sons of Mahol». Such a row stands behind the glosses
// too; no key of the store has one and no other gloss.
export const LINE_RULE_ID = "line-rule-v1-a-line-under-a-word-is-a-reading-never-an-entry";
export const FIELD_SLOT = 11;
const GLOSS_FIELDS = /^(gloss|one expansion)\b/u;
/** The sources whose own name says their rows are definitions, by the store's id. */
export const DEFINITION_SOURCES = Object.freeze(["M97"]);

/** Whether a row of the UBS dictionary reads its definition: none of its meanings has a gloss yet. */
export const readsItsDefinition = (row) => { const u = row[10] && typeof row[10] === "object" ? row[10].ubs : null; return Array.isArray(u) && !u.some((x) => (x[1] || []).some((g) => String(g).trim() && String(g).trim() !== "NO DATA YET")); };
/** Whether a row's meaning is of an entry that opens with another word, by the corpus lane's word. */
export const isOfAnotherWord = (row) => !!(row[10] && typeof row[10] === "object" && typeof row[10].bdb_word === "string" && row[10].bdb_word);
/** Whether a store row's text is an entry, a definition or a list: by the field the corpus lane says it came from, by
 *  the source's own name, a UBS meaning with no gloss yet, or a meaning of another word. The page carries this under the
 *  same name. */
export const isEntryRow = (row) => (typeof row[FIELD_SLOT] === "string" && !GLOSS_FIELDS.test(row[FIELD_SLOT])) || DEFINITION_SOURCES.includes(row[3]) || readsItsDefinition(row) || isOfAnotherWord(row);

/** The readings of `rows` some gloss row gives, as `keyOf` writes a reading's key. `readingsOf` is the store's. */
export const glossKeys = (rows, readingsOf, keyOf) => {
  const out = new Set();
  for (const row of rows || []) if (!isEntryRow(row)) for (const t of readingsOf(row)) out.add(keyOf(t));
  return out;
};

/** A pool as a line reads it: every reading a gloss row gives, then the rest, each part in the pool's own order. A
 *  pool the store already put so comes back as it was. */
export const glossesFirst = (pool, rows, readingsOf, keyOf) => {
  const g = glossKeys(rows, readingsOf, keyOf), is = (e) => g.has(keyOf(e.text));
  return [...pool.filter(is), ...pool.filter((e) => !is(e))];
};
