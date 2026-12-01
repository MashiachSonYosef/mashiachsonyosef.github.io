# Carries the place card block of reader/tools/place-card-v1.mjs into reader/place.html and reader/zone.html,
# line for line, "export" apart and each page's own indent apart.
import sys
R = sys.argv[1]
tool = open(f"{R}/tools/place-card-v1.mjs", encoding="utf8").read().split("\n")
a = next(i for i, l in enumerate(tool) if l.startswith("export const placeCardOf = (host) => {"))
b = next(i for i, l in enumerate(tool) if l == "// end of the place card (tools/place-card-v1.mjs)")
block = tool[a:b + 1]
block[0] = block[0].replace("export ", "", 1)
for page in ("place.html", "zone.html"):
    p = f"{R}/{page}"
    L = open(p, encoding="utf8").read().split("\n")
    s = next(i for i, l in enumerate(L) if l.strip() == "const placeCardOf = (host) => {")
    e = next(i for i, l in enumerate(L) if l.strip() == "// end of the place card (tools/place-card-v1.mjs)")
    ind = L[s][: len(L[s]) - len(L[s].lstrip())]
    new = [(ind + x) if x else x for x in block]
    L[s:e + 1] = new
    open(p, "w", encoding="utf8").write("\n".join(L))
    print(page, "lines", s + 1, "-", e + 1, "->", len(new), "indent", len(ind))
