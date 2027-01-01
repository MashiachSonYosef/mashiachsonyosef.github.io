D='/tmp/claude-0/s/459129401240/scratchpad/site/reader/'
def ed(f,pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a); assert n==1,(f,n,a[:100]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s)
ed('tools/check-listen-v1.mjs',[('//   L21 the player','//   L23 the Hebrew and the Berean in turn, a verse at a time, each in its own letters; the other English keeps the two in turn\n//   L21 the player')])
ed('tools/check-hear-v1.mjs',[
('//   H21 the head of the book gives','//   H24 a translation and the Hebrew in turn, a verse at a time: his line his own letters, hers the verse as the translation has it\n//   H21 the head of the book gives'),
('mixed = false, turns = false) =>','mixed = false, turns = false, berean = false) =>'),
('  // the two together: seven seconds a verse, a word at a time, her English a second after him\n','''  // a translation, read alone three seconds a verse, and with him before her: four of his, then three of hers
  await p.route(/\\/(audioberean|audiomix-berean)\\//u, (r) => { const u = new URL(r.request().url()).pathname, m = /([\\w-]+)\\.(json|ogg)$/u.exec(u), two = u.includes("mix"); if (!berean) return r.fulfill({ status: 404, body: "" }); const json = (d) => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(d) });
    if (m[1] === "index") return json(index(true)); const n = Number(m[1]), hers = (v, t) => ({ l: `${n}:${v}`, ...(two ? { who: "be" } : {}), t, p: [[t, t + 3, `Theirs at ${n}:${v}.`, [0, 1, 2, 3], `${n}:${v}`]] });
    if (m[2] === "json") return json({ verses: [1, 2, 3].flatMap((v, i) => (two ? [{ l: `${n}:${v}`, who: "he", t: i * 7, p: [[i * 7, i * 7 + 2, "", [0, 1]], [i * 7 + 2, i * 7 + 4, "", [2, 3]]] }, hers(v, i * 7 + 4)] : [hers(v, i * 3)])) });
    const g = /bytes=(\\d+)-(\\d*)/u.exec(r.request().headers().range || ""), s = g ? Number(g[1]) : 0, e = g && g[2] ? Number(g[2]) : BOOK.length - 1; return r.fulfill({ status: g ? 206 : 200, contentType: "audio/wav", body: BOOK.subarray(s, e + 1), headers: { "accept-ranges": "bytes", ...(g ? { "content-range": `bytes ${s}-${e}/${BOOK.length}` } : {}) } }); });
  // the two together: seven seconds a verse, a word at a time, her English a second after him
'''),
('{\n  // no sound comes for the English: the place asked for','''{
  const { p, errs } = await open(true, false, true, true, true, true, true), now = () => p.evaluate(() => { const a = window.__hear.a, s = document.querySelector(".hr-say"); return { src: a.src.split("/").slice(-3)[0], at: document.querySelector(".hr-at").textContent, who: s.dataset.who, dir: s.dir, lang: s.lang, words: s.textContent.replace(/\\s+/gu, " ").trim(), cols: s.querySelectorAll(".col").length, lit: document.querySelectorAll(".heard").length, turns: document.querySelector(".hr-mix").getClientRects().length, save: document.querySelector(".hr-save").download }; }), on = (w) => until(p, (x) => new RegExp(`/${x}/`, "u").test(window.__hear.a.src) && window.__hear.a.readyState > 1, w), past = (s) => until(p, (x) => !window.__hear.a.paused && window.__hear.a.currentTime > x, s);
  await p.click("#hearBook"); await p.waitForTimeout(300); await p.click('.hr-ed [data-ed="berean"]'); const alone = await on("audioberean"); await p.click('.hr-show [data-k="he"]'); const both = await on("audiomix-berean"); await p.click(".hr-play"); await past(1); const his = await now(); await p.click('.hr-show [data-k="tr"]'); await p.waitForTimeout(200); const named = await now(); await past(4.6); const hers = await now(); await p.click('.hr-show [data-k="tr"]');
  await p.click('.hr-ed [data-ed="step"]'); const step = await on("audiomix-verse"); await p.click('.hr-ed [data-ed="berean"]'); const back = await on("audiomix-berean"); await p.click('.hr-show [data-k="en"]'); const he = await on("audiohebrew"); await p.click('.hr-show [data-k="en"]'); const two = await on("audiomix-berean"); await p.click('.hr-show [data-k="he"]'); const she = await on("audioberean"); await p.context().close();
  check("H24 the Hebrew and a translation together, he reads a verse and she reads it in the translation's words, each in its own letters and direction; the other English keeps the two in turn, and either switched off leaves the other", alone && both && his.who === "he" && his.dir === "rtl" && his.lang === "he" && !/[a-z]/iu.test(his.words) && his.words.length > 5 && his.lit > 0 && named.cols > 1 && /[a-z]/iu.test(named.words) && !/Theirs/u.test(named.words) && hers.who === "en" && hers.dir === "ltr" && hers.lang === "en" && !hers.cols && /^Theirs at \\d+:1\\.$/u.test(hers.words) && hers.lit > 0 && !hers.turns && hers.save === `${TITLE} (Hebrew and the Berean).ogg` && step && back && he && two && she && !errs.length, JSON.stringify({ alone, both, his, named, hers, step, back, he, two, she, e: errs[0] }));
}
{
  // no sound comes for the English: the place asked for'''),
])
ed('PIPELINE.md',[("- **The voices** read this same English, and the players show the page's own line.","- **The voices** read this same English, and the players show the page's own line. With the Hebrew on, he and she take turns in either English: in\n  STEP's by the word, the verse or the book, in the Berean's by the verse (`/audiomix-berean/`, cut from his reading and hers and said by no one again).")])
