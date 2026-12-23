import sys
p=sys.argv[1]+'/zone.html'; s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a[:100],s.count(a)); s=s.replace(a,b)
r("""      .then(unpackLeaders)
      .then((s) => { latticeStore = s;""","""      .then(unpackLeaders)
      .then((s) => { for (const l of (s && s.leads) || []) if (Array.isArray(l) && Array.isArray(l[4]) && l[4].length && !l[4].some(packsPieces)) sayWhole(l[0]);
        latticeStore = s;""")
r("""    for (const o in bin.gloss_orders || {}) table(bin.gloss_orders[o], (bin.gloss_m_orders || {})[o]);
""","""    for (const o in bin.gloss_orders || {}) table(bin.gloss_orders[o], (bin.gloss_m_orders || {})[o]);
    // (and the headword a word is filed under, which names its source by the label alone)
    if (!headsSaid.has(bin)) { headsSaid.add(bin); const packed = new Set(Object.entries((index && index.m_sources) || {}).filter(([id]) => packsPieces(id)).map(([, s]) => s.label));
      for (const sec of bin.sections || []) for (const w of sec.words || []) if (w && typeof w.hg === "string" && w.hg.includes("/") && w.hm && !packed.has(w.hm.m)) sayWhole(w.hg); }
""")
r("  const wholeWordsOf = (bin) => {\n","  const headsSaid = new WeakSet();\n  const wholeWordsOf = (bin) => {\n")
r("""window.__ordersRefused = e.message; console.error(e.message); } else if (!binAbsent(e)) ordersPromise = null; return null; });""",
"""window.__ordersRefused = e.message; console.error(e.message); } else ordersPromise = null; return null; });""")
r("""ordersReady().then((s) => { if (!s || !witnessedStands()) return; applyGlossOrder(defOrder);""",
"""ordersReady().then((s) => { if (!witnessedStands()) return; if (!s) { orderSays("The witnessed orders did not arrive: every line reads as it did. Press the order again to ask once more."); return; } applyGlossOrder(defOrder);""")
r("""  // the lines, and the card standing open, drawn again under the columns once""","""  /** What became of an order pressed, under its row; nothing where it did what it says. */
  const orderSays = (t) => { const row = document.getElementById("defRow"); let p = document.getElementById("defSays"); if (!row || (!p && !t)) return; if (!p) { p = Object.assign(document.createElement("p"), { id: "defSays", className: "def-says" }); p.setAttribute("role", "status"); row.after(p); } p.textContent = t; p.hidden = !t; };
  // the lines, and the card standing open, drawn again under the columns once""")
r("""        const gateWas = masorah;
        for (const x of (document.getElementById("defRow")""","""        const gateWas = masorah; orderSays("");
        for (const x of (document.getElementById("defRow")""")
# the open card's pressed pill follows the line where the reader pressed none
r("""        repaintGlossOrder();
        // and the word standing open re-answers without closing;""","""        const openSaid = () => { const g = activeEl && activeEl.querySelector ? activeEl.querySelector(":scope > .g") : null; return g ? g.textContent : null; }, saidWas = openSaid();
        repaintGlossOrder();
        // (a card whose word's line moved opens again on the new line: redrawn alone, it kept the pill of the order before
        // pressed. A line the reader ruled does not move, and its card is only drawn again)
        const followLine = (was) => { if (activeEl && hudLayer && openSaid() !== was) reopenCard(); else if (redrawReadings) redrawReadings(); };
        // and the word standing open re-answers without closing;""")
r("""!== rowWas)) reopenCard();
        else if (redrawReadings) redrawReadings();
        railSay();""","""!== rowWas)) reopenCard();
        else followLine(saidWas);
        railSay();""")
r("""latticeReady().then((s) => { if (!s || defOrder !== pos.id) return; repaintGlossOrder(); if (redrawReadings) redrawReadings(); });
    }
  };""","""latticeReady().then((s) => { if (!s || defOrder !== pos.id) return; const was = openSaid(); repaintGlossOrder(); followLine(was); });
    }
  };""")
open(p,'w',encoding='utf8').write(s)
