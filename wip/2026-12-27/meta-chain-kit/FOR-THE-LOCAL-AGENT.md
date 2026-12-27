# For the local agent: downloads

You get the sources. The cloud agent makes the chains and matches them. You do not tidy, and you do not match.

**First, the foundation source.** If its owner offers a download, an export or an API, use that. Do not go page by page through a site that refuses automated requests, and do not work around a block. If there is no permitted way to get it, say so and stop.

For each source, two files where both exist: its data, and what its own reader shows. One row for each piece, in the order the reader gives it, separated by tabs, with no header row:

    address    n    text

- `address`: the item's address on the spine, the same in every file.
- `n`: 1, 2, 3 within the address.
- `text`: byte for byte. Keep brackets, signs, spaces and capitals. Do not trim, correct or normalize.
- UTF-8, one row a line, line ends as a single newline. If a piece itself holds a tab or a line break, stop and ask the cloud agent.
- Nothing shown at an address: no row for it. Never fill it in.

**Definitions are two files,** each both ways where the source has a reader:

- `pointers`: `address`, `n`, and the entry's own number or name in place of the text, in the order the source gives them.
- `entries`: the entry's number or name in place of the address, then `n` and the text, one paragraph a row, the whole entry. Include the legend, the abbreviations and the license as entries of their own.

**A newer version** of something already delivered is a new delivery with its own date and number. Never replace the earlier files.

With each source: its name, version, where it came from, the date, the license in its own words, and the sha256 of every file as you received it.

Then a list, with no downloads: which of the other sources have a reader of their own, whether it is real text, how it can be had, and under what license.

No PDFs. No scans. Nothing whose license does not let us use it.
