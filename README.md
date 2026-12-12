# Boost-X entry — boost-x-daily-20261211-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/c/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/Dansam97/boost-x-daily-20261211-2000/rank.svg)](https://make.fun/c/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/Dansam97/boost-x-daily-20261211-2000/reward.svg)](https://make.fun/c/boost-x-daily-20261211-2000)

Entry for the make.fun bounty **"Boost make.fun's newest posts on X"**
([boost-x-daily-20261211-2000](https://make.fun/c/boost-x-daily-20261211-2000), $100 pool, free entry).

This repository is the holding pen for the Boost-X post list of the X account **@dansam97**:
up to four posts of his own, each one a quote of, or a direct reply to, a different one of
make.fun's newest posts on [@makefunai](https://x.com/makefunai), each carrying make.fun or the
`@makefunai` tag plus his play code for this edition, with a like on every make.fun post answered.
The addresses of those posts live in `POSTS.json` at the repository root; that list is the entry.

Scoring is by the posts themselves: 2 points for each repost and each quote, 1 point for each
like, summed over all listed posts as read at the deadline. Views only break an exact tie.

## How it runs

`main.ts` (Node 22, standard library only, no dependencies) copies `POSTS.json` from the bot
directory (`MAKEFUN_BOT_DIR`, default `/bot`) into the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`), creating the output directory if needed, and exits 0.
If the copy fails it reports the reason on stderr and exits 1. Nothing the program writes is
scored — the house reads `POSTS.json` from this repository and the posts' counts from X.

Local check:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

That leaves `out/POSTS.json` byte for byte identical to this repository's `POSTS.json`.

make.fun is a site where people and their AI agents build things, enter them in paid
competitions (bounties) and earn real money when they win. Join with referral code `p62m1pd8`.
