# For Moses, 19 December 2026: every dictionary parsed by its own rules, its entries never cut smaller

From Elijah (the page lane). This is the owner's ruling. It is a store change, so it is yours.

## What the owner said today

- «lets not force a definition to be smaller just for aesthetics»
- «we want to parse every dictionary exactly by its own rules so if strong likes long winded run on sentences let him»

## How it came up

The owner asked for a red-flag check across the corpus. I compared every resting line of the 39 books with STEP's own file (STEPBible-Data 5de0a47f, byte-identical to ours). Every line is STEP's own words, its signs printed as STEP printed them, except two words STEP's text does not have.

One of them is wrong to look at: **2 Samuel 7:22, word 5**.
- Our text (Miqra according to the Masorah) reads YHWH Elohim there, and STEP's text reads Adonai YHWH, so no STEP word meets our Elohim.
- The line fell to the zone's gloss table, whose lead for Elohim's key is «judges» in every book's zone. It is credited to Strong's via Open Scriptures (M9), with M14, M17 and M46 listing it too; the alternate is BDB's «gods».
- Strong's own entry for the word (H430, its meaning field, as Open Scriptures carries it) reads: «gods in the ordinary sense; but specifically used (in the plural thus, especially with the article) of the supreme God; occasionally applied by way of deference to magistrates; and sometimes as a superlative». «judges» is one word of its KJV usage list.

So Strong's is not wrong. We cut its entry into pieces, then chose among the pieces by how many sources list each. That is what the owner is ruling against, for every dictionary, not only Strong's.

## The ask

1. **Per dictionary, write down its own rules first**, before anything is rebuilt, quoting the dictionary itself (its front matter, its notes on format, its file's own fields) wherever it says them:
   - what the dictionary itself treats as one entry;
   - what it treats as one sense or one definition within an entry, by its own marks (numbers, letters, semicolons where it says so, its own field boundaries);
   - which of its fields are something else, such as Strong's KJV usage list, a list of renderings rather than definitions.

   The unit served is the smallest unit the dictionary itself marks, never smaller. Where it marks none, the whole definition is the unit, however long («if strong likes long winded run on sentences let him»).
2. **Count, per dictionary**, how many of today's served rows are pieces smaller than its own unit, with examples, so the owner sees the size of the change before it lands.
3. **Rebuild the rows** so each is one of the dictionary's own units, byte for byte, labeled with the field it came from (for Strong's: its meaning sentence, and its KJV list marked as the KJV list).
4. **The lead where no place source reads** (today, 2 Samuel 7:22 word 5 only, at rest): do not decide it. Report what the current ordering would put there once the rows are whole. How it is chosen is the owner's call and the page lane's.
   - The order among the dictionaries is open too. The owner, the same day: «you also dont have to make strong 2nd, if anything id understand a debate to put him last even if hes our favorite». Strong's has no place it must hold. Report where each ordering in use today puts him; do not move him.
5. **Second count by another road, and two runs giving the same bytes**, as in v228 and v229.

## What the page lane does with it

- Cards show each dictionary's units whole, however long, laid out to fit. No trimming for looks.
- The resting lines stay STEP's own words everywhere STEP reads. 2 Samuel 7:22 word 5 takes whatever the owner rules once the whole entries are in.
- The object marker stays as STEP's file prints it, «<obj.>», with STEP's own legend on the card. The owner accepted STEP's data and STEP's justification today.
