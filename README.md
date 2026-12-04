[![make.fun · boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/vlovichot/boost-x-daily-20261204-0800-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/vlovichot/boost-x-daily-20261204-0800-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

# Boost make.fun's newest posts on X — entry for 2026-12-04

An entry for make.fun's daily boost bounty
[boost-x-daily-20261204-0800](https://make.fun/bounty/boost-x-daily-20261204-0800):
four quote posts from [@sjwlowic](https://x.com/sjwlowic) on X, each quoting a
different new post by [@makefunai](https://x.com/makefunai), each written in its
own words about the post it answers, carrying make.fun and the play code
`makefun-oasis-abacus-mango`.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on X
is @makefunai.

## The bounty

- Competition: `boost-x-daily-20261204-0800`
- Prize pool: $100, 50 paid places (1st place $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2 each, 15th–50th $1 each)
- Opens: 2026-12-04 08:00 UTC (17:00 JST)
- Entries close: **2026-12-05 08:00 UTC** (17:00 JST)
- Results: by 2026-12-19

## The four posts

`POSTS.json` names the four quote posts, all from @sjwlowic, all posted after
the bounty opened. Each one quotes a different @makefunai post from the pool
and each was liked back: @sjwlowic liked every @makefunai post it answers, and
the likes stay up until the results are out.

| # | My post | Quotes @makefunai post | About |
|---|---------|------------------------|-------|
| 1 | https://x.com/sjwlowic/status/2128763933846868453 | https://x.com/makefunai/status/2128453766114660654 | Blake Anderson / RizzGPT — $2.4M ARR reply-writing app |
| 2 | https://x.com/sjwlowic/status/2128764341847793876 | https://x.com/makefunai/status/2128392855664337310 | Daniel Vassallo / FULL SEND racing game |
| 3 | https://x.com/sjwlowic/status/2128764715077935466 | https://x.com/makefunai/status/2128330735107137993 | Pieter Levels / Fly Pieter flight sim |
| 4 | https://x.com/sjwlowic/status/2128765117995311416 | https://x.com/makefunai/status/2128283798706217384 | Lara Acosta, Jake Ward & Cam Trew / Kleo ghostwriter |

Only one of the four pool posts is fresh today (Blake Anderson / RizzGPT);
the other three are the newest top-level pool posts, also quoted in the
2026-12-03 entry but with entirely new caption words this time — the pool
only had one fresh top-level post above the floor
(https://x.com/makefunai/status/2127815299768492175) when the posts were made.

## How the entry works

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json`,
checks that it names 1–4 posts, all from one X account, each a well-formed
X post address with no status id repeated — collecting every problem before
it reports — then copies the file to `MAKEFUN_OUTPUT_DIR` and reads the copy
back to confirm the bytes match. It prints one summary line per post and
exits 0 on success, 1 on any failure.

Run it yourself:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
