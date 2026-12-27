Run these in this folder.

The page shows the pieces of item-1 turned round, and it matches:

    python3 ../chain.py make theirs-screen.tsv --source Example --way screen -o theirs.json
    python3 ../chain.py make ours.tsv --source Us --way page -o ours.json
    python3 ../chain.py match theirs.json ours.json --reverse

One word changed on the page, and it does not:

    python3 ../chain.py make ours-wrong.tsv --source Us --way page -o wrong.json
    python3 ../chain.py match theirs.json wrong.json --reverse
