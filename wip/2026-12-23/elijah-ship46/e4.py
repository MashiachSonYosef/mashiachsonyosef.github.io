import sys
p=sys.argv[1]+'/zone.html'; s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a[:100],s.count(a)); s=s.replace(a,b)
r("""  // THE READING THAT LEADS WITH THE SOURCES OF A BAKED READING OFF (alt)""","""  // THE OTHER SOURCES A ROW NAMES AS READING ITS WORDS (the corpus lane's `also`, relay v246: where STEP, MACULA and
  // STEP's lexicon gave a key the same words, the equal rows were folded into one, and that row names the others). Each is
  // a witness with no row of its own: here it stands as the row under its own source, with no year, since the year is the
  // row's source's. Kept, so one row and one source are always the same object
  const ALSO_ROWS = new WeakMap();
  const alsoRowsOf = (row) => {
    const a = (factsOf(row) || {}).also; if (!Array.isArray(a) || !a.length) return [];
    if (!ALSO_ROWS.has(row)) ALSO_ROWS.set(row, a.map((x) => String(x[0])).filter((id) => id !== String(row[3])).map((id) => { const c = [...row]; c[3] = id; c[4] = "S_NO_SOURCE_YEAR"; const { also: _, ...f } = c[10]; c[10] = f; return c; }));
    return ALSO_ROWS.get(row).filter((c) => index && index.m_sources && index.m_sources[c[3]] && !sourcesOff.has(c[3]));
  };
  /** The rows of a reading, and after them the sources they name that have no row of their own among them. */
  const withAlso = (rows) => { const has = new Set(rows.map((x) => String(x[3]))); return [...rows, ...rows.flatMap(alsoRowsOf).filter((c) => !has.has(c[3]) && has.add(c[3]))]; };
  // THE READING THAT LEADS WITH THE SOURCES OF A BAKED READING OFF (alt)""")
r("""            alsoCarry.push({ row, group: selected, text: recordPrinted(row) });
          }
""","""            alsoCarry.push({ row, group: selected, text: recordPrinted(row) });
          }
          // (and the sources those rows name as reading the same words, where no row of the reading is theirs: withAlso)
          { const own = new Set(selected.records); for (const row of withAlso([...firstGroup, ...selected.records.filter((x) => !firstGroup.includes(x))])) if (!own.has(row) && !seen.has(row[3]) && firstGroup.some((x) => alsoRowsOf(x).includes(row))) { seen.add(row[3]); alsoCarry.push({ row, group: selected, text: recordPrinted(row) }); } }
""")
r("const own = named ? hits.map((h) => [...h.records].sort(EARLIEST_FIRST).find((r) => r[3] === named.mId)).find(Boolean) : null;",
  "const own = named ? hits.map((h) => withAlso([...h.records].sort(EARLIEST_FIRST)).find((r) => r[3] === named.mId)).find(Boolean) : null;")
r("const hit = own ? hits.find((h) => h.records.includes(own)) : hits[0];","const hit = own ? hits.find((h) => withAlso(h.records).includes(own)) : hits[0];")
r("const also = [...hit.records].sort(EARLIEST_FIRST).filter((r) => r !== lead","const also = withAlso([...hit.records].sort(EARLIEST_FIRST)).filter((r) => r !== lead")
# the Experimental card reads them by the same function
a=s.index("      const also = (g.records || []).flatMap((r) => { const a = (factsOf(r) || {}).also;"); e=s.index("\n",a)
b=s.index("      const names = [...new Set([...(g.records || []).map((r, i) => (ms[r[3]] ?",a); e2=s.index("\n",b)
print(s[a:e2])
s=s[:a]+s[e+1:]
r(", ...also.filter((m) => ms[m] && !sourcesOff.has(m)).map((m) => titleOfM(ms[m]))].filter(Boolean))];",", ...(g.records || []).flatMap(alsoRowsOf).map((c) => titleOfM(ms[c[3]]))].filter(Boolean))];")
open(p,'w',encoding='utf8').write(s)
