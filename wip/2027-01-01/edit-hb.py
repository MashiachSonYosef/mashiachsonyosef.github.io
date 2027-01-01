import re
D='/tmp/claude-0/s/459129401240/scratchpad/site/reader/'
def ed(f,pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a); assert n==1,(f,n,a[:90]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s)
ed('zone.html',[
('book: META("audio-mix-book-root") || "/audiomix-book/", be:','book: META("audio-mix-book-root") || "/audiomix-book/", hb: META("audio-mix-berean-root") || "/audiomix-berean/", be:'),
('''A translation is read by itself: he and she take turns in STEP's words, word for word his Hebrew
''','''With the Hebrew it has one way of taking turns, for a
    // translation stands by the verse: he reads a verse, then she reads it in the Berean's words (/audiomix-berean/; the owner, 1 January 2027)
'''),
('const shown = (v, p) => { if (S.lang === "be") return p[2];','''// (beside a translation his line is his own, for its words stand under no one word of his; hers is the verse as it has it)
    const theirs = (v) => S.lang === "be" || v.who === "be", said = (v) => (S.lang === "hb" && !theirs(v) ? lines().filter((k) => k !== "en") : lines());
    const shown = (v, p) => { if (theirs(v)) return p[2];'''),
('.map((x) => (S.show.en ? x.en : x.tr ||','.map((x) => (said(v)[0] === "en" ? x.en : x.tr ||'),
('const fill = (x, v, p) => { const ks = lines(); if (her() || ks.length === 1)','const fill = (x, v, p) => { const ks = said(v); if (her() || theirs(v) || ks.length === 1)'),
('book: ", in Hebrew, then English,", be: " in the Berean Standard Bible" };','book: ", in Hebrew, then English,", hb: ", in Hebrew and the Berean,", be: " in the Berean Standard Bible" };'),
('const ways = () => (english() === "en" ? MIXED.filter((k) => S.sides[k]) : []), mixed = () => (MIXED.includes(S.lang) ? S.lang : S.sides[S.mixed] ? S.mixed : ways()[0]);','const ways = () => (english() === "en" ? MIXED : ["hb"]).filter((k) => S.sides[k]), mixed = () => [S.lang, S.mixed].find((k) => ways().includes(k)) || ways()[0];'),
('const hebrewToo = () => !!S.sides.he || MIXED.some((k) => S.sides[k]);','const hebrewToo = () => !!S.sides.he || [...MIXED, "hb"].some((k) => S.sides[k]);'),
('book: "Hebrew, then STEP" }[S.lang]','book: "Hebrew, then STEP", hb: "Hebrew and Berean, verse by verse" }[S.lang]'),
('if (S.lang === "be" && wbs[0]) { const own','if (theirs(v) && wbs[0]) { const own'),
('$.say.dataset.who = v.who || ""; $.say.replaceChildren(Object','$.say.dataset.who = v.who === "be" ? "en" : v.who || ""; letters(v); $.say.replaceChildren(Object'),
('''S.ed = src; if (S.show.en) { const k = english(); if (k !== "en") S.show = { he: false, tr: false, en: true }; if (S.lang !== k && (k === "be" || S.lang === "be")) { turn(k); return; } } wear(); };''','''const both = S.show.en && (S.show.he || S.show.tr); S.ed = src; if (S.show.en) { const k = both && ways().length ? (S.sides[S.mixed] && ways().includes(S.mixed) ? S.mixed : ways().find((x) => x !== "mix") || ways()[0]) : english(); if (!both || !ways().length) S.show = { he: false, tr: false, en: true }; if (S.lang !== k) { turn(k); return; } } wear(); };
    // the words' own direction and letters, as who is reading has them: taking turns with a translation, they change at every turn
    const letters = (v) => { const ks = v ? said(v) : lines(), he = v ? !(her() || theirs(v)) : !her(), one = ks.length === 1 && ks[0]; $.say.lang = !he || one === "en" ? "en" : one === "tr" ? "he-Latn" : "he"; $.say.dir = he && S.show.he ? "rtl" : "ltr"; $.say.classList.toggle("cols", he && !one); };'''),
('x.setAttribute("aria-pressed", String(x.dataset.ed === S.ed)); const he = !her(), ks = lines(), one = ks.length === 1 && ks[0];','x.setAttribute("aria-pressed", String(x.dataset.ed === S.ed));'),
('$.say.lang = !he || one === "en" ? "en" : one === "tr" ? "he-Latn" : "he"; $.say.dir = he && S.show.he ? "rtl" : "ltr"; $.say.classList.toggle("cols", he && !one); $.save.hidden','letters(S.line); $.save.hidden'),
('wear(); if (!$) return; $.say.scrollTop = 0; if (/^The','wear(); if (!$) return; $.say.scrollTop = 0; S.done = null; if (/^The'),
('Promise.all(["he", ...MIXED, "be"].map(list))','Promise.all(["he", ...MIXED, "hb", "be"].map(list))'),
('if (MIXED.includes(kept) && !S.sides[kept]) kept = mixed(); if (kept === "be") kept = null;','''// (the two in turn, in whichever English the page is opened in)
        const berean = S.sides.be && S.wants === "berean"; if (berean && MIXED.includes(kept) && S.sides.hb) { S.mixed = kept; kept = "hb"; } else if (kept === "hb" && !(berean && S.sides.hb)) kept = S.sides.verse ? "verse" : "mix"; if (MIXED.includes(kept) && !S.sides[kept]) kept = mixed(); if (kept === "be") kept = null;'''),
])
ed('listen-v1.js',[
('be: "/audioberean/" }, MIXED','hb: "/audiomix-berean/", be: "/audioberean/" }, MIXED'),
('book: "in Hebrew, then English", be:','book: "in Hebrew, then English", hb: "in Hebrew and the Berean", be:'),
('book: "Hebrew, then STEP" };','book: "Hebrew, then STEP", hb: "Hebrew and Berean, verse by verse" };'),
('!["mix", "verse", "book"].includes(k)), turns = () => MIXED.filter(heard);','!["mix", "verse", "book", "hb"].includes(k)), turns = () => (S.ed === "berean" ? ["hb"] : MIXED).filter(heard);'),
('const be = S.ed === "berean", both = turns(); if ((be || !both.length) && n[k])','const be = S.ed === "berean", both = turns(); if (!both.length && n[k])'),
("// word for word his Hebrew, or the Berean's, which is read by itself. A book","// word for word his Hebrew, or the Berean's; with the Hebrew on they take turns in either, in the Berean by the verse (the owner, 1 January 2027). A book"),
('S.show = { he: false, tr: false, en: true }; const k = e === "berean" ? "be" : "en"; if (k !== S.way) turn(k); else wear(); };','const both = (S.show.he || S.show.tr) && turns(), k = both && both.length ? (both.includes(S.mixed) ? S.mixed : both.find((x) => x !== "mix") || both[0]) : e === "berean" ? "be" : "en"; if (!both || !both.length) S.show = { he: false, tr: false, en: true }; if (k !== S.way) turn(k); else wear(); };'),
('S.ed = was === "be" ? "berean" : "step"; S.show = { he, tr','S.ed = was === "be" || was === "hb" ? "berean" : "step"; S.show = { he, tr'),
('''    $.say.lang = one === "tr" ? "he-Latn" : one || "he"; $.say.dir = S.show.he ? "rtl" : "ltr"; $.say.classList.toggle("cols", !one); };
  const fill = (x, W, v, j) => { if (S.way === "be") {''','''    letters(P.line); };
  // (beside a translation his line is his own, for its words stand under no one word of his; hers is the verse as it has it)
  const theirs = (v) => S.way === "be" || (!!v && v.who === "be"), said = (v) => (S.way === "hb" && v && !theirs(v) ? lines().filter((k) => k !== "en") : lines());
  const letters = (v) => { const ks = said(v), one = theirs(v) ? "en" : ks.length === 1 ? ks[0] : null; $.say.lang = one === "tr" ? "he-Latn" : one || "he"; $.say.dir = !theirs(v) && S.show.he ? "rtl" : "ltr"; $.say.classList.toggle("cols", !one); };
  const fill = (x, W, v, j) => { if (theirs(v)) {'''),
('x.textContent = t; return; } const ks = lines(); if (!W)','x.textContent = t; return; } const ks = said(v); if (!W)'),
('if (!$) return; const ks = lines(), one = ks.length === 1 ? ks[0] : null; $.ways','if (!$) return; $.ways'),
('$.say.dataset.who = v.who || ""; $.say.replaceChildren(make("span"','$.say.dataset.who = v.who === "be" ? "en" : v.who || ""; letters(v); $.say.replaceChildren(make("span"'),
('S.ed = S.way === "be" || (!a &&','S.ed = S.way === "be" || S.way === "hb" || (!a &&'),
('S.way === "be" ? wayOf("en").catch(() => null) : null]','S.way === "be" || S.way === "hb" ? wayOf("en").catch(() => null) : null]'),
])
ed('tools/build-front-door-v1.mjs',[('r.filter((x) => x.recording !== "be" || be)','r.filter((x) => !["be", "hb"].includes(x.recording) || (be && x.books === all))')])
