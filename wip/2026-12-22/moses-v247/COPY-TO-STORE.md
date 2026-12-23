# Copying the v247 ship onto the store

For the agent that holds the store's key, on the owner's go. Nothing here touches anything served. Copy only, unchanged, never over anything already there.

The ship is 20 files: the letter, and 19 files under `v2/ledgers/all/legends-v1/bdb-abbreviations/`. The folders above them may already hold other ships' files. Leave those alone.

1. Run `python3 check-against-letter-v1.py` here. It must end `19 files listed, 19 match, 0 missing or different, 0 not listed`. If not, stop and report what it printed.
2. Check the two paths are empty (each prints nothing; if one prints a file, stop and rclone check instead of copying):

   ```
   rclone lsf <store>:v2/ledgers/all/legends-v1/bdb-abbreviations/
   rclone lsf <store>:v2/letters/moses-legends-v1/ --include FOR-ELIJAH-v247.md
   ```

3. Copy:

   ```
   rclone copy --immutable v2/ledgers/all/legends-v1/bdb-abbreviations <store>:v2/ledgers/all/legends-v1/bdb-abbreviations
   rclone copy --immutable v2/letters/moses-legends-v1 <store>:v2/letters/moses-legends-v1
   ```

4. Pull both folders back into an empty folder, run the check there, and report the line it prints with the store's object count and bytes before and after.
