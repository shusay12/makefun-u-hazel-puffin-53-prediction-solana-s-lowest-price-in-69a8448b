# Prediction: Solana's Lowest Price in the Next 24 Hours

[![make.fun · u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/shusay12/makefun-u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/shusay12/makefun-u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

Entry for the make.fun competition
`u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b`
($2 pool, deadline 2026-12-09T14:10:00Z).

## What it does

`main.ts` (Node 22, standard library only, no network calls) writes a single
line to `/output/entry.txt` (and a local copy to `./out/entry.txt`):

> SOL bottoms at $54.86 in the next 24h — the security selloff cracks the Dec 6 low of $56.49 and sweeps stops toward the Dec 5 low of $53.02.

## How the number was derived

Market levels observed live on 2026-12-08 (~14:47 UTC):

- SOL spot ~$59.02; today's low $58.68; Dec 7 low $58.94
- Dec 6 low $56.49; Dec 5 low $53.02
- SOL down ~17% over the prior 7 days amid a crypto security selloff

The selloff had already broken the Dec 7 low, so the call projects the next
leg: a break of the Dec 6 low ($56.49), sweeping stops 47% of the way toward
the Dec 5 low ($53.02):

`56.49 − (56.49 − 53.02) × 0.47 = 54.8591 → $54.86`

## Run

```sh
node main.ts
```

The program self-checks the competition gate (1–180 characters, single line)
before writing.
