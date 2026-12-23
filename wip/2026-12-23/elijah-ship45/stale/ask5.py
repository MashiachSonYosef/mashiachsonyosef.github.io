exec(open('/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/v45/work/stale/ask2.py').read().split("ed('check-words-stand-alone'")[0])
f=T+'check-landing-holds-the-card-v1.mjs'; t=open(f,encoding='utf8').read()
a=t.index('  // H5: MACULA pressed while'); b=t.index('    const opened = pb ? await openWord(s.p, true) : false;',a)
t=t[:a]+'''  // H5: the book asked under MACULA (?default=macula; its pill is set aside with the other sources' lines), the word
  // tapped while the file is on its way, on a phone with touch
  {
    const s = await atRest(412, 915, true, "H5", "&default=macula");
    const opened = await openWord(s.p, true);
'''+t[b+len('    const opened = pb ? await openWord(s.p, true) : false;\n'):]
t=t.replace("check(`H5  on a phone with touch, MACULA tapped while its file is on its way and ${where} tapped:","check(`H5  on a phone with touch, asked under MACULA and ${where} tapped while its file is on its way:",1)
t=t.replace('      !pb ? "no MACULA pill on the row" : !before ? "no card opened"','      !before ? "no card opened"',1)
assert '!pb' not in t and 'if (pb)' not in t
open(f,'w',encoding='utf8').write(t); print('ok H5')
f=T+'check-dictionary-toggle-v1.mjs'; t=open(f,encoding='utf8').read()
imp='import { defaultZoneUrl } from "./zones-on-disk-v1.mjs";\n'; assert t.count(imp)==1
t=t.replace(imp,imp+'''// RETIRED WITH THE HUD IT READS (20 December 2026). The concordance hud and its table were retired at the owner's word
// with the Concordance card in their place, which tools/check-study-card-v1.mjs holds (I1 I2 C1 W2 W4 R1); the way back
// (D6) is held by tools/check-conveniences-at-rest-v1.mjs.
console.log("SKIPPED — retired: the concordance hud and its table were retired on 20 December 2026 at the owner's word; the Concordance card is held by check-study-card-v1 (I1 I2 C1 W2 W4 R1), the way back by check-conveniences-at-rest-v1");
process.exit(3);
''',1); open(f,'w',encoding='utf8').write(t); print('ok toggle')
