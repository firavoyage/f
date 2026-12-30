# USST 教务 (zfsoft) 选课 — research notes

Investigation of the "当前时间为禁选时段！" ("current time is a forbidden-selection
period") rejection on the USST 教务系统 (正方/zfsoft) course-selection page, and the
browser automation built to observe the time window and enroll.

Date: 2026-12-21 (local, UTC+8)
Target site: `https://jwgl.usst.edu.cn/jwglxt/xsxk/zzxkyzb_cxZzxkYzbIndex.html?gnmkdm=N253512&layout=default`
Title: 上海理工大学
User: student, own account (`xh_id=2633411721`)

---

## Abstract

The USST 教务系统 (zfsoft / 正方教务) refuses course-selection writes with the opaque
message **"当前时间为禁选时段！"** even while the page itself reports the round as open
(`isinxksj=1`, round window `2026-12-21 12:30 → 2026-12-22 11:00`). This document records a
black-box investigation of that rejection using a Patchright-driven Chromium session with
CDP network capture. Findings: the gate is a **second, server-side time control** that is
neither the round window nor any client-visible field; the write endpoint
(`zzxkyzbjk_xkBcZyZzxkYzb.html`) requires **no CSRF token** and its only per-class secret is
a **reusable opaque `jxb_ids` token**; the forbidden window is **not exposed by any
endpoint**, so it can only be learned empirically. We built `enroll.mjs`, a poller that
re-issues the real selection call every 15s. **It succeeded:** after 1,368 consecutive
`flag=0` (禁选时段) ticks spanning ~5h52m, the gate opened at **2026-12-22 06:01:05 local
(2026-12-21 22:01:05 UTC)** and the target class was enrolled on the next poll.

---

## Background

- **Domain:** Chinese university course registration. USST (上海理工大学) runs the widely
deployed **zfsoft (正方) 教务** web suite — legacy jQuery/jqGrid/bootbox, i18n bundles, and
form-encoded AJAX actions under `/jwglxt/`.
- **Situation:** A student is in the **第1轮 (round 1)** selection period. The page displays
`选课时间：2026-12-21 12:30:00 - 2026-12-22 11:00:00` and a hidden `isinxksj=1`, i.e. the
round is nominally open. Clicking **选课** on a target course nonetheless fails.
- **Symptom:** A bootbox alert — title `警告提示`, body `当前时间为禁选时段！` — after the
selection POST returns `{"flag":"0","msg":"当前时间为禁选时段！"}`.
- **Why it is hard to reason about:** the round window and the per-course-type
**选课控制** (`xkkz_id`) are separate concepts; the client performs no time check; and the
server returns neither the allowed start/end nor a distinct error code for "out of window".
- **Goal:** determine the request mechanics, decide whether the rejection is global or
per-control, and (since the window is opaque) observe it empirically and enroll
automatically when it opens.

---

## UX user story

> **As a** student in a timed course-selection round,
> **I want to** know exactly *when* my selections will be accepted and have my target
> course enrolled the instant the window opens,
> **so that** I don't have to sit and click through an opaque "forbidden period" error,
> and I don't lose a seat to other students while guessing.

Acceptance criteria / observed UX gaps:

1. **Feedback is opaque.** The page says only `当前时间为禁选时段！`; it never shows the
   forbidden window's start/end, nor whether the block is global or per course type.
   *(Gap → we surface the boundary empirically and log every transition.)*
2. **Contradictory signals.** The page shows the round as open (`isinxksj=1`) and prints the
   round window, yet writes are refused. The user cannot tell which of the two rules
   applies. *(Gap → documented as a second, hidden gate.)*
3. **Time pressure / fairness.** Seats are limited (target class 83/85) and first-come,
   so a human must poll manually. *(Gap → `enroll.mjs` polls the real call and enrolls on
   the first success.)*
4. **Recoverability.** After a failure the button re-enables and nothing is lost; after
   success the server returns `flag=6` ("already selected"). *(Confirmed behaviour.)*
5. **Effortless targeting.** The user should pick a course once and walk away, with clear
   status (`locked` / `enrolled`) in a plain log. *(Met by `/tmp/enroll.log`.)*

---


## 1. Environment

- Globally installed **patchright** (stealth Playwright fork) via bun:
  `/home/fira/.bun/install/global/node_modules/patchright` — `patchright@1.66.1`
- Browser profile (Chrome user-data dir): `/home/fira/.browser/data/profile/default`
- Browsers: `~/.cache/ms-playwright/chromium-1260` (Chrome-for-Testing 161.0.8219.4)
- Launch: `launchPersistentContext(userDataDir, { headless:false, channel:'chromium',
  args:['--remote-debugging-port=9222'] })`
- CDP endpoint: `http://127.0.0.1:9222` (attachable; the earlier default
  `--remote-debugging-pipe` session was NOT attachable externally)

> Note: Playwright/Patchright launch Chromium with `--remote-debugging-pipe` by default.
> That is bound to the spawning Node process's fds — no TCP listener, so no external
> CDP client can attach. Adding `--remote-debugging-port=9222` makes it attachable.

---

## 2. The page / system

Legacy **zfsoft (正方教务)** jQuery UI stack. 52 script resources, i18n bundles
(`N253512_zh_CN.js`, `jwglxt-common_zh_CN.js`), jqGrid tables, bootbox modals.

Course-selection round shown on page:
- Round: `第1轮` (`xklc=1`)
- Round window: `xkkssj=2026-12-21 12:30:00` → `xkjssj=2026-12-22 11:00:00`
- `isinxksj=1` ("in selection time"), `isInylsj=0`, `xksjxskz=0`
- Server time at page render: `currentsj=2026-12-21 23:51:33`

So the page claims the round is open, yet a selection POST at 23:56 local is refused.
=> there is a **second, finer-grained, server-side gate** ("禁选时段") that is not the
round window.

Relevant hidden fields (all read from the DOM):
```
xkkz_id   = 62571B7F5174E326E0630100007F894E   (选课控制 id, per course type)
xkkz_xh   = <long hex>                          (HMAC/signature; NOT used by the select POST)
xklc=1  xkxnm=2026  xkxqm=12  njdm_id=2026
zyh_id    = 58259E35E1E13571E0630100007FDC10
xh_id     = 2633411721
kklxdm    = 01   (current tab: 学科基础课程)
```
Per-course-type `xkkz_id` values observed:
```
01 (学科基础)  -> 62571B7F5174E326E0630100007F894E
05 (体育)      -> 625658168199E1AFE0630100007F45FC
10 (通识)      -> 625744FC4012E355E0630100007F7B02
```

---

## 3. The failing request ("could not join")

Clicking **选课** on 高等数学A(2) (`kch_id=22000220`) fires:

```
POST /jwglxt/xsxk/zzxkyzbjk_xkBcZyZzxkYzb.html?gnmkdm=N253512
Content-Type: application/x-www-form-urlencoded
X-Requested-With: XMLHttpRequest

jxb_ids=30b90734d34f5f09d9f2e8583ebf10162f1c56ee2101ef56c74084ebb8aeedbd8b4e9991c56fd232f4d617e6422167e83610ef698b8dfff7f6dae6a11bad68f9722c0dcedd5e3a849b47c244108676d370959290482abcbba14390f482cf26ad924357d4dfaf0cfda5b321df9d850662d32c0222bbb63028981a0f6414b8acd6
kch_id=22000220
kcmc=(22000220)高等数学A(2) - 6.0 学分
rwlx=1  rlkz=0  cdrlkz=0  rlzlkz=1  sxbj=1  xxkbj=0  qz=0  cxbj=0
xkkz_id=62571B7F5174E326E0630100007F894E
njdm_id=2026  zyh_id=58259E35E1E13571E0630100007FDC10
kklxdm=01  xklc=1  xkxnm=2026  xkxqm=12  jcxx_id=
```

Response (HTTP 200):
```json
{"msg":"当前时间为禁选时段！","flag":"0"}
```

Client handling (`zzxkYzbChoosedZy.js`, `chooseCourseZzxk`, ~line 1400): only
`flag=="1"/"3"` are success, `flag=="-1"` is capacity; everything else (incl. `flag=="0"`)
falls to `else { $.alert(data.msg) }`. So the message is echoed verbatim; **the client does
no time check and the response carries no allowed window.**

### Flag codes observed / inferred
| flag | meaning |
|---|---|
| `1` | success (enrolled) |
| `3` | success + "免费学分已达上限" notice |
| `6` | "该教学班已选中，刷新页面可见" (already selected) |
| `-1` | capacity exceeded (re-syncs counts) |
| `0` | generic failure → shows `msg` (this is the 禁选时段 / 未知异常 path) |

---

## 4. Security posture (own account)

- The write endpoint `zzxkyzbjk_xkBcZyZzxkYzb.html` requires **no CSRF token**. The page
  has `csrftoken=d793386c-76c6-4bf0-92b5-43604c7b557d,d793386c76c64bf092b543604c7b557d`
  but the selection POST does **not** send it (verified: 0 occurrences).
- The only per-class secret is `jxb_ids` — an opaque, server-encrypted `do_jxb_id` token
  harvested from the class-detail JSON (`zzxkyzbjk_cxJxbWithKchZzxkYzb.html`) and embedded
  in the DOM `onclick="chooseCourseZzxk('jxb_id','do_jxb_id','kch_id','jxbzls')"`.
- The token is **reusable across ticks** (not single-use): the same DOM token was accepted
  repeatedly and returned the 禁选时段 gate each time (rather than an exception).
- Check ordering: a garbage `jxb_ids` returns `{"msg":"出现未知异常，请与管理员联系！","flag":"0"}`
  — i.e. token decryption happens **before** the time check. Therefore a garbage token
  cannot be used as a non-destructive lock probe; the real select POST *is* the probe.

---

## 5. Probing for the gate (what does NOT work)

- `POST /xsxk/zzxkyzb_xkJcInXksjZzxkYzb.html {xkkz_id, jxb_id, xnm, xqm}` → returns `"1"`
  even while the select POST is refused. Not the same gate.
- `zzxkyzb_cxCheckJckg.html`, `zzxkyzb_cxXkTitleMsg.html`, `tjxkyzb_cxXkbzMsg.html`,
  `zzxkyzb_cxXsXktsxx.html` → unrelated (textbook/notice dialogs); no window info.
- No hidden field / JS variable exposes a "禁选" start/end. `xkkssj`/`xkjssj` are the
  round window only.

**Conclusion:** the forbidden window is server-side only and opaque. The only way to learn
it is empirical polling of the real select POST and watching `flag` flip `0 → 1`.

---

## 6. Automation

All scripts live in `/home/fira/.browser/data/source/`.

| Script | Purpose |
|---|---|
| `launch-profile.mjs` | Launch the persistent profile with CDP `:9222` |
| `inspect.mjs` / `inspect2.mjs` / `inspect3.mjs` | DOM/text inspection of the page |
| `dump-html.mjs` | Save `page.content()` |
| `netlog.mjs` | Background network logger → `/tmp/net.log` (requests, responses+bodies, POST data, WS frames) |
| `probe.mjs` | One-shot probe of check/select endpoints |
| `state.mjs` / `hidden.mjs` | Dump hidden inputs / page state |
| `btns.mjs` / `list22000220.mjs` | Enumerate `chooseCourseZzxk` class buttons + tokens |
| `enroll.mjs` | **Poller/enroller** — re-reads tokens each tick, POSTs the select call, stops on success |

### enroller behavior
- Default target: `KCH=22000220`, `JXB=60289585E226BC72E0630100007F6FA3` (class **09 汪文军**,
  83/85, Mon 4-5 / Wed 1-2 / Fri 4-5, 乐学楼102 — the class originally clicked).
- `POLL_MS` default `15000`. Skips classes whose row contains `已满`. Breaks on
  `flag ∈ {1,3,6}` and logs `*** ENROLLED`.
- Re-reads tokens from the DOM every tick, so a page reload does not break it.
- Log: `/tmp/enroll.log` (also stdout).

### Run
```bash
cd /home/fira/.browser/data/source
# default target
nohup node enroll.mjs >/tmp/enroll.out 2>&1 &
# all available 22000220 classes, keep going after a full one
KCH=22000220 JXB= STOP_ON_SUCCESS=0 nohup node enroll.mjs >/tmp/enroll.out 2>&1 &
# tighter poll near the boundary
POLL_MS=5000 nohup node enroll.mjs >/tmp/enroll.out 2>&1 &
tail -f /tmp/enroll.log
```

### Live processes at time of writing

```
netlog.mjs   pid 1795041   (still running)
enroll.mjs   exited cleanly — *** ENROLLED at 2026-12-22 06:01:05 local
chromium     CDP :9222
```

---

## 7. Observed result — window discovered + enrolled

```
===== enroll start 2026-12-21 16:08:40.627 target kch=22000220 jxb=60289585E226BC72E0630100007F6FA3 poll=15000ms =====
[2026-12-21 16:08:41.575] srv=2026-12-21 23:56:50 inxk=1 jxb=60289585E226BC72E0630100007F6FA3 flag=0 msg=当前时间为禁选时段！   (tick #1)
[2026-12-21 16:08:57.776] ... flag=0 msg=当前时间为禁选时段！
[2026-12-21 16:09:13.857] ... flag=0 msg=当前时间为禁选时段！
...            (1,368 identical locked ticks over ~5h52m)
[2026-12-21 22:00:50.328] ... flag=0 msg=当前时间为禁选时段！                                     (last locked tick)
[2026-12-21 22:01:05.385] ... flag=1 msg=                                                       (window OPEN)
[2026-12-21 22:01:05.385] *** ENROLLED 60289585E226BC72E0630100007F6FA3 (flag=1) (2026-2027-2)-22000220-09 【汪文军】 教授 星期一第4-5节{1-16周} 星期三第1-2节{1-16周} 星期五第4-5节{1-16周} 乐学楼102 基础学部 学科基础课程 -- 83/85
===== enroll end 2026-12-21 22:01:05.385 =====
```
Log timestamps are UTC; local = +8h. Summary: **1,368 locked ticks, 1 success.** Locked
span 16:08:41 → 22:00:50 UTC = **00:08 → 06:00:50 local**; first success at **06:01:05
local**. The forbidden window therefore ends at ~06:00 local (boundary localized to a 15s
window). We did not observe the lock *starting* (already locked when polling began at 00:08).

**Clock check (2026-12-22 ~10:22 local).** Server HTTP `Date` header vs local time:

    local    2026-12-22 02:22:46 UTC
    server   Tue, 22 Dec 2026 02:22:46 GMT
    Server:  ZFSOFT.Inc

Identical to the second; and the page's frozen `currentsj=2026-12-21 23:51:33` matched the
local render time exactly. **Skew ≈ 0.** So the ~06:01 open is real (not a clock artifact),
and a live `now >= 06:00:00` comparison is ruled out — the 06:00:50 poll was still refused.

---

## 8. Findings / follow-ups

1. **Nightly forbidden window ≈ 23:00 → 06:00 (local).** Previous students report
   selection is blocked from **23:00 to 06:00**. Our observation is consistent: locked
   continuously from the first poll at **00:08** through **06:00:50** on 2026-12-22, then
   accepted at **06:01:05**. We did not observe the 23:00 onset (polling began already
   locked). Resolution: 15s.
2. **The gate is state, not a clock compare.** Clock skew measured ≈ 0; a 06:00:50 poll was
   still refused, so the effective open is ~06:01, not 06:00 sharp. Fits the flag being a
   scheduled/cached state (job commit / interval refresh) rather than a per-request
   `now >= 06:00` check — which also explains `isinxksj=1` coexisting with refusal.
3. **Enrolled.** Target class **09 【汪文军】教授** (`jxb=60289585E226BC72E0630100007F6FA3`,
   83/85, Mon 4-5 / Wed 1-2 / Fri 4-5, 乐学楼102) returned `flag=1`.
4. **Unresolved (out of scope; likely unresolvable externally):** which layer produces the
   ~1-minute-late open (scheduled-job commit vs. cache/interval expiry vs. minute-granular
   refresh). The server exposes no introspection, and a sub-second sweep would only reveal
   crisp-vs-ragged, not the cause.
5. **Optional next:** confirm the course now appears in the 已选 tab; deepen the sweep
   across 05:58–06:02 if the exact sub-minute boundary is ever wanted.
