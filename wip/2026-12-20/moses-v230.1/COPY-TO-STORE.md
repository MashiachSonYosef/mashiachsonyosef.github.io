# Copying the v230.1 ship onto the store

For the agent that holds the store's key, on the owner's go. Nothing here touches anything served. Copy only, unchanged (no gzip), never over anything already there.

The ship is 270 files: the letter, and 269 files under `v2/ledgers/all/whole-units-v1.1/`. They go onto the store at the same paths.

1. Check every file against the letter before copying. Run `python3 check-against-letter-v1.py` here. It must end `269 files listed, 269 match, 0 missing or different, 0 not listed`. If it does not, stop and report the lines it printed.
2. Check the paths are empty. Each must print nothing; if one prints files, stop and rclone check instead of copying:

   ```
   rclone lsf <store>:v2/ledgers/all/whole-units-v1.1/
   rclone lsf <store>:v2/letters/moses-whole-units-v1.1/
   ```

3. Copy:

   ```
   rclone copy --immutable v2/ledgers/all/whole-units-v1.1 <store>:v2/ledgers/all/whole-units-v1.1
   rclone copy --immutable v2/letters/moses-whole-units-v1.1 <store>:v2/letters/moses-whole-units-v1.1
   ```

4. Pull both folders back into an empty folder, run the check there, and report the line it prints, with the store's object count and bytes before and after.
