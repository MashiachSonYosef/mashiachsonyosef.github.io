// what the finished page draws under every word, in both readers, and where it draws it. Reads only.
import { writeFileSync, existsSync } from "node:fs"; import { gzipSync } from "node:zlib"; import { pathToFileURL } from "node:url";
const [tree, out, ...works] = process.argv.slice(2), T = pathToFileURL(`${tree}/reader/tools/`).href;
const { linesOnPage } = await import(T + "resting-lines-v1.mjs"), { launchOptions, loadPlaywright } = await import(T + "playwright-v1.mjs"), { serveTree } = await import(T + "serve-tree-v1.mjs");
const srv = await serveTree(tree), b = await (await loadPlaywright()).chromium.launch(launchOptions());
const read = () => { const en = document.body.classList.contains("en"), R = [];
  for (const s of document.querySelectorAll("section.seg")) { if (!s.__sec) continue;
    R.push([String(s.__sec.label), [...s.querySelectorAll(".he-text .wb:not(.mark)")].map((x) => { const J = x.closest(".wjoin"), g = J ? (J.querySelector(".wb:not(.mark)") === x ? J.querySelector(":scope > .g") : null) : x.querySelector(":scope > .g"), h = x.querySelector(":scope > .w"), q = x.getBoundingClientRect(); let p = [];
      if (g) { const pcs = [...g.querySelectorAll(":scope > .g-pcs > .g-pc")];
        if (pcs.length) p = pcs.map((e) => ({ t: e.textContent.trim(), r: e.getBoundingClientRect() })).filter((e) => e.t).sort((a, z) => Math.abs(a.r.top - z.r.top) > 6 ? a.r.top - z.r.top : en ? a.r.left - z.r.left : z.r.right - a.r.right).map((e) => e.t);
        else { const c = g.cloneNode(true); c.querySelectorAll(".g-lic").forEach((y) => y.remove()); p = c.textContent.split(" + ").map((t) => t.trim()).filter(Boolean); } }
      return [x.__entry, p, Math.round(q.top + scrollY), Math.round(q.left), Math.round(q.right), Math.round(q.height), h ? h.textContent : ""]; })]); }
  return R; };
for (const w of works) { const f = `${out}/${w}.json.gz`; if (existsSync(f)) continue;
  const c = await b.newContext({ viewport: { width: 1100, height: 900 } }), p = await c.newPage(); await p.goto(`${srv.base}/reader/zone.html?b=${w}`, { waitUntil: "networkidle", timeout: 120000 }); await linesOnPage(p); await p.evaluate(() => document.fonts.ready);
  const he = await p.evaluate(read); await p.evaluate(() => document.body.classList.add("en")); await p.waitForTimeout(800); const en = await p.evaluate(read);
  writeFileSync(f, gzipSync(JSON.stringify({ he, en }))); console.log(w, he.length, "verses", he.reduce((n, v) => n + v[1].length, 0), "words"); await c.close(); }
await b.close(); process.exit(0);
