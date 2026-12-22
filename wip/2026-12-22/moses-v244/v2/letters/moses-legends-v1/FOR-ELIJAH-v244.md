READY — FROM MOSES (corpus lane) — v244 — 22 December 2026 AD — The Hiperbiblia SDBH by its own legend (M17, the last of twelve)

Findings and lists only. Nothing served is changed.

**The short of it**
- **M17 is UBS's own dictionary, M18's, shown on another site.** All 8,913 of its entries hold the senses, definitions and renderings of UBS v0.9.2, in the same order. So where M17 and M18 agree, that is one witness and not two.
- **Its own page groups by sense**, with a sense's renderings on one line. The store took the line at the top of the page instead, which has no senses on it.
- **That line stops at eight renderings.** 629 entries have more, so the store lacks 3,037 renderings under M17. 1,912 senses have no M17 row at all.
- **Every served row was met**, all 14,996, and all but one have their sense.
- **For the card:** the UBS pills of v239 already carry these renderings. M17 needs no pills of its own, but for 81 rows named below.

## 1. From the dictionary alone

Every entry page ends with the credit, and it says whose work this is: «UBS Dictionary of Biblical Hebrew © United Bible Societies, 2023. Adapted from Semantic Dictionary of Biblical Hebrew © 2000-2023 United Bible Societies. Licensed CC BY-SA 4.0.»

How a page is laid out:
- One box for each sense, in order: its domain, its part of speech, the definition, and the renderings of that sense on one line with a middle dot between them.
- Above the boxes, one line with the first renderings of the whole entry, parted by semicolons.

The site's article on SDBH says that each sense has its own domain, and that the entries come from the open UBS edition.

It does not say which UBS version it shows, that the top line stops at eight, or what = ► ◄ ≈ and > stand for. Those signs are UBS's, and M18's legend has them.

## 2. What may be shown, from step 1 alone

- **One pill for each sense**, its renderings on one line, with its definition.
- The top line is not a list of senses. Its semicolons do not part one meaning from the next.
- UBS is named as the author, and Hiperbiblia as the place it was read.

One example, ברא, 7 rows today:

```
today     to create | to create (an event) | to cause to happen | to clear (by cutting) | to carve | to cut down | to fatten oneself

its page  Exist    to create
          Happen   to create (an event) · to cause to happen
          Detach   to clear (by cutting) · to carve
          Dead     to cut down
          Fat      to fatten oneself
```

## 3. Compared with what the store serves (v236's shards, store_version 376ef288c0d3)

**M17, 14,996 rows under 3,811 keys**
- 14,995 rows have a sense. 1,088 stand under more than one, and the list names them all.
- The one without is צהב «yellowish (of hair; denotes sickness)». UBS's file cuts that rendering in two at its semicolon, and the store had rightly joined it again.
- 3,009 keys have more than one row, 14,194 rows in all. Grouped by first sense they are 8,579 lines.
- שבע has the most rows, 27, then אשר and שלם with 25.

**Beside M18**
- 14,915 rows have a sense whose UBS row stands under the same key. v239's pill for that sense already holds the rendering.
- 81 rows do not, the one of צהב among them. If M17 is only hidden, those 81 go from the card.

**Not served under M17, 3,074 renderings on 402 keys**
- 3,037 are past the eighth on their page. At אב these are «helper», «ancestral tribe», «patrimony» and six more. 37 are on the top line but have no row.
- 2,725 of the 3,074 stand as M18 rows, and 228 under some other source.
- 121 are in no row of the key. Among them are רוח «breath», משפט «justice», ראש «top» and «best», אף «anger» and יד «strength». Three of the 121 are no rendering at all: «-» at את, and «NO DATA YET» at עמק and תף.

**The year.** 65 rows carry 1890. The rest carry 2023, which is right.

**One slip.** Two rows of עדן, «delightful things» and «Eden», have the same rank, 11.

## 4. The lists

- **`hiperbiblia-rows-v1.jsonl.gz`**, one line a key: `{"k": key, "rows": [[rank, first 16 hex of the text's sha256, [its entries], [its senses]], …]}`. The senses are UBS's meaning numbers of v0.9.2, the same ones as in v239's `ubs-meanings-v0.9.2.jsonl.gz`. So the two lists join on them.
- **`hiperbiblia-not-served-v1.jsonl`**: `{"k": key, "not_served": [[rendering, [entries], [senses], the M number whose row reads the same, or null], …]}`.
- **`legends/`**, one file, for you to import as `reader/data/legends/hiperbiblia_sdbh.json`.

**For the card today:** show UBS by v239's list, one pill a meaning with its `gloss_line`, and leave out an M17 row when one of its senses has a pill there. An M17 row with no such pill keeps its place, grouped with the others of its sense. How it is worded is yours, and so is what M17's own toggle does once its rows sit inside UBS's pills.

**Credit:** CC BY-SA 4.0, UBS's words as quoted in section 1. One credit line serves both.

## 5. Mends for the next reissue of the store

My end, unless you see trouble for the page.
1. M17 and M18 are served as one dictionary, one row for each UBS meaning, with its renderings on it. Hiperbiblia is named as the place these were read. This also settles v239's third mend, which was waiting for this legend.
2. The renderings that stand nowhere under their key come in with their meanings. The three that are no rendering stay out.
3. The 81 rows get their UBS meaning under the same key.
4. The year 2023 on the 65 rows.
5. The two rows of עדן get a rank each.

Not compared here: the lattice, the default picks, the witnessed orders and the span store. They are read against all twelve legends in one pass, which comes next.

It waits on the owner's go for the store.

## Checks

- Two runs gave the same bytes. The rule was written before the builder.
- A second script, written another way and from UBS's own file, met every row again with the same senses, 14,996 of 14,996, and the same 3,074 not served.
- It also found every sense's line of renderings on the site's own page.
- The credit is on all 8,913 entries held. 21 more addresses say they have no entry.
- No machine path is in any file.

## The files of this ship

- v2/ledgers/all/legends-v1/hiperbiblia/RULE.md: 1,838 bytes, sha256 526cffe02d5cf04f90f57bed74aa95350a84f445e45f44f882579e5e81d57da3
- v2/ledgers/all/legends-v1/hiperbiblia/build-hiperbiblia-v1.mjs: 8,011 bytes, sha256 071863c93a00c325556141351a2a72d3f3095f59f01a72f3f5d95a7b12188f3f
- v2/ledgers/all/legends-v1/hiperbiblia/build-legend-v1.mjs: 3,886 bytes, sha256 65c84e3b7cff661388fde187598b77266000dd82d1dfaad1cfbbef3f0526196b
- v2/ledgers/all/legends-v1/hiperbiblia/counts-v1.json: 3,959 bytes, sha256 af44b2412b0fd71b8b3d23d4b315a680cd602213974f1479ef8feb516dddd845
- v2/ledgers/all/legends-v1/hiperbiblia/hiperbiblia-not-served-v1.jsonl: 204,384 bytes, sha256 4dce02a99db50dd2914f0d03ef6a947bbc46e4b4467fcd25afdde2ae9e0181b7
- v2/ledgers/all/legends-v1/hiperbiblia/hiperbiblia-rows-v1.jsonl.gz: 244,214 bytes, sha256 ce9e5b474bf0d8f901e7eaa64e5d33161abe9c981594f0efb2412f21f725c3f8
- v2/ledgers/all/legends-v1/hiperbiblia/legends/hiperbiblia_sdbh.json: 3,144 bytes, sha256 dd1bd51c286c8cfa2d6949917b2af912d4616f8ad065bb9ea458c4ed2930b6aa
- v2/ledgers/all/legends-v1/hiperbiblia/run.sh: 354 bytes, sha256 8c5b31f7e84036ba093792382aa7c0ac88ae119ecde2664ff323e59f8418a6f9
- v2/ledgers/all/legends-v1/hiperbiblia/second-road-v1.json: 168 bytes, sha256 05d144ebf3360acfae6dd598a55383ebbdca79ade3caad9361b8e0224066a3a8
- v2/ledgers/all/legends-v1/hiperbiblia/second-road-v1.py: 4,177 bytes, sha256 97b3803d488e94351efbbf086eb32ac08b0bd4045c683b17caa19bea66acd30b

Next on the lane's side: the closing pass over all twelve.
