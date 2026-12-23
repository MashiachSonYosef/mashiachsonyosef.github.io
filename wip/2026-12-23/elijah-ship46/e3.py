import sys
R=sys.argv[1]; X='\u00d7'
def edit(p,rs):
    s=open(R+p,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(p,a[:90],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf8').write(s)
edit('/tools/check-place-card-one-place-v1.mjs',[
("//       list of renderings has the sign; no words of ours for either\n",
 "//       list of renderings has the sign; no words of ours for either; and where the served bytes of the entry are damaged,\n//       his own words beside them, with the edition they are quoted from (strongs.json own_words, own_list), and only there\n//   P25 the Lexical Index: no pill and no line of a card ends in a pointing word whose reference the file does not carry\n//       (\u00abJoseph. Compare\u00bb), each says the file's gloss up to it, and a gloss that is itself \u00absee\u00bb is left alone\n"),
("const signs = [\"+\", \"\\u00d7\"].filter((s) => r.some((x) => x.sign === s || x.wikisource_sign === s)); const say",
 "const ownList = K.own_list[id], ownWords = K.own_words[id], quoted = (x) => (x ? [`${x.from}: ${x.t}`.replace(/\\s+/gu, \" \")] : []); hisOwn += quoted(ownList).length + quoted(ownWords).length;\n          const signs = [\"+\", \"\\u00d7\"].filter((s) => (s === \"+\" && ownList) || r.some((x) => x.sign === s || x.wikisource_sign === s)); const say"),
("const want = [first.map(say), [...signs.map((s) => K.signs[s]), ...more.map(say)]]","const want = [[...quoted(ownWords), ...first.map(say)], [...quoted(ownList), ...signs.map((s) => K.signs[s]), ...more.map(say)]]"),
("opened = 0, hisKeys = 0, hisSigns = 0;","opened = 0, hisKeys = 0, hisSigns = 0, hisOwn = 0;"),
("his.length === 0 && hisKeys > 0 && hisSigns > 0,","his.length === 0 && hisKeys > 0 && hisSigns > 0 && hisOwn === Object.keys(K.own_words).length + Object.keys(K.own_list).length && hisOwn > 0,"),
("${hisSigns.toLocaleString(\"en-US\")} of them signs`);","${hisSigns.toLocaleString(\"en-US\")} of them signs; his own words beside ${hisOwn} damaged entries`);"),
])
s=open(R+'/tools/check-place-card-one-place-v1.mjs',encoding='utf8').read()
m='// ---- P23, P24: under an entry,'
assert s.count(m)==1
s=s.replace(m,'''// ---- P25: the Lexical Index's glosses without a pointing word that lost its reference ----------------------------------
{
  const LX = "openscriptures_lexical_index", { readdirSync } = await import("node:fs"); const wrong = []; let cut = 0, all = 0, itself = 0;
  const POINTS = ["Compare", "See", "Compare also", "See also"];
  for (const f of readdirSync(join(PAGE_FILES, "entries", "t")).filter((x) => x.endsWith(".json.gz"))) {
    const T = JSON.parse(gunzipSync(readFileSync(join(PAGE_FILES, "entries", "t", f))).toString("utf8"));
    for (const [tag, ln] of Object.entries(T.tags)) for (const id of (ln.b[LX] || []).slice(1)) {
      const e = (T.entries[LX] || {})[id]; if (!e || e.def === undefined) continue; all += 1;
      const def = oneLine(e.def), by = POINTS.find((w) => def.endsWith(` ${w}`)); if (/^see$/iu.test(def)) itself += 1;
      if (!by && !/^see$/iu.test(def)) continue;
      const want = by ? def.slice(0, -by.length - 1).replace(/\\.$/u, "") : def; if (by) cut += 1;
      const body = STAND_IN.createElement("div"); card.draw(body, { verses: [] }, { l: "0:0", e: [] }, { i: 0, s: "", f: [{ ow: [], t: { rows: ["-"], p: [["-", tag, 1, "-"]] } }] }, () => true);
      for (let spin = 0; spin < 4000; spin += 1) { await settle(); if (body.all((x) => x.dataset.part === "entries").every((b) => b.dataset.ready === "1")) break; }
      const b = body.all((x) => x.is("open") && x.dataset.src === LX && x.dataset.id === id)[0], said = b ? b.parent.textContent.replace(/\\s+/gu, " ") : "";
      if (!said.includes(`\\u00ab${want}\\u00bb`)) wrong.push(`${tag} ${id}: \\u00ab${def}\\u00bb is said \\u00ab${said.slice(0, 90)}\\u00bb`);
    }
  }
  check("P25 no line of the Lexical Index ends in a pointing word whose reference the file does not carry; a gloss that is \\u00absee\\u00bb stands", wrong.length === 0 && cut > 0 && itself > 0,
    wrong.length ? `${wrong.length} found wrong: ${first(wrong, 2)}` : `${cut} of ${all.toLocaleString("en-US")} glosses lose one, ${itself} are the word itself`);
}
'''+m)
open(R+'/tools/check-place-card-one-place-v1.mjs','w',encoding='utf8').write(s)
edit('/tools/check-legend-keys-v1.mjs',[
("//   K6  strongs.json is his own list and his own two sentences, as his legend quotes his page 4\n",
 "//   K6  strongs.json is his own list and his own two sentences, as his legend quotes his page 4\n//   K8  and his own words stand in it for each entry whose served text the store's facts call damaged (strongs_definition, on\n//       every row of the Open Scriptures file; plus, where the card's record of the entry notes no lost sign), as the fact quotes them\n"),
("// ---- K7\n",'''// ---- K8
{
  const wrong = [], K = JSON.parse(served.get("strongs.json")), E = {}, squeeze = (s) => String(s).split("&quot;").join('"').replace(/\\s/gu, "").replace(/\\.$/u, "");
  const zipped = (p) => { const b = readFileSync(p); return JSON.parse((b[0] === 31 ? gunzipSync(b) : b).toString("utf8")); };
  for (const f of readdirSync(join(PAGE, "entries", "t"))) Object.assign(E, zipped(join(PAGE, "entries", "t", f)).entries.openscriptures_strongs || {});
  const words = {}, list = {}, dir = join(DATA, "route-store", "shards"); let facts = 0;
  for (const f of readdirSync(dir)) for (const rs of Object.values(zipped(join(dir, f)))) for (const r of rs) if (r[3] === "M9" && r[10]) {
    if (r[10].strongs_definition) { facts += 1; words[squeeze(r[1])] = r[10].strongs_definition; }
    if (r[10].plus) { facts += 1; list[squeeze(r[1])] = r[10].plus; }
  }
  const told = (id, kept, from, text) => { if (!kept) wrong.push(`${id} is damaged and nothing is said`); else if (kept.t !== text || !from.startsWith(kept.from)) wrong.push(`${id}: \\u00ab${kept.t.slice(0, 60)}\\u00bb is not the fact's`); };
  let w = 0, l = 0;
  for (const [id, e] of Object.entries(E)) {
    const a = e.meaning && words[squeeze(e.meaning.t)], b = e.usage && list[squeeze(e.usage.t)], noted = !!(e.usage && (e.usage.renderings || []).some((x) => x.lost_sign_trace || x.lost_sign_trace_inside));
    if (a) { w += 1; told(id, K.own_words[id], a.quoted_from, a.text); } else if (K.own_words[id]) wrong.push(`${id} has words for no fact`);
    if (b && !noted) { l += 1; told(id, K.own_list[id], b.quoted_from, b.strongs_list.trim()); } else if (K.own_list[id]) wrong.push(`${id} has a list for no fact`);
  }
  if (w !== Object.keys(K.own_words).length || l !== Object.keys(K.own_list).length) wrong.push("an entry that is not on the card");
  if (new Set(Object.values(words).map((x) => x.text)).size !== w) wrong.push(`${w} entries for ${new Set(Object.values(words).map((x) => x.text)).size} texts`);
  check("K8 Strong's own words are kept for every entry of the card whose served text is damaged, and for no other", wrong.length === 0 && w > 0 && l > 0, some(wrong) || `${w} definitions and ${l} lists, of ${facts} facts of the store`);
}
// ---- K7
'''),
])
