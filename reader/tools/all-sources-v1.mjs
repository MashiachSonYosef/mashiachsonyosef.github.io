// all-sources-v1 · a browser whose every page opens with every source's readings on the card, as the page stood before one subchain was served
// (step-reader-rule-v1, 27 December 2026; the owner: «i'm not saying lose our 12 currents, just subchain them for now»). The card's workings with
// several readings (a pressed pill, a ruling, a source switched off) stay in the page for the next one added, so their checks go on asking them here.
export const allSources = (browser) => {
  const make = browser.newContext.bind(browser);
  browser.newContext = async (...a) => { const c = await make(...a); await c.addInitScript(() => { window.__allSources = true; }); return c; };
  browser.newPage = async (...a) => { const c = await browser.newContext(...a); return c.newPage(); };
  return browser;
};
