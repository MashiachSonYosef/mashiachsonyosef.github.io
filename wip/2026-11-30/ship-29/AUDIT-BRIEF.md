# Final-draft audit: the shared brief (30 November 2026)

The site is fireandhail.com, repo MashiachSonYosef/mashiachsonyosef.github.io; the site is the `main` branch.
The owner calls this the FINAL DRAFT: «every last detail on this FINAL DRAFT should be correct ... we have literally discussed every element of how to do this website and are like 1% from finishing». They asked: «please fix exports, the chain page, etc. id like to be able to check everything».

You are one of four auditors. You find and prove defects; you do not fix them. Do not edit, commit or push anything.

## The tree and how to serve it
- The live tree, byte for byte, is `/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s13`, at main d95892c96d (ship 28).
  - Site root: `s13/`, with the home page `index.html`, `census/`, `toggles/`, `chain/`, each book's `/<book>/` and `/<book>/<chapter>/` pages, and `tikkunei-zohar/` (held pages).
  - The reader: `s13/reader/zone.html?b=<book>#<chapter>:<verse>:<word>`, its trial page `place.html`, its tools under `reader/tools/`, its data under `reader/data/`.
- Serve it yourself, read-only: `cd <s13> && python3 -m http.server <your port> --bind 127.0.0.1`. Your port is in your own prompt.
  - Never use ports 8899, 8912, 8914 or 8931.
  - Never write inside s13.
  - Scratch files go to your own folder `.../scratchpad/s29w/audit-<you>/`.
- Playwright: `import { loadPlaywright } from "<s13>/reader/tools/playwright-v1.mjs"; const { chromium } = await loadPlaywright();`. chromium.launch() needs no options.
  - Probes that already work are in `.../scratchpad/s27w/onecard-probe.mjs` (presses each reading pill and reads the card) and `.../scratchpad/s29w/export-probe.mjs` (exports a section the way a reader does and saves the file).
- Do not fetch the public site (fireandhail.com). Probe only the local tree.

## What the owner has ruled (the standard to audit against)
1. The line under every word of the 39 books is STEP's own reading at its place (ship 24). Pieces are joined on the page as «in + beginning».
2. The card: up to 12 dictionaries (sources). Per word, each source that has an entry gives at most one card (D/M); that card's readings are the reading pills (R).
   - A source with no entry for the word gives no card and no pills.
   - The same pill text from several sources shows once.
   - A divided word (bereshit = «in + beginning») is no special case: every source gives its card and its pills there too.
   - The deeper senses of an entry are not pills; they stay in the entry, a press away («Open the whole entry»).
3. Pressing a pill shows ONE card, the card of one source that gives that reading. There is no default to all cards; with no pill pressed, no card shows. «do you not see my point on the M/D?»
4. Which card, when several sources give the pill: «just default to the one with the best % fillout so usually STEP for now». The ranking is `reader/data/card-source-fillout-v1.json`: STEP, MACULA, STEP's brief lexicon, Strong's, BDB Open Scriptures, Lexical Index, BDB unabridged, UBS, Unlocked Hebrew and Aramaic Lexicon.
5. «do we even need any commentary at the top of cards?» No: no headings, no intro sentences, no sentences of ours on the card. A source's own words stay, and so does its license and «cites this very word».
6. The lexicon from unfoldingWord is titled «Unlocked Hebrew and Aramaic Lexicon» everywhere a reader sees a name: card, credits, export, chips. Its asked credit, in its own words: «Original work available at https://door43.org/.». STEP's asked credit stands in the credits.
7. The Tikkunei Zohar is held off the site: «take it off our live page entirely». Its 296 addresses show a held page pointing to /toggles/, nothing links to them, and /toggles/ lists it as held.
8. Switches the owner has not asked for at rest are tabled: they live on /toggles/ and the rail (?rail=all), not on the reader at rest. A choice kept on a device is read only with ?rail=all.
9. The export and every credit must name the source the reader sees, the way the card names it, with the license as a human reads it («CC BY 4.0», never «cc_by_4_0» or «ALLOW_WITH_ATTRIBUTION»). Where a pill is pressed, the export's credit for that word must be the source whose card is showing.
10. The owner, on added words: «lots of added words». Fewer words of ours is better. A sentence of ours that a reader at rest does not need is a defect.

## House conventions (CLAUDE.md, binding)
- American English in everything we author: license, catalog, analyze, color, -ize. Never licence, catalogue, colour, -ise. Source texts keep their own spelling byte for byte.
- Displayed work titles in Title Case exactly as the catalog gives them, e.g. «Pri Etz Chaim».
- Slugs, IDs, paths and JSON keys are lowercase kebab-case.
- A name that appears in more than one place must match exactly everywhere: spelling, casing, punctuation. That applies to source names on the card, credits, export, chain page and census.

## What counts as a defect
- Anything a reader sees that contradicts a ruling above.
- A number on one page that disagrees with the same number on another page or in the data.
- A dead link, or a link to a held or tabled thing.
- A stale sentence describing behavior the site no longer has (for example, «switches lifted» where no switch is offered at rest, or dictionaries «shut»).
- Internal jargon or machine values shown to a reader.
- British spelling in our own words.
- Names that differ between places.
- Layout faults a reader would notice: overlap, clipped text, a large empty gap.
- Console errors.

Known already; confirm and locate, do not re-report as new:
- K1. On the one-card place card, the HUD can open in its «yield» state with ~100px empty under the pills and the card cut short. Example: Leviticus 1:1 word 5 at 1280×900 (zone.html placeHud fitsHere).
- K2. The export and a ruled line credit a pill's lead record in the place answers' order, not the card's fill-out order. Example: Genesis 1:1 word 1, «beginning» cites UBS while the card shows the Open Scriptures BDB.

## Report format (your final message is all I see)
A numbered list of findings. For each:
- **surface:** export | chain | reader | static
- **where:** URL with #anchor, or file:line, or selector
- **what:** what a reader sees, quoted exactly
- **why it is wrong:** which ruling number or convention it breaks
- **evidence:** a command or probe output, short
- **fix:** the change you propose, and in which file and function
- **size:** small | medium | large
- **sure:** certain | likely

Sort by what a reader would notice first. Then add a short list, «checked and correct», so I know what you covered. Keep the whole report under 1,800 words.
