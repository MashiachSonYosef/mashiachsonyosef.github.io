#!/usr/bin/env node
// Synthesis lane · every place STEP tags as a word: the study card's index
//
// LEDGER: -
// no frame letter. This reads the place answers (data/place-answers-v1/page/,
// STEP's own parts at every word of the thirty-nine books) and writes one
// index, data/step-tag-places-v1/, that the study card loads only when it
// opens. It writes no English and picks none: every string is STEP's, byte for
// byte, as the place answers carry it.
//
// THE OWNER, 20 December 2026: three cards per clicked word, each behind its
// own checkbox, Word · Study · Masoretic, and on the study card, first,
// «Every place STEP tags as this word»: every place in the 39 books where
// STEP's own tag for the word's main piece (its Strong's number, not the
// prefix tags H9xxx) is the same as here, grouped by book with counts, each
// place with its verse address and STEP's own English at that place.
//
// THE RULE (step-tag-places-rule-v1-a-place-stands-under-a-tag-only-where-steps-own-part-at-that-place-carries-it-as-the-root).
// A word's main piece is the part STEP marks as the root (the part's third
// field, 1); a word STEP marks no part of as the root has no main piece and
// stands under no tag here, and the count says how many. A prefix tag (H9xxx)
// is never a main piece. A place is a word of our text by its book, its
// verse's label and its number among the verse's words, the marks not counted:
// the number the page's address carries (#1:1:3). A pair's two forms that
// carry the same tag are one place, read form first. Nothing is matched by
// letters: the tag is STEP's, at STEP's own address.
//
// WHAT A PLACE CARRIES: [the book's index in the index's books, the verse's
// label, the word's number, STEP's English at the place]. The label is our
// text's (STEP numbers some verses as English Bibles do: its Psa.51.10(51.12)
// is our Psalm 51:12, and stands here as 51:12). The English is STEP's own at
// the place, byte for byte: the form's parts' English as STEP writes each, in
// order, joined by STEP's own slash, each part keeping its own spaces («and/ you
// will cut down»); a part STEP gives no English for is left out. It is the whole
// word as STEP reads it there, not cut to the tag's part.
//
// THE SHARDS: a tag's places are filed under shards/<nnn>.json.gz, nnn the
// tag's number divided by 50 (the place answers' own filing of the tags,
// page/entries/t/<nnn>), three digits. Every .json.gz is the gzip of one JSON
// object, {tags: {tag: [place, …]}}, the places in the books' order, then the
// chapters', the verses' and the words'.
//
// Run (from reader/):
//   node tools/bake-step-tag-places-v1.mjs            write the index
//   node tools/bake-step-tag-places-v1.mjs --verify   write nothing: fail where the index on disk is not what the
//                                                     place answers on disk make
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { gunzipSync, gzipSync, constants } from "node:zlib";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const STEP_TAG_PLACES_RULE_ID = "step-tag-places-rule-v1-a-place-stands-under-a-tag-only-where-steps-own-part-at-that-place-carries-it-as-the-root";
export const STEP_TAG_PLACES_SCHEMA = "STEP_TAG_PLACES_V1";
export const STEP_TAG_PLACES_DIR = join("data", "step-tag-places-v1");
const PAGE = join("data", "place-answers-v1", "page");
const PER_SHARD = 50;

const sha256Of = (buf) => createHash("sha256").update(buf).digest("hex");
const gz = (obj) => gzipSync(Buffer.from(`${JSON.stringify(obj)}\n`, "utf8"), { level: constants.Z_BEST_COMPRESSION });
/** A tag's number, as the place answers file it: the digits after its letter. */
export const tagNumber = (tag) => { const x = /^H(\d{1,4})/u.exec(String(tag || "")); return x ? Number(x[1]) : null; };
export const isPrefixTag = (tag) => /^H9\d{3}/u.test(String(tag || ""));
export const shardOf = (tag) => { const n = tagNumber(tag); return n === null ? null : String(Math.floor(n / PER_SHARD)).padStart(3, "0"); };
/** The parts of a form STEP marks as the root, prefix tags never among them: the form's main pieces. */
export const mainTagsOf = (t) => [...new Set(((t && t.p) || []).filter((p) => Array.isArray(p) && p[2] === 1 && p[1] && !isPrefixTag(p[1])).map((p) => String(p[1])))];
/** STEP's English of a form at its place, as STEP writes it: its parts' English, each as STEP writes it, in order,
 *  joined by STEP's own slash («and/ you will cut down»); a part STEP gives no English for is left out. */
export const englishOf = (t) => ((t && t.p) || []).filter((p) => Array.isArray(p) && typeof p[0] === "string").map((p) => p[0]).join("/");

/** Every word of the thirty-nine books with its main tags, from the place answers on disk. */
export const bake = (readerDir) => {
  const ix = JSON.parse(readFileSync(join(readerDir, PAGE, "index.json"), "utf8"));
  if (!ix || ix.schema !== "PLACE_ANSWERS_PAGE_INDEX_V1" || !Array.isArray(ix.books)) throw new Error("the place answers' index is not here");
  const books = ix.books.map((b) => ({ book: b.book, title: b.title }));
  const tags = new Map();
  const counts = { books: books.length, chapters: 0, verses: 0, words: 0, words_with_a_main_tag: 0, words_with_no_root_part: 0, words_with_two_or_more_main_tags: 0, places: 0, pairs_one_place: 0 };
  const read = [];
  ix.books.forEach((b, bi) => {
    for (const ch of b.chapters) {
      const rel = `${b.book}/${ch}.json.gz`;
      const buf = readFileSync(join(readerDir, PAGE, rel));
      read.push([rel, buf.length, sha256Of(buf)]);
      const doc = JSON.parse(gunzipSync(buf).toString("utf8"));
      counts.chapters += 1;
      for (const v of doc.verses || []) {
        counts.verses += 1;
        let n = 0;
        for (const e of v.e || []) {
          if (e.m !== undefined) continue;
          n += 1; counts.words += 1;
          // the read form first: a pair's place is said in the words it is read by
          const forms = [...(e.f || [])].sort((x, y) => (x.r === 2 ? 1 : 0) - (y.r === 2 ? 1 : 0));
          const here = new Map();
          for (const f of forms) for (const tag of mainTagsOf(f.t)) if (!here.has(tag)) here.set(tag, englishOf(f.t));
          if (!here.size) { counts.words_with_no_root_part += 1; continue; }
          counts.words_with_a_main_tag += 1;
          if (here.size > 1) counts.words_with_two_or_more_main_tags += 1;
          if (forms.length > 1 && forms.filter((f) => mainTagsOf(f.t).length).length > 1) counts.pairs_one_place += [...here.keys()].filter((tag) => forms.filter((f) => mainTagsOf(f.t).includes(tag)).length > 1).length;
          for (const [tag, en] of here) {
            if (!tags.has(tag)) tags.set(tag, []);
            tags.get(tag).push([bi, v.l, n, en]);
            counts.places += 1;
          }
        }
      }
    }
  });
  counts.tags = tags.size;
  const shards = new Map();
  for (const tag of [...tags.keys()].sort()) {
    const s = shardOf(tag);
    if (s === null) throw new Error(`a tag with no number: ${tag}`);
    if (!shards.has(s)) shards.set(s, {});
    shards.get(s)[tag] = tags.get(tag);
  }
  const listLines = read.map(([p, n, h]) => `${p}\t${n}\t${h}\n`).join("");
  const files = new Map();
  const shardList = [];
  for (const s of [...shards.keys()].sort()) {
    const body = gz({ tags: shards.get(s) });
    files.set(`shards/${s}.json.gz`, body);
    shardList.push([`shards/${s}.json.gz`, body.length, sha256Of(body)]);
  }
  const index = {
    schema: STEP_TAG_PLACES_SCHEMA,
    rule_id: STEP_TAG_PLACES_RULE_ID,
    made_by: "tools/bake-step-tag-places-v1.mjs; held by tools/check-study-card-v1.mjs",
    made_from: { "place-answers-v1/page/": { chapters: read.length, sha256_of_the_list: sha256Of(Buffer.from(listLines, "utf8")) } },
    a_list_is: "sha256_of_the_list is the sha256 of the files' lines «path TAB bytes TAB sha256 NEWLINE» in the books' and the chapters' order",
    shape: {
      shard: "shards/<nnn>.json.gz: {tags: {tag: [place, …]}}, nnn the tag's number divided by 50, three digits",
      place: "[the book's index in books, our verse's label, the word's number among the verse's words (the marks not counted), STEP's English at the place: the parts' English as STEP writes each, in order, joined by STEP's slash]",
      main_piece: "the part STEP marks as the root (its third field, 1), never a prefix tag (H9xxx)",
    },
    books,
    counts,
    shards: Object.fromEntries(shardList.map(([p, n, h]) => [p, { bytes: n, sha256: h }])),
  };
  files.set("index.json", Buffer.from(`${JSON.stringify(index, null, 1)}\n`, "utf8"));
  return { index, files, tags };
};

/** Whether the index on disk is what the bake makes: every shard's JSON, unzipped, the same, and index.json the same
 *  but for the shards' own bytes and sha256, which are the gzip's and differ with the zlib a machine carries (a
 *  Windows Node 23 writes other gzip bytes of the same JSON; Moses's review, 20 December 2026). The names of what
 *  is not are returned. */
export const sameAsMade = (out, files) => {
  const bad = [];
  const unzipped = (buf) => gunzipSync(buf).toString("utf8");
  const bare = (buf) => { const x = JSON.parse(buf.toString("utf8")); for (const k of Object.keys(x.shards || {})) x.shards[k] = null; return JSON.stringify(x); };
  for (const [rel, body] of files) {
    const p = join(out, rel);
    if (!existsSync(p)) { bad.push(`${rel}: missing`); continue; }
    const disk = readFileSync(p);
    if (disk.equals(body)) continue;
    let same = false;
    try { same = rel.endsWith(".json.gz") ? unzipped(disk) === unzipped(body) : bare(disk) === bare(body); } catch { same = false; }
    if (!same) bad.push(`${rel}: not what the place answers make`);
  }
  const shardsOnDisk = existsSync(join(out, "shards")) ? readdirSync(join(out, "shards")).map((f) => `shards/${f}`) : [];
  for (const rel of shardsOnDisk) if (!files.has(rel)) bad.push(`${rel}: on disk and not made`);
  return bad;
};

const main = () => {
  const readerDir = join(dirname(fileURLToPath(import.meta.url)), "..");
  const verify = process.argv.includes("--verify");
  const { index, files } = bake(readerDir);
  const out = join(readerDir, STEP_TAG_PLACES_DIR);
  if (verify) {
    const bad = sameAsMade(out, files);
    if (bad.length) { console.log(`FAIL — ${bad.length} file(s):\n  ${bad.slice(0, 20).join("\n  ")}`); process.exit(1); }
    console.log(`OK — ${files.size} files, ${index.counts.tags} tags, ${index.counts.places} places`);
    return;
  }
  rmSync(join(out, "shards"), { recursive: true, force: true });
  mkdirSync(join(out, "shards"), { recursive: true });
  for (const [rel, body] of files) writeFileSync(join(out, rel), body);
  console.log(JSON.stringify(index.counts));
};
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
