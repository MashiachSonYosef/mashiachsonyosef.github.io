# Make a temporary variant of zone.html for the laws of a tabled switch (ship 24), the way ship 23 pinned its older card.
# Usage: python3 -I variant.py <zone.html> <pieces|card|live>. The caller keeps the page's own copy and puts it back.
import sys
p, modes = sys.argv[1], sys.argv[2].split("+")
s = open(p, encoding="utf-8").read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (mode, a[:80])
    s = s.replace(a, b, 1)
for mode in modes:
  if mode == "pieces":
      rep('on = q ? q === "on" : localStorage.getItem("fh.pieces") === "on";', 'on = true;')
  elif mode == "card":
      rep('<meta charset="utf-8">\n', '<meta charset="utf-8">\n<meta name="reader-card" content="spelling">\n')
  elif mode == "live":
      T = '/* tabled (ship 24): a choice kept on this device before the tabling is not read; the address still asks for one load */'
      rep(T + '\n    return "off";\n  })();\n  window.__senses', 'try { return localStorage.getItem(SENSES_KEY) === "on" ? "on" : "off"; } catch { return "off"; }\n  })();\n  window.__senses')
      rep(T + '\n    return CARD_REST;', 'try { const v = localStorage.getItem(CARD_KEY); return CARDS.includes(v) ? v : CARD_REST; } catch { return CARD_REST; }')
      rep(T + '\n    return "step";', 'try { const v = localStorage.getItem(DFLT_KEY); return DFLT_IDS.includes(v) ? v : "step"; } catch { return "step"; }')
      rep(T + ' return "off"; })(),', 'try { return localStorage.getItem("fh.dict") === "on" ? "on" : "off"; } catch { return "off"; } })(),')
      rep('<span class="tabled" id="tabledPills" hidden>', '<span class="tabled" id="tabledPills">')
      rep('<span class="tabled" id="tabledDefaults" hidden>', '<span class="tabled" id="tabledDefaults">')
      rep('<div class="tabled" hidden><p class="default-note"', '<div class="tabled"><p class="default-note"')
  else:
      raise SystemExit("mode?")
open(p, "w", encoding="utf-8").write(s)
print("variant", "+".join(modes), "written")
