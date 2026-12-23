# The lattice v13: the rule

23 December 2026 AD. Corpus lane (Moses). Written before the builder.

The lattice says, for every word of the 39 books, which keys it is read by, which readings stand at each key, how each reading's pointing meets the word's, and which readings name this very verse. v12 was made in September over cards: a card was one English text, cut to pieces, with every source that had it joined on it. The reissued store `3f355ab8a0d0` has whole rows, one source each. v13 is v12's words over that store's rows. It replaces v12, the delta of v208 and the lost tag of the read words, and nothing is laid over it.

## 1. The words

1. Every line of v12 stands, in its order, with every fact it has about the word itself: the ink, the readings of the word, the keys, the pieces, the maqaf parts, the spans, the lemma, Leningrad, the counts of the keyword and of the corpus. What v12 said about cards is worked out again, and only that.
2. One piece gets back the tag it had lost: Genesis 14:17, position 4253, 4965, the first piece. It is H3540, «Kedor-laomer» in TAHOT, as the read words' own list has it.

## 2. The cards

3. **A card is a row of the store.** One row, one card, one source. Nothing is cut and no two sources are joined. A source that numbers its senses has a card for each sense, because the store has a row for each. BDB and Strong have one card an entry or a list.
4. `cards-v13` has one line for each key that a word, a piece, a lemma or a span of the text names and the store has: the rows in the store's own order, each by rank, source and the first 16 hex of the sha256 of its text. **A card index is the place in that list, from 0.** Text, headwords, year and facts are the store's and are not written again.
5. `translit` on that line lists the cards whose words are only the Hebrew spelled in English letters. The rule is the strict one of v12, unchanged, on the row's text and headwords.
6. `sources-v13` gives each source of the store its licence class and its declared corpus, by v12's own tables.

## 3. The grades

7. The grade of a card at a spelling is the page's own: pointing grade v5, from the row's own headwords and the pointed word. m, the pointing agrees. x, it does not. n, the source does not point the word.
8. A grade depends on the key and the pointed word and on nothing else, so it is written once: `grades-v13` has one line for each key and pointed word that meet in the text, with one letter for each card in card order. For a span the pointed word is the span as the text writes it.
9. The word that is graded is the text's word, so its first letter is read both ways as v5 reads it.

## 4. The readings that name the verse

10. Two sources translate the text word by word: STEP's TAHOT, M4, and MACULA, M3. A record of either stands in the verse that the word numbering v1.1 ties it to. A record that no word of our text ties names no verse. This is the rule of v208.
11. A card names a verse when M4 or M3 has, in that verse, the same key with the same English, and the card is a row of that source or its fact `also` names that source. `also` is how the store says that a word-by-word source reads the same words and has no row of its own.
12. Every reading of M4 and M3 that stands in a verse must have a card at its key. If one has none, the build stops, but where the key is in no line of the text.
13. `names_this_verse` on a word's reading and on a span lists the card indexes.

## 5. The lemma's order

14. As in v12, where MACULA's lemma has another key than the word, the lemma's cards are put in an order: the pointing first, then how well the English meets the two witnesses at this place, MACULA's English and TAHOT's.
15. The score is lemma sort v3's, unchanged: 3 the same phrase, 2 the same first word, 1 any word shared, 0 none. A row's phrases are its text parted at `/ ; , :`, for the score only.
16. **One step is new.** v12's cards were single phrases. Now a whole entry of BDB with two hundred phrases scores 3 as easily as the row that says just that word, and it would come first by rank. So among cards of one tier and one score, the one with fewer phrases comes first, and then the store's order.
17. The pointing is read by the same form as the grade, so qamats qatan and the first dagesh of a headword do not part a lemma from its entry.
18. An order depends on the key, the pointed lemma and the witnesses, so it is written once: `lemma-sorts-v13` has a line for each, and the lemma on the word names its line in `sort`, from 0. The line has the order, and the tier and the score of each card.

## 6. The counts

19. `route_count`, `whole_route_count`, `combined_route_count` and the lemma's `key_cards` count cards of this store. `gaps` is worked out again from them by v12's own rule.

## 7. The check

20. A second script in another language works out cards, grades, names, orders and counts again from this rule, and holds every word of v13 against v12's.
21. The grades are held against the page's own module.
22. Two runs give the same bytes.
