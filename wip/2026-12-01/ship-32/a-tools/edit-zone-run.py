# Ship 32 helper A, item 9a: a run's card at rest follows a word's rules
import sys
p = sys.argv[1] + "/zone.html"
s = open(p, encoding="utf8").read()
def rep(old, new):
    global s
    assert s.count(old) == 1, (s.count(old), old[:100])
    s = s.replace(old, new)
rep("""    // not drawn, and the card opens on the whole word, never on its core piece. A card of several words (a run, a
    // chain, a span) keeps each word a press away. ?pieces=on, or fh.pieces kept on the device (read under ?rail=all only), draws them.
    hud.classList.toggle("whole-word", placeOn && !opts.run && !opts.chain && !piecesOn());""",
"""    // not drawn, and the card opens on the whole word, never on its core piece. ?pieces=on, or fh.pieces kept on the
    // device (read under ?rail=all only), draws them. A RUN'S CARD IS A WORD'S CARD AT REST (30 November 2026, ruled
    // with the review of ship 29, item 9: Daniel 1:8 words 8–9 stood on the run's own divisions and blocks with only
    // STEP's and MACULA's pills): a run of the book's words is tabled as a word's pieces are, and opens on the whole
    // run (placePool reads it as a word's card reads its word). A pair's branch of several words and a chain at the
    // top of a word's card keep their rows
    hud.classList.toggle("whole-word", placeOn && !(opts.run && opts.run.kqBranch) && !opts.chain && !piecesOn());""")
rep("""      cover = asWritten || covers[covers.length - 1];""",
"""      // (at rest, the whole run as one cell: A RUN'S CARD IS A WORD'S CARD AT REST)
      const restWhole = hud.classList.contains("whole-word") ? covers.find((c) => c.length === 1 && c[0].from === 0 && c[0].to === opts.run.keys.length - 1) : null;
      cover = restWhole || asWritten || covers[covers.length - 1];""")
rep("""      const each = await Promise.all(pp.ns.map((n, j) => PLACE.pillsAt(doc, pp.ref, n, pp.reads ? pp.reads[j] : pp.reading, 0, pp.ts[j] - 1, pp.ts[j])));
      const pills = [];
      for (const [src, who] of [["step", "STEP"], ["macula", "MACULA"]]) {
        const rs = each.map((g) => ((g.pills || []).find((x) => x.src === src) || {}).text);
        if (rs.every(Boolean)) pills.push({ text: rs.join("/"), src, how: `${who} at these words, each word's own reading in order`, cites: false });
      }""", """      const each = await Promise.all(pp.ns.map((n, j) => PLACE.pillsAt(doc, pp.ref, n, pp.reads ? pp.reads[j] : pp.reading, 0, pp.ts[j] - 1, pp.ts[j])));
      const pills = [];
      // A RUN'S CARD IS A WORD'S CARD AT REST (openHud): with the pieces switch off, the block of a run of the book's
      // words is read as a word's card reads its word. Where STEP's one row stands over every word of the block (our
      // text writes two words where STEP's writes one), a part the words carry alike, the same words over the same
      // letters, is said once, by STEP and by MACULA; each word's dictionaries are asked under the numbers STEP gives
      // its parts (its whole cell and its root's, as a word's card asks them), and the BSB's words for each word stand
      // as one reading of the block
      const atRest = !piecesOn() && !pp.reads;
      const vAt = atRest ? ((doc && doc.verses) || []).find((x) => x.l === pp.ref) : null;
      const formOfN = (n) => { let k = 0; const e = vAt ? vAt.e.find((x) => x.m === undefined && (k += 1) === n) : null; return e && e.f.length === 1 ? e.f[0] : null; };
      const rowOfN = (n) => { const f = formOfN(n); return f && f.t && f.t.rows ? JSON.stringify(f.t.rows) : null; };
      const oneRow = atRest && rowOfN(pp.ns[0]) !== null && pp.ns.every((n) => rowOfN(n) === rowOfN(pp.ns[0]));
      const partsOnce = (src) => {
        const seen = new Set(), out = [];
        for (const n of pp.ns) {
          const f = formOfN(n); const ps = src === "step" ? ((f.t && f.t.p) || []).map((q) => [q[0], q[3]]) : (f.m || []).map((x) => [x[1], x[2]]);
          for (const [g, he] of ps) { const t = String(g === null || g === undefined ? "" : g).replace(/\\s+/gu, " ").trim(); if (!t) return null; const k = `${t}\\u0001${he}`; if (!seen.has(k)) { seen.add(k); out.push(t); } }
        }
        return out.length ? out.join("/") : null;
      };
      for (const [src, who] of [["step", "STEP"], ["macula", "MACULA"]]) {
        const rs = each.map((g) => ((g.pills || []).find((x) => x.src === src) || {}).text);
        const text = oneRow ? partsOnce(src) : rs.every(Boolean) ? rs.join("/") : null;
        if (text) pills.push({ text, src, how: `${who} at these words, each word's own reading in order${oneRow ? ", a part they carry alike once" : ""}`, cites: false });
      }
      if (atRest) {
        const seen = new Set(pills.map((x) => `${x.src}\\u0001${x.text}`)); const bsb = [];
        for (const [j, n] of pp.ns.entries()) {
          const f = formOfN(n); const tp = (f && f.t && f.t.p) || [];
          // (cells by STEP's own letters, which over one row of two of our words are more than this word's)
          let a = 0; const roots = []; for (const q of tp) { const L = lettersIn(q[3]).length; if (q[2] === 1 && L) roots.push([a, a + L - 1]); a += L; }
          const whole = a && a !== pp.ts[j] ? await PLACE.pillsAt(doc, pp.ref, n, pp.reading, 0, a - 1, a) : each[j];
          const more = tp.length > 1 ? await Promise.all(roots.map(([x, y]) => PLACE.pillsAt(doc, pp.ref, n, pp.reading, x, y, a))) : [];
          for (const g of [whole, ...more]) for (const x of g.pills || []) {
            if (x.src === "step" || x.src === "macula") continue;
            if (x.src === "bsb") { bsb[j] = x.text; continue; }
            const k = `${x.src}\\u0001${x.text}`; if (seen.has(k)) continue; seen.add(k); pills.push(x);
          }
        }
        // (the BSB's «-» for one word of several, where another gives its words, is that word's N/A, not a reading)
        if (pp.ns.every((n, j) => bsb[j])) {
          const ws = bsb.filter((t, j) => j === 0 || t !== bsb[j - 1]); const words = ws.filter((t) => t !== "-");
          pills.push({ text: (words.length ? words : ["-"]).join("/"), src: "bsb", how: "Berean Standard Bible (BSB) at these words, each word's own reading in order", cites: false, first: true });
        }
      }""")
rep("""      PLACE.draw(listing, placeOpen.doc, placeAt.v, placeAt.e, () => myGen === hudGen);""",
"""      // (a run at rest: every word of the run, each word's listing in its order, so each pill's card stands among them;
      // the credits once, at the foot: A RUN'S CARD IS A WORD'S CARD AT REST)
      const runAt = opts.run && hud.classList.contains("whole-word") && openSite && Array.isArray(opts.run.words) ? opts.run.words.map((w) => { const n = w ? openSite.numberOf(w) : 0; let k = 0; const e = n ? placeAt.v.e.find((x) => x.m === undefined && (k += 1) === n) : null; return e || null; }) : null;
      const drawn = runAt && runAt.length > 1 && runAt.every(Boolean) ? runAt : [placeAt.e];
      drawn.forEach((e, j) => {
        const into = drawn.length > 1 ? listing.appendChild(document.createElement("div")) : listing;
        PLACE.draw(into, placeOpen.doc, placeAt.v, e, () => myGen === hudGen);
        if (j < drawn.length - 1) for (const x of into.querySelectorAll(".c-credit, .credits-full, button.more-btn")) if (!x.closest(".row")) x.remove();
      });""")
open(p, "w", encoding="utf8").write(s)
print("run card edited")
