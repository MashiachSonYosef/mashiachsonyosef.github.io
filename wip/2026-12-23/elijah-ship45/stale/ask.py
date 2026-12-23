import sys
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
T=S+'/s45/reader/tools/'
C='spelling-card'; P='pieces'; IMP='import { %s } from "./older-card-v1.mjs";\n'
E={}
def e(n,tab,*eds,imp=None): E[n]=(tab,eds,imp)
Z='import { defaultZoneUrl } from "./zones-on-disk-v1.mjs";\n'
e('check-choice-memory',[P],('const URL = defaultZoneUrl();','const URL = asked(defaultZoneUrl(), PIECES);',1),imp='asked, PIECES')
e('check-compspan-coverage',[P],('const URL = defaultZoneUrl();','const URL = asked(defaultZoneUrl(), PIECES);',1),
  ('picks.length > 0 && notLed.length === 0,','picks.length > noDiv.length && notLed.length === 0,',1),imp='asked, PIECES')
e('check-ruled-equals-first-paint',[P],('const asked = [dflt ?','const asked = ["pieces=on", dflt ?',1))
e('check-spelling-bridge',[P],('zone.html?b=${book}`, { waitUntil','zone.html?b=${book}&pieces=on`, { waitUntil',1),
  ("//   B5  on the page as a first visit opens it,","//   B5  on the page with a word's pieces asked for (?pieces=on),",1),
  ('check("B5  on the page as a first visit opens it,','check("B5  on the page with a word\'s pieces asked for (?pieces=on),',1))
e('check-masorah-toggle',[C],('`${BASE}?b=${ZONE}`','`${BASE}?b=${ZONE}&card=spelling&rail=all`',2))
e('check-pointing-gate',[C,P],('b=${w.zone}&at=','b=${w.zone}&card=spelling&rail=all&pieces=on&at=',1))
e('check-pointing-grade',[C],('`${BASE}?b=${ZONE}`','`${BASE}?b=${ZONE}&card=spelling`',1))
e('check-piece-class',[C,P],('b=${w.slug}&at=','b=${w.slug}&card=spelling&rail=all&pieces=on&at=',1))
e('check-piece-store',[C,P],('?b=${book}${query}#${at}','?b=${book}&card=spelling&pieces=on${query}#${at}',1))
e('check-read-form-offsets',[C,P],('b=${found.book}&at=','b=${found.book}&card=spelling&pieces=on&at=',1))
e('check-read-words',[C,P],('zone.html?b=${book}`','zone.html?b=${book}&card=spelling&pieces=on`',1))
e('check-span-grade',[C,'spans-by-letters'],('zone.html?b=${book}${query}`','zone.html?b=${book}&card=spelling&rail=all${query}`',1))
e('check-span-store',[C,'spans-by-letters'],('`${BASE}?b=${book}`','`${BASE}?b=${book}&card=spelling`',1),('`${BASE}?b=${book}#','`${BASE}?b=${book}&card=spelling#',1))
e('check-words-stand-alone',[C],('?b=${BOOK}${extra}`;','?b=${BOOK}&card=spelling${extra}`;',1))
e('check-run-card-forms',[C,P],('`${BASE}?b=${ZONE}`','`${BASE}?b=${ZONE}&card=spelling&rail=all&pieces=on`',1))
e('gated-card',None,('${kinds === "open" ? "&kinds=open" : ""}&rail=all`','${kinds === "open" ? "&kinds=open" : ""}&rail=all&card=spelling`',1))
e('check-form-of',[C],('zone.html?b=${id}` : u, id,','zone.html?b=${id}&rail=all&card=spelling` : u, id,',2),('zone.html?b=${zid}` : u, zone','zone.html?b=${zid}&rail=all&card=spelling` : u, zone',1))
e('check-made-spaces',[C],('zone.html?b=${pick.book}`','zone.html?b=${pick.book}&card=spelling&rail=all`',1),('zone.html?b=${a.book}`','zone.html?b=${a.book}&card=spelling&rail=all`',1))
e('check-strongs-hedges',[C],('zone.html?b=${pick.book}`','zone.html?b=${pick.book}&card=spelling&rail=all`',1))
e('check-ledger-divisions',[C],('`${BASE}?b=${pick.book}`','`${BASE}?b=${pick.book}&card=spelling&rail=all`',1))
e('check-overlays',[C],('?b=${BOOK}&rail=all`','?b=${BOOK}&rail=all&card=spelling`',2))
e('check-proper-name',[C],('"?"}rail=all`','"?"}rail=all&card=spelling`',1))
e('check-kq-declared-weld',[C],('const p = await ctx.newPage();\nconst errors = [];\np.on("pageerror", (e) => errors.push(e.message));\nconst openAt','await restOnOlderCard(ctx);\nconst p = await ctx.newPage();\nconst errors = [];\np.on("pageerror", (e) => errors.push(e.message));\nconst openAt',1),imp='restOnOlderCard')
e('check-disk-gloss-is-the-line',['other-lines'],('`${BASE}?b=${BOOK}`','`${BASE}?b=${BOOK}&card=spelling&rail=all`',1))
e('check-lattice-orders',[C],('`${BASE}?b=${ZONE}`','`${BASE}?b=${ZONE}&card=spelling&rail=all`',1))
e('check-witnessed-order',[C],('`${BASE}?b=${ZONE}&rail=all`','`${BASE}?b=${ZONE}&rail=all&card=spelling`',1))
e('check-source-switch',[C],('`${BASE}?b=${ZONE}`','`${BASE}?b=${ZONE}&card=spelling&rail=all`',1))
e('check-default-spans',['spans-by-letters'],('zone.html?b=${b}`, { waitUntil','zone.html?b=${b}&default=${x}&card=spelling`, { waitUntil',1),
  ('        await p.addInitScript((src) => { try { localStorage.setItem("fh.defaults", src); } catch { /* none */ } }, x);\n','',1))
e('check-readers-faults-cards',[C,P],('openPage("b=ruth");','openPage("b=ruth&card=spelling");',1),('openPage("b=ruth&rail=all");','openPage("b=ruth&rail=all&card=spelling&pieces=on");',1),('openPage("b=genesis", { label: "35:7" });','openPage("b=genesis&card=spelling&pieces=on", { label: "35:7" });',1))
dry='--write' not in sys.argv; bad=0; out={}
for n,(tab,eds,imp) in E.items():
    f=T+n+'-v1.mjs'; t=open(f,encoding='utf8').read()
    for a,b,c in eds:
        k=t.count(a)
        if k!=c: print('MISS',n,k,'of',c,a[:70]); bad+=1; continue
        t=t.replace(a,b)
    if imp:
        i=t.find('\nimport '); 
        assert i>0
        # after the last top-level import line block: before the first import is as good, and sure
        t=t[:i+1]+IMP%imp+t[i+1:]
    if tab:
        L=t.split('\n'); j=next(i for i,x in enumerate(L) if x.startswith('// ')); L.insert(j+1,'// TABLED: '+' '.join(tab)); t='\n'.join(L)
    out[f]=t
print('files',len(out),'misses',bad)
if not dry and not bad:
    for f,t in out.items(): open(f,'w',encoding='utf8').write(t)
    print('written')
