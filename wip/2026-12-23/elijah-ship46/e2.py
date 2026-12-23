import sys
R=sys.argv[1]
def edit(p,rs):
    s=open(p,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(p,a[:90],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
for p,ind in (('zone.html','  '),('place.html',''),('tools/place-card-v1.mjs','')):
    I=lambda t: t if False else '\n'.join((ind+l if l else l) for l in t.split('\n'))
    q=R+'/'+p
    s=open(q,encoding='utf8').read()
    # place.html may indent as the module does
    base='  const strongsKey = async (e, part) => {'
    pre=s[s.rfind('\n',0,s.index('const strongsKey = async (e, part) => {'))+1:s.index('const strongsKey = async (e, part) => {')]
    print(p,repr(pre)); N=lambda t:'\n'.join((pre+l if l else l) for l in t.split('\n'))
    edit(q,[
    (" of his list. */\n"+pre+"const strongsKey = async (e, part) => {",
     " of his list. Where the file's\n"+pre+" *  bytes of the entry are damaged they stay as they are, and his own words stand beside them, quoted from the edition\n"+pre+" *  that has them (strongs.json own_words, own_list; the corpus lane's relay v246). */\n"+pre+"const strongsKey = async (e, id, part) => {"),
    ("if (part === \"opening\") return first.length ? abbrKey(nodes(first)) : null;",
     "const quoted = (x) => (x ? [el(\"span\", \"ab own\", `${x.from}: `, ...heRuns(x.t))] : []);\n"+pre+"  if (part === \"opening\") { const own = quoted((K.own_words || {})[id]); return own.length + first.length ? abbrKey([...own, ...nodes(first)]) : null; }"),
    ("return more.length + signs.length ? abbrKey([...signs.map((s) => el(\"span\", \"ab\", K.signs[s])), ...nodes(more)]) : null;",
     "const list = quoted((K.own_list || {})[id]); if (list.length && !signs.includes(\"+\")) signs.unshift(\"+\");\n"+pre+"  return list.length + more.length + signs.length ? abbrKey([...list, ...signs.map((s) => el(\"span\", \"ab\", K.signs[s])), ...nodes(more)]) : null;"),
    ("key === \"openscriptures_strongs\" ? strongsKey(e, part) : null;","key === \"openscriptures_strongs\" ? strongsKey(e, id, part) : null;"),
    # the Lexical Index: a pointing word that lost its reference
    ("if (key === \"openscriptures_lexical_index\") return e.def !== undefined ? [e.def] : [];",
     "if (key === \"openscriptures_lexical_index\") return e.def !== undefined ? [indexGloss(e.def)] : [];"),
    ("e.def !== undefined ? rd(`\u00ab${tidy(e.def)}\u00bb`) : el(\"span\", \"gap\", \"(no gloss)\")]",
     "e.def !== undefined ? rd(`\u00ab${tidy(indexGloss(e.def))}\u00bb`) : el(\"span\", \"gap\", \"(no gloss)\")]"),
    ])
    s=open(q,encoding='utf8').read()
    a=pre+"const he = (s) => el(\"span\", \"he\", s);\n"
    assert s.count(a)==1,(p,s.count(a))
    s=s.replace(a,pre+"/** The Lexical Index's gloss without a pointing word whose reference the file does not carry (\u00abJoseph. Compare\u00bb): the corpus\n"+pre+" *  lane's `shown` (relay v246). The opened entry keeps the file's gloss as it is. */\n"+pre+"const indexGloss = (s) => String(s).replace(/\\.?\\s+(?:Compare|See)(?:\\s+also)?\\.?\\s*$/u, \"\");\n"+a)
    open(q,'w',encoding='utf8').write(s)
