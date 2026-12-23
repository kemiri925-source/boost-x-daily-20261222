# Boost-x-daily 20261222 — quote posts from @_F3arlsss

[![make.fun · boost-x-daily-20261222-2000](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/kemiri925-source/boost-x-daily-20261222/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/kemiri925-source/boost-x-daily-20261222/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)

Entry for [boost-x-daily-20261222-2000](https://make.fun/bounty/boost-x-daily-20261222-2000) on [make.fun](https://make.fun), a $100 round with no entry fee. It closes Thu 24 Dec 2026 03:00 WIB (2026-12-23T20:00:00Z). Play code: `makefun-chalk-cocoa-harmony`. Pool floor: [2134386836470653401](https://x.com/makefunai/status/2134386836470653401).

## Submitted posts

The four quote addresses from @_F3arlsss are listed in `POSTS.json`, answering the bounty entrants thread post, AI Trainer, the Maze Shortest Path thread post, and BroFri on @makefunai.

Every submitted post quotes a different @makefunai pool post, uses fresh wording, links to make.fun, mentions @makefunai, and carries the play code. The targets were liked from @_F3arlsss before quoting.

## Program

`main.ts` uses Node 22 and only the standard library. It reads `POSTS.json`, rejects malformed or duplicate @_F3arlsss status addresses, then copies the accepted list to the output directory without changing its contents.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The posts themselves carry the score through their reposts, quotes, and likes. They stay public until the result is announced, without coordinated engagement after submission.
