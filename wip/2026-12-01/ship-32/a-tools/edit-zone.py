# Ship 32 helper A: zone.html's edits (items 1 host stems, 2, 4, 8, 9b)
import sys
p = sys.argv[1] + "/zone.html"
s = open(p, encoding="utf8").read()
def rep(old, new, cnt=1):
    global s
    assert s.count(old) == cnt, (s.count(old), old[:100])
    s = s.replace(old, new)
# ---- item 1: the stems handed to the block, and the pills wait for the lattice
rep('''  const PLACE = placeCardOf({ data: `${ROOT}data/place-answers-v1/page/`, fault: (words) => { window.__placeCard.faults.push(words); }, suggested: bsbCellAt });''',
'''  // SENSES BY STEM (the place card's block): the stems this book's lattice sidecar carries for a form's places (its
  // grades[surface].st, the corpus lane's binyan ledger: STEP's grammar, and MACULA's where the two disagree), the form
  // as our text writes it, a pair's brackets off; none until the sidecar is here (placePool waits for it)
  const placeStems = (book, s) => { const g = book === BOOK && latticeStore && latticeStore.grades ? latticeStore.grades[String(s).replace(/[\\[\\]()]/gu, "")] : null; return g && Array.isArray(g.st) && g.st.length ? g.st : null; };
  const PLACE = placeCardOf({ data: `${ROOT}data/place-answers-v1/page/`, fault: (words) => { window.__placeCard.faults.push(words); }, suggested: bsbCellAt, stems: placeStems });''')
rep('''    // (and the BSB's file, whose words are one more source's pill, as a dictionary's pills wait for its file)
    if (bsbHere() && !SUGGESTED) await suggestedReady();''', '''    // (and the BSB's file, whose words are one more source's pill, as a dictionary's pills wait for its file)
    if (bsbHere() && !SUGGESTED) await suggestedReady();
    // (and the lattice sidecar, whose stems name the section of a record the pills of a verb come from: SENSES BY STEM)
    if (!latticeStore && (opts.bin || zone) === zone) await latticeReady();''')
# ---- item 2: the count is the pills shown
rep("""      // about being a window.
      if (pool.length > 1) label.append(` · ${pool.length}`);""", """      // about being a window. THE COUNT IS THE PILLS SHOWN (30 November 2026, ruled with the review of ship 29: Genesis 1:1
      // word 4 said «Readings · 7» over 6 pills): what the card offers, set as the pills are drawn (drawPills), never the
      // readings held back with them
      const countSay = document.createElement("span"); countSay.className = "r-count"; label.append(countSay);""")
rep("""        const sorted = unsigned.length ? unsigned : every;
        sorted.forEach((r) => pills.append(makePill(r)));""", """        const sorted = unsigned.length ? unsigned : every;
        sorted.forEach((r) => pills.append(makePill(r)));
        countSay.textContent = sorted.length > 1 ? ` \\u00b7 ${sorted.length}` : "";""")
# ---- item 9b: the line's sentence only on the half the line reads
rep("""          : pool && pool.placeAnswers ? (() => { const l = textOfCell(surface, cellIdx); return l && l !== "\\u2014" && !opts.run ? `${pool.placeWhy}""",
"""          : pool && pool.placeAnswers ? (() => { const l = textOfCell(surface, cellIdx); return l && l !== "\\u2014" && !opts.run && lineReadsThisHalf() ? `${pool.placeWhy}""")
rep("""        const lineHere = !(word && word.kq && glossEl) || (() => { const c = glossEl.cloneNode(true); c.querySelectorAll(".g-lic").forEach((x) => x.remove()); return spanJoin(c.textContent.trim()).toLowerCase().includes(lineSaid || "\\u0000"); })();""",
"""        const lineHere = lineReadsThisHalf() && (!(word && word.kq && glossEl) || (() => { const c = glossEl.cloneNode(true); c.querySelectorAll(".g-lic").forEach((x) => x.remove()); return spanJoin(c.textContent.trim()).toLowerCase().includes(lineSaid || "\\u0000"); })());""")
rep("""    const renderReadings = async () => {""", """    // A SENTENCE OF OURS THAT IS UNTRUE GOES (30 November 2026, ruled with the review of ship 29: at Genesis 27:3 word
    // 11 the written half's card said no source gives «wild game» while the read half's STEP reads it). On a pair, the
    // line under the word reads one half, the half its provenance mark stands on (backs-en); the card of the other
    // half says nothing of that line
    const lineReadsThisHalf = () => !(word && word.kq && Array.isArray(opts.kqEls) && opts.kqEls.length) || opts.kqEls.some((x) => x.classList.contains("on") && x.classList.contains("backs-en"));
    const renderReadings = async () => {""")
# ---- item 4: every kept choice read under ?rail=all alone, nothing deleted at rest
rep('''// preference for a face that no longer exists.
(() => {
  try { localStorage.removeItem("scheme"); } catch { /* a device that remembers nothing still reads */ }
})();''', '''// preference for a face that no longer exists. Where kept choices are read
// (?rail=all) alone: at rest the page deletes nothing a device keeps (30
// November 2026, ruled with the review of ship 29, item 4).
(() => {
  try { if (new URLSearchParams(location.search).get("rail") === "all") localStorage.removeItem("scheme"); } catch { /* a device that remembers nothing still reads */ }
})();''')
rep('''  // NO KEPT CHOICE IS READ AT REST (29 November 2026; the owner, of Leviticus 1:1 word 3 photographed on their
  // desktop, whose line read «pull out» and whose card said «the letters only — …» where a fresh visit reads
  // «Moses»; the tabling's own words: «we want our real website to be served accurately right now then add
  // slowly»). A switch the page does not offer at rest (each row under the rail's fold, which only ?rail=all draws,
  // and the tabled pieces) keeps on this device what a reader pressed on it, and the page at rest reads none of it:
  // every reader at rest gets the page as it is served. Where the address asks for the rail (?rail=all), which
  // shows each of those switches as it stands, a kept choice is read as before. The switches the page offers at
  // rest keep theirs (the sources, the English, the frames, the card numbering, the dictionaries that rest shut),
  // and so do the conveniences (where the reader was, the way back from a dictionary's page, the strip's shelving)
  const KEPT_READ = QUERY.get("rail") === "all";
  const keptAtRest = (key) => (KEPT_READ ? localStorage.getItem(key) : null);
''', '')
rep('''  const SOURCES_KEY = "fh.sources.off";
  let sourcesOff = new Set((() => { try { const v = JSON.parse(localStorage.getItem(SOURCES_KEY) || "[]"); return Array.isArray(v) ? v.filter((x) => typeof x === "string") : []; } catch { return []; } })());''',
'''  // NO KEPT CHOICE IS READ AT REST (29 November 2026; the owner, of Leviticus 1:1 word 3 photographed on their
  // desktop, whose line read «pull out» and whose card said «the letters only — …» where a fresh visit reads
  // «Moses»; the tabling's own words: «we want our real website to be served accurately right now then add
  // slowly»). What a reader pressed is kept on this device, and the page at rest reads none of it: every reader at
  // rest gets the page as it is served. Where the address asks for the rail (?rail=all), which shows each switch as
  // it stands, a kept choice is read as before. EVERY KEPT CHOICE (30 November 2026, ruled with the review of ship
  // 29, item 4: ignored at rest, nothing deleted): the switches the page offers at rest too (the reader, the
  // English, framed, the card numbering, the sources off, the dictionaries that rest shut) and the conveniences
  // (where the reader was, the way back from a dictionary's page, the strip's shelving) are read under ?rail=all
  // alone; at rest the page reads, writes over and deletes none of what a device keeps, and a press still keeps
  // what it pressed
  const KEPT_READ = QUERY.get("rail") === "all";
  const keptAtRest = (key) => (KEPT_READ ? localStorage.getItem(key) : null);
  const SOURCES_KEY = "fh.sources.off";
  let sourcesOff = new Set((() => { try { const v = JSON.parse(keptAtRest(SOURCES_KEY) || "[]"); return Array.isArray(v) ? v.filter((x) => typeof x === "string") : []; } catch { return []; } })());''')
rep('''  let shelveBy = (() => { try { const v = localStorage.getItem(SHELVE_KEY);''', '''  let shelveBy = (() => { try { const v = keptAtRest(SHELVE_KEY);''')
rep('''      const v = localStorage.getItem(MASORAH_KEY);
      if (!localStorage.getItem(POINTING_STANDS_KEY)) {''', '''      const v = keptAtRest(MASORAH_KEY);
      // (the old «keep» is forgotten where kept choices are read, ?rail=all; at rest nothing kept is read or deleted)
      if (KEPT_READ && !localStorage.getItem(POINTING_STANDS_KEY)) {''')
rep('''  const parkedFresh = (() => { try { if (localStorage.getItem(PARKED_KEY)) return false;''', '''  // (forgotten where kept choices are read, ?rail=all; at rest nothing kept is read or deleted)
  const parkedFresh = (() => { try { if (!KEPT_READ || localStorage.getItem(PARKED_KEY)) return false;''')
rep('''    try { const v = localStorage.getItem(BLOBS_KEY);''', '''    try { const v = keptAtRest(BLOBS_KEY);''')
rep('''  const kindsKept = (() => { try { return localStorage.getItem(KINDS_KEY) || "";''', '''  const kindsKept = (() => { try { return keptAtRest(KINDS_KEY) || "";''')
rep('''      try {
        if (localStorage.getItem(o.was) === "off") {''', '''      // (where kept choices are read, ?rail=all: at rest nothing kept is read, carried or deleted)
      if (KEPT_READ) try {
        if (localStorage.getItem(o.was) === "off") {''')
rep('''      let seen = null; try { seen = localStorage.getItem(DEFAULTS_KEY); }''', '''      // (at rest a reader gets the defaults every visit, and nothing kept is read or written over)
      let seen = null; try { seen = keptAtRest(DEFAULTS_KEY); }''')
rep('''        try { localStorage.setItem(SOURCES_KEY, JSON.stringify([...sourcesOff])); if (!owed) localStorage.setItem(DEFAULTS_KEY, ver); }''', '''        if (KEPT_READ) try { localStorage.setItem(SOURCES_KEY, JSON.stringify([...sourcesOff])); if (!owed) localStorage.setItem(DEFAULTS_KEY, ver); }''')
rep('''try { return localStorage.getItem(NUMS_KEY) === "on" ? "on" : "off"; }''', '''try { return keptAtRest(NUMS_KEY) === "on" ? "on" : "off"; }''')
rep('''try { if (localStorage.getItem(MODE_KEY) === "en") setMode("en"); }''', '''try { if (keptAtRest(MODE_KEY) === "en") setMode("en"); }''')
rep('''String(localStorage.getItem(SPOT_KEY) || "")''', '''String(keptAtRest(SPOT_KEY) || "")''')
rep('''back = JSON.parse(localStorage.getItem("fh.dict.back") || "null");''', '''back = JSON.parse(keptAtRest("fh.dict.back") || "null");''')
# ---- item 8: the tab's name; «licence» in identifiers and prose of ours
rep('<title>Zone reader · The Tabernacle</title>', '<title>fireandhail.com</title>')
rep('''  // What the house calls itself. The door builder injects it, derived from the
  // address the site answers at; a bare reader carries no meta and keeps the
  // project's working name. Typed in one place, shown in two.
  const SITE = META("site-name") || "The Tabernacle";''', '''  // What the house calls itself. The door builder injects it, derived from the
  // address the site answers at (CNAME). A bare reader carries no meta and
  // names the site by that address too, as every other page does (30 November
  // 2026, ruled with the review of ship 29, item 8: the reader's tab read
  // «Zone reader · The Tabernacle» where the site is fireandhail.com), and as
  // the head's title does before the engine titles the tab.
  const SITE = META("site-name") || "fireandhail.com";''')
for a, b in [('licencePref', 'licensePref'), ('LICENCE_COLS', 'LICENSE_COLS'), ('LICENCE_RULES', 'LICENSE_RULES'), ('theirLicence', 'theirLicense'),
             ('{ id: "licence", voice: "arrange"', '{ id: "license", voice: "arrange"'), ('why: "licence" }', 'why: "license" }')]:
    assert s.count(a) >= 1, a; s = s.replace(a, b)
protect = ['licence-columns-rule-v1', 'licence-wording-rule-v1-the-summary-is-ours-and-the-licence-governs', 'check-licence-leaves', "«rights per the edition's own licence»", 'fh.licence', 'licence_text', 'licence_pd', 'licence_by', 'licence_by_sa', 'HELD_PENDING_LICENCE_REVIEW', 'licence_material', 'w.licence', 's.licence', ').licence', '.licence)']
lines = s.split('\n'); n = 0
for i, l in enumerate(lines):
    if 'icence' not in l and 'ICENCE' not in l: continue
    st = l.lstrip()
    if not (st.startswith('//') or st.startswith('/*') or st.startswith('*')): continue
    t = l; keep = {}
    for j, pz in enumerate(protect):
        if pz in t: key = f'\u0000{j}\u0000'; keep[key] = pz; t = t.replace(pz, key)
    t2 = t.replace('licence', 'license').replace('Licence', 'License').replace('LICENCE', 'LICENSE')
    for k, v in keep.items(): t2 = t2.replace(k, v)
    if t2 != l: lines[i] = t2; n += 1
s = '\n'.join(lines)
open(p, "w", encoding="utf8").write(s)
print("zone edited; comment lines respelled", n)
