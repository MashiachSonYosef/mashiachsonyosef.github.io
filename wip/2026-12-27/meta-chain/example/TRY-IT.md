    python3 ../chain.py make theirs-screen.tsv --source Example --way screen -o theirs.json
    python3 ../chain.py make ours.tsv --source Us --way page -o ours.json
    python3 ../chain.py match theirs.json ours.json
    python3 ../chain.py fill theirs-screen.tsv theirs-data.tsv -o whole.tsv

`match` names item-1, whose pieces stand in another order. `fill` takes item-3 whole, and `whole.tsv.credits` says whose it is.
