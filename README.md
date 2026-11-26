# One Word From Your Ex — `Interlude`

[![make.fun](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/Wahyupurnomoaji21/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2-v2/rank.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/Wahyupurnomoaji21/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2-v2/reward.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)

Entry for the [One Word From Your Ex](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2) bounty on make.fun — $2, winner takes all, deadline 28 Nov 2026 19:00 WIB.

## The word

**Interlude** — 9 characters, exactly one word.

The word my ex would use to describe me. I was never the main story — I
was the quiet chapter between her real relationships, the pause that made
the next one feel like a comeback. She doesn't hate me; she barely remembers
the plot. That is the sting, and I know it.

## How it works

`main.ts` writes the single word to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, or a repo-local `output/` when unset). Every path is
built from `import.meta.url` — never from the working directory — and the
word is validated as one alphabetic token of 1–24 characters before writing.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/one-word-ex-v2-out node main.ts
cat /tmp/one-word-ex-v2-out/entry.txt  # Interlude
```
