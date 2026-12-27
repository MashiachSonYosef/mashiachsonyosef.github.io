# For the cloud agent: the chains

You make the meta chain and the subchains: theirs, ours, and the audio's. You wait for the local agent's files; you do not download.

    python3 chain.py make  source-screen.tsv  --source "Name" --way screen  -o theirs.json
    python3 chain.py make  ours.tsv           --source "Us"   --way page    -o ours.json
    python3 chain.py match theirs.json ours.json              add --reverse if their line is laid the other way round

`match` says, for each address: the same; the same links in another order; other links; missing in ours; missing in theirs. It ends with code 0 only when everything is the same, so it can stand as a check that stops a release.

    python3 chain.py fill first.tsv second.tsv -o whole.tsv   gaps in the first, whole for whole from the second, by position; run it again for a third; whole.tsv.credits says whose each address is

**Versions** are forks. Give each its date, name the one it came from, and match the two: what is not the same is what changed.

    python3 chain.py make  v2024.tsv  --source "Name" --way screen --version 2024  -o v2024.json
    python3 chain.py make  v2026.tsv  --source "Name" --way screen --version 2026 --from v2024.json  -o v2026.json
    python3 chain.py match v2024.json v2026.json
    python3 chain.py live  v2026.json --on 2026-12-27        after the owner says go; going back is the same command with the older file
    python3 chain.py check                                   every version ever live is still there, unaltered, with its parents

`make` will not write over a chain that says something else. Run `check` before every release and keep `LIVE` and every chain in the repository.

**Definitions** are matched twice, with the same tool: the pointers (does the item lead to the entry the source puts there), then the entries (does the card say the whole entry). A right entry under the wrong item passes the second and fails the first, so do both.

**Mapping** is matched the same way: a row for each piece, and as its text the exact characters of the item that it covers. Joined in order, the pieces of an address must give the item back whole.

1. Read our own page for `ours.tsv`: what a visitor sees, in the order they see it, and not the file behind it.
2. Match the foundation source first, all of it. A few pages that match are a sample, not a proof. Say how much was compared.
3. Bring the owner the differences by kind, with a count and one example of each, before changing anything.
4. Change only those links.
5. If there is audio, make a chain of the words it was recorded from and match it with ours. What differs is what to record again. Do not record before the order and the words are settled.
