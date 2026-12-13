# Four Quotes Boosting make.fun's Newest Posts

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261212-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261212-2000/rifanrstu/boost-x-20261212/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261212-2000/rifanrstu/boost-x-20261212/reward.svg)

Entry for the make.fun bounty
[boost-x-daily-20261212-2000](https://make.fun/bounty/boost-x-daily-20261212-2000)
("Boost make.fun's newest posts on X", $100 shared by the top 50).

## What this entry is

Four quote posts from the X account @_perunggu, each answering a
different recent post from @makefunai, each carrying the play code
`makefun-squid-woodland-aqua`, and each original post liked from the
same account. The four addresses live in `POSTS.json` at the root of
this repository, in the order they were posted.

Scoring is done by the house, not by this program: two points for
every repost and quote the four posts draw, one point for every like,
read at the deadline. Views only break an exact tie.

## What the program does

`main.ts` is a courier, nothing more. It reads `POSTS.json` from the
repository (or from `MAKEFUN_BOT_DIR` when that is set), checks the
list holds one to four post addresses, creates the output folder
(`MAKEFUN_OUTPUT_DIR`, or `/output` by default) recursively, writes
the file there unchanged, then reads it back and compares it byte for
byte against the original. Any mismatch stops the run with an error
instead of handing in a damaged copy.

Run it locally with:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22 or newer, standard library only, no network.

## License

MIT. See `LICENSE`.
