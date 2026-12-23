import sys
R=sys.argv[1]
def edit(p,rs):
    s=open(p,encoding='utf8').read()
    for a,b,*n in rs:
        n=n[0] if n else 1
        assert s.count(a)==n,(p,a[:90],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
# --- the bake: Strong's own words where the served file lost them
edit(R+'/tools/bake-legend-keys-v1.mjs',[
("//   data/legend-keys-v1/strongs.json  Strong's own list and his words on + and \u00d7, from his page 4 (data/legends/)\n",
 "//   data/legend-keys-v1/strongs.json  Strong's own list and his words on + and \u00d7, from his page 4 (data/legends/); and, for\n//                                     the entries whose served text is damaged, his own words as the corpus lane's relay v246\n//                                     quotes them from another edition (the store's strongs_definition and plus)\n"),
("  if (r[3] !== \"M5\" && r[3] !== \"M46\") continue;\n",
 "  if (r[3] === \"M9\" && r[10] && (r[10].strongs_definition || r[10].plus)) strongsNotes.push([r[1], r[10]]);\n  if (r[3] !== \"M5\" && r[3] !== \"M46\") continue;\n"),
("const rows = new Map(jsonl(FROM.places_in_the_rows[0])","const strongsNotes = [];   // [the row's text, its facts]: Strong's rows whose words the lane found damaged\nconst rows = new Map(jsonl(FROM.places_in_the_rows[0])"),
("\nrmSync(OUT, { recursive: true, force: true });",
 """
// HIS OWN WORDS WHERE THE SERVED FILE IS DAMAGED (relay v246, section 3; the owner: Strong's own bytes stay as published, with
// the notes beside them). own_words: the definition as another edition has it, by the entry's number. own_list: his list as
// that edition has it, only where the card's own record of the entry notes no lost sign (the rest say it line by line).
const strongsAt = {}, flatOf = (s) => bare(printable(s)).replace(/\\.$/u, "");
for (const f of readdirSync(join(PAGE, "entries", "t")).sort()) Object.assign(strongsAt, JSON.parse(text(join(PAGE, "entries", "t", f))).entries.openscriptures_strongs || {});
const byWords = (of) => { const m = new Map(); for (const [id, e] of Object.entries(strongsAt)) { const t = of(e); if (!t) continue; const k = flatOf(t); m.set(k, [...(m.get(k) || []), id]); } return m; };
const byMeaning = byWords((e) => e.meaning && e.meaning.t), byList = byWords((e) => e.usage && e.usage.t);
const own = { own_words: {}, own_list: {} }, notOnTheCard = new Set(); let noted = 0;
for (const [t, f] of strongsNotes) {
  if (f.strongs_definition) {
    const ids = byMeaning.get(flatOf(t)) || []; if (ids.length !== 1) refuse(`Strong's \u00ab${t.slice(0, 60)}\u00bb is the meaning of ${ids.length} entries on the card, not one`);
    own.own_words[ids[0]] = { t: f.strongs_definition.text, from: f.strongs_definition.quoted_from.replace(/ \\(M\\d+\\)$/u, "") };
  }
  if (f.plus) {
    const ids = byList.get(flatOf(t)) || []; if (!ids.length) { notOnTheCard.add(t); continue; }
    for (const id of ids) {
      if ((strongsAt[id].usage.renderings || []).some((x) => x.lost_sign_trace || x.lost_sign_trace_inside)) { noted += 1; continue; }
      own.own_list[id] = { t: f.plus.strongs_list.trim(), from: f.plus.quoted_from.replace(/ \\(M\\d+\\)$/u, "") };
    }
  }
}
for (const k of Object.keys(own)) strongs[k] = Object.fromEntries(Object.entries(own[k]).sort((a, b) => (a[0] < b[0] ? -1 : 1)));
counts.strongs_own_words = Object.keys(own.own_words).length; counts.strongs_own_list = Object.keys(own.own_list).length;
console.log(`Strong's own words beside ${counts.strongs_own_words} definitions and ${counts.strongs_own_list} lists; ${noted} lists note their lost signs already; ${notOnTheCard.size} list of the store is on no entry of the card`);

rmSync(OUT, { recursive: true, force: true });"""),
])
