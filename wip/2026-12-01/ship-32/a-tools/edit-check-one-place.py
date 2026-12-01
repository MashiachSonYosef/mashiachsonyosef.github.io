# Ship 32 helper A: check-place-card-one-place-v1 P18 taught item 3 (a pill comes only from a record the card holds)
import sys
p = sys.argv[1] + "/tools/check-place-card-one-place-v1.mjs"
s = open(p, encoding="utf8").read()
def rep(old, new):
    global s
    assert s.count(old) == 1, (s.count(old), old[:80])
    s = s.replace(old, new)
rep("""//   P18 every meaning the listing prints as this word's, at this word and
//       on the one line of each record shown as this word's, is a pill in
//       the cell of the part it stands on or is filed under""", """//   P18 every meaning the listing prints as this word's, at this word and
//       on the one line of each record shown as this word's, is a pill in
//       the cell of the part it stands on or is filed under; a line that
//       cites this verse, where its record is one the card shows under its
//       number (ship 32: a pill and its card are one entry)""")
rep("""      const shownLines = [];""", """      const shownLines = []; const shownIds = new Set();""")
rep("""          for (const ln of lines) shownLines.push([tag, key, ln.all((y) => y.is("rd") || y.is("def")).flatMap((y) => (y.is("rd") ? runs(y.textContent) : [oneLine(y.textContent)]))]);""",
"""          for (const ln of lines) shownLines.push([tag, key, ln.all((y) => y.is("rd") || y.is("def")).flatMap((y) => (y.is("rd") ? runs(y.textContent) : [oneLine(y.textContent)]))]);
          for (const btn of row.all((y) => y.tagName === "button" && y.is("open"))) shownIds.add(`${tag}|${key}|${btn.dataset.id}`);""")
rep("""        for (const b of h.b || []) { const i = partOfTag(b[9]); if (i >= 0 && ss[i]) for""", """        for (const b of h.b || []) { const i = partOfTag(b[9]); if (i >= 0 && ss[i] && shownIds.has(`${b[9]}|${UNA}|${b[0]}`)) for""")
rep("""        for (const o of h.o || []) { const i = partOfTag(o[4]); if (i >= 0 && ss[i]) for""", """        for (const o of h.o || []) { const i = partOfTag(o[4]); if (i >= 0 && ss[i] && shownIds.has(`${o[4]}|openscriptures_bdb_1906|${o[0]}`)) for""")
open(p, "w", encoding="utf8").write(s)
print("check-place-card-one-place taught")
