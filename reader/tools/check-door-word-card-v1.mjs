#!/usr/bin/env node
// RUN: tree
// A word on the door opens its own record, and a word that titles a book
// carries the way into that book as a layer of the same card.
// GUARDS: front-door-rule-v1-the-door-lists-what-the-zones-carry, title-key-rule-v1-only-what-the-store-already-attests, title-card-rule-v1-a-title-word-on-the-door-opens-the-card-the-reader-opens-at-its-place
//
// The door prints corpus words — family names, and the Hebrew title of every
// book whose ledger records one. Every one of them is pressable. Until 2
// December 2026 each answered out of the route store by its letters, every
// row the store holds, oldest first: UBS's definition lines stood there as
// readings («woman; ◄ from Moab; …» under Ruth). The owner: «can you fix the
// homepage to pull from the same as regular cards». So (title-card-rule-v1):
//   1  a word of a title that stands in its book's first verse opens the card
//      the reader opens there at rest: the record of it
//      (data/title-cards-v1.json) is the reader's card read again off the
//      page now, pill for pill, the one pressed the same; the door's card
//      shows those pills in that order, the same one pressed, and under it
//      the row of the card its press shows, with that source's license and
//      terms, and above the pills STEP's key in the record's words where the
//      reader's card says it (7 December 2026); no pill or row of any door card is a definition line of UBS's
//      (its marks ◄ ►), and opening every card asks the route store nothing
//   1c a definition and the legend of its signs stand on lines of their own, and the page's small notes («cites this
//      very word») apart from the source's words, as the reader's card sets them (23 December 2026)
//   1b a word with no place (a title not in its first verse, a shelf's name)
//      opens with no pill, and says why
//
// The book layer is the newer half. A title used to be a link: press it and
// you were inside the book before you had read the word, which made the title
// the only corpus word on the page a reader could not question. Now the book
// rides on the word as a band of its card — the record first, the way in
// under it — and a title of several words gives that layer to each of them.
//
// Today no served book has a ledger title, so no title word exists to press.
// Rather than skip the mechanism entirely, this attaches the layer to a real
// word itself and holds the page to what it must then do — an instrument,
// declared as one, the same way the store gate deliberately corrupts a byte
// to watch the refusal work. What is asserted is the page's behavior, never
// a fact about the corpus.
//
// Run: node tools/check-door-word-card-v1.mjs
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, dirname, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { zonesOnDisk } from "./zones-on-disk-v1.mjs";
import { serveTree } from "./serve-tree-v1.mjs";
import { readCards } from "./card-readings-v1.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const K3 = join(HERE, "..");
const SITE = join(K3, "..");
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };

const TYPES = { ".html": "text/html; charset=utf-8", ".json": "application/json" };
const srv = createServer(async (req, res) => {
  const p = normalize(decodeURIComponent(req.url.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  try {
    let file = join(SITE, p);
    if (!extname(p)) file = join(file, "index.html");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404); res.end("no"); }
});
await new Promise((r) => srv.listen(0, "127.0.0.1", r));
const B = `http://127.0.0.1:${srv.address().port}`;

const pw = await loadPlaywright();
const b = await pw.chromium.launch(launchOptions());
const p = await b.newPage({ viewport: { width: 412, height: 915 } });
p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad += 1; });
await p.goto(`${B}/`, { waitUntil: "networkidle" });

// 1 · a title's word opens the reader's card at its place, and the record of it is the reader's card now
const REC = JSON.parse(readFileSync(join(K3, "data", "title-cards-v1.json"), "utf8"));
{
  // the record against the reader, read again off the page at rest, every book's first verse
  const tree = await serveTree(K3);
  const off = [];
  let words = 0;
  try {
    for (const [slug, bk] of Object.entries(REC.books || {})) {
      const read = await readCards(b, tree.base, slug, "rest", { from: 0, to: 1 });
      const cards = read.sections[0] ? read.sections[0].cards : [];
      for (const w of bk.words) {
        words += 1;
        const c = cards.find((x) => x.e === w.at);
        const now = c ? c.pills.map(([t, , , on]) => `${t}${on ? "*" : ""}`) : null;
        const kept = w.pills.map((x) => `${x.t}${x.on ? "*" : ""}`);
        if (JSON.stringify(now) !== JSON.stringify(kept)) off.push(`${slug} 1:1 word ${w.n}: the reader ${JSON.stringify(now)}, the record ${JSON.stringify(kept)}`);
      }
    }
  } finally { await tree.close(); }
  check("1  the record of the title cards is the reader's card at each title word's place, read again now, pill for pill and the one pressed", words > 0 && !off.length,
    `${words} title words in ${Object.keys(REC.books || {}).length} books${off.length ? ` · ${off.length} differ: ${off.slice(0, 2).join("; ")}` : ""}`);
}
{
  const off = []; let notes = 0;
  for (const [slug, bk] of Object.entries(REC.books || {})) for (const w of bk.words) for (const x of w.pills) {
    const line = (x.card && x.card.line) || [];
    line.forEach(([k, t], i) => {
      if (k === "note") notes += 1;
      if (k === "t" && /cites this (?:very word|verse)$/u.test(t)) off.push(`${slug} «${x.t}»: a note runs into the source's words`);
      if (k === "note" && / Description\b|^. (?:Description|Function|Source|Association|Social role|Lineage)/u.test(t) && (line[i - 1] || [])[0] !== "br") off.push(`${slug} «${x.t}»: the legend of the signs has no line of its own`);
      if (k === "t" && /\p{L}= /u.test(t) && x.card.src === "ubs_sdbh_hebrew_v0_9_2") off.push(`${slug} «${x.t}»: the definition runs into the glosses`);
    });
  }
  check("1c the definition, the legend of its signs and the page's notes stand apart in every title card's row", notes > 0 && !off.length, `${notes} notes${off.length ? ` · ${off.length} run together: ${off.slice(0, 3).join("; ")}` : ""}`);
}
const asked = [];
p.on("request", (r) => asked.push(r.url()));
const opened = await p.evaluate(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const res = [], seen = new Set();
  for (const w of [...document.querySelectorAll(".fw[data-k]")]) {
    const id = `${w.dataset.k}|${w.dataset.book || ""}`;
    if (seen.has(id)) continue;
    seen.add(id);
    w.scrollIntoView({ block: "center" });
    w.click();
    const t0 = performance.now();
    const card = document.getElementById("wcard");
    while (performance.now() - t0 < 8000 && /reading the card/u.test(card.querySelector(".r-now .v").textContent) && !card.querySelector(".r-now").hidden) await wait(50);
    await wait(100);
    const pills = [...card.querySelectorAll(".r-pills button")];
    res.push({ k: w.dataset.k, book: w.dataset.book || "", pills: pills.map((x) => `${x.textContent}${x.getAttribute("aria-pressed") === "true" ? "*" : ""}`),
      head: card.querySelector(".head b").textContent, said: card.querySelector(".d-body").textContent, lic: ((card.querySelector(".d-foot .lic-chip") || {}).textContent || "").trim(),
      none: (card.querySelector(".d-body .d-none") || {}).textContent || "", legend: (card.querySelector(".d-legend") || {}).textContent || "" });
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await wait(100);
  }
  return res;
});
{
  const off = [], marked = [];
  let cards = 0, none = 0;
  for (const r of opened) {
    if (r.pills.some((x) => /\u25c4|\u25ba/u.test(x)) || /\u25c4|\u25ba/u.test(r.said)) marked.push(`${r.book || "a shelf's name"} ${r.k}`);
    const slug = r.book.replace(/^\//u, "");
    const w = REC.books && REC.books[slug] ? REC.books[slug].words.find((x) => x.k === r.k) : null;
    if (!w) { none += 1; if (r.pills.length || !r.none) off.push(`${r.book || "a shelf's name"} ${r.k}: ${r.pills.length} pills, ${r.none ? "says why" : "says nothing"}`); continue; }
    cards += 1;
    const kept = w.pills.map((x) => `${x.t}${x.on ? "*" : ""}`);
    const lead = w.pills.find((x) => x.on);
    if (JSON.stringify(r.pills) !== JSON.stringify(kept)) off.push(`${slug} ${r.k}: the door ${JSON.stringify(r.pills)}, the reader ${JSON.stringify(kept)}`);
    else if (lead && lead.card && r.lic !== lead.card.license) off.push(`${slug} ${r.k}: the card's source line wears «${r.lic}», the reader's card «${lead.card.license}»`);
    // STEP's key where the reader's card says it, in its words (the owner, 7 December 2026), and nowhere else
    else if (r.legend !== (w.legend ? `${w.legend.lab} ${w.legend.words}` : "")) off.push(`${slug} ${r.k}: the card says STEP's key «${r.legend}», the reader's card «${w.legend ? `${w.legend.lab} ${w.legend.words}` : ""}»`);
  }
  const store = asked.filter((u) => /\/data\/route-store\//u.test(u));
  check("1  a title's word opens the reader's card: its pills in its order, the one pressed, the license of the card its press shows, and STEP's key where the reader's card says it", cards > 0 && !off.filter((x) => !/pills, says/u.test(x)).length,
    `${cards} cards${off.length ? ` · ${off.slice(0, 3).join("; ")}` : ""}`);
  check("1  no pill or row of any card on the door is a definition line of UBS's, and opening every card asked the route store nothing", !marked.length && !store.length,
    `${opened.length} words opened${marked.length ? ` · marked: ${marked.slice(0, 3).join(", ")}` : ""}${store.length ? ` · ${store.length} request(s) to the route store: ${store[0]}` : ""}`);
  check("1b a word with no place opens with no pill, and says why", none > 0 && !off.filter((x) => /pills, says/u.test(x)).length,
    `${none} words with no place${off.filter((x) => /pills, says/u.test(x)).length ? ` · ${off.filter((x) => /pills, says/u.test(x)).slice(0, 3).join("; ")}` : ""}`);
}

// 2 · a word that titles no book offers no way into one
const bare = await p.evaluate(async () => {
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await new Promise((r) => setTimeout(r, 200));
  const w = [...document.querySelectorAll(".fam-he .fw[data-k]")].find((x) => !x.hasAttribute("data-book"));
  if (!w) return { found: false };
  w.click();
  await new Promise((r) => setTimeout(r, 900));
  const band = document.querySelector("#wcard .w-open");
  return { found: true, hidden: band.hidden, empty: band.querySelector(".slot").children.length === 0 };
});
check("a word that titles no book offers no way into one",
  bare.found && bare.hidden && bare.empty);

// 3 · the book layer, driven by this check rather than by the corpus
const served = zonesOnDisk()[0];
const layer = await p.evaluate(async (slug) => {
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await new Promise((r) => setTimeout(r, 200));
  const w = document.querySelector(".fam-he .fw[data-k]");
  w.setAttribute("data-book", `/${slug}`);
  w.setAttribute("data-bookname", slug.replace(/-/g, " "));
  w.click();
  await new Promise((r) => setTimeout(r, 1200));
  const card = document.getElementById("wcard");
  const band = card.querySelector(".w-open");
  const a = band.querySelector("a.wo-link");
  const rows = [...card.children];
  return {
    shown: !band.hidden,
    href: a && a.getAttribute("href"),
    says: a && a.textContent,
    label: band.querySelector(".lab").textContent,
    note: (band.querySelector(".of") || {}).textContent || "",
  };
}, served);
check("a word that titles a book carries the way into it", layer.shown && layer.href === `/${served}`,
  `${layer.says} → ${layer.href}`);
// The owner's rulings, both: the name itself is the link — a separate
// function from the title's words, which open records — and the label is a
// claim that follows the evidence. This pass attached no force license, so
// the band must stand in the bridge's register with the awaiting note.
check("an unbacked name stands in the bridge's register, with the note",
  /listed in the catalog as/.test(layer.label || "") && layer.says === served.replace(/-/g, " ")
    && /awaiting a named source/.test(layer.note || ""),
  `${layer.label} · ${layer.says} · ${layer.note || "(no note)"}`);
// and with an attestation attached, the claim label prints with its chip —
// who attests the usage, never who permits it (FRAME v2.7: a name is an
// identification, not licensed expression)
const claimed = await p.evaluate(async () => {
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await new Promise((r) => setTimeout(r, 200));
  const w = document.querySelector(".fam-he .fw[data-k][data-book]");
  w.setAttribute("data-bookatt", "attested: the fixture's instrument witness");
  w.setAttribute("data-bookatttitle", "the fixture's instrument witness — attests this usage");
  w.click();
  await new Promise((r) => setTimeout(r, 900));
  const band = document.querySelector("#wcard .w-open");
  return { label: band.querySelector(".lab").textContent,
           chip: (band.querySelector(".chip") || {}).textContent || "" };
});
check("a backed name takes the claim label with its attestation beside it",
  /commonly read as/.test(claimed.label) && claimed.chip === "attested: the fixture's instrument witness",
  `${claimed.label} · ${claimed.chip || "NO CHIP"}`);

// 4 · pressing the force-read name lands in the book itself
await Promise.all([
  p.waitForNavigation({ waitUntil: "domcontentloaded" }),
  p.click("#wcard .w-open a.wo-link"),
]);
const landed = await p.evaluate(() => location.pathname);
check("pressing it opens right to the book", landed.replace(/\/$/, "") === `/${served}`, landed);
await p.goBack({ waitUntil: "networkidle" });

// 5 · the card lets go
const shut = await p.evaluate(async () => {
  const w = document.querySelector(".fam-he .fw[data-k]");
  w.click();
  await new Promise((r) => setTimeout(r, 600));
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await new Promise((r) => setTimeout(r, 300));
  return { card: document.getElementById("wcard").hidden, shade: document.getElementById("wshade").hidden };
});
check("the card closes and gives the page back", shut.card && shut.shade);

// and on a title's word that has the reader's card: the way into the book stands above the card, the card beneath it
// (a word the record holds a card for, by its book and its key: the word the laws above lent a book to is no title's)
const real = await p.evaluate(async (keys) => {
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await new Promise((r) => setTimeout(r, 200));
  const w = [...document.querySelectorAll(".fw[data-k][data-book]")].find((x) => (keys[x.dataset.book.replace(/^\//u, "")] || []).includes(x.dataset.k));
  if (!w) return null;
  w.click();
  await new Promise((r) => setTimeout(r, 1500));
  const card = document.getElementById("wcard"), band = card.querySelector(".w-open"), rows = [...card.children];
  return { book: w.dataset.book, shown: !band.hidden, above: rows.indexOf(band) < rows.indexOf(card.querySelector(".r-now")), pills: card.querySelectorAll(".r-pills button").length };
}, Object.fromEntries(Object.entries(REC.books || {}).map(([slug, bk]) => [slug, bk.words.map((w) => w.k)])));
check("the record is read first and the book entered under it", !!real && real.shown && real.above, real ? real.book : "no title word with a card");
check("and the reader's card is still there beneath it", !!real && real.pills > 0, real ? `${real.pills} pills` : "");

await b.close(); srv.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
