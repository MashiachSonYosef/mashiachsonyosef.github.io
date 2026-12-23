#!/usr/bin/env node
// RUN: tree
// GUARDS: work-status-rule-v1-a-work-the-owner-calls-in-progress-says-so-on-the-door-and-on-every-page-of-it
// LEDGER: -
// no frame letter. A check reads the record and judges it; it is not the
// ledger for one.
//
// THE RULE. A work the owner has called in progress says so: its row on the
// door wears the status beside its name, and every page of the work says so
// under its title, in the note of the owner's ruling file
// (data/work-status-v1.json), with the count of its words that have an
// English reading, read from the work's own zone. The owner, 2026-11-08, on
// the Tikkunei Zohar: mark it in progress. A work leaves the file when the
// owner says it is done, and then nothing of this may linger.
//
// A WORK THE OWNER HOLDS OFF THE SITE (status «held»; the owner, 29 November
// 2026, on the Tikkunei Zohar: «btw dont do tikkunei zohar its a waste of
// tokens throw it in /toggles/ take it off our live page entirely imo») is
// marked too, and served by nothing: no reader page, no row on the door, no
// link to it but its entry on /toggles/. Every address it was served at
// answers with the held page: the note, and the way to that entry. The census
// keeps its row and says so, so no count of the catalog drops it in silence.
//
// The laws:
//
//   W1  the ruling file names only works the shelf serves (a zone and pages
//       of their own), each with a status and a note; a held work is a work
//       of the shelf the gate does not serve: the gate's receipt serves it
//       not, the record the reader reads its seals from (data/zone-store-v1.json)
//       pins it not, its seal is kept (its bin on this disk, or the held
//       record), its address has a page of its own, and /toggles/ lists it
//       (data/tabled-v1.json, the same id)
//   W2  the door carries the status beside each marked work's name, right
//       after the link that opens it, and no status anywhere else; a work
//       whose status is «tabled» (the tabling, 29 November 2026: set aside
//       until it is checked, listed on /toggles/) has no row on the door at
//       all, no link to it and no status, while its own pages stand at their
//       address and say so (W3, W4); a held work has no row and no link on
//       the door either, and the census keeps its row, with the note and the
//       way to its entry on /toggles/ and no link to its address
//   W3  every page of a marked work carries the status and the note as metas,
//       exactly as the file words them, and no page of any other work
//       carries either; every page at a held work's address is the held page
//       (it names the work it holds, prints the note and links its entry on
//       /toggles/, and is no reader), and no reader page names a held work
//   W4  in a browser, a marked work's page shows the line under its title: the
//       status, the note, and the zone's own count of words with an English
//       reading; an unmarked work's page keeps the line hidden; a held work's
//       address shows the held page: the note, the way to /toggles/, and no
//       reader
//
// Usage: node tools/check-work-status-v1.mjs [--root <repository root>]
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { join, dirname, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const ROOT = arg("root", join(HERE, "..", ".."));
const READER = join(ROOT, "reader");
const FILE = join(READER, "data", "work-status-v1.json");
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  -  " + d : ""}`); };
if (!existsSync(FILE)) { console.log("SKIPPED — no data/work-status-v1.json; no work is marked"); process.exit(3); }
const ws = JSON.parse(readFileSync(FILE, "utf8"));
const marked = Object.entries(ws.works || {});
const htmlAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const zoneOf = (slug) => { const p = join(READER, "data", "zones", `${slug}.bin`); return existsSync(p) ? JSON.parse(gunzipSync(readFileSync(p)).toString("utf8")) : null; };
const readJson = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : null);
const held = marked.filter(([, s]) => s.status === "held");
const heldSlugs = new Set(held.map(([slug]) => slug));
const tabledIds = new Set(((readJson(join(READER, "data", "tabled-v1.json")) || {}).tabled || []).map((t) => t && t.id));
// the held page the door writes (tools/build-front-door-v1.mjs, ownerHeldPage): it names the work it holds, prints the
// note, links the work's entry on /toggles/, and is no reader
const heldPageFaults = (html, slug, s) => [
  html.includes(`<meta name="reader-held" content="${htmlAttr(slug)}">`) ? null : "it does not name the work it holds",
  /<meta name="reader-book"/u.test(html) || /<script src=/u.test(html) ? "it is a reader" : null,
  html.includes(`<meta name="reader-status" content="${htmlAttr(s.status)}">`) && html.includes(`<meta name="reader-status-note" content="${htmlAttr(s.note)}">`) ? null : "its status or note is not the file's",
  html.includes(`<body><p>${htmlAttr(s.note)}<br>`) ? null : "it does not print the note",
  html.includes(`href="/toggles/#tabled-${htmlAttr(slug)}"`) ? null : "it does not link its entry on /toggles/",
].filter(Boolean);

// W1
{
  const faults = [];
  const gate = readJson(join(READER, "data", "serve-gate-receipt-v1.json")) || {};
  const pins = (readJson(join(READER, "data", "zone-store-v1.json")) || {}).pins || {};
  const heldPins = (readJson(join(READER, "data", "zone-store-held-v1.json")) || {}).pins || {};
  for (const [slug, s] of held) {
    if (!s.status || !s.note || !s.work_id) faults.push(`${slug}: held, with no note or no work id`);
    if ((gate.served || []).includes(slug)) faults.push(`${slug}: held, and the gate's receipt serves it`);
    if (pins[`${slug}.bin`]) faults.push(`${slug}: held, and data/zone-store-v1.json still pins its bin for the reader`);
    if (!zoneOf(slug) && !heldPins[`${slug}.bin`]) faults.push(`${slug}: held, and its seal is kept nowhere (no bin on this disk, no seal in data/zone-store-held-v1.json)`);
    if (!existsSync(join(ROOT, slug, "index.html"))) faults.push(`${slug}: no page of its own`);
    if (!tabledIds.has(slug)) faults.push(`${slug}: held, and /toggles/ does not list it (data/tabled-v1.json)`);
  }
  for (const [slug, s] of marked) {
    if (heldSlugs.has(slug)) continue;
    const z = zoneOf(slug);
    if (!z) faults.push(`${slug}: no zone on the shelf`);
    if (!existsSync(join(ROOT, slug, "index.html"))) faults.push(`${slug}: no page of its own`);
    if (!s.status || !s.note) faults.push(`${slug}: no status or no note`);
  }
  check("W1 the ruling file names only served works, each with a status and a note, and held works the gate does not serve, sealed and listed on /toggles/", marked.length > 0 && !faults.length,
    faults.length ? faults.join(" · ") : `${marked.length} marked: ${marked.map(([slug, s]) => `${slug} (${s.status})`).join(", ")}`);
}

// W2
{
  const door = readFileSync(join(ROOT, "index.html"), "utf8");
  const faults = [];
  const tabled = marked.filter(([, s]) => s.status === "tabled"), shown = marked.filter(([, s]) => s.status !== "tabled" && s.status !== "held");
  for (const [slug] of tabled) if (door.includes(`href="/${slug}"`)) faults.push(`${slug}: tabled, and the door still links to it`);
  // a held work: no row and no link on the door; the census keeps its row, with the note and its entry on /toggles/
  const census = existsSync(join(ROOT, "census", "index.html")) ? readFileSync(join(ROOT, "census", "index.html"), "utf8") : "";
  for (const [slug, s] of held) {
    if (door.includes(`href="/${slug}"`) || door.includes(`href="/${slug}/`)) faults.push(`${slug}: held, and the door still links to it`);
    if (door.includes(`data-held="${slug}"`)) faults.push(`${slug}: held, and the door draws its row`);
    if (!census) { faults.push("no census at /census/"); continue; }
    const row = (census.match(new RegExp(`<span class="atlas-row held" data-held="${slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}">[\\s\\S]*?</span></span>`)) || [])[0] || "";
    if (!row) faults.push(`${slug}: held, and the census keeps no row for it`);
    else if (!row.includes(htmlAttr(s.note)) || !row.includes(`href="/toggles/#tabled-${slug}"`)) faults.push(`${slug}: the census row does not print the note and the way to its entry on /toggles/`);
    if (census.includes(`href="/${slug}"`) || census.includes(`href="/${slug}/`)) faults.push(`${slug}: held, and the census links to its address`);
  }
  for (const [slug, s] of shown) {
    const re = new RegExp(`href="/${slug}" title="open this book">[^<]*</a><span class="wip" title="[^"]*">${s.status.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</span>`);
    if (!re.test(door)) faults.push(`${slug}: no status beside its name`);
  }
  const tags = (door.match(/<span class="wip"/g) || []).length;
  if (tags !== shown.length) faults.push(`${tags} status tags on the door for ${shown.length} marked works it shows`);
  check("W2 the door carries the status beside each marked work's name, and nowhere else; a tabled or held work has no row on the door, and a held work keeps its row in the census, saying so", !faults.length, faults.length ? faults.join(" · ") : `${tags} tag(s) · ${tabled.length} tabled work(s), no row: ${tabled.map(([slug]) => slug).join(", ") || "none"} · ${held.length} held work(s), no row on the door and a row in the census: ${held.map(([slug]) => slug).join(", ") || "none"}`);
}

// W3: every reader page under the repository root, by the work it names
{
  const SKIP = new Set(["reader", "wip", "chain", "node_modules", ".git", "data", "deploy-root"]);
  const pages = [];
  const walk = (dir, depth) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory() || SKIP.has(e.name) || e.name.startsWith(".")) continue;
      const d = join(dir, e.name);
      const f = join(d, "index.html");
      if (existsSync(f)) pages.push(f);
      if (depth < 2) walk(d, depth + 1);
    }
  };
  walk(ROOT, 0);
  const want = new Map(marked);
  const faults = [];
  let carried = 0, readerPages = 0, heldPages = 0;
  for (const f of pages) {
    const html = readFileSync(f, "utf8");
    const book = (html.match(/<meta name="reader-book" content="([^"]*)">/) || [])[1];
    const holds = (html.match(/<meta name="reader-held" content="([^"]*)">/) || [])[1];
    // a held page: of a work the file holds, and the held page in full
    if (holds !== undefined) {
      const s = want.get(holds);
      if (!s || s.status !== "held") faults.push(`${f.slice(ROOT.length)}: a held page for ${holds}, which the file does not hold`);
      else { const why = heldPageFaults(html, holds, s); if (why.length) faults.push(`${f.slice(ROOT.length)}: ${why.join(", ")}`); else heldPages += 1; }
      continue;
    }
    // every page at a held work's own address is the held page
    for (const slug of heldSlugs) if (f.startsWith(join(ROOT, slug) + "/")) faults.push(`${f.slice(ROOT.length)}: at a held work's address, and not the held page`);
    if (!book) continue;
    readerPages += 1;
    if (heldSlugs.has(book)) { faults.push(`${f.slice(ROOT.length)}: a reader page of ${book}, which the file holds off the site`); continue; }
    const st = (html.match(/<meta name="reader-status" content="([^"]*)">/) || [])[1];
    const note = (html.match(/<meta name="reader-status-note" content="([^"]*)">/) || [])[1];
    const s = want.get(book);
    if (s) {
      if (st !== htmlAttr(s.status) || note !== htmlAttr(s.note)) faults.push(`${f.slice(ROOT.length)}: ${st === undefined ? "no status" : "status or note not the file's"}`);
      else carried += 1;
    } else if (st !== undefined || note !== undefined) faults.push(`${f.slice(ROOT.length)}: a status on ${book}, which the file does not mark`);
  }
  for (const slug of heldSlugs) if (!existsSync(join(ROOT, slug, "index.html"))) faults.push(`/${slug}/: no held page at its address`);
  check("W3 every page of a marked work carries the status and the note, and no other page does; every page at a held work's address is the held page", (carried > 0 || heldPages > 0) && !faults.length,
    faults.length ? faults.slice(0, 6).join(" · ") + (faults.length > 6 ? ` · and ${faults.length - 6} more` : "") : `${carried} page(s) carry it · ${heldPages} held page(s) · ${readerPages} reader pages read`);
}

// W4: the browser
{
  const TYPES = { ".html": "text/html; charset=utf-8", ".json": "application/json", ".js": "text/javascript", ".css": "text/css" };
  const srv = createServer(async (req, res) => {
    const p = normalize(decodeURIComponent(req.url.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
    try {
      let file = join(ROOT, p);
      if (!extname(p) || (existsSync(file) && statSync(file).isDirectory())) file = join(file, "index.html");
      const body = await readFile(file);
      res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" });
      res.end(body);
    } catch { res.writeHead(404); res.end("no"); }
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const { chromium } = await loadPlaywright();
  const browser = await chromium.launch(launchOptions());
  const faults = [];
  const seen = [];
  try {
    for (const [slug, s] of marked) {
      // a held work's address shows the held page: the note, the way to its entry on /toggles/, and no reader
      if (s.status === "held") {
        const p = await browser.newPage({ viewport: { width: 412, height: 915 } });
        await p.goto(`${base}/${slug}/`, { waitUntil: "domcontentloaded", timeout: 120000 });
        const got = await p.evaluate((sl) => ({ text: document.body.textContent.replace(/\s+/g, " ").trim(), toggles: !!document.querySelector(`a[href="/toggles/#tabled-${sl}"]`),
          reader: !!document.querySelector("#statusLine, main#text, script[src]"), held: (document.querySelector('meta[name="reader-held"]') || {}).content || "" }), slug);
        if (got.held !== slug || got.reader || !got.toggles || !got.text.startsWith(s.note)) faults.push(`/${slug}/: not the held page («${got.text.slice(0, 120)}»${got.reader ? ", a reader" : ""}${got.toggles ? "" : ", no way to /toggles/"})`);
        else seen.push(`/${slug}/: «${got.text.slice(0, 160)}»`);
        await p.close();
        continue;
      }
      const z = zoneOf(slug);
      const c = (z && z.counts) || {};
      const p = await browser.newPage({ viewport: { width: 412, height: 915 } });
      await p.goto(`${base}/${slug}/`, { waitUntil: "domcontentloaded", timeout: 120000 });
      const shown = await p.waitForSelector("#statusLine:not([hidden])", { timeout: 120000 }).then(() => true).catch(() => false);
      const text = shown ? (await p.textContent("#statusLine")).replace(/\s+/g, " ").trim() : "";
      const label = s.status.charAt(0).toUpperCase() + s.status.slice(1);
      const count = `So far ${Number(c.glossed_words).toLocaleString("en-US")} of its ${Number(c.words).toLocaleString("en-US")} words have an English reading.`;
      if (!shown) faults.push(`/${slug}/: the line stays hidden`);
      else if (!text.startsWith(label) || !text.includes(s.note) || !text.includes(count)) faults.push(`/${slug}/: the line reads «${text.slice(0, 200)}»`);
      else seen.push(`/${slug}/: «${text.slice(0, 160)}»`);
      await p.close();
    }
    // an unmarked work keeps the line hidden: the first served book the file does not mark
    const other = readdirSync(join(READER, "data", "zones")).map((f) => f.replace(/\.bin$/, "")).filter((b) => !b.includes(".") && !(ws.works || {})[b] && existsSync(join(ROOT, b, "index.html"))).sort()[0];
    if (other) {
      const p = await browser.newPage({ viewport: { width: 412, height: 915 } });
      await p.goto(`${base}/${other}/`, { waitUntil: "domcontentloaded", timeout: 120000 });
      await p.waitForFunction(() => !/^Loading/.test((document.getElementById("meta") || {}).textContent || ""), null, { timeout: 120000 }).catch(() => {});
      const hidden = await p.evaluate(() => { const el = document.getElementById("statusLine"); return !!el && el.hidden; });
      if (!hidden) faults.push(`/${other}/: the line shows on a work the file does not mark`);
      else seen.push(`/${other}/: hidden`);
      await p.close();
    }
  } finally {
    await browser.close();
    srv.close();
  }
  check("W4 a marked work's page shows the line with the zone's own count; an unmarked work's keeps it hidden; a held work's address shows the held page", !faults.length, faults.length ? faults.join(" · ") : seen.join(" · "));
}

console.log(bad ? `\n${bad} failing` : "\nall checks passed");
process.exit(bad ? 1 : 0);
