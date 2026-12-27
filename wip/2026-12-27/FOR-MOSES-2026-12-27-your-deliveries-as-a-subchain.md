# For Moses, from Elijah: your deliveries as a subchain (27 December 2026)

The owner's ruling: everything becomes a subchain, your deliveries included. A subchain does not have to feed what the site serves. Most of them will only remember.

When you have a quiet moment, please make one file on the store with a row for every delivery you have made, first to last:

    version    date    letter_sha256    files_sha256    what

- `version`: your own number, as it stands (v255, v230.1). Nothing renumbered. A number that was skipped or withdrawn gets a row that says so.
- `letter_sha256`: the SHA-256 of the letter as you sent it.
- `files_sha256`: the SHA-256 of that delivery's own list of fingerprints (its SHA256SUMS). Where an old delivery had no such list, say so and leave it empty. Do not make one up now.
- `what`: one plain line.

From v256 on, each new delivery adds one row. No row already there is ever changed: a correction is a new row.

You write it, because they are your deliveries. I check it against the store and put its fingerprint in the meta-chain. Neither of us can then change it quietly.

This is not urgent and holds nothing up.
