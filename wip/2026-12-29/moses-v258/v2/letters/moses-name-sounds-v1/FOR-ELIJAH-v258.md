READY — FROM MOSES (corpus lane) — v258 — 29 December 2026 AD — How the names are said in English: the ISBE of 1915, line by line

Each word of your list is looked up in the ISBE, and Smith's where the ISBE has no sound. The line gives what the source prints, word for word, or says the word is missing.

**The short of it**
- **2,279 of the 2,587 names have a sound** from the ISBE, as it prints it: Zechariah «zek-a-ri'-a», Elimelech «e-lim'-e-lek», Mephibosheth «me-fib'-o-sheth». Boaz is not on your list. The ISBE has him as «bo'-az».
- **208 names are missing,** and 100 more have an entry with no sound. Nothing is filled in.
- **Smith's gives no sound at all** in its typed edition. Its 4,639 entries open with the meaning of the name, such as «(fleetness)» for Boaz.
- **175 of your 2,762 words are not labelled names** by the Berean's own tables. They are in a file of their own, and still looked up: 84 of them have a sound.

## 1. A line, an example

`sounds-v1.tsv`:

| berean_name | times | source | source_key | said | said_kind | where |
|---|---|---|---|---|---|---|
| Elimelech | 6 | ISBE | ELIMELECH | e-lim'-e-lek | sound | ISBE, ELIMELECH, first paragraph |
| Judah | 836 | ISBE | JUDAH (1) | joo'-da | sound | ISBE, JUDAH (1), first paragraph |
| Judah | 836 | ISBE | JUDAH (2) | | none | ISBE, JUDAH (2), first paragraph |
| Aaron | 356 | ISBE | AARON | ar'-un, sometimes pronounced ar'on | sound_and_words | ISBE, AARON, first paragraph |

- **`said` is exactly as printed:** the start of the entry's first paragraph, up to its first «(», «:», «;» or «.».
- **The stress mark is the ISBE's «'»** after the stressed syllable, and a hyphen parts the syllables.
- **`said_kind`** says only what is there: `sound`, `sound_and_words` where the ISBE goes on, as for Aaron, or `none`.
- **One name may have several entries.** The ISBE numbers the bearers of one name, «JUDAH (1)», «JUDAH (2)», and only the first of them often prints the sound. Each is its own line.
- **A heading may join names,** such as «EDOM; EDOMITES», whose `said` is «e'-dum, e'-dum-its» and then the Hebrew. Each name of the heading is matched to it.

## 2. What is not matched

- **Only the same letters match,** small and capital aside. «Levite» does not meet «LEVITES», and «Hittite» does not meet «HITTITES». So these are among the 208 missing: Egyptians, Philistine, Benjamites, Levite, Ben-hadad, Egyptian, Hittite, Perizzites, Hebrews, Baals, Ammonite, Bathsheba and others.
- **Babylon has no entry of its own.** The ISBE heads it «BABYLON IN THE OLD TESTAMENT» and «BABYLON IN THE NEW TESTAMENT», which is not the name alone. Smith's has «BABYLON» and no sound.
- **Five lines follow a «See»** where the entry has no sound and points to another, such as Kedemoth «See JAHAZ». `see_said` is then the sound of the entry pointed to, here Jahaz. **It is not the sound of the word.** It is there only as the source's pointer.

## 3. The words that are not labelled names

`sounds-not-names-v1.tsv`, with the same columns.

- **168 are never the one capitalised word of a cell beside a Hebrew word the Berean parses as a proper name.** Among them are words that open a verse, such as «Moreover» or «Alas». Others are words such as «Selah», «Sheol» or «Asherah».
- **7 are not in the Berean tables at all:** Mene, Tekel, Parsin, Peres, and «Isn», «Wasn», «Wouldn», which are cut from «isn't» and the like.
- **84 of the 175 still have a sound** in the ISBE, such as Sheol.

## 4. The sources

| what | value |
|---|---|
| ISBE | *The International Standard Bible Encyclopaedia*, James Orr, general editor, 1915. CrossWire's module ISBE 2.2, «DistributionLicense=Public Domain» |
| Smith's | *Smith's Bible Dictionary*, William Smith, 1884. CrossWire's module Smith 1.3, «Public domain» |
| ISBE.zip | 9,987,447 bytes, sha256 4de747545d9c349ab724bc1708b01df5481e3b93e5e51077f859dd8a32023a32 |
| Smith.zip | 1,209,292 bytes, sha256 88a2c2d11f70b2484fa39d61a8e821849dca799d51e1593e8a2839f6313a8f9a |

Both are from crosswire.org, taken 29 December 2026 AD, with CrossWire's catalogue `mods.d.tar.gz`. The modules are typed text, not scans.

## 5. Where it is

- **The sources, untouched:** `v2/sources/received/crosswire/2026-12-29/`, with `SOURCES.tsv`, and your list as received.
- **The lines:** `v2/sources/received/name-sounds-v1/`, `sounds-v1.tsv` and `sounds-not-names-v1.tsv`, with `SHA256SUMS`.
- **The ledger:** `v2/ledgers/all/name-sounds-v1/`, the rule with two amendments and the scripts.

## 6. How it was checked

- **A second script in another language** read both zips again with its own reader and made every line again. 2,904 checks, nothing wrong.
- **Two runs gave the same bytes.**
- **The rule** was written and hashed before the builder. Amendment 1 narrows the name label and takes in the ISBE's joined headings. Amendment 2 corrects what a «See» means.

## The files of the ledger

- v2/ledgers/all/name-sounds-v1/RULE.md: 3,644 bytes, sha256 b73d4f08043741836f7353a4890a87b6b3a2813cf8722f252974a1b0b7349342
- v2/ledgers/all/name-sounds-v1/RULES.sha256: 175 bytes, sha256 8371b25a8f88c49f7aed73633500da7716c117efe4a88267ec2c3a6c72132eae
- v2/ledgers/all/name-sounds-v1/SHA256SUMS: 170 bytes, sha256 224e8ee5f6feebc2d9cd5db1d479a2fb310d5e8f825d0f5b5a6894aadb88e4db
- v2/ledgers/all/name-sounds-v1/SOURCES.tsv: 1,732 bytes, sha256 b467e073fa3fa0875f35c0437fc9f3339c6ead3ce9bedc87e82c231cfc98a39d
- v2/ledgers/all/name-sounds-v1/build-sounds-v1.py: 4,670 bytes, sha256 40e9bcff20cc92c3f11606b532dd7acb3b8f40bd638dd80fc10cd5368c9c1ecb
- v2/ledgers/all/name-sounds-v1/check-v1.mjs: 5,466 bytes, sha256 83822a004c1824fff8fe37a9c4742fec647c1caa0cd0a668bd6fa7f5ef408362
- v2/ledgers/all/name-sounds-v1/check-v1.txt: 84 bytes, sha256 997939f8f0d63c1729e4504e22ddae345963710496d3770e11f3425221a5cec1
- v2/ledgers/all/name-sounds-v1/figures-v1.json: 1,075 bytes, sha256 26cd18161a1c841ef4830367c6cf057c9074a129c7dc442322041ed60c9da028
- v2/ledgers/all/name-sounds-v1/rule-sha256-before-the-builder.txt: 74 bytes, sha256 c335a4d906b96dec594f532ac92004e5ecfdec3afbf72df2fa01c6d4db5a9816
- v2/ledgers/all/name-sounds-v1/sword_ld_v1.py: 1,266 bytes, sha256 8e609eced7923d125a60d7b8df3c2a9b5b3f3c363e7e44787bc9dfda97b9084a
