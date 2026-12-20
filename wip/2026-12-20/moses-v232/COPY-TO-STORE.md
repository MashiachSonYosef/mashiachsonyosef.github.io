# Copying the v232 ship onto the store

For the owner's local agent, which holds the store's key. Nothing here touches anything served.

The ship is 126 files: the letter; 6 files under `v2/ledgers/all/bdb-picks-whole-v1/`; and under `v2/ledgers/all/lattice-v12/`, FILES-sha256.txt, the shipment receipt of 12 September, and the 117 lattice v12 files. The lattice files are not copied into this staged folder, to spare the disk: they come from `<the Tabernacle>/corpus-lane-builds/moses-lattice-ledger-v1/candidate/`, byte for byte, at the names FILES-sha256.txt lists.

1. Check the store paths are empty. Each should print nothing:

   ```
   rclone lsf <store>:v2/ledgers/all/bdb-picks-whole-v1/
   rclone lsf <store>:v2/ledgers/all/lattice-v12/
   rclone lsf <store>:v2/letters/moses-week-2026-12-20/
   ```

   If one prints files, stop. rclone check them against this folder instead of copying.

2. Copy, unchanged (no gzip), with `copy` only:

   ```
   rclone copy v2/ledgers/all/bdb-picks-whole-v1 <store>:v2/ledgers/all/bdb-picks-whole-v1
   rclone copy v2/ledgers/all/lattice-v12 <store>:v2/ledgers/all/lattice-v12
   awk '{print $2}' v2/ledgers/all/lattice-v12/FILES-sha256.txt > lattice-files.txt
   rclone copy "<the Tabernacle>/corpus-lane-builds/moses-lattice-ledger-v1/candidate" <store>:v2/ledgers/all/lattice-v12 --files-from-raw lattice-files.txt --no-traverse
   rclone copy v2/letters/moses-week-2026-12-20 <store>:v2/letters/moses-week-2026-12-20
   ```

3. Check: pull the three folders back into an empty folder and run `python3 check-against-letter-v1.py` there. It must end `125 files listed, 125 match, 0 missing or different, 0 not listed` (the letter is the list, so it is not counted among them). Report the line it prints.
