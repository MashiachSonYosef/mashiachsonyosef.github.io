// Synthesis lane · where the words of a row that was folded into another stand now, asked of the store
// GUARDS: row-strikes-follow-rule-v2-a-name-read-at-an-older-store-is-followed-through-the-rounds-since-and-never-guessed-a-retexted-row-is-followed-to-its-new-words
// LEDGER: -
// no frame letter. It reads the store through the follower and writes
// nothing.
//
// A PIECE FOLDED INTO ITS ENTRY IS NOT LOST, AND ITS WORDS SAY SO (ship 45,
// 23 December 2026). Until the corpus lane's rounds 25 to 28 a row left the
// store only by a strike, a withholding or a re-key, so a check of an older
// landing could ask that its row still stand as it was landed. Those rounds
// made the entries of Strong's and BDB whole and gave UBS one row a meaning:
// 168,717 pieces are folded into the row that holds them, each fold naming
// that row (folded_into). A landing such a round took in is judged by where
// its words went: the rows the fold names, followed on to the store as it
// stands (tools/row-strikes-follow-v1.mjs, restsOf), have to stand, and have
// to hold the words.
//
// The words are held where a text of the row holds them letter for letter,
// spaces, points and marks of punctuation aside: its route text, its
// definition text, a gloss of a UBS meaning (its fact `ubs`), or Strong's
// list with its signs (its fact `plus`). The whole rows close a space our
// build had made and set a stop our build had cut, so a comparison of bytes
// would call words missing that are there. What does not hold them is said
// and never passed over: a caller names each such row or fails.
//
//   foldedRows({ store, follow })
//     store    an open route store (tools/gloss-store-v1.mjs)
//     follow   a follower (tools/row-strikes-follow-v1.mjs)
//   -> (name, text) => null for a name no round folded, else
//      { rows      the rows of the store its words rest in now
//        lost      the names the fold leads to that no row of the store answers
//        held      whether one of the rows holds `text` (or, with none given, the text the round folded)
//        by }      the round that folded it
//   whereItStands({ store, follow })
//     the same for any row an older landing or list names
//   -> (name, text) =>
//      { state     the follower's answer (served, re-keyed, retexted, folded, struck, withheld), or "fault"
//        ok        it stands: once, under the name the follower gives it; retexted or folded since, in a row that
//                  stands and holds `text` (with none given, the words it had when it was taken)
//        made      true where it is ok by a retext or a fold since: its words stand inside a later row's
//        rows, by  the rows it stands in, and the round that moved it last
//        said }    in words, what is wrong or what was done to it
//   holdsWords(row, text)          the comparison itself
//   holdsWordsInOrder(row, text)   weaker, for a piece whose middle our build had cut out (a reference, a sign, a word in
//     another script): every word of `text` stands in one text of the row, in its order, with what was cut between them.
//     A caller that takes it says so, and names the pieces it takes it for
import { factsOf } from "./gloss-store-v1.mjs";
import { sha16Of, FollowFault } from "./row-strikes-follow-v1.mjs";

const letters = (s) => String(s ?? "").normalize("NFD").replace(/[^\p{L}\p{N}]/gu, "");
/** Every text a row holds words in: its route, its definition, the glosses of its UBS meanings, Strong's list with its +. */
const textsOf = (row) => { const f = factsOf(row) || {}; return [row[1], row[2], ...(Array.isArray(f.ubs) ? f.ubs.flatMap((u) => u[1]) : []), ...(f.plus ? [f.plus.strongs_list] : [])]; };
export const holdsWords = (row, text) => { const w = letters(text); return !!w && textsOf(row).some((t) => letters(t).includes(w)); };

const wordsOf = (s) => String(s ?? "").normalize("NFD").replace(/\p{M}/gu, "").replace(/(?<=\p{Script=Hebrew})(?=[^\p{Script=Hebrew}])|(?<=[^\p{Script=Hebrew}])(?=\p{Script=Hebrew})/gu, " ").match(/[\p{L}\p{N}]+/gu) || [];
export const holdsWordsInOrder = (row, text) => { const w = wordsOf(text); return w.length > 1 && textsOf(row).some((t) => { let i = 0; for (const x of wordsOf(t)) if (x === w[i]) i += 1; return i === w.length; }); };

export const foldedRows = ({ store, follow }) => (name, text = null) => {
  const went = follow.nowOf(name);
  if (went.state !== "folded") return null;
  const rows = [], lost = [], names = follow.restsOf(name);
  for (const [k, rank, m, sha] of names) {
    const here = (store.routesFor(k) || []).filter((r) => r[0] === rank && String(r[3]) === m && (sha === null || sha16Of(r[1]) === sha));
    if (here.length) rows.push(...here); else lost.push([k, rank, m, sha]);
  }
  if (!names.length) lost.push(name);
  return { rows, lost, held: rows.some((r) => holdsWords(r, text ?? went.text)), by: went.by, text: went.text };
};

export const whereItStands = ({ store, follow }) => {
  const folded = foldedRows({ store, follow });
  const list = (by) => (by && (by.list || `the round of ${by.ran_at}`)) || "";
  return (name, text = null) => {
    let went;
    try { went = follow.nowOf(name); } catch (e) { if (e instanceof FollowFault) return { state: "fault", ok: false, made: false, rows: [], by: null, said: e.message }; throw e; }
    const out = { state: went.state, made: false, by: went.by || null };
    if (went.state === "struck" || went.state === "withheld") return { ...out, ok: false, rows: [], said: `${went.state} since by ${list(went.by)}` };
    if (went.state === "folded") {
      const x = folded(name, text);
      const ok = !x.lost.length && x.held;
      return { ...out, ok, made: ok, rows: x.rows, said: x.lost.length ? `folded since by ${list(went.by)} into a row that does not stand` : ok ? `folded since by ${list(went.by)}, its words in the row that took it` : `folded since by ${list(went.by)}, and no row that took it holds its words` };
    }
    const [k, rank, m, sha] = went.name;
    const rows = (store.routesFor(k) || []).filter((r) => r[0] === rank && String(r[3]) === m && sha16Of(r[1]) === sha);
    if (went.state !== "retexted") return { ...out, name: went.name, ok: rows.length === 1, rows, said: `${went.state === "re-keyed" ? `moved to another key by ${list(went.by)} and ` : ""}stands ${rows.length} times` };
    const held = rows.length === 1 && holdsWords(rows[0], text ?? went.was);
    return { ...out, name: went.name, ok: held, made: held, rows, said: rows.length !== 1 ? `retexted since by ${list(went.by)}, and stands ${rows.length} times under its new words` : held ? `retexted since by ${list(went.by)}, its words inside the row's` : `retexted since by ${list(went.by)}, and the row no longer holds its words` };
  };
};
