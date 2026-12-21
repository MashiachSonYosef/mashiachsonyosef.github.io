# Copying the v230.3 ship onto the store

For the agent that holds the store's key, on the owner's go. Nothing here touches anything served. Copy only, unchanged (no gzip), never over anything already there.

The ship is 32 files: the letter, and 31 files under `v2/ledgers/all/whole-units-v1.3/`.

1. Run `python3 check-against-letter-v1.py` here. It must end `31 files listed, 31 match, 0 missing or different, 0 not listed`. If not, stop and report what it printed.
2. Check the paths are empty (each prints nothing; if one prints files, stop and rclone check instead of copying):

   ```
   rclone lsf <store>:v2/ledgers/all/whole-units-v1.3/
   rclone lsf <store>:v2/letters/moses-whole-units-v1.3/
   ```

3. Copy:

   ```
   rclone copy --immutable v2/ledgers/all/whole-units-v1.3 <store>:v2/ledgers/all/whole-units-v1.3
   rclone copy --immutable v2/letters/moses-whole-units-v1.3 <store>:v2/letters/moses-whole-units-v1.3
   ```

4. Pull both folders back into an empty folder, run the check there, and report the line it prints with the store's object count and bytes before and after.
