#!/usr/bin/env node
// RUN: tree
// GUARDS: reading-place-rule-v1-a-book-comes-back-to-the-word-it-was-left-on
// LEDGER: -
// no frame letter. A check reads the page and judges it; it is not the
// ledger for one.
//
// A BOOK COMES BACK TO THE WORD IT WAS LEFT ON (the owner, 23 December 2026:
// «leviticus still lost my spot when i came back to it»). The device kept the
// verse and not the word in it, so a verse taller than half a phone's window
// came back to its first word; a swipe into the next chapter and out of the
// page at once came back to the top of the chapter before; and the sections
// built after a press or a landing carried the word off. Read on a phone's
// window, with a finger's own touches:
//
//   P1  left inside a verse, the book opened again by its own address stands
//       on that word, at the height it was left
//   P2  the page left the moment a swipe has crossed into another chapter,
//       and loaded again at the address it stood at, stands at the verse it
//       was left on
//   P3  the Hebrew turned off as soon as the book has come back, and the page
//       touched: the word stays at its line
//   P4  the phone turned: the word stays at its line, inside a word's row
//   P5  P1, P3 and P4 again in a browser that does not hold a page's place
//       by itself (overflow-anchor off)
//   P6  no page errors
//   P7  a scroll made in the same frame as a verse above grows, just after the
//       book has opened, is the reader's: the page goes as far as it was sent
//       and is not carried back to the word it opened on
//
// The book is the first served book that has chapter addresses, never named
// here (check-scope-derived S1).
//
// Usage: node tools/check-reading-place-v1.mjs
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { zonesServed } from "./zones-on-disk-v1.mjs";

let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const BOOK = zonesServed().map((z) => (typeof z === "string" ? z : z.slug || z.id)).find((id) => existsSync(join(ROOT, id, "3", "index.html")));
if (!BOOK) { console.log("no served book of this tree has chapter addresses; nothing to read here"); process.exit(3); }
const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const srv = createServer(async (req, res) => {
  const rel = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^\/+/u, "");
  for (const f of [rel, join(rel, "index.html")]) {
    try { const body = await readFile(join(ROOT, f)); res.writeHead(200, { "content-type": MIME[extname(f)] || "application/octet-stream" }); res.end(body); return; } catch { /* the next spelling */ }
  }
  res.writeHead(404); res.end();
});
await new Promise((r) => srv.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${srv.address().port}`;
const errors = [];
const b = await (await loadPlaywright()).chromium.launch(launchOptions());

const visit = async (path, holds) => {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true });
  if (!holds) await ctx.addInitScript(() => { document.addEventListener("DOMContentLoaded", () => { const s = document.createElement("style"); s.textContent = "*{overflow-anchor:none!important}"; document.head.append(s); }); });
  const p = await ctx.newPage(); p.on("pageerror", (e) => errors.push(e.message));
  const cdp = await ctx.newCDPSession(p);
  const ready = () => p.waitForSelector("section.seg .he-text .wb .g", { timeout: 60000 });
  const drag = async (from, to) => {
    const send = (type, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: 200, y }] });
    await send("touchStart", from);
    for (let i = 1; i <= 10; i += 1) { await send("touchMove", from + ((to - from) * i) / 10); await p.waitForTimeout(14); }
    await p.waitForTimeout(120); await send("touchEnd", to);
  };
  await p.goto(BASE + path, { waitUntil: "domcontentloaded" }); await ready(); await p.waitForTimeout(1500);
  return { ctx, p, ready, drag };
};
// the word at the reading line, and where the word asked for stands now
const word = (p, of = null) => p.evaluate((o) => {
  const secs = [...document.querySelectorAll("section.seg")];
  const s = o ? secs.find((x) => x.id === o.sec) : secs.find((x) => x.getBoundingClientRect().bottom > 80);
  const ws = [...s.querySelectorAll(".he-text .wb")];
  let i = o ? o.i : ws.findIndex((w) => { const r = w.getBoundingClientRect(); return r.height > 0 && r.bottom > 80; });
  if (i < 0) i = ws.length - 1;
  const r = ws[i].getBoundingClientRect();
  return { sec: s.id, at: s.__sec ? String(s.__sec.label) : "", i, y: Math.round(r.top), h: Math.round(r.height) };
}, of);
// the tallest verse of the third chapter, the window brought into the middle of it by the reader's finger
const readIn = async (v) => {
  await v.p.evaluate(() => {
    const all = [...document.querySelectorAll("section.seg")].filter((s) => s.__sec && String(s.__sec.label).startsWith("3:"));
    const s = all.slice(1).sort((a, c) => c.offsetHeight - a.offsetHeight)[0] || all[0];
    window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY - 60);
  });
  await v.p.waitForTimeout(700); await v.drag(700, 480); await v.p.waitForTimeout(700);
};
const away = async (v) => { await v.p.goto(`${BASE}/`, { waitUntil: "domcontentloaded" }); await v.p.goto(`${BASE}/${BOOK}`, { waitUntil: "domcontentloaded" }); await v.ready(); };
const near = (was, now, px) => Math.abs(now.y - was.y) <= px;
const say = (was, now) => `${was.at} word ${was.i + 1}: left at ${was.y}px, now ${now.y}px`;

const run = async (holds) => {
  const tag = holds ? "" : "P5  ", but = holds ? "" : ", the browser not holding its place";
  const v = await visit(`/${BOOK}/3/`, holds);
  await readIn(v);
  const was = await word(v.p);
  await away(v); await v.p.waitForTimeout(2500);
  let now = await word(v.p, was);
  check(`${tag}P1  opened again, the book stands on the word it was left on${but}`, was.i > 0 && near(was, now, 4), say(was, now));
  await away(v);
  const back = await word(v.p, was);
  await v.p.evaluate(() => document.getElementById("lineHe").click());
  await v.p.waitForTimeout(200); await v.drag(500, 420); await v.drag(420, 500); await v.p.waitForTimeout(3000);
  now = await word(v.p, was);
  // (the word loses its Hebrew row, so its own height may move it within the line it stands on)
  check(`${tag}P3  the Hebrew off as the book comes back: the word stays at its line${but}`, near(back, now, 90), say(back, now));
  await v.ctx.close();
  const t = await visit(`/${BOOK}/3/`, holds);
  await readIn(t);
  const up = await word(t.p);
  await t.p.setViewportSize({ width: 915, height: 412 }); await t.p.waitForTimeout(1800);
  now = await word(t.p, up);
  check(`${tag}P4  the phone turned: the word stays at its line${but}`, near(up, now, 24), say(up, now));
  await t.ctx.close();
};
const crossing = async () => {
  const v = await visit(`/${BOOK}/2/`, true);
  await v.p.evaluate(() => { const s = [...document.querySelectorAll("section.seg")].find((x) => x.__sec && String(x.__sec.label).startsWith("3:")); window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY - 400); });
  await v.p.waitForTimeout(700);
  await v.drag(800, 200);
  const was = await word(v.p);
  await v.p.reload({ waitUntil: "domcontentloaded" }); await v.ready(); await v.p.waitForTimeout(1500);
  const now = await word(v.p);
  check("P2  left the moment a swipe crossed into another chapter, the page loaded again stands at the verse it was left on", was.at.startsWith("3:") && now.at === was.at, `left at ${was.at}, back at ${now.at}, ${new URL(v.p.url()).pathname}`);
  await v.ctx.close();
};
// the hold must never undo a scroll (the first writing of it did: a swipe within the first seconds was carried back)
const sent = async (holds) => {
  const v = await visit(`/${BOOK}/2/`, holds), out = [];
  for (const grow of [0, 300]) {
    await v.p.reload({ waitUntil: "domcontentloaded" }); await v.ready(); await v.p.waitForTimeout(600);
    out.push(await v.p.evaluate(async (px) => {
      const raf = () => new Promise((done) => requestAnimationFrame(done));
      const secs = [...document.querySelectorAll("section.seg")], at = secs.findIndex((s) => s.getBoundingClientRect().bottom > 80);
      await raf(); await raf();
      const y = secs[at].getBoundingClientRect().top;
      window.scrollBy(0, 500); secs[Math.max(0, at - 2)].style.paddingBottom = `${px}px`;
      for (let i = 0; i < 12; i += 1) await raf();
      return Math.round(secs[at].getBoundingClientRect().top - y);
    }, grow));
  }
  check(`P7  a scroll made as a verse above grows goes as far as it was sent${holds ? "" : ", the browser not holding its place"}`, out.every((d) => Math.abs(d + 500) <= 40), `sent 500px: the text went ${out.map((d) => -d).join("px and ")}px`);
  await v.ctx.close();
};
await Promise.all([run(true), run(false), crossing(), sent(true), sent(false)]);
check("P6  no page errors", !errors.length, errors.slice(0, 2).join(" · "));
await b.close(); srv.close();
console.log(bad ? `\n${bad} FAILED` : "\nall laws hold");
process.exit(bad ? 1 : 0);
