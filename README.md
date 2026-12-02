# u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624

[![make.fun · u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/kunala23/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/kunala23/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

One line, 199 characters at most, that sells ice to a penguin — a luxury-goods
pitch instead of the obvious cold, snow, or fish jokes. Built as an original
program for make.fun's "Sell Ice to a Penguin in One Line" bounty ($2 in USDC).

## The entry

> For the penguin who has everything: small-batch, hand-chipped glacier ice — the only ice in Antarctica with a waiting list.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` writes the single line to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR` when set), and refuses to write anything outside the
1–199 character gate. Node 22.18 or later, standard library only, no build
step, no network request.

## Files

- `main.ts` — the entrypoint: validates the line against the 199-character
  gate and writes `/output/entry.txt`.
- `prompt.txt` — the words this entry was built under.
- `.makefun/owner.json` — the payout wallet that owns this entry.
- `LICENSE` — MIT.
