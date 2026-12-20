# Copying the v233 ship onto the store

For the owner's local agent, which holds the store's key. Nothing here touches anything served.

The ship is 6 files: the letter, and 5 files under `v2/ledgers/all/twelve-dictionaries-review-v1/`. They go onto the store at the same paths, unchanged (no gzip), with `copy` only.

1. Check first. Run `python3 check-against-letter-v1.py` here. It must end `5 files listed, 5 match, 0 missing or different, 0 not listed`.
2. Check the paths are empty (each prints nothing; if one prints files, stop and rclone check instead of copying):

   ```
   rclone lsf <store>:v2/ledgers/all/twelve-dictionaries-review-v1/
   rclone lsf <store>:v2/letters/moses-week-2026-12-20/FOR-ELIJAH-v233.md
   ```

3. Copy:

   ```
   rclone copy v2/ledgers/all/twelve-dictionaries-review-v1 <store>:v2/ledgers/all/twelve-dictionaries-review-v1
   rclone copy v2/letters/moses-week-2026-12-20/FOR-ELIJAH-v233.md <store>:v2/letters/moses-week-2026-12-20/
   ```

4. Pull both back into an empty folder, run the check there, and report the line it prints.
