# Ship 32 helper A, item 5: apply-place-lines-v1.mjs learns --write-credits
import sys
p = sys.argv[1] + "/tools/apply-place-lines-v1.mjs"
s = open(p, encoding="utf8").read()
def rep(old, new):
    global s
    assert s.count(old) == 1, (s.count(old), old[:80])
    s = s.replace(old, new)
rep("""// IT IS RUN BY THE ROUND, IN ITS ZONES STEP,""", """// A LINE CREDITS THE SOURCE WHOSE WORDS IT PRINTS (ship 32, 30 November 2026). At 21 words the line at rest
// printed STEP's own line at the place letter for letter while its chip credited another source: 20 where the zone
// carried MACULA's pieces of the same words (Genesis 9:21 word 7, «tent + his»), 1 where a pair with no pieces read
// the line from a dictionary's row of the same words (1 Chronicles 23:9, «Shelomith», credited to Strong's). The
// comparison of the lines finds no difference there, so they were on no list. --write-credits finds them, from the
// lines recorded at rest (data/resting-lines/) and the place answers, and adds them to the list under the cause «the
// line prints STEP's words; today's credit <who>»; laid as every listed word is laid, the line keeps its words and
// its chip names STEP.
//
// IT IS RUN BY THE ROUND, IN ITS ZONES STEP,""")
rep("""//      node tools/apply-place-lines-v1.mjs --write-list [--known data/place-answers-v1/lines-known-to-differ.tsv]""",
"""//      node tools/apply-place-lines-v1.mjs --write-list [--known data/place-answers-v1/lines-known-to-differ.tsv]
//      node tools/apply-place-lines-v1.mjs --write-credits [--lines data/resting-lines]""")
rep("""const DRY = process.argv.includes("--dry"), SHOW = process.argv.includes("--show"), WRITE_LIST = process.argv.includes("--write-list");""",
"""const DRY = process.argv.includes("--dry"), SHOW = process.argv.includes("--show"), WRITE_LIST = process.argv.includes("--write-list"), WRITE_CREDITS = process.argv.includes("--write-credits");""")
rep("""if (!STAMP || !/^\\d{4}-\\d{2}-\\d{2}$/u.test(STAMP))""", """if (WRITE_CREDITS) {
  // the words whose line at rest is STEP's line at the place (the place answers' drawn forms: a form's t.g where a sign
  // is hidden, else its parts trimmed and joined; a pair's read form) and whose chip names no source of STEP's label
  const LINES = arg("lines", "data/resting-lines");
  if (!existsSync(LIST) || !existsSync(join(PAGE, "index.json")) || !existsSync(LINES)) { console.log(`the list (${LIST}), the place answers (${PAGE}) or the lines at rest (${LINES}) are not on this disk`); process.exit(3); }
  const have = new Set(readFileSync(LIST, "utf8").split("\\n").slice(1).filter(Boolean).map((l) => l.split("\\t").slice(0, 3).join("|")));
  const ix = JSON.parse(readFileSync(join(PAGE, "index.json"), "utf8")); const add = [];
  for (const b of ix.books) {
    const rl = gz(join(LINES, `${b.book}.json.gz`)); const lineOfVerse = new Map(rl.sections.map(([label, rows]) => [label, rows]));
    const stepLabel = (rl.sources["PIECE:TAHOT"] || {}).label || null;
    for (const ch of b.chapters) for (const v of gz(join(PAGE, b.book, `${ch}.json.gz`)).verses) {
      const lineAt = new Map(); for (const r of lineOfVerse.get(v.l) || []) for (let k = 0; k < r[1]; k += 1) lineAt.set(r[0] + k, r);
      for (const e of v.e) {
        if (e.m !== undefined) continue;
        const lines = []; for (const f of drawnForms(e)) { if (!f.t || !f.t.p) continue; const g = f.t.g !== undefined ? f.t.g : plainLine(f.t.p); if (!lines.includes(g)) lines.push(g); }
        const mine = lines.join(" + "), row = lineAt.get(e.i);
        if (!mine || !row || row[1] !== 1 || row[2] !== mine) continue;
        const ids = String(row[3] || "").split(" ").filter(Boolean);
        if (!ids.length || ids.every((id) => (rl.sources[id] || {}).label === stepLabel)) continue;
        if (!have.has(`${b.book}|${v.l}|${e.i}`)) add.push([b.book, v.l, String(e.i), `the line prints STEP's words; today's credit ${row[3]}`]);
      }
    }
  }
  if (add.length) writeFileSync(LIST, readFileSync(LIST, "utf8").replace(/\\n*$/u, "\\n") + add.map((r) => r.join("\\t")).join("\\n") + "\\n");
  console.log(`${n(add.length)} words added to ${LIST}: the line prints STEP's words and its chip credits another source`);
  for (const r of add) console.log(`  ${r.join(" · ")}`);
  process.exit(0);
}
if (!STAMP || !/^\\d{4}-\\d{2}-\\d{2}$/u.test(STAMP))""")
open(p, "w", encoding="utf8").write(s)
print("apply-place-lines edited")
