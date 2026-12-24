import sys
R=sys.argv[1]
def ed(p,rs):
    s=open(R+p,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(p,a[:90],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf8').write(s)
ed('/tools/bake-legend-keys-v1.mjs',[
("//   data/legend-keys-v1/strongs.json  Strong's own list",
 "//   data/legend-keys-v1/r/<xx>.json   the rows of the store in either BDB, for the older card, which prints a row whole:\n//                                     { key: { the row's number among the key's rows: its lines } }, filed as the store's shards are\n//   data/legend-keys-v1/strongs.json  Strong's own list"),
("JSON.parse(text(join(READER, \"data\", \"route-store\", \"shards\", f))))) for (const r of rs) {",
 "JSON.parse(text(join(READER, \"data\", \"route-store\", \"shards\", f))))) for (const [i, r] of rs.entries()) {"),
("is not in relay v247: this is not the store v247 was made over`); row.t = r[1];",
 "is not in relay v247: this is not the store v247 was made over`); row.t = r[1]; (row.at = row.at || []).push([f.slice(0, 2), k, i]);"),
("  const mine = held.filter((h) => h.entry === id);\n  const ps = from.ps.filter((p) => { const h = mine.find((x) => x.line === p[0] && x.as === p[1] && x.start === p[2]); if (h) heldSeen.add(h); return !h; });",
 "  const mine = held.filter((h) => h.entry === id);\n  const ps = from.ps.filter((p) => { const h = mine.find((x) => x.line === p[0] && x.as === p[1] && x.start === p[2]); if (h) { heldSeen.add(h); (from.held = from.held || new Set()).add(p); } return !h; });"),
("const one = (s) => String(s || \"\").replace(/\\s+/gu, \" \");\n",
 """// ---- the rows themselves, for the older card: a row's lines whole, less a line held back from the entry it is (after the
//      entries, which name those)
counts.rows = { rows: 0, with_a_key: 0 };
for (const row of rows.values()) {
  const all = itemsOf(row.held ? row.ps.filter((p) => !row.held.has(p)) : row.ps, row.ds);
  for (const [shard, k, i] of row.at) { counts.rows.rows += 1; if (!all.length) continue; counts.rows.with_a_key += 1; const F = file(`r/${shard}.json`).keys; (F[k] = F[k] || {})[i] = all; }
}
const one = (s) => String(s || "").replace(/\\s+/gu, " ");
"""),
("const F = files.get(rel); put(rel, { keys:","const F = files.get(rel); if (rel.startsWith(\"r/\")) { put(rel, Object.fromEntries(Object.keys(F.keys).sort().map((k) => [k, F.keys[k]]))); continue; } put(rel, { keys:"),
])
for p,pre in (('/zone.html','    '),('/place.html','  '),('/tools/place-card-v1.mjs','  ')):
    N=lambda t:'\n'.join((pre+l if l else l) for l in t.split('\n'))
    ed(p,[
(pre+"  const k = abbrKey(items.map((x) => {\n", pre+"  const k = bdbLines(items, B);\n"+pre+"  @@CUT@@\n"),
    ])
    s=open(R+p,encoding='utf8').read()
    a=s.index(pre+"  @@CUT@@\n"); e=s.index(pre+"  }));\n",a); body=s[a+len(pre+"  @@CUT@@\n"):e]
    s=s[:a]+s[e+len(pre+"  }));\n"):]
    c0=s.index(pre+"  // the credit the typed list asks wherever it is shown,"); c1=s.index("return k;\n",c0)+len("return k;\n")
    credit=s[c0:c1]; s=s[:c0]+pre+"  return k;\n"+s[c1:]
    fn=(pre+"/** The lines of BDB's list these items name, and the credit the typed list asks wherever it is shown. */\n"
        +pre+"const bdbLines = (items, B) => {\n"+pre+"  const k = abbrKey(items.map((x) => {\n"+body+pre+"  }));\n"+credit+pre+"};\n")
    h=pre+"/** The key of a BDB entry: whole,"; assert s.count(h)==1
    s=s.replace(h,fn+h)
    # the by_the_rule line must come before return
    st=pre+"const stepsOwn = (tag) => "; assert s.count(st)==1
    s=s.replace(st,N("""/** THE SAME KEYS FOR A ROW OF THE STORE, WHICH THE PAGE'S OLDER CARD PRINTS WHOLE (24 December 2026): null where nothing
 *  in it has a name of its source's own. src: the source's key; x: { shard, key, i } where the row stands, { text } as it
 *  prints, { own } his own words beside a damaged row of Strong's ([{ t, from }]), { n, meaning } UBS's number and meaning. */
const rowKey = async (src, x) => {
  if (src === "openscriptures_bdb_1906" || src === "unabridged_bdb_1906") {
    const [F, B] = await Promise.all([getFile(`${KEYS}r/${x.shard}.json`), getFile(`${KEYS}bdb.json`)]); const items = (F[x.key] || {})[x.i];
    return items ? bdbLines(items, B) : null;
  }
  if (src === "openscriptures_strongs") {
    const K = await getFile(`${KEYS}strongs.json`), all = [x.text, ...(x.own || []).map((o) => o.t)].join("\\n");
    const k = [...(x.own || []).map((o) => el("span", "ab own", `${o.from}: `, ...heRuns(o.t))), ...Object.keys(K.signs).filter((s) => all.includes(s)).map((s) => el("span", "ab", K.signs[s])), ...strongsIn(tidy(x.text), K).map((a) => el("span", "ab", `${a} = ${K.abbreviations[a].join(", ")}`))];
    return k.length ? abbrKey(k) : null;
  }
  if (src === "ubs_sdbh_hebrew_v0_9_2" && x.n && x.meaning) {
    const F = await getFile(tagFile(`H${pad3(Number(x.n.slice(1))).padStart(4, "0")}`)), e = (F.entries[src] || {})[`${x.meaning.slice(0, 6)}000000000`];
    const m = ((e && e.BaseForms) || []).flatMap((b) => b.LEXMeanings || []).find((y) => y.LEXID === x.meaning), signs = m ? ubsDefinition(m)[1] : "";
    return signs ? abbrKey([signs]) : null;
  }
  return null;
};
""")+st)
    r0="return { index, chapter, entryAt, draw, kindWords, credits, style, pillsAt };"; assert s.count(r0)==1,p
    s=s.replace(r0,"return { index, chapter, entryAt, draw, kindWords, credits, style, pillsAt, rowKey };")
    open(R+p,'w',encoding='utf8').write(s)
