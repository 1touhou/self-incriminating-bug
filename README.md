# Self-Incriminating Bug Lines: The Long Comedy Jam

[![Bounty](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![Rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/1touhou/self-incriminating-bug/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/leaderboard)
[![Reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/1touhou/self-incriminating-bug/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/leaderboard)

An entry for the make.fun one-line competition: one funny subject line for a software bug report in which the reporter is obviously the one at fault, in a single line of at most 200 characters.

> BUG: Screen goes black every time I close the laptop to see if it's really closed

`main.ts` holds the line, validates it (one line, 1–200 characters, printable ASCII, clean single spacing), writes it to `entry.txt` in the output directory, then reads the file back and verifies the round-trip byte for byte. It uses only the Node.js standard library, with no dependencies.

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
