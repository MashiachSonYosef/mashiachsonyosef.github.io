# Ship 35: state, 11 December 2026

- The owner asked «can we add caching back in?» on 10 December, and answered «conveniences only» on 11 December.
- Shipped with ship 34: main bbb67dcada, gh-pages 921e143f6b.
- The pushes had been refused since the container restart: the session's GitHub account had changed to one without write access to the repo. The owner fixed this on 11 December.
- Five kept things are read at rest again: fh.at.<book>, fh.mode, fh.nums, fh.dict.back, fh.sources.shelve. Every other kept choice is still read under ?rail=all alone.
- The rule is guarded by check-conveniences-at-rest-v1. It passes on this tree; on ship 33, K2 failed.
