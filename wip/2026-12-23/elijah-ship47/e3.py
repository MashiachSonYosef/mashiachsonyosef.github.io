import sys
R=sys.argv[1]
def ed(p,rs):
    s=open(R+p,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(p,a[:90],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf8').write(s)
for p,pre in (('/zone.html','    '),('/place.html','  '),('/tools/place-card-v1.mjs','  ')):
    s=open(R+p,encoding='utf8').read()
    a=s.index(pre+'  if (src === "ubs_sdbh_hebrew_v0_9_2" && x.n && x.meaning) {'); e=s.index(pre+"  }\n",a)+len(pre+"  }\n")
    N=lambda t:'\n'.join((pre+l if l else l) for l in t.split('\n'))
    s=s[:a]+N("""  // (UBS: the meaning is found by its words, never by its number: the numbers of the store's release and of this card's are
  // not the same numbers. The definition and the glosses are both the row's, letter for letter, or nothing is said)
  if (src === "ubs_sdbh_hebrew_v0_9_2" && x.n && x.glosses) {
    await index(); const F = await getFile(tagFile(`H${String(Number(x.n.slice(1))).padStart(4, "0")}`)), bare = (t) => tidy(t).replace(/^=\\s*/u, "");
    const ms = Object.values(F.entries[src] || {}).filter((e) => (e.StrongCodes || []).some((c) => Number(/\\d+/.exec(c)) === Number(x.n.slice(1)))).flatMap((e) => (e.BaseForms || []).flatMap((b) => b.LEXMeanings || []))
      .filter((m) => ubsLine(ubsMeaning(m).Glosses) === x.glosses && bare(ubsSays(ubsMeaning(m).DefinitionShort)) === bare(x.text));
    const signs = ms.length ? ubsDefinition(ms[0], tidy(x.text))[1] : ""; if (!signs || ms.some((m) => String((ubsDefinition(m, tidy(x.text))[1] || {}).textContent || "") !== signs.textContent)) return null;
    return abbrKey([signs]);
  }
""")+s[e:]
    open(R+p,'w',encoding='utf8').write(s)
    k=s.index('const ubsDefinition = (m) => {'); ud=s[s.rfind('\n',0,k)+1:k]
    ed(p,[
    ("{ n, meaning } UBS's number and meaning. */","{ n, glosses } the number and the glosses of a meaning of UBS's. */"),
    ("const ubsDefinition = (m) => {\n"+ud+"  const t = ubsSays(ubsMeaning(m).DefinitionShort);",
     "// (as: the definition as another card prints it, whose signs are then asked)\n"+ud+"const ubsDefinition = (m, as = null) => {\n"+ud+"  const t = as === null ? ubsSays(ubsMeaning(m).DefinitionShort) : as;"),
    ])
ed('/zone.html',[("meaning: ((f.ubs || [])[0] || [])[0] }))()","glosses: src === \"ubs_sdbh_hebrew_v0_9_2\" && (f.ubs || []).length === 1 ? (ubsReadings(row) || [])[0] || null : null }))()")])
