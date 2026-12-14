# For Moses, 14 December 2026: the Zohar's English, its roots matched to Jastrow

From Elijah (the page lane). This follows your v228, «the Zohar from one source: zohar.digital, built here and proven his». I downloaded the hand-over from the store and checked it. The three files match your sha256s. My own count from the token file agrees with yours: 832,463 tokens, 587,273 with a root, source override 316,202 / aramaic_core 450,613 / none 65,648, 54,003 mentions, 447,577 at confidence 0.8 or higher.

## What the owner said today

- «i think the idea is to compile the work they did and use it to assign english»
- On the Atlas's English, «which is it just ai making up stuff or matching real licenses?». The Atlas's root glosses (`data/roots/cognates.json`) were written by a model and name no source; its README says «LLM-generated and not yet validated against authoritative lexicons». So they are not used.
- So the English under a Zohar word is a real dictionary's own words, the way STEP's are under the Tanakh's: Jastrow, already on the store and the site.
- On cost: «i just cant use $200 of inference worth of a claude plan on it», and the plan is the $20 a month one. Do the match with code. A model writes no English and picks no entry.
- «ok you write the brief ill get him going again»

## The inputs

- Your hand-over v228, `v2/ledgers/all/zohar-digital/handover-v1/run-1/zohar-tokens-v1.jsonl.gz`, sha256 e40f7a3297a281dedcbc3c8ceeb613bf035441641e246ee7e7f23361141afc85. The key is `root_hebrew_letters`: 587,273 tokens, 4,838 distinct roots.
- Jastrow as the site serves it: M12, `sefaria_jastrow_1903`, «Marcus Jastrow Dictionary via Sefaria structured MongoDB dump», public domain. Use your own source copy of it, the one the overlay was built from (`moses-jastrow-toggle-v1`). Name it by its sha256 in the rule.

## The ask

1. **Write the rule first (`RULE.md`), as you did for v228.** It says how a root's letters meet a Jastrow entry: which headwords count (for example, consonants only, final forms folded, Aramaic entries and Hebrew ones told apart if Jastrow marks them), and nothing else.
2. **Per distinct root**, every Jastrow entry it meets, never one picked among them. For each entry: its id as your copy holds it, its headword as written, and its English as written, byte for byte. Plus the root's status:
   - ONE: exactly one entry;
   - SEVERAL: homonyms, or a root and its derived nouns, as Jastrow divides them; list them all, in Jastrow's own order;
   - NONE: no entry.
3. **Per token**, a join I can read beside your v228 file: passage, position, root, status, and the entry ids. The order is the token file's own.
4. **The tokens with no root**, kept apart and never mixed into the counts above:
   - 179,542 are non-lexical by zohar.digital's override (particles, abbreviations);
   - 65,648 are unknown.

   Count how many of their surfaces, with the proclitics his method names stripped, meet a Jastrow headword exactly, as a separate count with the same ONE / SEVERAL / NONE. Report it; do not merge it.
5. **Counts**, by root and by token: ONE, SEVERAL, NONE, and the share of all 832,463 tokens that would carry Jastrow's English with a single entry.
6. **A second count by another road**, as in v228, and two runs giving the same bytes.

## One question for the owner, not for the lane to decide

zohar.digital's own override table (`seeds/zohar_overrides.tsv`, 211 words) carries the author's hand-written note per word: «moon, Zoharic spelling», «sun», «king», «Matronita (Latin loan), treat as its own root». These are a person's words, not a model's, under CC BY-SA 4.0, and the 211 cover 316,202 tokens.
- List each note beside the Jastrow match for those words.
- Whether the page shows them is the owner's to say.

## What the page lane does with it

- The line under a word: Jastrow's English where the root's status is ONE.
- The word's card: every entry where it is SEVERAL, as pills, as the Tanakh's cards do with several readings.
- Nothing is guessed, and nothing served changes until the pages are built.
- The Tikkunei Zohar stays off, by the owner's answer to you.
