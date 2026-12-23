# zone.html: a masthead title word opens the card of its place (fault 1)

(1) zone.html:12645 and the line of `const placeOn` above it (search `const placeOn = (opts.bin || zone) === zone`):

OLD
    const placeOn = (opts.bin || zone) === zone && !!(opts.word || region) && !(opts.word || region).mark && placeCardOn();
NEW
    // (a word of the text only: the title's words and any other drawn outside the sections stand at no place)
    const inText = !!(el && el.closest && el.closest("section.seg"));
    const placeOn = (opts.bin || zone) === zone && !!(opts.word || region) && !(opts.word || region).mark && inText && placeCardOn();
    const titleNoPlace = (opts.bin || zone) === zone && placeCardOn() && !!(el && el.closest && el.closest("#workTitle .he-t"));

(2) directly before `if (placeOn) {` that holds `const sec = el && el.closest ? el.closest("section.seg") : null;` (13076),
    after `const bsbAsk = ...`:

NEW
    // NO PLACE, NO CARD, as the home page says it (tools/build-front-door-v1.mjs): a title that does not stand in its
    // book's first verse has no card of the reader's
    if (titleNoPlace) { status.textContent = "No card: this title does not stand in its book\u2019s first verse."; placeHud(); return; }

(3) zone.html:20905-20908, after `heT2.replaceChildren(titleRow(zone.work_he_tokens, zone.work_he));`:

NEW
    // A TITLE WORD OPENS THE CARD OF ITS PLACE (title-card-rule-v1-a-title-word-on-the-door-opens-the-card-the-reader-opens-at-its-place,
    // the home page's rule, and one rule on both: tools/build-title-cards-v1.mjs titlePlacesOf). Until this the press asked
    // for the file of a chapter named NaN and said «What the sources say here did not arrive», on every book.
    const titlePlaces = () => {
      const keys = zone.work_he_tokens.map((t) => t.k).filter(Boolean), first = (zone.sections || [])[0];
      if (!keys.length || !first || first.label !== "1:1") return null;
      const out = new Map();
      for (const k of keys) {
        const i = (first.words || []).findIndex((w) => { const pg = (w.pg || []).filter((p) => p.s === "tahot"); return pg.length > 0 && (w.k === k || pg.some((p) => p.r === "core" && p.k === k)); });
        if (i < 0) return null;
        out.set(k, first.words.slice(0, i + 1).filter((w) => !w.mark).length);   // its number, marks not counted, as an address names a word
      }
      return out;
    };
    heT2.addEventListener("click", (e) => {
      const wb = e.target.closest ? e.target.closest(".wb") : null;
      if (!wb || !placeCardOn()) return;
      const t = zone.work_he_tokens[[...heT2.querySelectorAll(".wb")].indexOf(wb)], at = titlePlaces(), n = at && t && t.k ? at.get(t.k) : 0;
      if (!n) return;   // no place: the card says so (openHud)
      e.stopPropagation(); e.preventDefault();
      const h = `#1:1:${n}`;   // as a search's hit goes (THE SEARCH)
      if (location.hash === h) window.dispatchEvent(new HashChangeEvent("hashchange")); else location.hash = h;
    }, true);

(4) the comment at 4483-4484 names «a word of the title» among what the switch does not touch: strike it, and add «a word
    of the title opens the card of its place (title-card-rule-v1)».
