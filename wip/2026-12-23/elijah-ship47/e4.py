import sys
R=sys.argv[1]
def ed(p,rs):
    s=open(R+p,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(p,a[:90],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf8').write(s)
ed('/tools/check-legend-keys-v1.mjs',[
("//   K7  every source the place card draws","//   K9  every row of the store in either BDB has in r/ the lines the lane's list gives that row and no other, under its key\n//       and its number among the key's rows; a line short is one the record of held keys holds back\n//   K7  every source the place card draws"),
("// ---- K7\n",'''// ---- K9
{
  const wrong = [], dir = join(DATA, "route-store", "shards"), z = (p) => { const b = readFileSync(p); return (b[0] === 31 ? gunzipSync(b) : b).toString("utf8"); };
  const gives = new Map(z(join(LANE, "bdb-abbreviations-in-the-rows-v1.jsonl.gz")).split("\\n").filter(Boolean).map((l) => JSON.parse(l)).map((r) => [r.slice(0, 4).join("|"), r]));
  const heldLines = new Set(json(join(DATA, "bdb-abbreviations", "held-keys-v1.json")).held.map((h) => `${h.line}|${h.as}`)); let n = 0, withKey = 0, short = 0;
  for (const f of readdirSync(dir)) {
    const store = JSON.parse(z(join(dir, f))), F = served.has(`r/${f.slice(0, 2)}.json`) ? JSON.parse(served.get(`r/${f.slice(0, 2)}.json`)) : {}; const left = new Set(Object.entries(F).flatMap(([k, o]) => Object.keys(o).map((i) => `${k}|${i}`)));
    for (const [k, rs] of Object.entries(store)) rs.forEach((r, i) => {
      if (r[3] !== "M5" && r[3] !== "M46") return; n += 1; left.delete(`${k}|${i}`);
      const g = gives.get([k, r[0], r[3], sha(Buffer.from(r[1], "utf8")).slice(0, 16)].join("|")); if (!g) { wrong.push(`${k} ${i}: the lane has no line for the row`); return; }
      const want = new Set([...g[4].map((p) => p[0]), ...g[5].flatMap((d) => d[3])]), got = new Set(((F[k] || {})[i] || []).flatMap((x) => (typeof x === "number" ? [x] : Array.isArray(x[1]) ? x[1] : [x[0]])));
      if (got.size) withKey += 1;
      for (const x of got) if (!want.has(x)) wrong.push(`${k} ${i}: line ${x} stands and is not the lane's`);
      for (const x of want) if (!got.has(x)) { if (g[4].filter((p) => p[0] === x).every((p) => heldLines.has(`${x}|${p[1]}`))) short += 1; else wrong.push(`${k} ${i}: line ${x} is missing`); }
    });
    for (const x of left) wrong.push(`${x}: a key for a row that is no BDB row`);
  }
  check("K9 every BDB row of the store has the lines the lane's list gives it and no other, for the older card", wrong.length === 0 && n === gives.size && withKey > 0, some(wrong) || `${nf(n)} rows, ${nf(withKey)} with a key; ${short} lines held back`);
}
// ---- K7
'''),
])
ed('/tools/check-older-card-says-v1.mjs',[
("// The words are found in the served book","//   O6  under a record of either BDB, of Strong's or of UBS stand the abbreviations and signs that stand in it, by that\n//       source's own list: BDB's the lines data/legend-keys-v1/r/ names for the row, with the list's credit; Strong's and\n//       UBS's each one that stands in the words shown, and nothing under a record with none (24 December 2026)\n// The words are found in the served book"),
("  { // O3, O4\n",'''  { // O6
    const p = await open("&kinds=open"); await p.evaluate(IN); const wrong = [], n = { bdb: 0, strongs: 0, ubs: 0, none: 0 };
    const lists = JSON.parse(readFileSync("data/legend-keys-v1/strongs.json", "utf8")), { createHash } = await import("node:crypto");
    const LABELS = { "=": ["Description"], "\\u25ba": ["Function", "Social role/status"], "\\u25c4": ["Source", "Lineage/ancestry"], "\\u2248": ["Association"] };
    for (const x of pick.also.slice(0, 8)) {
      const got = await p.evaluate(async ({ ref, k }) => {
        const T = window.__t, wb = T.word(ref, k); if (!wb) return []; wb.scrollIntoView({ block: "center" }); (wb.querySelector(".w span") || wb.querySelector(".w") || wb).click();
        await T.wait(() => T.pills().some((b) => b.getAttribute("aria-pressed") === "true")); await new Promise((r) => setTimeout(r, 400)); const out = [];
        for (let i = 0; i < T.pills().length; i += 1) {
          T.pills()[i].click(); await new Promise((r) => setTimeout(r, 40)); const card = T.hud().querySelector(".d-card"), key = card.querySelector(".d-body > .d-key"), text = (card.querySelector(".d-body > .d-text") || {}).textContent || "";
          if (key) await T.wait(() => key.dataset.key !== "asked", 8000);
          out.push({ row: card.dataset.row, key: card.dataset.key, text, state: key ? key.dataset.key : null, ab: key ? [...key.querySelectorAll(".ab")].map((y) => [y.dataset.n || "", y.textContent, y.classList.contains("own")]) : [], signs: key ? (key.querySelector(".signs") || {}).textContent || "" : "", credit: key ? (key.querySelector(".ab-credit") || {}).textContent || "" : "" });
        }
        return out;
      }, { ref: x.ref, k: x.k });
      await p.keyboard.press("Escape"); await p.waitForTimeout(80);
      for (const g of got) {
        if (!g.row) continue; const [rank, m] = g.row.split("|"), src = (M[m] || {}).key, at = `${x.ref} ${g.key} ${m} «${g.text.slice(0, 40)}»`;
        if (g.state === "failed" || g.state === "asked") { wrong.push(`${at}: the key did not come`); continue; }
        if (src === "openscriptures_bdb_1906" || src === "unabridged_bdb_1906") {
          const rows = store.routesFor(g.key) || [], F = JSON.parse(readFileSync(join("data", "legend-keys-v1", "r", `${createHash("sha256").update(g.key).digest("hex").slice(0, 2)}.json`), "utf8"))[g.key] || {};
          const may = rows.map((r, i) => [r, i]).filter(([r]) => String(r[0]) === rank && String(r[3]) === m).map(([, i]) => (F[i] || []).map((y) => (typeof y === "number" ? `${y}` : Array.isArray(y[1]) ? y[1].join(" ") : `${y[0]}`)).join("|"));
          if (!may.includes(g.ab.map((y) => y[0]).join("|"))) wrong.push(`${at}: lines ${g.ab.map((y) => y[0]).join(" ")}, the files name ${may.join(" or ")}`);
          else if (g.ab.length && !/^Abbreviations: Brown, Driver and Briggs, 1906/u.test(g.credit)) wrong.push(`${at}: no credit for the list`); else n[g.ab.length ? "bdb" : "none"] += 1;
        } else if (src === "openscriptures_strongs") {
          const said = g.ab.filter((y) => !y[2]).map((y) => y[1]), abbr = said.filter((s) => / = /u.test(s)).map((s) => s.slice(0, s.indexOf(" = ")));
          const lone = (a) => { for (let i = g.text.indexOf(a); i >= 0; i = g.text.indexOf(a, i + 1)) if (!/[\\p{L}\\p{M}]/u.test([...g.text.slice(0, i)].pop() || "") && !/[\\p{L}.]/u.test([...g.text.slice(i + a.length)][0] || "")) return true; return false; };
          const want = Object.keys(lists.abbreviations).filter(lone);
          if (abbr.slice().sort().join("|") !== want.slice().sort().join("|")) wrong.push(`${at}: says ${abbr.join(" ") || "nothing"}, his words hold ${want.join(" ") || "none"}`);
          else if (g.text.includes("\\u00d7") !== said.includes(lists.signs["\\u00d7"])) wrong.push(`${at}: his sentence on \\u00d7`); else n[said.length ? "strongs" : "none"] += 1;
        } else if (src === "ubs_sdbh_hebrew_v0_9_2") {
          const signs = g.signs ? g.signs.split(" \\u00b7 ").filter((s) => LABELS[s[0]]) : []; const bad = signs.filter((s) => !g.text.includes(s[0]) || !LABELS[s[0]].includes(s.slice(2)));
          if (bad.length || (signs.length && Object.keys(LABELS).some((s) => g.text.includes(s) && !signs.some((y) => y[0] === s)))) wrong.push(`${at}: «${g.signs}»`); else n[signs.length ? "ubs" : "none"] += 1;
        } else if (g.state !== null) wrong.push(`${at}: a key under a source that names nothing`);
      }
    }
    check("O6  under a record stand the abbreviations and signs that stand in it, by its own source's list, and no other", wrong.length === 0 && n.bdb > 0 && n.strongs > 0 && n.ubs > 0 && n.none > 0, wrong.length ? `${wrong.length} · ${wrong.slice(0, 3).join(" · ")}` : `${n.bdb} of BDB, ${n.strongs} of Strong's, ${n.ubs} of UBS; ${n.none} records with none`);
    await p.context().close();
  }
  { // O3, O4
'''),
])
ed('/PIPELINE.md',[("> which source names what, and why the others name nothing.\n",
"> which source names what, and why the others name nothing.\n> The older card, which commentary words open, prints a row of the store whole and\n> has the same keys (ship 47): BDB's from `data/legend-keys-v1/r/`, by the row's\n> number under its key; Strong's by the letters in his words; UBS's where one\n> meaning of the card's file has the row's very definition and glosses, never by\n> UBS's number, since the two releases number their meanings apart.\n")])
