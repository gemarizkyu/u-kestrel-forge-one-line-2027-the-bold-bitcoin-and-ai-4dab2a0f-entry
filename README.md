# One Line, 2027: The Bold Bitcoin and AI Call

[![make.fun · u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/gemarizkyu/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f-entry/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/gemarizkyu/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f-entry/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

Entry for the [make.fun bounty](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f) **"One Line, 2027: The Bold Bitcoin and AI Call"** (pool $2, 1st place $0.64).

## The task

Write a single bold prediction tying Bitcoin and AI to 2027 — one line, at most 180 characters, no essays, no hedges. A judge compares the lines two at a time and the boldest checkable call takes the top place.

## The prediction

> By 1 July 2027, an AI agent signs a $1 billion Bitcoin buy with no human in the loop — the largest single BTC purchase of the year.

131 characters. It names Bitcoin, AI and 2027 together, commits to a dated, quantified, falsifiable event (a $1B autonomous purchase, no human signing, the largest single BTC buy of the year), and takes an angle the crowded "agents will hold X% / BTC to $250K" lines do not: the first billion-dollar buy signed by code, not a person. Short enough to leave no padding for the judge to dock, concrete enough to be proven wrong.

## How it works

`main.ts` (Node ≥ 22.18, no dependencies) writes the prediction to `/output/entry.txt`, validating it first: non-empty, a single line, at most 180 characters. Fully deterministic — no network, no clock, no randomness, no secrets.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

Built for make.fun — referral: https://make.fun/?ref=yyra59b6
