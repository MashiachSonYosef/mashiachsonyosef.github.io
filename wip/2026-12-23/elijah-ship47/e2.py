import sys
R=sys.argv[1]
def ed(p,rs):
    s=open(R+p,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(p,a[:90],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf8').write(s)
for p in ('/zone.html','/place.html','/tools/place-card-v1.mjs'):
    ed(p,[('const F = await getFile(tagFile(`H${pad3(Number(x.n.slice(1))).padStart(4, "0")}`)), e =','await index(); const F = await getFile(tagFile(`H${String(Number(x.n.slice(1))).padStart(4, "0")}`)), e =')])
ed('/zone.html',[
("  const routesFor = async (key) => {\n    const digest = await crypto.subtle.digest(\"SHA-256\", new TextEncoder().encode(key));\n    const shard = new Uint8Array(digest)[0].toString(16).padStart(2, \"0\");\n",
 "  const shardOf = async (key) => new Uint8Array(await crypto.subtle.digest(\"SHA-256\", new TextEncoder().encode(key)))[0].toString(16).padStart(2, \"0\");\n  const routesFor = async (key) => {\n    const shard = await shardOf(key);\n"),
("        const dText = (text, verbatim = false, row = null) => {\n",
 """        // UNDER A RECORD, THE ABBREVIATIONS AND SIGNS THAT STAND IN IT, BY ITS OWN SOURCE'S LIST, as the place card has them
        // (PLACE.rowKey; 24 December 2026): asked for once the record is drawn, and laid under it when it comes
        const keyUnder = (row, at, text) => {
          const src = ((index.m_sources || {})[row[3]] || {}).key, stand = ROW_PLACE.get(row), f = factsOf(row) || {};
          if (!["openscriptures_bdb_1906", "unabridged_bdb_1906", "openscriptures_strongs", "ubs_sdbh_hebrew_v0_9_2"].includes(src) || (/bdb/u.test(src) && !stand)) return;
          const own = [f.strongs_definition && { t: f.strongs_definition.text, from: f.strongs_definition.quoted_from }, f.plus && { t: f.plus.strongs_list.trim(), from: f.plus.quoted_from }].filter(Boolean).map((x) => ({ ...x, from: x.from.replace(/ \\(M\\d+\\)$/u, "") }));
          const under = document.createElement("div"); under.className = "d-key"; under.dataset.key = "asked"; under.dataset.src = src; at.after(under);
          (async () => PLACE.rowKey(src, { ...(/bdb/u.test(src) ? { shard: await shardOf(stand.k), key: stand.k, i: stand.i } : {}), text, own, n: (f.n || [])[0], meaning: ((f.ubs || [])[0] || [])[0] }))()
            .then((k) => { under.dataset.key = "here"; if (k && under.isConnected) { under.append(k); clampHud(); } })
            .catch((e) => { under.dataset.key = "failed"; console.warn(`the key under a record of ${src} did not come: ${(e && e.message) || e}`); });
        };
        const dText = (text, verbatim = false, row = null) => {
"""),
("        body.append(dText(firstText, isNoDerivs((index.m_sources[firstGroup[0][3]] || {}).licensePosture), firstGroup[0]));\n",
 "        body.append(dText(firstText, isNoDerivs((index.m_sources[firstGroup[0][3]] || {}).licensePosture), firstGroup[0]));\n        const recordEnds = body.lastChild;\n"),
("        const hedgesAt = body.lastChild;\n","        keyUnder(firstGroup[0], recordEnds, firstText);\n        const hedgesAt = body.lastChild;\n"),
("            if (text !== last) { drawer.append(dText(text, false, row)); last = text; }\n",
 "            if (text !== last) { drawer.append(dText(text, false, row)); keyUnder(row, drawer.lastChild, text); last = text; }\n"),
("  #hud .r-overflow { margin-top: 0.45rem; }\n",
 "  /* the abbreviations and signs in a record, by its own source's list, as under an entry on the place card (.abbr there) */\n  #hud .d-key .abbr { margin: 0.1rem 0 0.35rem; font-size: 0.72rem; line-height: 1.45; color: var(--muted); overflow-wrap: anywhere; }\n  #hud .d-key .abbr sup { font-size: 0.82em; line-height: 0; }\n  #hud .d-key .ab-credit { display: block; margin-top: 0.1rem; font-size: 0.66rem; color: var(--faint); }\n  #hud .d-key .ab-credit a { color: var(--argaman-dim); }\n  #hud .d-key .he { color: var(--shani-ink); direction: rtl; unicode-bidi: isolate; }\n  #hud .r-overflow { margin-top: 0.45rem; }\n"),
])
