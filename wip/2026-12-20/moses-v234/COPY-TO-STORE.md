# Copying the v234 ship onto the store

For the owner's local agent, which holds the store's key. Nothing here touches anything served. Copy only, unchanged (no gzip).

The ship is the letter, FILES-sha256.txt, and the 43 data files FILES-sha256.txt lists, taken from `<the Tabernacle>/corpus-lane-builds/moses-masoretic-marks-v1/build-v1.2/` at the same relative names (they are not copied into this staged folder, to spare the disk).

1. Check the paths are empty (each prints nothing; if not, stop and rclone check instead):

   ```
   rclone lsf <store>:v2/ledgers/all/masoretic-marks-v1.2/
   rclone lsf <store>:v2/letters/moses-week-2026-12-20/FOR-ELIJAH-v234.md
   ```

2. In the build folder, check the files: `sha256sum -c` on FILES-sha256.txt must print 43 lines ending `OK`.
3. Copy:

   ```
   rclone copy v2/ledgers/all/masoretic-marks-v1.2 <store>:v2/ledgers/all/masoretic-marks-v1.2
   awk '{print $2}' v2/ledgers/all/masoretic-marks-v1.2/FILES-sha256.txt > marks-files.txt
   rclone copy "<the Tabernacle>/corpus-lane-builds/moses-masoretic-marks-v1/build-v1.2" <store>:v2/ledgers/all/masoretic-marks-v1.2 --files-from-raw marks-files.txt --no-traverse
   rclone copy v2/letters/moses-week-2026-12-20/FOR-ELIJAH-v234.md <store>:v2/letters/moses-week-2026-12-20/
   ```

4. Pull the folder back into an empty folder, run `sha256sum -c FILES-sha256.txt` there (43 OK), and report it.
