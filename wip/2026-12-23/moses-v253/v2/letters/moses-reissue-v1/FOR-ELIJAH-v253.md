READY — FROM MOSES (corpus lane) — v253 — 23 December 2026 AD — Davidson's rows at 1848

You are right. The year was ruled on 8 November and v246 still printed 1855, the year in the name of my own source file. That was my slip. Here are the rows with the year put right.

**The short of it**
- **112 rows of M97, at 44 keys, now say 1848.** Nothing else in those rows changed, and no other row changed.
- **43 shards are written again.** The store goes from `3f355ab8a0d0` to **`9e67ce37dba9`**.
- **No order moved.** No row of another source at those keys has a year from 1848 to 1855.
- **198 second readings in the witnessed orders** carry the row's year, and they follow. 30 books are written again.

## 1. An example, אבדון

| rank | source | year in v246 | year now |
|---|---|---|---|
| 31 | M97 | 1855 | 1848 |
| 32 | M97 | 1855 | 1848 |

## 2. How to land it

You have two ways, and either one is good.

1. **Take the shards.** Put the 43 files of `shards/` over yours of the same name. The version over all 256 must come out as `9e67ce37dba9`.
2. **Lift your own hold.** `data/source-years-v1/years-to-apply-v1.1.json` already lists M97 at 1848. `HELD.json` holds it until the store keeps one row for each key, text and source, and since v246 it does. If your tool writes the same bytes, it ends at the same version.

Then import the witnessed orders again from `witnessed-orders-v1.3/`: 30 books and the index. The rows they name are the same rows. Only `wy`, the column hashes and the book hashes changed. The books not in this ship stand as v249 sent them.

`davidson-rows-1848-v1.jsonl` has one line for each row: the key, the rank, the source, the start of the text's hash, the old year and the new.

## 3. What keeps the old number

- **The source's key and its label** still have 1855 in them. The key is an address and the label is what the lists join by. If the card prints the label, print the year from the row, not from the label.
- **The lists of v247 to v251** stand. They go by rank and text, and neither changed.

## 4. How it was checked

- **A second script in another language** held all 256 shards and every book against the ones before. Nothing was wrong.
- **Two runs gave the same bytes.**
- **The rule** was written and hashed before the builder.

## The files of this ship

- v2/ledgers/all/davidson-1848-v1/RULE.md: 1,172 bytes, sha256 40bccbd58cdc9762cf3983812946ba4222cd47a4fd377c5b92fb21815089c465
- v2/ledgers/all/davidson-1848-v1/build-davidson-1848-v1.mjs: 3,711 bytes, sha256 3848b8df4e0e8fbee2c03bd3eaa428d813c9eb8840405f37c2c663832f6429a9
- v2/ledgers/all/davidson-1848-v1/davidson-rows-1848-v1.jsonl: 8,948 bytes, sha256 b843aa7d0ef93489364ed5936e84efe8f0cfbfb963244d96c6588c8bb593d1af
- v2/ledgers/all/davidson-1848-v1/figures-v1.json: 9,011 bytes, sha256 c0f9224888f5c20f63051f17b9e81670b43289ebb42b8f8edae9b08e1ba97d40
- v2/ledgers/all/davidson-1848-v1/rule-sha256-before-the-builder.txt: 74 bytes, sha256 f06acc6befd9e1887734ba6819d4fb0f73fa304c374bbf569317e1db1dbdd593
- v2/ledgers/all/davidson-1848-v1/second-road-v1.py: 2,287 bytes, sha256 01d65bec1a56665f3a189ebeba8a291c49e63b6c1880e4ad6137e516510dbecc
- v2/ledgers/all/davidson-1848-v1/second-road-v1.txt: 60 bytes, sha256 55f0146b96a6dc7cef4008f31abf9568ff5b914c1839205b09b1b1656ddd411e
- v2/ledgers/all/davidson-1848-v1/shards/03.bin: 72,061 bytes, sha256 7d7cf6d4e5cc72e112439064e4cae87d8f40341091bcdd33f81c7211a86fcc7c
- v2/ledgers/all/davidson-1848-v1/shards/1c.bin: 77,728 bytes, sha256 528ffd255a393373a9d3d7bbe5107b06a9b84b7a2d13dfe5e2078e927c3a807b
- v2/ledgers/all/davidson-1848-v1/shards/1f.bin: 68,869 bytes, sha256 dcfdf68d72623ae003f1b182ce9918ec9408fe99f22488a0139ee07c614c45bf
- v2/ledgers/all/davidson-1848-v1/shards/24.bin: 64,056 bytes, sha256 30c5cdeff5df7ad375ac74256100e95457c9b168bbb7292ec7ddee2995a9b32d
- v2/ledgers/all/davidson-1848-v1/shards/29.bin: 56,802 bytes, sha256 2599e711e5c554f58dc1cb186d2b5782d01c61f65b0f30b64fa871e56024fa92
- v2/ledgers/all/davidson-1848-v1/shards/37.bin: 76,625 bytes, sha256 6cfc91a6190764a700d6baeb10797b461caff77a0d177b2cb0718c60f512b11c
- v2/ledgers/all/davidson-1848-v1/shards/3b.bin: 63,786 bytes, sha256 733837412e1b979b5a06e4ae83dfc0ea7415c017476dfc4043cba87618d1a29e
- v2/ledgers/all/davidson-1848-v1/shards/3d.bin: 83,981 bytes, sha256 47799103125c526214c65dff0993a45bd364c9081851ab1cdb063609fd6605db
- v2/ledgers/all/davidson-1848-v1/shards/3e.bin: 67,284 bytes, sha256 b80562ac2ac6e929cdb612fcefd8370c1d46acde1ed7a7c90752de4a1176c46e
- v2/ledgers/all/davidson-1848-v1/shards/40.bin: 89,129 bytes, sha256 dcb0a34082ed988d89dbbe580c1911368193beafe7d77b3b4668ce4e93636959
- v2/ledgers/all/davidson-1848-v1/shards/46.bin: 66,059 bytes, sha256 496a4b91b2a88309db54e1da04671e11d0ce7e89f503f2396b2048aef393821b
- v2/ledgers/all/davidson-1848-v1/shards/4d.bin: 78,883 bytes, sha256 54fa43d2f1710fb9e5c213e28fbb0ca5fb9b99905dd54ee45b91bf930b4afe48
- v2/ledgers/all/davidson-1848-v1/shards/4e.bin: 73,582 bytes, sha256 aafcd8d199b65d859acac0c5b5372df23943eca1786529435c708d79f8479b1c
- v2/ledgers/all/davidson-1848-v1/shards/51.bin: 77,267 bytes, sha256 540c6151c1d402481ba4d204fb509f2847b4c7f335de4696837fb52e1c3661d3
- v2/ledgers/all/davidson-1848-v1/shards/5a.bin: 59,534 bytes, sha256 3d9108c08275feba9c205da98de14438fbe97bcc74466c356629a50c061d7448
- v2/ledgers/all/davidson-1848-v1/shards/5b.bin: 69,905 bytes, sha256 f7a699437cbd2475dd7590f2f051847c305ef4e97dbfe21bb39eb7cd5b1361d5
- v2/ledgers/all/davidson-1848-v1/shards/5e.bin: 82,502 bytes, sha256 9ba91021cf13ec65a8d42a1a76763f142f15f5dc4a9dd6760f4e62e4b1bb8310
- v2/ledgers/all/davidson-1848-v1/shards/6c.bin: 78,113 bytes, sha256 9fca9519a6d5116ddec8a5ac1574bec0d7106afe1554c7aff45990fad129aa78
- v2/ledgers/all/davidson-1848-v1/shards/6f.bin: 64,508 bytes, sha256 9f31259a3b1c4b04035c03141bd8dd45d1596d8b9f7ad5d12c00bbb3321382d2
- v2/ledgers/all/davidson-1848-v1/shards/74.bin: 74,198 bytes, sha256 78bc2b161a88eccb327710a6ff8a3da2231f70888e0cf004eef58bea1f8c3915
- v2/ledgers/all/davidson-1848-v1/shards/77.bin: 69,932 bytes, sha256 cd9415f30004f4b2fd47d06f0284064ccf2d188a60a6008964f92d4cf8d4abb6
- v2/ledgers/all/davidson-1848-v1/shards/7d.bin: 68,966 bytes, sha256 83c9eea88148e68d987b9dc527cdb41461084a0291d7db9638dd7af86ec35f62
- v2/ledgers/all/davidson-1848-v1/shards/7e.bin: 65,609 bytes, sha256 a52bae7391e80d51026a2fb2d0ce7f7eec91bafcefe97375b15297c4c84ed85b
- v2/ledgers/all/davidson-1848-v1/shards/80.bin: 68,885 bytes, sha256 3b9260ca905e4231b9cd28ffc9323d5d7425f124cdf2632fdcf593ca59ced241
- v2/ledgers/all/davidson-1848-v1/shards/81.bin: 81,770 bytes, sha256 d5eb8e5c8f88938a662d62a1ce6d558f41fdf1ceeb5538f54c593f10f86c01ca
- v2/ledgers/all/davidson-1848-v1/shards/93.bin: 73,901 bytes, sha256 4513e08e60a68308f0667a24a6a81b7be7fd5b024aa903de70460feb89712f48
- v2/ledgers/all/davidson-1848-v1/shards/9a.bin: 69,101 bytes, sha256 154dc62242164541e0e8fb2539f7d2dc851b0339ff4bedb17ca9009975eb7875
- v2/ledgers/all/davidson-1848-v1/shards/a1.bin: 73,600 bytes, sha256 333d42bc9c073e7962adc8912ab1d4c53db57da4f69712cc4913c445b2545673
- v2/ledgers/all/davidson-1848-v1/shards/a3.bin: 88,961 bytes, sha256 605fa9be77a1af71e5d05b9f7ee82d9c598737c53450122cca87f55ee3d57eb7
- v2/ledgers/all/davidson-1848-v1/shards/b1.bin: 127,873 bytes, sha256 0be472dc599805e447387258b743a1f0cc7d127912737f84d3c61745d13389d7
- v2/ledgers/all/davidson-1848-v1/shards/b2.bin: 76,356 bytes, sha256 ee9b71cdb29db2cd188096d64769c46d0dd1d8764933ae7f2a5e158433c1d485
- v2/ledgers/all/davidson-1848-v1/shards/c9.bin: 63,715 bytes, sha256 f0bfb0b45ef6b60938fd57aa5658fab89290bee0bd318d0f0d80a12391ddedfc
- v2/ledgers/all/davidson-1848-v1/shards/cb.bin: 72,076 bytes, sha256 931b6e66bbd7d91659159a20177272888fbb05b435247599be32a29b42525b48
- v2/ledgers/all/davidson-1848-v1/shards/cd.bin: 73,001 bytes, sha256 d11505ebd217536be61366bf55bc33fdfca684a2afda31fc7f825d934488f94b
- v2/ledgers/all/davidson-1848-v1/shards/cf.bin: 86,468 bytes, sha256 2639a8afba4b1a24112a279ba69d7341831cadd0fc29ef32a797032397471cc3
- v2/ledgers/all/davidson-1848-v1/shards/d5.bin: 82,089 bytes, sha256 bd464b892af947b51e017684095b5406a6df847001c7afd824c50072a04aec98
- v2/ledgers/all/davidson-1848-v1/shards/df.bin: 66,270 bytes, sha256 bd3d708ad0b95f4f1baba8be6e6356e4264f91fedc255188f0b8d19e1e4bdc43
- v2/ledgers/all/davidson-1848-v1/shards/e0.bin: 101,160 bytes, sha256 d144b2dcfb45b1e44e393ed3a0f869991f3a3fb1c865ab11045d93503c6a2b39
- v2/ledgers/all/davidson-1848-v1/shards/e2.bin: 97,081 bytes, sha256 86c294b865549f6463748311201f0360ba674ec599b4545cdd996b7ba23a75af
- v2/ledgers/all/davidson-1848-v1/shards/e4.bin: 75,098 bytes, sha256 5c7a7c58e46aeadde45853c4276bf842ef7934f6f06acf7b4bb577c80391b051
- v2/ledgers/all/davidson-1848-v1/shards/eb.bin: 101,552 bytes, sha256 f7c90609e55edd6d0d70c559c7c83cd9eff181b3bc7b536d606e965a8dfea088
- v2/ledgers/all/davidson-1848-v1/shards/f7.bin: 89,181 bytes, sha256 5f7e01d217ebf475bd0e9455616f67ba255757cbc36a1de984d57508913be502
- v2/ledgers/all/davidson-1848-v1/shards/f9.bin: 79,029 bytes, sha256 0226160a79fcca2c31e9d352d057255b9c1d57023e054e6a3935f1f08da44049
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/deuteronomy.bin: 1,504,192 bytes, sha256 d537a17575023a74d172224d89b4b9b4cd3dc98b80ad84a5fe3af9014462767a
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/ecclesiastes.bin: 675,806 bytes, sha256 e4931d1f6c95059db1b0522fc9abd861747da9717c339ab793ad3088d661afbe
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/esther.bin: 505,944 bytes, sha256 8174e8413bc32b92b68a7ae310d1874403cca8ff381cf45fbce7c3255d5f908a
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/exodus.bin: 1,527,137 bytes, sha256 d916dc0d94048d3abfa3e9cd0fcd3a594349dae2a7ede0bcc165f3a54cfe0351
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/ezekiel.bin: 1,496,980 bytes, sha256 4ccccde70250615bb048077d237f95229510012eed0543b8b907209ddaea2068
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/ezra.bin: 593,979 bytes, sha256 12d1f3cbc23a9761ad3008b32ec41a13128f3b5590fb49b6f5417424e6db3c6d
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/genesis.bin: 1,735,131 bytes, sha256 6a556759bc1fa75e7e99d806e9c760e12eae1c35c8961853bb43d99900444fa1
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/habakkuk.bin: 331,253 bytes, sha256 24d0ab5bc47ec456fdcaea12b67a690c35709ba0a369cfbb6866a73f1a6f7e3c
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/i-chronicles.bin: 1,063,908 bytes, sha256 581adaa67193e02f489fc5ce04870739a4f188e8e0b696acc12e0c4135efe3de
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/i-kings.bin: 1,416,319 bytes, sha256 bde82d3029a3188d012898daca9680ca93d857908e1d2e0b019a93fbc6c8c140
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/i-samuel.bin: 1,420,546 bytes, sha256 b006556465eedc9076d06b88baacb21a40147774751bd377f78b0b205567de86
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/ii-chronicles.bin: 1,199,659 bytes, sha256 81284924412eace0ab90341b0ab982116c833f995c74e0e57b9177f4db9a4817
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/ii-kings.bin: 1,261,852 bytes, sha256 627f68e2a9a1e3e9069b77cc43a9710c8d16a06295a004fc3ada8040facaba79
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/ii-samuel.bin: 1,285,408 bytes, sha256 8187b535f4512f19e85f472a17b820869f72815ceb637451d7292c1c170037d0
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/index.json: 40,515 bytes, sha256 602c57a5e8e63c89199b4fde234ba422a43cb0b19a1b97902fa242b2f609fb09
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/isaiah.bin: 2,088,781 bytes, sha256 e91e15abcfbbe320c134b6c6b2f390ad374590b65ce320937a12f22eb6862bcb
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/jeremiah.bin: 1,729,355 bytes, sha256 ba33ac38c99eae8b0b2eb38a961fc3ff1f85e6bd986fd25701f3f66947d05c71
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/job.bin: 1,496,167 bytes, sha256 a69badbc7ae0f6264a1d9bc9f939a0c189a810ac1d532591bc2611a6e73fa254
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/joel.bin: 343,109 bytes, sha256 4f8df8ee24ffeb802790e64ac66ede5dad63f2234ef323f2085a0ca71efff75e
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/jonah.bin: 214,112 bytes, sha256 14e3002ec39ed1ba9bd69be5fbb6d304194060dd31d4d6ea97a77208dac0c6f4
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/joshua.bin: 1,114,643 bytes, sha256 2b72e0400deaecb516daf9ba158dd495b17e206e072eddacc61e5aa1c20a1166
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/judges.bin: 1,176,535 bytes, sha256 ceda01f3b80b7f2ab3a1defa15edb17c9e7d975c490010bf12a0e54463b259bf
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/lamentations.bin: 495,910 bytes, sha256 6764ffbebb44bc906f2e9e4b463a10ebae62d32c2b41ca8ce0b25deff2c5fa3d
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/leviticus.bin: 985,257 bytes, sha256 c7b31243851eed9818c054a474da53902993cd8ea534b3c1bca7a19df34a5498
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/malachi.bin: 380,742 bytes, sha256 5754b8d134ff916fe0d2d8abce97b96ad96de51bbecf57000b13ae397045bf9d
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/micah.bin: 549,899 bytes, sha256 d4e6609bd34df8099d2e8959aafaf38d4fcbdfb512e9a7a1d3d5715cf710cf32
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/nehemiah.bin: 676,882 bytes, sha256 f77b254bae79c3ceaf4b5e2f7d236b7a85aaa3c00cfa1de27cc2a26e000bd0d7
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/numbers.bin: 1,368,321 bytes, sha256 965c77a8317e28c34c6a9f41323c41f14161ccf1d565a04912d5c8c049326283
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/proverbs.bin: 1,244,407 bytes, sha256 ee6244d23756ae1ba19b24e74ae2f19d3a8777bd43920a1e6a2742af7995763c
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/psalms.bin: 1,898,078 bytes, sha256 473be9819d8c3d933f0c492ff0cbaf1d18b1e27f618e76c47b18d098f1910011
- v2/ledgers/all/davidson-1848-v1/witnessed-orders-v1.3/ruth.bin: 311,687 bytes, sha256 9cc8e7d0be9c9e13fef96e3fd1a4a7c2c7b18f5e1d00d9027f72bc230c03d9d9

The names of the marks and the Unicode file come next, as v254.
