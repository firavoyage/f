# why does js measure time in ms while py does in seconds

There's no deep technical reason. It comes down to history and what each language inherited.

**JavaScript:** Brendan Eich wrote the first version in about ten days in 1995, and its `Date` API was modeled on Java's, which used milliseconds (`System.currentTimeMillis()`). Milliseconds were also a natural fit for web work: they're fine-grained enough for UI timing and animations, and whole-number values are easy to work with. So `Date.now()`, `setTimeout`, and `setInterval` all use ms. `performance.now()` returns fractional ms for finer precision.

**Python:** Python's `time` module follows the C/POSIX convention, where `time()` returns seconds since the Unix epoch as a float (C's `time_t` is in seconds). `time.sleep()` and `time.time()` both use seconds, and Python kept that convention. Python's `datetime` and `timedelta` classes are built around days, seconds, and microseconds.

Both are just conventions. Many APIs use other units too: Unix tools often use seconds, Go's `time.Duration` uses nanoseconds, and Python 3.7+ added `time.time_ns()` for integer nanoseconds.