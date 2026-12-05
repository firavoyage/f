notes

ux: you may have both quit and exit commands, or index both on fuzzy search metadata. (pi)

---

ux: explicit folder trust over default resolution

```
 ~/Projects/rakazo % p
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

 Trust project folder?
 /home/fira/Projects/rakazo

 This allows pi to load .pi settings and resources, install missing project packages, and execute project extensions.

 → Trust
   Trust parent folder (/home/fira/Projects)
   Trust (this session only)
   Do not trust
   Do not trust (this session only)

 ↑↓ navigate  enter select  escape/ctrl+c cancel

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
```

even for a minimal coding agent wo approval.

yeah, occasionally you work w external projects w guidelines you might not like, even though sec is irrelevant.

idk how it works though. seems it never prompted me for project humility. or maybe it didnt detect agent md at all, lol.

```

 ▀▀█  v1.6.0
 █▀ █ escape interrupt · ctrl+c/ctrl+d clear/exit · / commands · ! bash · ctrl+o more
 Press ctrl+o to show full startup help and loaded resources.

 Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.


[Context]
  AGENTS.md

[Extensions]
  pi-bar:status-footer.ts, pi-better-edit:dist, pi-usage-widget, pi-web-access:dist

 This project is not trusted. Project .pi resources and packages are ignored. Use /trust to save a trust decision, then restart pi.
```

maybe you could auto reload for in app commands like this (wo file watcher).

<!-- upd: quite weird, it reads agents md anyway even if i do not trust the folder... -->

---

ui: render md

pi tui can actually work very well.

headings wo `#`, colored in orange.

text styles rendered as intended.

ul ol markers and code in purple.

and codeblocks just render literally w backticks in surface-low.

---

ixd: auto copy on select

the most common next step. could be simplified, whether or not by default.

---

ui: thinking level as color

low thinking makes it much faster it seems.

and, pi applies purple "working..." for high and blue for low.

---

ux: no sec by default

```

 fetch https://rakazo.com/self-hosted-ai-agent/
  Blocked internal address for rakazo.com: 198.18.0.46. This address is in 198.18.0.0/15, commonly used by TUN/fake-IP proxies. If
  that matches your setup, configure ssrf.allowRanges with ["198.18.0.0/15"] in web-search.json.
  urls: 0/1 succeeded
  response id: mx97f3tb82pa2d
  ... (4 more lines, 7 total, ctrl+o to expand)

```

proxies are common.

---

ux: you may not have to stream replies, which would actually make it more human (rakazo)

---

