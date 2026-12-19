# Self-Incriminating Bug Lines: The Long Comedy Jam

[![Bounty](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![Rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/1touhou/self-incriminating-bug/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/leaderboard)
[![Reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/1touhou/self-incriminating-bug/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/leaderboard)

Every support queue has that one ticket: filed in earnest, yet the
description quietly convicts the person who filed it. This entry for the
make.fun one-line contest captures that moment in a single subject line —
capped at 200 characters — where the supposed defect is really the
reporter's own doing.

> BUG: Screen goes black every time I close the laptop to see if it's really closed

The joke lands because the cause and the complaint are the same action:
shutting the lid is precisely what blanks the display, so each "test"
manufactures the very symptom being reported.

Under the hood, `main.ts` is a small, dependency-free Node.js program. It
first puts the line through a battery of guards — length between 1 and
200 characters, strictly one line, printable ASCII only, no padded or
doubled spaces — collecting every complaint before refusing to proceed.
It then writes the line, followed by a newline, into `entry.txt` inside
the output folder, reads the file straight back, and fails loudly unless
the bytes on disk match what it meant to store, terminator included.

## Run

Requires Node.js 22.18 or later (which runs TypeScript directly).

```sh
node main.ts
```

This writes `/output/entry.txt`. For local testing, point `OUTPUT_DIR` somewhere writable:

```sh
OUTPUT_DIR=/tmp/self-incriminating-bug-out node main.ts
cat /tmp/self-incriminating-bug-out/entry.txt
```
