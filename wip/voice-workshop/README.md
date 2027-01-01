# The voice workshop

Everything needed to set her reading right again on a new machine. The sound itself stands in the six audio repositories; nothing lossless is kept.

1. `python3 -m venv ve; ve/bin/pip install kokoro-onnx soundfile numpy cmudict`; `m/`: `kokoro-v1.0.onnx`, `voices-v1.0.bin` from the kokoro-onnx release `model-files-v1.0`
   (sha256 7d5df8ec…, bca610b8…). Her voice: af_heart .8 + af_bella .2. His: am_michael.
2. `replay.py` rebuilds the texts from the published json, and the names lists (`be/names-said.json`, 1,562; `step/list.json`, 1,883) are here as they stand.
3. Words with two sayings: `two.py` and `show.py` list them, `rules.py` holds which is right at each place, `fixes.py` makes the list of lines.
4. `say.py <i> <n>` reads the lines; `word.py` finds the same places in the word mix; `lay.py <berean|step|verse|book|word>` sets them into the published files at the packet, so that
   every other packet is the published one; `splice.py` is how.
5. Then on the site: audio-chain, step-verse, meta-chain-version, zone-store, the round, the checks, the gate (`push.sh`).

The owner's ear: «boy» (29 December 2026), «live», «midair», «beautiful» (31 December 2026).
