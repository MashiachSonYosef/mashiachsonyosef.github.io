From this folder:

    python3 ../chain.py make theirs-screen.tsv --source Example --way screen -o t.json
    python3 ../chain.py make ours.tsv --source Us --way page -o o.json
    python3 ../chain.py match t.json o.json
    python3 ../chain.py fill theirs-screen.tsv theirs-data.tsv -o whole.tsv

`match` names item-1: the same links in another order. `fill` takes item-3 whole from the data.

Definitions, matched twice:

    python3 ../chain.py make pointers-theirs.tsv --source Example --way data -o pt.json
    python3 ../chain.py make pointers-ours.tsv --source Us --way page -o po.json
    python3 ../chain.py match pt.json po.json
    python3 ../chain.py make entries-theirs.tsv --source Example --way data -o et.json
    python3 ../chain.py make entries-ours.tsv --source Us --way page -o eo.json
    python3 ../chain.py match et.json eo.json

The first names item-2, which leads to the wrong entry. The second names E12, which our card cut short.

Versions, one live and all kept:

    python3 ../chain.py make v2024.tsv --source Example --way screen --version 2024 -o v2024.json
    python3 ../chain.py make v2026.tsv --source Example --way screen --version 2026 --from v2024.json -o v2026.json
    python3 ../chain.py match v2024.json v2026.json
    python3 ../chain.py live v2024.json --on 2024-01-01
    python3 ../chain.py live v2026.json --on 2026-01-01
    python3 ../chain.py check
    python3 ../chain.py live v2024.json --on 2026-01-02

`match` names b, which changed, and c, which is new. The last line goes back to 2024: a pointer moved, and nothing was lost.
