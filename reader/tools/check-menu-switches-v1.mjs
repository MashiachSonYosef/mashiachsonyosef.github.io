// RUN: page
// THE BOTTOM MENU HOLDS THE TOP ROW'S SWITCHES (the owner, 2026-10-19: "we
// would want the same toggles on the menu bar at the bottom").
//   M1  the bar's Menu holds one button for every switch the top row shows,
//       in the row's order, in the row's words
//   M2  each wears its pill's state: pressed, its state line, disabled, and
//       the note a pill opens and closes (aria-expanded, aria-controls: the
//       lit STEP's; the review of 15 November 2026)
//   M3  a press in the menu presses the row's pill: every switch the row shows
//       but reset (the English reader, framed, card numbering, licensed pills
//       only) flips, the page with it, and the menu stays open for the next
//       press
//   M4  reset in the menu puts every one of them at its default, and its button
//       then says "default" and cannot be pressed, as the row's does
// (Restated 23 December 2026: the concordance hud and the default sources left
// the row with ships 24 and 31, and the two laws asked for them there.)
//   M5  the menu closes on a press outside it and on the Menu button again;
//       no page errors
// The page is found by the served zones, never named here (check-scope-derived S1).
// Usage: node tools/check-menu-switches-v1.mjs [url]
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { defaultZoneUrl } from "./zones-on-disk-v1.mjs";
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  -  " + d : ""}`); };
const URL = defaultZoneUrl(/^https?:/u.test(process.argv[2] || "") ? process.argv[2] : "");
const pw = await loadPlaywright();
const b = await pw.chromium.launch(launchOptions());
const p = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage();
p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad += 1; });
await p.addInitScript(() => { try { if (!sessionStorage.getItem("fresh")) { localStorage.clear(); sessionStorage.setItem("fresh", "1"); } } catch { /* fresh reader */ } });
await p.goto(URL, { waitUntil: "networkidle" });
await p.waitForSelector("section.seg .he-text .wb");

// the row as the page shows it, and the menu as it stands
const row = () => p.evaluate(() => [...document.querySelectorAll("#modeRow button")].filter((x) => x.id && !x.hidden && !x.closest("[hidden]")).map((x) => {
  const said = document.getElementById(x.getAttribute("aria-describedby") || "");
  return { id: x.id, text: x.textContent, pressed: x.getAttribute("aria-pressed"), on: x.classList.contains("on"), disabled: x.disabled, said: said ? said.textContent : "", expanded: x.getAttribute("aria-expanded"), controls: x.getAttribute("aria-controls") };
}));
const menu = () => p.evaluate(() => {
  const m = document.getElementById("menuPick");
  return { open: !m.hidden, items: [...m.querySelectorAll("button")].map((x) => ({ id: x.dataset.for, text: x.firstChild.textContent, pressed: x.getAttribute("aria-pressed"), on: x.classList.contains("on"), disabled: x.disabled, said: x.lastChild.textContent, expanded: x.getAttribute("aria-expanded"), controls: x.getAttribute("aria-controls") })) };
});
const same = (r, m) => r.length === m.length && r.every((x, i) => m[i].id === x.id && m[i].text === x.text && m[i].pressed === x.pressed && m[i].on === (x.pressed === "true" || x.on) && m[i].disabled === x.disabled && m[i].said === x.said
  && m[i].expanded === x.expanded && m[i].controls === x.controls);
const openMenu = async () => {
  await p.evaluate(() => window.scrollTo(0, Math.min(document.body.scrollHeight - innerHeight, 2400)));
  await p.waitForTimeout(500);
  await p.waitForSelector("#nav:not([hidden])", { timeout: 5000 }).catch(() => {});
  if (await p.evaluate(() => document.getElementById("menuPick").hidden)) await p.click("#navMenu");
  await p.waitForTimeout(200);
};
const press = async (id) => { await p.click(`#menuPick button[data-for="${id}"]`); await p.waitForTimeout(700); };

await openMenu();
let r = await row(), m = await menu();
const ids = r.map((x) => x.id);
check("M1 the menu holds every switch the row shows, in its order and words", m.open && m.items.length === r.length && m.items.every((x, i) => x.id === r[i].id && x.text === r[i].text),
  m.items.map((x) => x.text).join(" | "));
check("M2 each wears its pill's state", same(r, m.items), JSON.stringify(m.items.map((x, i) => [x.text, x.pressed, x.said, x.disabled, ...(x.expanded !== null || (r[i] && r[i].expanded !== null) ? [`expanded ${x.expanded} (the pill ${r[i] ? r[i].expanded : "none"})`, `controls ${x.controls} (the pill ${r[i] ? r[i].controls : "none"})`] : [])])));

const flips = [];
const flipList = [["modeEn", () => p.evaluate(() => document.body.classList.contains("en"))], ["blobPill", null], ["numsPill", () => p.evaluate(() => document.body.classList.contains("nums"))], ["licensedPill", null]];
// every switch of the row is judged: one this list does not know is a fault, not a skip
const boxes = await p.evaluate(() => [...document.querySelectorAll('#modeRow button[role="checkbox"]')].filter((x) => x.id && !x.hidden && !x.closest("[hidden]")).map((x) => ({ id: x.id, box: (x.closest('[role="group"]') || {}).id || "", dead: x.disabled })));
for (const id of ids) if (id !== "resetPill" && !flipList.some(([x]) => x === id) && !boxes.some((x) => x.id === id)) flips.push(`${id} is on the row and not judged here absent`);
// the two boxes of checkboxes (the lines of a word, the cards of a word): each that can be pressed flips in the row and the
// menu and back; the one box checked alone stays checked, since a word shows at least one line and one card
const checkedIn = (sel) => p.evaluate((q) => Object.fromEntries([...document.querySelectorAll(q)].map((x) => [x.id || x.dataset.for, x.getAttribute("aria-checked")])), sel);
for (const x of boxes.filter((y) => !y.dead)) {
  const was = await checkedIn("#modeRow button[role=checkbox]"), alone = was[x.id] === "true" && boxes.filter((y) => y.box === x.box && was[y.id] === "true").length === 1;
  await press(x.id);
  const now = await checkedIn("#modeRow button[role=checkbox]"), inMenu = await checkedIn("#menuPick button[role=checkbox]");
  const ok = (alone ? now[x.id] === "true" : now[x.id] !== was[x.id]) && inMenu[x.id] === now[x.id] && (await menu()).open;
  flips.push(`${x.id}: ${was[x.id]} to ${now[x.id]}${alone ? " (alone, stays)" : ""}${ok ? "" : " (WRONG)"}`); if (!ok) flips.bad = true;
  if (now[x.id] !== was[x.id]) await press(x.id);
}
for (const [id, read] of flipList) {
  if (!ids.includes(id)) { flips.push(`${id} absent`); continue; }
  const before = (await row()).find((x) => x.id === id), page0 = read ? await read() : null;
  await press(id);
  const after = (await row()).find((x) => x.id === id), page1 = read ? await read() : null;
  const mm = await menu();
  const flipped = before.pressed !== after.pressed && (!read || page0 !== page1);
  flips.push(`${after.text}: ${before.pressed} to ${after.pressed}${read ? `, page ${page0} to ${page1}` : ""}${flipped ? "" : " (did not flip)"}${mm.open ? "" : " (menu closed)"}`);
  if (!flipped || !mm.open || !same(await row(), mm.items)) flips.bad = true;
}
check("M3 a press in the menu presses the row's pill, and the menu stays open", !flips.bad && flips.length === flipList.length + boxes.filter((y) => !y.dead).length && !flips.some((x) => / absent$/u.test(x)), flips.join(" | "));

await press("resetPill");
r = await row(); m = await menu();
const at = (id) => (r.find((x) => x.id === id) || {}).pressed;
const reset = m.items.find((x) => x.id === "resetPill") || {};
check("M4 reset in the menu puts the switches at their default, and says so",
  at("modeEn") === "false" && at("blobPill") === "false" && at("numsPill") === "true" && at("licensedPill") === "false" && reset.said === "default" && reset.disabled === true && same(r, m.items),
  `English ${at("modeEn")}, blobs ${at("blobPill")}, numbering ${at("numsPill")}, licensed only ${at("licensedPill")}, reset "${reset.said}" ${reset.disabled ? "disabled" : "pressable"}`);

// the press outside lands in the page's gutter, where no word stands: a
// press on a word opened its card over the Menu button (the row grew by a
// pill on 2026-10-23 and the page below it moved)
await p.mouse.click(6, 300);
await p.waitForTimeout(200);
const closedOut = !(await menu()).open;
await p.keyboard.press("Escape"); await p.waitForTimeout(150);
await openMenu();
await p.click("#navMenu");
await p.waitForTimeout(200);
const closedBtn = !(await menu()).open;
check("M5 the menu closes on a press outside it and on the Menu button", closedOut && closedBtn, `outside ${closedOut}, button ${closedBtn}`);

await b.close();
console.log(bad ? `\n${bad} failing` : "\nall checks passed");
process.exit(bad ? 1 : 0);
