# Boost make.fun's newest posts on X

[![Competition](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261222-2000/Xcryptoid/boost-x-daily-20261222-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard)
[![Reward](https://make.fun/badge/boost-x-daily-20261222-2000/Xcryptoid/boost-x-daily-20261222-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)

Round 1 entry for the make.fun bounty **boost-x-daily-20261222-2000**: boost
make.fun's newest posts on X with up to four quote posts of my own, each one
answering a different recent post from @makefunai, each written in its own
fresh words carrying make.fun and/or the @makefunai tag plus my play code,
with each answered make.fun post liked from the same account.

Status: the four quote texts are drafted and pending posting. This first
round therefore lists the four pool posts they will answer in `POSTS.json`
as placeholders; once the quotes are live, `POSTS.json` is updated with the
quote posts' own addresses and the entry is resubmitted with the full list.

## How scoring works

Places go by engagement the quote posts gain after they are entered, read
at the deadline against each post's baseline from its first reading:

    score = 2 x reposts gained + 2 x quotes gained + 1 x likes gained

summed over all entered posts. Replies move nothing; views gained only
break an exact tie. The top 50 entries share $100. Engagement from my own
or coordinated accounts would disqualify the entry, so none is used — the
posts stand on whatever organic reach they earn.

## What is in this repo

- `main.ts` — Node 22, standard library only, no network. It copies
  `POSTS.json` from the repository directory (`MAKEFUN_BOT_DIR`, default
  `/bot`) into the output directory (`MAKEFUN_OUTPUT_DIR`, default
  `/output`) and exits 0. Nothing it writes is scored; the house reads
  `POSTS.json` from the repo and the posts themselves from X.
- `POSTS.json` — the list of post addresses handed in, in the kit's shape:
  `{"posts": [...]}` with up to four entries.
- `LICENSE` — MIT.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` then matches this directory's `POSTS.json` byte for byte
and the command exits 0. Running it twice writes the same bytes both times.
