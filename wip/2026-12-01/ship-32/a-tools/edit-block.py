# Ship 32 helper A: the place card block's edits (items 1 and 3, and «licence» in a comment)
import sys
p = sys.argv[1] + "/tools/place-card-v1.mjs"
s = open(p, encoding="utf8").read()
def rep(old, new):
    global s
    assert s.count(old) == 1, (s.count(old), old[:100])
    s = s.replace(old, new)
rep("""//           book file lays it (data/source-suggested/<book>.json), or null
//
// WHAT IT GIVES BACK:""", """//           book file lays it (data/source-suggested/<book>.json), or null
//   stems   (where the page has it) a function given a book and a form as
//           our text writes it, giving the stems the page holds for that
//           form's places in the book (the corpus lane's binyan ledger: STEP's
//           grammar, and MACULA's where the two disagree), or null (SENSES BY
//           STEM, below: one stem is taken, never a choice between two)
//
// WHAT IT GIVES BACK:""")
rep("""    unfoldingword_uhal: {
      first: (e) => { const g0 = []; for (const s of e.senses || []) for (const x of s.glosses || []) g0.push(tidy(x.t)); const g = once(g0); return [he(e.headword.t), " ", g.length ? rd(g.slice(0, 6).map((x) => `«${x}»`).join(", ")) : el("span", "gap", "(no gloss)"), g.length > 6 ? el("span", "gap", ` … (${g.length})`) : ""]; },""",
"""    unfoldingword_uhal: {
      // its one line is its first sense with glosses (uhalFirst, SENSES BY STEM): the count says how many it gives in all
      first: (e) => { const g0 = []; for (const s of e.senses || []) for (const x of s.glosses || []) g0.push(tidy(x.t)); const all = once(g0); const g = once(uhalFirst(e).map(tidy)); return [he(e.headword.t), " ", g.length ? rd(g.slice(0, 6).map((x) => `«${x}»`).join(", ")) : el("span", "gap", "(no gloss)"), all.length > Math.min(g.length, 6) ? el("span", "gap", ` … (${all.length})`) : ""]; },""")
rep("""    if (key === "unfoldingword_uhal") return meaningsOf(key, e).slice(0, 6);
    return meaningsOf(key, e);
  };""", """    if (key === "unfoldingword_uhal") return uhalFirst(e).slice(0, 6);
    return meaningsOf(key, e);
  };
  // SENSES BY STEM (30 November 2026; the owner: «right lets avoid senses, i can live with bara not having cut down», and of
  // «cut down» by stem: «(by piel i assume)»). A pill is the surface default of a source's entry, never a deeper sense.
  // The Unlocked Hebrew and Aramaic Lexicon numbers its senses and names no stem: its pills are its first sense that
  // gives glosses (uhalFirst). The unabridged BDB names its stems in its own headings (Qal, Niph`al, Pi`el): at a word
  // whose stem is known (host.stems), a record whose first stem is another gives the opening of its own section of
  // this word's stem (stemOpening); where the record's first stem is this one, or the record has no section of it,
  // its one line stands. A stem is compared by its letters alone, lower case, as each source writes it.
  /** The glosses of the lexicon's first sense that gives any, as the file writes them. */
  const uhalFirst = (e) => { const s = ((e && e.senses) || []).find((x) => (x.glosses || []).some((g) => tidy(g.t))); return s ? s.glosses.map((g) => g.t).filter((t) => tidy(t)) : []; };
  const stemLetters = (x) => String(x || "").normalize("NFD").replace(/[^A-Za-z]/gu, "").toLowerCase();
  /** The stem the page knows this form by (host.stems: a book and the form as our text writes it, giving the stems its
   *  places carry), where it gives one; else null. */
  const stemAt = (book, s) => { const st = typeof host.stems === "function" ? host.stems(book, s) : null; return Array.isArray(st) && st.length === 1 ? stemLetters(st[0]) || null : null; };
  /** A whole record of the unabridged BDB (its file entries/u/): the opening of its section of `stem`, the italics its
   *  file classes as a meaning or an opening in the stem's own head (the unit its heading stands in, after the heading)
   *  or else in the unit that follows the heading (the section's first point); null where the record's first stem
   *  heading is that stem, where it has no heading of it, or where neither unit opens with a meaning. A run that is
   *  one letter and a stop («a.») is an outline letter, as the file classes such runs elsewhere, and no meaning. */
  const stemOpening = (rec, stem) => {
    const heads = []; for (const blk of (rec && rec.blocks) || []) for (const h of blk.stems || []) heads.push([blk, h]);
    if (!heads.length || stemLetters(heads[0][1].s) === stem) return null;
    const at = heads.find(([, h]) => stemLetters(h.s) === stem); if (!at) return null;
    const [blk, h] = at; const next = (blk.stems || []).filter((x) => x.k > h.k).sort((x, y) => x.k - y.k)[0]; const to = next ? next.k : blk.k[1];
    const units = [blk.head, ...(blk.head.sub || []), ...(blk.points || []).flatMap((p) => [p, ...(p.sub || [])])].filter(Boolean).sort((x, y) => x.k[0] - y.k[0]);
    const own = units.filter((u) => u.k[0] <= h.k).pop(), after = units.find((u) => u.k[0] > h.k && u.k[0] < to);
    for (const u of [own, after]) { const its = ((u && u.italics) || []).filter((x) => x.k > h.k && x.k < to && MEANT.includes(x.kind) && tidy(x.t) && !/^\(?\p{L}\)?\.?$/u.test(tidy(x.t))); if (its.length) return its.map((x) => x.t); }
    return null;
  };""")
rep("""      for (const bl of h.b || []) if (bl[9] === tag) for (const [txt, kind] of bl[6]) if (MEANT.includes(kind)) put("unabridged_bdb_1906", txt, `unabridged BDB ${bl[0]}, its line that cites this verse`, true);
      for (const o of h.o || []) if (o[4] === tag) for (const d of o[3]) put("openscriptures_bdb_1906", d, `Open Scriptures BDB ${o[0]}, its sense that cites this verse`, true);
      const coll = line ? ubsCollocations(recordsShown("ubs_sdbh_hebrew_v0_9_2", line, e.f).map((id) => ((F.entries || {}).ubs_sdbh_hebrew_v0_9_2 || {})[id])) : new Set();
      if (line) for (const key of INDEX.dictionaries) for (const id of thisWords(key, line, e.f, F, recordsShown(key, line, e.f), tag)) {
        const ent = key === "unabridged_bdb_1906" ? (F.unabridged || {})[id] : ((F.entries || {})[key] || {})[id];
        const firstLine = new Set(firstLineOf(key, ent).map(tidy));
        for (const txt of meaningsOf(key, ent)) put(key, txt, `${SRC[key][0]} ${id}, under ${tag}`, false, key === "ubs_sdbh_hebrew_v0_9_2" && coll.has(tidy(txt)), firstLine.has(tidy(txt)));
      }""", """      // A PILL AND ITS CARD ARE ONE ENTRY (30 November 2026): a line or sense that cites this verse gives a pill only where
      // its record is one the card holds as this word's under the number (thisWords, as «In the dictionaries» draws them)
      const held = new Map(line ? INDEX.dictionaries.map((key) => [key, thisWords(key, line, e.f, F, recordsShown(key, line, e.f), tag)]) : []);
      const holds = (key, id) => (held.get(key) || []).includes(id);
      for (const bl of h.b || []) if (bl[9] === tag && holds("unabridged_bdb_1906", bl[0])) for (const [txt, kind] of bl[6]) if (MEANT.includes(kind)) put("unabridged_bdb_1906", txt, `unabridged BDB ${bl[0]}, its line that cites this verse`, true);
      for (const o of h.o || []) if (o[4] === tag && holds("openscriptures_bdb_1906", o[0])) for (const d of o[3]) put("openscriptures_bdb_1906", d, `Open Scriptures BDB ${o[0]}, its sense that cites this verse`, true);
      const coll = line ? ubsCollocations(recordsShown("ubs_sdbh_hebrew_v0_9_2", line, e.f).map((id) => ((F.entries || {}).ubs_sdbh_hebrew_v0_9_2 || {})[id])) : new Set();
      // the unabridged records' sections of this form's stem, where the page knows the stem (SENSES BY STEM)
      const stem = (held.get("unabridged_bdb_1906") || []).length ? stemAt(doc.book, f.s !== undefined ? f.s : e.s) : null;
      const opening = new Map();
      if (stem) for (const id of held.get("unabridged_bdb_1906")) { try { const U = await getFile(unFile(id)); const o = stemOpening((U.entries || {})[id], stem); if (o) opening.set(id, o); } catch (err) { fault(err.message); } }
      for (const [key, ids] of held) for (const id of ids) {
        const ent = key === "unabridged_bdb_1906" ? (F.unabridged || {})[id] : ((F.entries || {})[key] || {})[id];
        const own = opening.get(id) || null;
        if (own) for (const txt of own) put(key, txt, `${SRC[key][0]} ${id}, under ${tag}, its section of this word's stem`, false, false, true);
        const firstLine = new Set(own ? [] : firstLineOf(key, ent).map(tidy));
        for (const txt of meaningsOf(key, ent)) put(key, txt, `${SRC[key][0]} ${id}, under ${tag}`, false, key === "ubs_sdbh_hebrew_v0_9_2" && coll.has(tidy(txt)), firstLine.has(tidy(txt)));
      }""")
rep("// (the credit its licence asks, in its own words:", "// (the credit its license asks, in its own words:")
open(p, "w", encoding="utf8").write(s)
print("block edited")
