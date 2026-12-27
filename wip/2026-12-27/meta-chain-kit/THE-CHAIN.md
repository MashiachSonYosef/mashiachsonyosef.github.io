# The chain

## The shape

- **The meta chain** is the spine: every item the project is about, in its order, each with an address that never changes.
- **Subchains** hang on it, as many as there are sources and ways of reading them. A source read one way is one chain; read another way it is another.
  - **Theirs:** way 1, the source's data (its file). Way 2, its screen (what its own reader or page shows people).
  - **Ours:** what our site shows, read off our page.
  - **Audio,** if there is any: what each voice says, and from which second to which.
- **A link** is one piece at one address, as the fingerprint (SHA-256) of its exact bytes.
- **All of it is a SHA-256 chain with forks.** A piece has a fingerprint. A chain is made of those, and has one of its own. A new version carries the fingerprint of the one it forked from, and every line of the live history carries the fingerprint of all the lines before it. Change one character anywhere, at any time, and everything after it stops matching. There is no coin and no network, and one confirmation, the owner's. What it says can be checked by anyone with the files.

## What a link carries

Everything a visitor sees at one item is a link in the same chain. Four kinds, one structure:

| What you see | What it is in the chain | What is matched |
| --- | --- | --- |
| **Position** | which piece comes first | the order of the pieces at an address |
| **Mapping** (a highlight, a colored shape, a line drawn between two things) | which part of the item goes with which piece | the exact characters of the item that the piece covers |
| **Definition** | which entry, in which source, the item points to, and what that entry says | the pointer, and the entry whole |
| **Audio** | which seconds say it | the words that were recorded |

### Definitions

A definition is two chains, never one:

1. **The pointer:** the item's address, and the entry the source itself puts there, by the source's own number or name for it. If the source does not say which entry, there is no pointer. We do not pick one.
2. **The entry:** the entry's number or name, and all of its text, paragraph by paragraph, byte for byte: legends, abbreviations, brackets, signs and license with it.

- Chain both of them both ways: what the source's data says, and what its own reader shows for the same entry. The same on both: one definition. Different: keep both under a toggle, **source suggested** (its data) and **displayed suggested** (its screen).
- Follow each source's own legend for its own entry. Never one source's legend for another's.
- Never shorten, join, correct or explain an entry. If only a part may be used under its license, serve that part as the source divides it and say that it is a part.
- Two sources that say the same thing are still two sources. Each keeps its own name on it.
- An entry that a source does not have is filled whole from the next source, under that source's name, or stays empty.

## The gate

Nothing is served until it has come through this, in this order:

1. Chain the source.
2. Reverse it, if its reader lays the line the other way round. This is mechanical, one function, `list.reverse()`: reverse the list and nothing else. Keep both directions where our own site shows both.
3. Match it with ours, link by link, byte for byte.
4. Name every link that does not match. The owner sees what differs and says go.
5. Fix those links and nothing else. The source enters our chain.
6. Audio is made after that, from the chain, and never before it.
7. One confirmation, the owner's, and it goes live.

## The rules

- **One foundation.** One source, as its own reader shows it, is the reading everything else sits beside. Get that one right first.
- **No rules of our own** for what a source says or in what order. If the chain does not answer, show the place and ask the owner.
- **Same on both ways: one entry.** Never two of the same thing. Where a source's data and its screen differ, keep both, under a toggle.
- **A gap fills itself, whole for whole.** This is what the positions are for. Every subchain stands on the same addresses, so where a source has nothing at one, the whole subchain for that address comes in automatically: from the source's other way, else from the next source, the one that covers the most of those that have it. It keeps its own name. Never half and half. Where nobody has it, it stays empty.
- **Serve entries whole and unchanged:** paragraphs, legends, brackets, signs, license.
- **No PDFs and no scans.** A picture of a page has no text to match. We do not interpret.
- **Only what we may use.** Record each source's license. Seeing something on a screen is not permission to serve it.
- **Review, then snipe.** Fix the links that do not match and nothing else. Do not rebuild what already matches.
- **Audio follows.** When a link changes, record again the piece that says it, and that piece alone. A piece is a whole phrase, set in where the voice already pauses and as loud as what it replaces, so that the reading stays as smooth as it was.
- **Audio expands.** Each source can have its own voice chain on the same addresses. One source recorded is a beginning, not the shape.
- **Permanence: fork, never write over.** When a source, a document or our own page changes, the new version is a new chain, dated, that names the fingerprint of the one it came from. The old one stays. Matching the two names what changed. Audio is recorded again only at those links, and the earlier recording stays with the earlier version.
- **One version is live, on one confirmation.** `LIVE` names it, and a line is added to it only when the owner has said go. The matching needs no confirmation: it either matches or it does not. Going live adds a line to `LIVE`; going back adds another. No line is ever taken out, so `LIVE` is also the history. `check` prints its head, one fingerprint that stands for everything so far. Publish that number somewhere else too, and even a shortened history shows.
- **An address never changes its meaning:** source, way, version, word. A link that someone kept keeps working and keeps saying what it said.
- **Two copies at least,** in two different places. A chain shows whether anything was altered. It cannot bring back what was lost.
- **The look is the owner's.** A chain fills the page. It does not move, restyle or recolor it.

## What it proves

That nothing was changed or lost between the source and the page. It does not prove that the source is right. Never say that it does.

## The five blanks

1. The items on the spine, and how they are addressed: ______
   *Here: the Hebrew words of the 39 books, by book, chapter, verse and place in the verse.*
2. The foundation source, and where its own reader is: ______
   *Here: STEP Bible, at stepbible.org, which offers its reader as a download.*
3. The other sources, and which of them have a reader: ______
   *Here: STEP's brief lexicon, Strong's, Brown-Driver-Briggs in two editions, the Lexical Index, UBS, unfoldingWord, MACULA, the Berean, Davidson and the Masoretic card. Which have a reader is being asked.*
4. Which sources define the items, and what each one calls its entries: ______
   *Here: most by Strong's number or STEP's extended form of it; BDB, UBS and the Lexical Index by their own numbers.*
5. Where the local agent puts files, and how it says it is done: ______
   *Here: the project's store, with a relay number.*
