S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
T=S+'/s45/reader/tools/'
def ed(n,eds,tab=None,imp=None):
    f=T+n+'-v1.mjs'; t=open(f,encoding='utf8').read()
    for a,b,c in eds:
        k=t.count(a)
        if k!=c: raise SystemExit(f'MISS {n} {k} of {c}: {a[:90]}')
        t=t.replace(a,b)
    if imp: i=t.find('\nimport '); t=t[:i+1]+'import { %s } from "./older-card-v1.mjs";\n'%imp+t[i+1:]
    if tab:
        L=t.split('\n'); j=next(i for i,x in enumerate(L) if x.startswith('// ')); L.insert(j+1,'// TABLED: '+tab); t='\n'.join(L)
    open(f,'w',encoding='utf8').write(t); print('ok',n)
ed('check-words-stand-alone',[
 ('const urlFor = (extra = "") => ','// A1 and A5 are laws of the page at rest; every other law here is of the places of the span store, which the older card\n// lays (tabled since ship 24), and asks for it by the address\nconst REST_URL = `${URL_ARG.replace(/\\?.*$/u, "")}?b=${BOOK}`;\nconst urlFor = (extra = "") => ',1),
 ('await open(page, urlFor());\nawait page.evaluate(async () => { if (window.__materialise) await window.__materialise(); });\nawait page.waitForTimeout(1500);\n','await open(page, REST_URL);\nawait page.evaluate(async () => { if (window.__materialise) await window.__materialise(); });\nawait page.waitForTimeout(1500);\n',1),
 ('const rest = await read(keys);\n','const atRest = await read(keys);\nconst runFileAtRest = runFileAsked;\nawait open(page, urlFor());\nawait page.evaluate(async () => { if (window.__materialise) await window.__materialise(); });\nawait page.waitForTimeout(1500);\nconst rest = await read(keys);\n',1),
 ('  const a1 = [];\n','  const a1 = [], rest = atRest;\n',1),
 ('if (runFileAsked) a1.push(`the book\'s run file was asked for ${runFileAsked} time(s)','if (runFileAtRest) a1.push(`the book\'s run file was asked for ${runFileAtRest} time(s)',1),
 ('rest.cut.length === 0, rest.cut.length ? `${rest.cut.length} of ${rest.rows} rows — ${few(rest.cut)}` : `${rest.rows} rows at 412 wide, none cut`','atRest.cut.length === 0, atRest.cut.length ? `${atRest.cut.length} of ${atRest.rows} rows — ${few(atRest.cut)}` : `${atRest.rows} rows at 412 wide, none cut`',1),
])
ed('check-word-senses',[
 ('    const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });\n    try {\n      const p = await ctx.newPage();\n','    const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });\n    try {\n      await restOnOlderCard(ctx);   // W4 presses reset, which puts the card back to where the page rests\n      const p = await ctx.newPage();\n',2),
 ('        const p = await ctx.newPage();\n        // the pointing lifted','        await restOnOlderCard(ctx);\n        const p = await ctx.newPage();\n        // the pointing lifted',1)],tab='word-senses spelling-card',imp='restOnOlderCard')
ed('check-landing-holds-the-card',[
 ('localStorage.clear(); localStorage.setItem("fh.defaults", "ubs"); sessionStorage','localStorage.clear(); sessionStorage',1),
 ('    await p.goto(`${tree.base}/zone.html?b=${W}`, { waitUntil: "domcontentloaded", timeout: 120000 });\n    await p.waitForSelector("section.seg .he-text .wb", { timeout: 120000 });\n    const said','    await p.goto(`${tree.base}/zone.html?b=${W}&default=ubs`, { waitUntil: "domcontentloaded", timeout: 120000 });\n    await p.waitForSelector("section.seg .he-text .wb", { timeout: 120000 });\n    const said',1),
 ('check(`H3  ${W} with UBS kept and its zone','check(`H3  ${W} asked under UBS (?default=ubs) and its zone',1)],tab='other-lines')
ed('check-dictionary-kinds',[
 ('      const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });\n      const p = await ctx.newPage();','      const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });\n      await restOnOlderCard(ctx);   // the laws press reset, which puts the card back to where the page rests\n      const p = await ctx.newPage();',1),
 ('        const q = await ctx2.newPage();','        await restOnOlderCard(ctx2);\n        const q = await ctx2.newPage();',1),
 ('        const t = await ctx3.newPage();','        await restOnOlderCard(ctx3);\n        const t = await ctx3.newPage();',1),
 # K5: the chain holds one state, at rest
 ('liftedPage = (st.lifted || {}).page || {};\n',';\n',0) if False else ('const restPage = (st.rest || {}).page || {}, liftedPage = (st.lifted || {}).page || {};','const restPage = (st.rest || {}).page || {};',1),
 ('    if (liftedPage.kinds !== (rests ? "open" : null)) chainFaults.push(`${b}: its cards lifted were read with the dictionaries that rest shut ${JSON.stringify(liftedPage.kinds)}, not ${rests ? "open" : "null"}`);\n','',1),
 ('    let restAlone = 0, liftedAlone = 0;\n','    let restAlone = 0;\n',1),
 ('      for (const [which, card] of [["rest", cell.rest], ["lifted", cell.lifted]]) {\n        if (!card || card.pool === null || card.pool === undefined) continue;\n        for (const pill of c.pools[card.pool] || []) {\n          if (which === "rest") restPills += 1;\n          if (!alone(pill)) continue;\n          if (which === "rest") restAlone += 1; else liftedAlone += 1;\n        }\n      }\n','      const card = cell.rest;\n      if (!card || card.pool === null || card.pool === undefined) continue;\n      for (const pill of c.pools[card.pool] || []) { restPills += 1; if (alone(pill)) restAlone += 1; }\n',1),
 ('    liftedShut += liftedAlone;\n','',1),
 ('let restPills = 0, liftedShut = 0, booksRead = 0;','let restPills = 0, booksRead = 0;',1),
],tab='spelling-card dictionaries',imp='restOnOlderCard')
