// Synthesis lane · the older card, asked for: the page held to a tabled feature a law is about
//
// LEDGER: -
// no frame letter. It builds an address and, where asked, serves the page's
// head with one more line to a browser a check opened; it writes nothing.
//
// WHY THIS IS A FILE. Since ship 23 a word opens the place card, and since
// ship 24 the readings matched by spelling, a word's pieces, the other
// sources' lines, the concordance and the word senses stand on /toggles/
// (data/tabled-v1.json) and not on the page at rest. Laws about them have
// nothing to judge at rest: forty-nine checks were red from ship 32 to ship
// 43 for it, and a new red could not be seen among them. A law of a tabled
// feature opens the page with that feature asked for, by the page's own
// address, and says so.
//
//   asked(url, params)    the address with each param set, its hash kept
//   OLDER                 { card: "spelling" }: the older card (zone.html, CARD_REST)
//   PIECES                { pieces: "on" }: a word's divisions and blocks
//   KEPT                  { rail: "all" }: what a device keeps is read (KEPT_READ)
//   restOnOlderCard(x)    for a law that presses reset: reset puts the card
//                         back to where the page RESTS, so the page is served
//                         with the head's meta reader-card, as a build would
//                         write it, and rests on the older card. x is a
//                         browser context or a page; nothing on disk changes.
export const OLDER = Object.freeze({ card: "spelling" });
export const PIECES = Object.freeze({ pieces: "on" });
export const KEPT = Object.freeze({ rail: "all" });

export const asked = (url, ...params) => {
  const at = String(url), i = at.indexOf("#");
  const u = new URL(i < 0 ? at : at.slice(0, i));
  for (const p of params) for (const [k, v] of Object.entries(p || {})) u.searchParams.set(k, v);
  return `${u}${i < 0 ? "" : at.slice(i)}`;
};

const META = '<meta name="reader-card" content="spelling">';
export const restOnOlderCard = (x) => x.route(/\/zone\.html(\?|$)/u, async (route) => {
  const r = await route.fetch();
  const body = await r.text();
  if (body.split("</head>").length !== 2) throw new Error("restOnOlderCard: the page has not one </head>");
  await route.fulfill({ response: r, body: body.replace("</head>", `${META}\n</head>`) });
});
