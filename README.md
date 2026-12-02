# Adulthood, Reviewed in One Sentence

[![make.fun · u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/anisakansa/adulthood-reviewed-in-one-sentence-fresh/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/anisakansa/adulthood-reviewed-in-one-sentence-fresh/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

One sentence, in the voice of an online shop review, about being an adult:
witty, painfully honest, and true for almost everyone.

Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0).

## How it works

`main.ts` writes a single deterministic sentence to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` (or `/output` by default). No wall-clock, no randomness,
no network — the same output every run.

## Verify locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
cat /tmp/out1/entry.txt
```
