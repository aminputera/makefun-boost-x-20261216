# makefun-boost-x-20261216

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261216-2000).

[![make.fun · boost-x-daily-20261216-2000](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/aminputera/makefun-boost-x-20261216/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/aminputera/makefun-boost-x-20261216/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)

## What it is

The entry is three posts on X, each quoting a different post of make.fun's account. `POSTS.json` lists their addresses.
`main.ts` (Node 22, standard library only) validates that list and copies it to the output directory.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
