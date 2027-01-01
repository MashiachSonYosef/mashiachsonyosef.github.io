# 1 January 2027: a new container; what was lost, what stands

- The container was replaced about 31 Dec 06:11 UTC. Lost: the whole old scratchpad (S), so the voice workshop (voice/: her and his lossless masters au, ah, be/au, the
  clip store mc, the model, every script). Standing: the site (main), all six recordings as published (audio, audiohebrew, audiomix, -verse, -book, audioberean), Moses's store.
- The scripts can be read again out of this session's transcript (be/read_be.py, be/again.py, be/isbe.py, step/again.py, hold.py were printed or written there).
- New scratch: /tmp/claude-0/s/459129401240/scratchpad. site/ = worktree of main; store/ = step-reader, tahot, berean from R2 (pull.py); tahot/ unzipped; push.sh = checks, gate, main, gh-pages.
- OWNER, 31 Dec: II Samuel 16:16 «Long live the king» said like alive; II Samuel 18:9 «midair» run together, wants mid-air; I Kings 1:3 «beautiful» drawn out; the home mixer
  did not go on to the next book with the screen locked.
- Player: cause found and fixed (c4a360f4d9): on cell data a waiting sound loads only its length, the player waited and hushed itself. L22 fails on the old, passes on the new.
  push.sh running; if it did not finish, run it again.
- Words with two sayings: words.py lists them from audioberean's json. Wrong so far in the Berean by the speller: live as alive (about 31 of 32 flagged; Leviticus 16:20 and Exodus
  21:35 are right), tear (down, away, off) said like a teardrop, bows down like a bow, present (verb), read (past), use, separate, wind (Isaiah 26:18), close (Jeremiah 13:21). Half the
  lines did not line up in that count, so there are more. Same voice in STEP and the mixes.
- PLAN, waiting on the owner's word to set the workshop up again: re-say only those lines and set them into the published files without re-encoding the rest (cut at the pauses).
- 1 Jan: player fix LIVE (main c4a360f4d9, gh-pages 656d53afd0). Voice workshop kept in wip/voice-workshop. voice/run.sh reading and laying (log voice/run.log, ends ALL DONE), then scratch/site.sh (settle, up.sh, commit, push.sh).
- OWNER, 1 Jan: «push it all live when shes done» = go for the whole ship; then.sh does it.
- 1 Jan 03:30 UTC: ALL LIVE. main 8033642544, gh-pages eccee1c53b, meta-chain version 10, 18 checks passed, gate MATCHED, live check passed. 397 Berean lines, 299 STEP phrases, 271 word pieces said again and set in place; 166 books held, 0 off.
  Recordings live: audioberean d7b3a2f, audiohebrew 91fdcbe, audio b58bfe8, audiomix-verse 2109419, audiomix-book f417583, audiomix 9047114.
  Waiting on: the owner trying the next book with the phone locked. Their video agent should fetch sound and times again together (times moved).
  Left alone: "increase" as a verb stressed like the noun in about 23 Berean places.
- 1 Jan, later: OWNER agreed to the Hebrew and Berean mix («agree thats a no brainer don't forget to apply all the perfections to speech you worked on, i'll be reviewing again on monday when i'm back in the office»): to be live by Monday 4 January.
  voice/bemix.py joins all 39 books from audiohebrew and audioberean packet for packet (110.6 h, about 1.1 GB, both at their published quality), so every corrected line is in it. voice/mixbe/<book>/ holds book.ogg, chapters, .one (its index entry).
  heldbemix.py listens back to every line (log heldbemix.log). Joined verses: I Chronicles 12:5, I Kings 22:44, I Samuel 21:1 with 21:2, Psalms 51:2 52:2 54:2 60:2; Joshua 21:36-37 she reads alone.
  NEXT: a new repository audiomix-berean (about 800 MB), the rest in audioberean/mix/ by the index's «at» (GitHub's 1 GB a site); then the way «bever» in listen-v1.js, zone.html, audio-chain, meta-chain, the home page; checks; ship.
  Player: with the Berean chosen, Hebrew and English both on = this mix, verse by verse; no new button.
- OWNER asked what expands the site next, MACULA with the STEP cards? Found: MACULA's English is on the cards already; not used: its Greek from the Septuagint (375k parts), who «he», «her» and the verbs point to (42.8k + 51.8k places), who does what (69k). Proposed as next after the mix.
- 1 Jan 07:30 UTC: the mix held: 39 books, 68,458 lines, each the same sound as in its reading. Way «hb» (/audiomix-berean/; 20 books there, 19 in /audioberean/mix/, which is UP: audioberean 0ed5aa8). Players done (edit-hb.py, edit-ac.py), checks L23 and H24 added (edit-ck.py, edit-ck2.py), all pass.
  RUNNING: scratch/mixship.sh (settle, meta-chain 11, round, commit; pushes nothing). WAITING ON THE OWNER: the repository audiomix-berean, public. Then: add_repo push; upmix.sh new; owner presses Save on its Pages page (main); then push.sh. The site must not go live before that page answers.
- 1 Jan: mix BUILT: scratch/site commit c635999771 on live 8033642544 (round done; no line of any book changed). ready.sh RUNNING (18 checks, gate; writes ready.ok, publishes nothing). When the owner has made audiomix-berean and its Pages answers: upmix.sh new, then live.sh (pushes only the commit that passed).
- OWNER, to keep in mind, nothing to do now: a Hebrew book that exists only as a PDF scan could be read and put into English one day; look for a typed text first. They are on their own animation project.
- 1 Jan: ready.sh ended (see scratch/ready.ok): c635999771 passed the 18 checks and the gate. Only the repository audiomix-berean is missing; then upmix.sh new, Pages, live.sh. Note for Moses about the three installs written (FOR-MOSES-2027-01-01-python-is-on-the-computer.md).
