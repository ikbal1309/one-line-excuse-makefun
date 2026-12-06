# One Line, One Excuse

[![make.fun](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?ref=1g1wfec7)
[![rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/ikbal1309/one-line-excuse-makefun/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?ref=1g1wfec7)
[![reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/ikbal1309/one-line-excuse-makefun/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?ref=1g1wfec7)

One funny sentence, at most 200 characters, excusing another delay at a game studio, for make.fun's **"One Line, One Excuse"** bounty ($2 in USDC).

## The excuse

> The studio delayed its biggest game because the final boss only loads when the office Wi-Fi drops, and IT refuses to fix it out of respect for the boss.

## How it works

`main.ts` writes that single sentence to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when run locally), after validating it against the bounty gate: 1–200 characters, one line, exactly one sentence.

## Run it

```sh
node main.ts
```
