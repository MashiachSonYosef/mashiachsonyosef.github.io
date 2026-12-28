#!/usr/bin/env node
// RUN: tree
// check-meta-chain-v1 · the gate itself: what it lets through is known, and everything else is kept out and counted
//
// GUARDS: chain-rule-v1-the-chain-is-the-hebrew-a-subchain-is-an-english-one-reading-deep-and-a-subsubchain-holds-places-and-no-words chain-source-rule-v1-a-sources-license-legend-and-rules-hang-under-it-in-its-own-words-and-the-gate-reads-them
// LEDGER: -
// no frame letter. A check reads the chain and the page and judges; it writes nothing.
//
//   G1  every subchain has one of the four tags, and what is not serving serves nothing
//   G2  what hangs under each source is the one the meta-chain names by its fingerprint, and the one the source's own file makes
//   G3  a subchain that serves may be shown by its source's license, and none of what the license holds back serves
//   G4  the chain: every word and mark of our Hebrew, and the place of every serving English on it, as the tree makes them; the words are as many as the meta-chain says, one served to each
//   G5  the page offers what the meta-chain serves, in its order, and keeps no order of its own: told nothing, it offers nothing
//   G9  the audio: every piece of every recording named settles to what is served here, in its order, and the voices keep no words of their own (tools/audio-chain-v1.mjs)
//   G7  the meta-chain has its version, and each version carries the fingerprint of the one before it
//   G6  each of the others refuses, tried on a copy broken on purpose
//
// Run: node tools/check-meta-chain-v1.mjs [--tahot <STEP's four TAHOT files>]
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { CHAINS, sha } from "./step-lines-lib-v1.mjs"; import { saysOf, servedOf, unrun } from "./audio-chain-v1.mjs";

const TAHOT = process.argv.includes("--tahot") ? ["--tahot", process.argv[process.argv.indexOf("--tahot") + 1]] : [], n = (x) => Number(x).toLocaleString("en-US");
let bad = 0; const check = (name, faults, say) => { if (faults.length) bad += 1; console.log(`${faults.length ? "FAIL  " : "  ok  "}${name}  ·  ${faults.length ? `${faults.length}: ${faults.slice(0, 4).join(" | ")}` : say}`); };
const META = JSON.parse(readFileSync(join(CHAINS, "meta-chain.json"), "utf8")), STORE = JSON.parse(readFileSync("data/zone-store-v1.json", "utf8")), PAGE = readFileSync("zone.html", "utf8");
const file = (source, kind) => readFileSync(join(CHAINS, "sources", source, `${kind}.json`), "utf8"), held = (source, get = file) => JSON.parse(get(source, "license")).license.held_back || [];
const TAGS = ["serving", "offered", "waiting", "semi-retired", "retired"];
const laws = {
  G1: (m) => m.order.flatMap((c) => [...(TAGS.includes(c.status) ? [] : [`${c.subchain}: «${c.status}» is no tag`]), ...(c.status !== "serving" && c.serves !== 0 ? [`${c.subchain} is ${c.status} and serves ${n(c.serves)}`] : [])]),
  G2: (m, get = file) => Object.entries(m.sources).flatMap(([s, x]) => ["license", "legend", "rules"].filter((k) => sha(get(s, k)) !== x.under[k]).map((k) => `${s}: its ${k} is not the one named`)),
  G3: (m, get = file) => m.order.filter((c) => c.status === "serving").flatMap((c) => [...(JSON.parse(get(c.source, "license")).license.may_be_shown === true ? [] : [`${c.subchain}: its license does not let it be shown`]), ...held(c.source, get).filter((h) => h.what.includes(c.subchain)).map((h) => `${c.subchain} is held back: ${h.why}`)]),
  G4: (m) => { const s = m.order.filter((c) => c.status === "serving"), sum = s.reduce((a, c) => a + c.serves, 0); return [...(sum === m.words ? [] : [`${n(sum)} served to ${n(m.words)} words`]), ...s.flatMap((c) => c.places.filter((p) => !existsSync(join(CHAINS, c.subchain, p))).map((p) => `${c.subchain} has no ${p}`))]; },
  G5: (m, get, store = STORE, page = PAGE) => { const want = [...new Set(m.order.filter((c) => c.status === "serving").map((c) => c.source))]; return [...(JSON.stringify(store.serves) === JSON.stringify(want) ? [] : [`the page is told ${JSON.stringify(store.serves)}, the meta-chain serves ${JSON.stringify(want)}`]), ...(/const SERVES = [^\n]*Array\.isArray\(ZSTORE\.serves\) \? ZSTORE\.serves : \[\]\);/u.test(page) ? [] : ["the page has an order of its own"])]; },
  G9: (m) => { const a = m.audio, p = join(CHAINS, "audio", "index.json"); if (!a || !existsSync(p)) return ["it says nothing of the audio"]; const t = readFileSync(p, "utf8"), I = JSON.parse(t); return [...(sha(t) === a.index ? [] : ["the audio's index is not the one named"]), ...(I.recordings.length === a.recordings.length && I.recordings.every((r, i) => r.id === a.recordings[i].recording && r.pieces === a.recordings[i].pieces && r.at === a.recordings[i].at) ? [] : ["a recording is not the one named"]), ...(a.recordings.every((r) => r.status === "serving") ? [] : ["a recording is played that is not serving"])]; },
  G8: (m) => { const c = m.card; if (!c) return ["it says nothing of the card"]; const rows = (d) => gunzipSync(readFileSync(join(CHAINS, d, "entries.tsv.gz"))).toString("utf8").split("\n").filter(Boolean), all = c.parts.flatMap(rows), out = {}; for (const r of all) { const x = /\tleft-out:(\w+)$/u.exec(r); if (x) out[x[1]] = (out[x[1]] || 0) + 1; }
    const kept = Object.values(out).reduce((a, b) => a + b, 0), stand = readdirSync(CHAINS).filter((d) => /^step-card-\d+$/u.test(d)).length; return [...(rows(c.head).length === c.shows.entries ? [] : ["its entries are not as many as the subchain holds"]), ...(all.length - kept === c.shows.parts ? [] : ["its parts are not as many as the subchains hold"]), ...(JSON.stringify(out) === JSON.stringify(c.keeps_out) ? [] : ["what it keeps out is not what the subchains mark so"]), ...(stand === c.parts.length ? [] : ["a subchain of the card is not named"])]; },
};
const tool = (t, ...a) => { const r = spawnSync(process.execPath, [join("tools", t), ...a], { encoding: "utf8" }); return r.status === 0 ? [] : [String(r.stdout + r.stderr).trim().split("\n").filter((l) => /FAIL/u.test(l)).slice(0, 2).join(" ") || `${t} failed`]; };
const by = (s) => META.order.filter((c) => c.status === s);
check("G1  every subchain has its tag, and only what serves serves", laws.G1(META), TAGS.map((t) => `${by(t).length} ${t}`).join(" · "));
check("G2  what hangs under each source is the one named, and the one its own file makes", [...laws.G2(META), ...tool("chain-sources-v1.mjs", "--verify", ...TAHOT)], `${Object.keys(META.sources).length} sources, each with its license, legend and rules${TAHOT.length ? ", found in STEP's own file" : ""}`);
check("G3  what serves may be shown, and nothing held back serves", laws.G3(META), `${Object.keys(META.sources).flatMap((s) => held(s)).length} things held back, each with its reason`);
check("G4  the chain and the places on it are as the tree makes them, one English to a word", [...laws.G4(META), ...tool("chain-hebrew-v1.mjs", "--verify")], `${n(META.words)} words`);
check("G5  the page offers what the meta-chain serves and keeps no order of its own", laws.G5(META), STORE.serves.join(", then "));
check("G8  the card shows what the meta-chain says, and what may not be shown is counted, not hidden", laws.G8(META), META.card ? `${n(META.card.shows.entries)} entries, ${n(META.card.shows.parts)} parts · kept out: ${Object.entries(META.card.keeps_out).map(([k, v]) => `${n(v)} ${k}`).join(", ")}` : "");
check("G9  every piece of sound settles to what is served, and the players say it in that order", [...laws.G9(META), ...tool("audio-chain-v1.mjs", "--verify"), ...tool("check-spoken-order-v2.mjs")], META.audio ? META.audio.recordings.map((r) => `${r.recording} ${n(r.pieces)}`).join(", ") : "");
check("G7  the meta-chain has its version, and each carries the fingerprint of the one before it", tool("meta-chain-version-v1.mjs", "--verify"), `version ${META.version}, from ${META.on}`);
{ const copy = (f) => { const m = JSON.parse(JSON.stringify(META)); f(m); return m; }, first = (m, t) => m.order.find((c) => c.status === t);
  const tried = { "a waiting one that serves": laws.G1(copy((m) => { first(m, "waiting").serves = 1; })), "a tag nobody knows": laws.G1(copy((m) => { m.order[0].status = "approved"; })), "a license changed": laws.G2(META, (s, k) => file(s, k).replace("CC BY 4.0", "CC BY 4.1")),
    "what is held back, tagged serving": laws.G3(copy((m) => { const c = m.order.find((x) => x.subchain === "step-reader-1"); c.status = "serving"; })), "a part kept out and not said": laws.G8(copy((m) => { m.card.keeps_out.ONLINE_BIBLE_PERMISSION -= 1; })), "a recording not named": laws.G9(copy((m) => { m.audio.recordings.pop(); })), "a word changed under a voice": (() => { const b = JSON.parse(readFileSync(join(CHAINS, "audio", "index.json"), "utf8")).recordings[0], w = b.books[0].id, S = servedOf(w, META), [v, , who, , , is, f] = gunzipSync(readFileSync(join(CHAINS, "audio", b.id, `${w}.tsv.gz`))).toString("utf8").split("\n")[0].split("\t"), g = unrun(is); S[who].set(`${v} ${g[0]}`, [sha("a word of the check's own")]); return saysOf(S, who, v, g) === f ? [] : ["refused"]; })(), "a word with none": laws.G4(copy((m) => { m.order[0].serves -= 1; })), "a page told another order": laws.G5(META, file, { serves: ["macula", "step"] }), "a page with an order of its own": laws.G5(META, file, STORE, PAGE.replace("? ZSTORE.serves : []);", '? ["step"] : ["step"]);')) };
  check("G6  broken on purpose, each is refused", Object.entries(tried).filter(([, f]) => !f.length).map(([k]) => k), `${Object.keys(tried).length} tried: ${Object.keys(tried).join(", ")}`); }
console.log(bad ? `\n${bad} FAILED` : "\nALL PASS"); process.exit(bad ? 1 : 0);
