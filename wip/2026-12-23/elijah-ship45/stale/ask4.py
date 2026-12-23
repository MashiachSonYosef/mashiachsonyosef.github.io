exec(open('/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/v45/work/stale/ask2.py').read().split("ed('check-words-stand-alone'")[0])
O='&card=spelling&pieces=on'
ed('check-rulings-under-sources',[
 ('await open(dw.b, query));','await open(dw.b, `%s${query}`));'%O,1),
 ('if (!found) ({ ctx, p } = await open(b));','if (!found) ({ ctx, p } = await open(b, "%s"));'%O,1),
 ('    let heldBack = 0;\n    const { ctx, p } = await open(b);','    let heldBack = 0;\n    const { ctx, p } = await open(b, "%s");'%O,1)],tab='pieces spelling-card other-lines')
t=open(T+'check-readers-faults-rail-v1.mjs',encoding='utf8').read().split('\n')
for ln in (115,144):
    assert 'load("b=obadiah")' in t[ln-1]; t[ln-1]=t[ln-1].replace('load("b=obadiah")','load("b=obadiah&rail=all")')
open(T+'check-readers-faults-rail-v1.mjs','w',encoding='utf8').write('\n'.join(t))
ed('check-readers-faults-rail',[
 ('load("b=obadiah&rail=all"); keep(ctx);\n  const marks','load("b=obadiah&rail=all&card=spelling"); keep(ctx);\n  const marks',1),
 ('  await p.click("#sensesPill");                  // the word senses: the rail is drawn again\n','  // the word senses on the rail\'s own row (their pill is set aside with them): the rail is drawn again\n  await p.evaluate(() => { document.getElementById("rail").open = true; const f = document.querySelector("#railRows details.more-switches"); if (f) f.open = true; const x = [...document.querySelectorAll(\'#railRows .row[data-toggle="senses"] button\')].find((y) => y.getAttribute("aria-pressed") !== "true"); if (x) x.click(); });\n',1)],tab='other-lines word-senses')
ed('check-form-of',[('localStorage.setItem(k, v); } catch { /* a device that keeps nothing */ } }, STATES.lifted.keep);','localStorage.setItem(k, v); } catch { /* a device that keeps nothing */ } }, { ...STATES.lifted.keep, "fh.parked-2026-10-24": "1", "fh.pointing-stands-2026-11-06": "1" });',1)])
ed('check-landing-holds-the-card',[
 ('const atRest = async (vw, vh, touch, tag) => {','const atRest = async (vw, vh, touch, tag, query = "") => {',1),
 ("  await p.goto(`${tree.base}/zone.html?b=${W}`, { waitUntil: \"domcontentloaded\", timeout: 120000 });\n  await p.waitForSelector(\"section.seg .he-text .wb\", { timeout: 120000 });\n  await p.waitForFunction(() => { const d = window.__default; return !d || d.ready || d.failed; }, null, { timeout: 60000 }).catch(() => {});",
  "  await p.goto(`${tree.base}/zone.html?b=${W}${query}`, { waitUntil: \"domcontentloaded\", timeout: 120000 });\n  await p.waitForSelector(\"section.seg .he-text .wb\", { timeout: 120000 });\n  // asked under another source, the page says its lines stand only once the file held back here has landed\n  if (!query) await p.waitForFunction(() => { const d = window.__default; return !d || d.ready || d.failed; }, null, { timeout: 60000 }).catch(() => {});",1)])
