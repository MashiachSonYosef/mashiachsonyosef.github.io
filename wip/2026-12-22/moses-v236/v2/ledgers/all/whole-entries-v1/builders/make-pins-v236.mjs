#!/usr/bin/env node
// The page lane's pins for relay v236's four lists, made from the pins as they stand in
// its tree: every field this relay does not reissue is carried as it is.
// Usage: node make-pins-v236.mjs --data <folder holding the present pins> --lists <runs/lists-1> --out <dir>
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
const arg = (f) => { const i = process.argv.indexOf(f); if (i < 0) { console.error(`missing ${f}`); process.exit(2); } return process.argv[i + 1]; };
const DATA = arg("--data"), LISTS = arg("--lists"), OUT = arg("--out");
const must = (ok, why) => { if (!ok) { console.error(`REFUSED: ${why}`); process.exit(1); } };
const file = (dir, f, lined) => { const b = readFileSync(join(LISTS, dir, f)); return { file: f, bytes: b.length, sha256: createHash("sha256").update(b).digest("hex"), ...(lined ? { lines: b.toString("utf8").split("\n").length - 1 - (f.endsWith(".tsv") ? 1 : 0) } : {}) }; };
const pinOf = (d) => JSON.parse(readFileSync(join(DATA, d, "PIN.json"), "utf8"));
const LETTER = "r2:mishkan/v2/letters/moses-v236/FOR-ELIJAH-v236.md", OF = "22 December 2026", STORE = "376ef288c0d3";
const from = (f) => `r2:mishkan/v2/ledgers/all/whole-entries-v1/lists/${f}/ (the private store)`;
const head = (folder) => ({ relay: "v236", of: OF, letter: LETTER, from: from(folder), folder });
const kept = (f, name) => `r2:mishkan/v2/ledgers/all/whole-entries-v1/lists/${f}/${name} (the private store); not in this tree`;
const put = (d, pin) => { mkdirSync(join(OUT, d), { recursive: true }); writeFileSync(join(OUT, d, "PIN.json"), JSON.stringify(pin, null, 1) + "\n"); };
const SAID = "every sha256 here is the one the relay's letter names for the file";

// names
{
  const was = pinOf("names"); must(was.relay === "v198", "the names pin is not v198's");
  const out = {};
  for (const [k, v] of Object.entries(was)) {
    if (["of", "letter", "from", "folder", "superseded"].includes(k)) continue;
    if (k === "relay") Object.assign(out, head("names-v3"));
    else if (k === "rule") out.rule = file("names-v3", "RULE.md");
    else if (k === "receipt") out.receipt = file("names-v3", "receipt-v3.json");
    else if (k === "name_rows") {
      out.name_rows = file("names-v3", "name-rows-v3.jsonl", true);
      out.superseded = { what: "names v2's list of name rows, keyed to the store before relay v230 made the pieces of an entry whole; names v3 is its rule read on the whole rows", relay: was.relay, of: was.of, folder: was.folder, name_rows: was.name_rows, before_it: was.superseded };
    } else if (k === "what") out.what = v.replace("are names v2's (relay v198: every dictionary that marks a name, by its own mark; it takes the place of names v1's list of rows)", "are names v3's (relay v236: names v2's rule read on the whole rows of the store; it takes the place of names v2's list)").replace("are marked beside names v2's", "are marked beside names v3's");
    else if (k === "note") out.note = SAID;
    else out[k] = v;
  }
  must(out.what.includes("names v3's (relay v236") && out.place_names && out.more_name_rows.length === 2, "the names pin lost a part");
  put("names", out);
}

// row entries, with the second list
{
  const was = pinOf("row-entries"); must(was.relay === "v197" && was.lists.length === 2, "the row entries pin is not v197's");
  const led = file("row-entries-v1.3", "row-entries-v1.3.jsonl", true), l2 = was.lists[1];
  const list2 = {};
  for (const [k, v] of Object.entries(l2)) {
    if (["of", "letter", "letter_sha256", "from", "folder", "answer"].includes(k)) continue;
    if (k === "relay") Object.assign(list2, head("lists-v1.2"));
    else if (k === "rule") list2.rule = file("lists-v1.2", "RULE.md");
    else if (k === "receipt") list2.receipt = file("lists-v1.2", "receipt-v1.2.json");
    else if (k === "changes") list2.changes = { ...file("lists-v1.2", "changes-v1.2.jsonl", true), what: "each whole row the list now names, with the v1.1 lines whose pieces it holds", kept: kept("lists-v1.2", "changes-v1.2.jsonl") };
    else if (k === "list") list2.list = { ...file("lists-v1.2", "facts-slot-v1.2.tsv", true), kept: "reader/data/row-entries/lists-v1.2/facts-slot-v1.2.tsv (in this tree)" };
    else if (k === "read_at_store_version") list2.read_at_store_version = STORE;
    else if (k === "amends") list2.amends = { what: "relay v218's list, 9,088 of whose lines this one keeps and 104 of whose rows are now pieces of 74 whole rows", relay: l2.relay, of: l2.of, letter: l2.letter, from: l2.from, folder: l2.folder, rule: l2.rule, receipt: l2.receipt, list: l2.list, read_at_store_version: l2.read_at_store_version, amends: l2.amends };
    else list2[k] = v;
  }
  const out = {};
  for (const [k, v] of Object.entries(was)) {
    if (["of", "letter", "from", "folder", "struck_lines"].includes(k)) continue;
    if (k === "relay") Object.assign(out, head("row-entries-v1.3"));
    else if (k === "rule") out.rule = file("row-entries-v1.3", "RULE.md");
    else if (k === "receipt") out.receipt = file("row-entries-v1.3", "receipt-v1.3.json");
    else if (k === "ledger") out.ledger = { ...led, kept: kept("row-entries-v1.3", led.file) };
    else if (k === "moves") out.moves = { ...file("row-entries-v1.3", "facts-slot-v1.3.tsv", true), what: "the rows whose facts this ledger gives otherwise than row entries v1.2 did: a header, then one line per row (key, rank, m_id, route_text, facts_now, facts_under_v1.3, what_changes, the_row). The store of relay v236 carries them already. tools/check-entry-gate-v1.mjs (E14) holds the store to it" };
    else if (k === "supersedes") out.supersedes = { relay: was.relay, of: was.of, folder: was.folder, ledger: was.ledger, note: "the superseded ledger names the rows of the store before relay v230 made the pieces of an entry whole; this one names the whole rows. It holds no struck lines, since it is read at the store it is served with", before_it: was.supersedes };
    else if (k === "lists") out.lists = [was.lists[0], list2];
    else if (k === "note") out.note = `${SAID}. Row entries v1.3 is read on the store of relay v236 (${STORE}).`;
    else out[k] = v;
  }
  must(out.partings && out.lists[1].facts && out.lists[1].sources && out.ledger.lines === 50319, "the row entries pin lost a part");
  put("row-entries", out);
}

// pointer entries
{
  const was = pinOf("pointer-entries"); must(was.relays.length === 2, "the pointer map's pin is not v191's");
  const lay = readFileSync(join(DATA, "pointer-entries", was.relays[0].folder, was.relays[0].map.file), "utf8").split("\n").filter(Boolean);
  for (const [dir, f] of [[join(DATA, "pointer-entries", was.relays[1].folder), was.relays[1].changes.file], [join(LISTS, "pointer-map-v1.5"), "zone-pills-v1.5.changed.jsonl"]]) for (const l of readFileSync(join(dir, f), "utf8").split("\n").filter(Boolean)) { const { line, ...own } = JSON.parse(l); lay[line - 1] = JSON.stringify(own); }
  const whole = Buffer.from(lay.join("\n") + "\n"), h = createHash("sha256").update(whole).digest("hex");
  must(h === "15fa42fca2362e25bdedd651cd7c0cd9e224feac084e0448ff8831138906dcfe", `the map laid together is ${h}`);
  const relays = [...was.relays, { ...head("pointer-map-v1.5"), rule: file("pointer-map-v1.5", "RULE.md"), receipt: file("pointer-map-v1.5", "receipt-v1.5.json"), changes: file("pointer-map-v1.5", "zone-pills-v1.5.changed.jsonl", true) }];
  const assembled = { ...was.assembled, what: was.assembled.what.replace("map v1.4", "map v1.5"), lines: lay.length, bytes: whole.length, sha256: h, confirmed_by_the_lane: "yes: relay v236 gives this sha256 for the whole map" };
  put("pointer-entries", { ...was, relays, assembled, note: `${was.note}. The lines of v236 respell the rows they name as the store serves them whole, and resolve nothing again` });
}
console.log("three pins written");
