// every pill of the named words' cards, with its record, credit and legend, as the page of one tree draws them
// usage: node cards.mjs <tree> <out.json> [shots dir]
import { pathToFileURL } from "node:url"; import { resolve } from "node:path"; import fs from "node:fs";
const [tree, out, shots] = process.argv.slice(2); const at = (f) => import(pathToFileURL(resolve(tree, "reader/tools", f)).href);
const { loadPlaywright, launchOptions } = await at("playwright-v1.mjs"); const { serveTree } = await at("serve-tree-v1.mjs");
const srv = await serveTree(resolve(tree, "reader")), pw = await loadPlaywright(), b = await pw.chromium.launch(launchOptions());
const WORDS = [["genesis","1:1",1],["genesis","1:1",2],["genesis","1:1",3],["genesis","24:12",12],["genesis","35:19",7],["ruth","1:8",13],["isaiah","30:29",16],["psalms","23:1",3],["leviticus","1:1",1],["psalms","5:11",1],["amos","1:1",2],["ezra","2:21",2]];
const read = (p) => p.evaluate(async () => { const h = document.getElementById("hud"); const vis = (e) => !!(e && e.getClientRects().length); const t = (e) => (e ? e.innerText : "").trim();
  const res = { line: [...document.querySelectorAll(".wb .w.on, .wb.on .g")].map(t).join(" | ").slice(0, 200), pills: [], errors: 0 }; if (!h) return res;
  const n = [...h.querySelectorAll(".r-pills button")].filter(vis).length;
  for (let i = 0; i < n; i += 1) { const x = [...h.querySelectorAll(".r-pills button")].filter(vis)[i]; if (!x) break; x.click(); await new Promise((r) => setTimeout(r, 350));
    const y = [...h.querySelectorAll(".r-pills button")].filter(vis)[i] || x; res.pills.push({ pill: t(y).slice(0, 700), by: y.dataset.by || null, record: t([...h.querySelectorAll(".d-text")].find(vis)).slice(0, 900), foot: t([...h.querySelectorAll(".d-foot")].find(vis)).slice(0, 500), body: t([...h.querySelectorAll(".r-body, .d-body")].find(vis)).slice(0, 900) }); }
  res.whole = t(h).slice(0, 6000); return res; });
const res = {}; const jobs = []; for (const [bk, ref, n] of WORDS) for (const mode of ["place", "spelling"]) jobs.push([bk, ref, n, mode]);
const run = async () => { for (;;) { const j = jobs.shift(); if (!j) return; const [bk, ref, n, mode] = j; const c = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: shots ? 2 : 1 }), p = await c.newPage(); const errs = [], bad = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("response", (r) => { if (r.status() >= 400) bad.push(r.url().replace(srv.base, "")); });
  const id = `${bk} ${ref}:${n} ${mode}`; try { await p.goto(`${srv.base}/zone.html?b=${bk}${mode === "spelling" ? "&card=spelling" : ""}#${ref}:${n}`, { waitUntil: "domcontentloaded" });
    await p.waitForFunction(() => { const h = document.getElementById("hud"); return h && [...h.querySelectorAll(".r-pills button")].some((x) => x.getClientRects().length); }, null, { timeout: 45000 }); await p.waitForTimeout(1800);
    if (shots) await p.screenshot({ path: `${shots}/${bk}-${ref.replace(":", "-")}-${n}-${mode}.png` }); res[id] = await read(p); } catch (e) { res[id] = { failed: String(e).slice(0, 300) }; }
  res[id].errs = errs; res[id].bad = bad; await c.close(); } };
await Promise.all([run(), run()]); fs.writeFileSync(out, JSON.stringify(res, null, 1)); console.log("words", Object.keys(res).length, "failed", Object.entries(res).filter(([, v]) => v.failed).map(([k]) => k).join("; ") || "none"); await b.close(); await srv.close();
