import sys
p=sys.argv[1]+'/zone.html'; s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a[:100],s.count(a)); s=s.replace(a,b)
r("for (const l of (s && s.leads) || []) if (Array.isArray(l) && Array.isArray(l[4]) && l[4].length && !l[4].some(packsPieces)) sayWhole(l[0]);",
  "const packed = labelsPacked(); for (const l of (s && s.leads) || []) if (Array.isArray(l) && l[1] && !packed.has(l[1])) sayWhole(l[0]);")
r("const packed = new Set(Object.entries((index && index.m_sources) || {}).filter(([id]) => packsPieces(id)).map(([, s]) => s.label));\n","const packed = labelsPacked();\n")
r("  const headsSaid = new WeakSet();\n","  const headsSaid = new WeakSet();\n  const labelsPacked = () => new Set(Object.entries((index && index.m_sources) || {}).filter(([id]) => packsPieces(id)).map(([, s]) => s.label));\n")
open(p,'w',encoding='utf8').write(s)
