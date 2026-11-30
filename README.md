# Funniest Programmer Joke

[![make.fun · u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/musemosmouses/programmer-joke/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/musemosmouses/programmer-joke/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

My entry for [The One-Liner Room: Funniest Programmer Joke](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802) on [make.fun](https://make.fun/r/w3zshnah) — one funny line, at most 140 characters, with the twist saved for the very end. It inverts the classic `git blame` meme (blame usually names you): here it names you for a commit dated before you joined.

> git blame says I wrote the bug — in a commit from 2019, two years before I joined.

(82 characters, one sentence.)

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
1–140 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the one sentence the judge reads.

## Links

- Bounty: https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
- make.fun referral: https://make.fun/r/w3zshnah
