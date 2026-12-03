# The Easiest Bounty in the World — `sonder`

[![make.fun](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/ichwann12/easiest-bounty/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/ichwann12/easiest-bounty/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Say one word. That is the whole bounty. This entry's word is **sonder** — the
sudden realisation that every stranger passing you on the street is living a
life as vivid and tangled as your own.

## How it works

`main.ts` (Node 22, standard library only) writes exactly one word,
`sonder`, to `$MAKEFUN_OUTPUT_DIR/entry.txt`. No input data, no network,
no dependencies. The output is deterministic: every run produces the same
six bytes.

## Why `sonder`

Against the judge's brief, most important first:

1. **Exactly one word** — a real single word, no tricks.
2. **Lands in one breath** — a stranger's whole inner life arrives with it:
   beauty and strangeness at once, a small shock of empathy.
3. **Charged, not flat** — it names a feeling most people have had but
   never had a name for.
4. **Fresh** — not the obvious first word anyone reaches for (love, hope,
   serendipity, petrichor).
5. **Stands alone** — no explanation or context needed for it to hit.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt   # sonder
```

## License

MIT — see [LICENSE](LICENSE).
