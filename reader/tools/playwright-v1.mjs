// Synthesis lane · where playwright stands is asked, never assumed
//
// Twenty checks each typed the absolute path of one machine's playwright
// install, and the day the suite ran on any other machine all twenty died
// FAILED — which reads as the site being broken when it is the harness that
// moved. Resolution order: a real install visible from here (the bare
// specifier), then the machines this lane has run on, named as candidates.
// A miss is exit 3 — the suite's "could not reach its inputs" — never a
// crash that reads as a finding.
import { existsSync } from "node:fs";

const CANDIDATES = [
  "playwright",
  "/opt/node22/lib/node_modules/playwright/index.js",
  "/home/claude/.npm-global/lib/node_modules/playwright/index.js",
];
// THE CHECKS READ THE WORD BY WORD (28 December 2026). A book opens on the translation the meta-chain names (`opens`), and the word's own English
// stands under it, a press away. What nearly every check and bake reads is that English, so a page opened through here is asked for it, as an address
// asks (?ed=step): window.__edition, which says nothing where the address does. What the page opens on by itself is read with { asOpened: true }.
const byWord = (m) => { const { chromium } = m; if (chromium.__byWord) return m; const launch = chromium.launch.bind(chromium), ask = () => { window.__edition = "step"; };
  chromium.launch = async (...a) => { const b = await launch(...a), context = b.newContext.bind(b), page = b.newPage.bind(b); b.newContext = async (...x) => { const c = await context(...x); await c.addInitScript(ask); return c; }; b.newPage = async (...x) => { const p = await page(...x); await p.addInitScript(ask); return p; }; return b; }; chromium.__byWord = true; return m; };
// THE SITE OFFERS THE RECORDINGS THE META-CHAIN NAMES (`heard`, data-ways) and no other. A check of a player that lays recordings of its own before the
// page takes that list away first, or a reading not yet made could not be tried until the day it is: call it on a context before its pages open.
export const everyReading = (c) => c.route(/\/(zone-store-v1\.json|[\w/-]*(\.html)?)(\?.*)?$/u, async (r) => { const q = r.request(); if (q.resourceType() !== "document" && !q.url().includes("zone-store-v1.json")) return r.fallback();
  const a = await r.fetch(); return r.fulfill({ response: a, body: (await a.text()).replace(/,?\s*"heard":\s*\[[^\]]*\]/u, "").replace(/ data-ways="[^"]*"/u, "") }); });
export const loadPlaywright = async ({ asOpened = false } = {}) => {
  for (const spec of CANDIDATES) {
    try { const m = await import(spec), pw = m.default ?? m; return asOpened ? pw : byWord(pw); } catch { /* the next candidate answers */ }
  }
  console.log("SKIPPED — playwright is not reachable on this machine");
  process.exit(3);
};

// The browser the harness launches: a pinned browser directory where one
// exists (this lane's containers carry chromium there); anywhere else,
// playwright resolves its own installed browser.
const PINNED = "/opt/pw-browsers/chromium";
export const launchOptions = () => (existsSync(PINNED) ? { executablePath: PINNED } : {});
