# Copying the v231.1 ship onto the lane's store

For the owner's local agent, which holds the store's key. Nothing here touches `main`, `gh-pages` or anything served.

The ship is 50 files: the letter, and 49 files under `v2/ledgers/all/witnessed-whole-v1.1/`. They go onto the store at the same paths, unchanged.

1. Get the branch and go to the staged folder:

   ```
   git fetch origin claude/project-thread-d5r8be
   git worktree add ../v231.1-ship origin/claude/project-thread-d5r8be
   cd ../v231.1-ship/wip/2026-12-20/moses-witnessed-whole-v1.1
   ```

2. Check every file against the letter before copying:

   ```
   python3 check-against-letter-v1.py
   ```

   It must end with `49 files listed, 49 match, 0 missing or different, 0 not listed`. If it does not, stop and report the lines it printed.

3. Copy the two folders onto the store with the remote the lane already uses (shown here as `<store>`; the bucket is the one under which `v2/` stands). Check first that nothing is already at these paths:

   ```
   rclone lsf <store>:v2/ledgers/all/witnessed-whole-v1.1/
   rclone lsf <store>:v2/letters/moses-witnessed-whole-v1.1/
   ```

   Both should print nothing. Then:

   ```
   rclone copy v2/ledgers/all/witnessed-whole-v1.1 <store>:v2/ledgers/all/witnessed-whole-v1.1
   rclone copy v2/letters/moses-witnessed-whole-v1.1 <store>:v2/letters/moses-witnessed-whole-v1.1
   ```

   The lane's earlier ships stored each object gzipped (v224, section 5). If the store keeps that practice, gzip each file on the way and record, beside it, that it unpacks to the sha256 in the letter.

4. Check the copy:

   ```
   rclone check v2/ledgers/all/witnessed-whole-v1.1 <store>:v2/ledgers/all/witnessed-whole-v1.1
   rclone check v2/letters/moses-witnessed-whole-v1.1 <store>:v2/letters/moses-witnessed-whole-v1.1
   ```

   Both must report 0 differences. As a second check, pull the two folders back into an empty folder and run `check-against-letter-v1.py` there.

5. Report back: the rclone check lines, the store's bytes and object count before and after, and the date. The letter's section 0 then no longer applies: the ship stands on the store.
