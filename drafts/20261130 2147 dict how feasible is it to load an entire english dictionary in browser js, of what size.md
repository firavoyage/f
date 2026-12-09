# how feasible is it to load an entire english dictionary in browser js, of what size

Quite feasible for a **word list**; less attractive for a full dictionary with definitions.

| What you load | Rough size on disk | Typical browser memory after parsing |
|---|---:|---:|
| 50,000–100,000 headwords | ~0.5–2 MB compressed | ~5–20 MB |
| 200,000–500,000 headwords | ~1–5 MB compressed | ~15–60 MB |
| 100,000 entries with definitions | ~3–20+ MB compressed | Often tens to hundreds of MB |

These are rough ranges: the dataset, compression, and whether you store strings in arrays or as objects make a big difference. A JavaScript object per entry usually uses substantially more memory than the text itself.

For a word game, spell-checker, or autocomplete, loading a whole headword list at startup is generally fine—especially if it’s compressed and loaded in a Web Worker. For definitions, consider loading entries on demand or storing them in IndexedDB. If you do load everything, avoid converting it into a large collection of per-entry objects; a compact format or index can save a lot of memory.

# what if you try to make mac dictionary app browser only after initial download into idb

Yes—an offline, browser-only dictionary is quite feasible. After the initial download, the app can work without a server by keeping its data in IndexedDB and its interface files in a service worker cache.

The size depends on what “dictionary” means:

- **Word list with brief definitions:** roughly **20–200 MB** after compression.
- **A substantial general dictionary** with pronunciations, examples, and multiple senses: roughly **100 MB to 1 GB**.
- **A large Wiktionary-style collection:** potentially **several GB**, depending on how much content and history you include.

Those are broad estimates; the source and data format make a big difference. The download may be smaller than the space used after it is unpacked and indexed.

A practical design would:

1. Download data in **chunks**, so interrupted downloads can resume.
2. Store entries and a compact search index in **IndexedDB**—not as one giant JavaScript object.
3. Cache the app shell with a **service worker**, so the interface itself works offline.
4. Ask the browser for persistent storage where supported, and show the user the download size and status.

For fast lookup, use a compact sorted index or a trie/FST-like structure rather than relying on a full-text IndexedDB scan. IndexedDB is suitable for storing entries, but its indexes aren’t a replacement for a purpose-built search index.

The main caveats are storage reliability and content rights. Browser storage can be cleared by the user or, in some circumstances, evicted; it’s tied to that browser profile and origin, not automatically backed up. And commercial dictionary content generally can’t be repackaged without a license. For a modest offline dictionary, though, this is a realistic PWA project.

# how fast can you go on fuzzysort

For **fuzzy matching headwords**, Fuzzysort should be quite workable. It scans the candidate list, so the rough cost grows with the number and length of words.

Very approximate on a modern desktop:

- **50,000 words:** usually a few to a few tens of milliseconds
- **100,000 words:** often tens of milliseconds
- **500,000 words:** could be tens to a few hundred milliseconds

Mobile devices can be slower, and matching long definitions instead of short headwords can increase the cost substantially. Treat those as ballparks, not guarantees—benchmark with your actual dataset and target devices.

For a dictionary app, prepare/cache the headwords once, fuzzy-search only those, and fetch definitions for the best matches. If the list is large, run searches in a **Web Worker** so typing stays responsive; debounce input and cap the result count. Don’t read every entry from IndexedDB on every keystroke—keep a compact search list/index in memory, or narrow candidates first with prefixes or n-grams.