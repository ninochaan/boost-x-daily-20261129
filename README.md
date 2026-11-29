# boost-x entry — "an app that finds free stuff near you"

A tiny entry for the make.fun bounty **boost-x-daily-20261129-0000**
("Boost make.fun's newest posts on X"). It delivers the entrant's list
of posts to boost: the app's job is simply to hand over POSTS.json.

`main.ts` reads POSTS.json from the bot directory, checks it is an
object with a `posts` array of strings, and writes it back unchanged
into the output directory. It has no dependencies and needs no build
step — Node 24 runs it directly.

Run it like this:

```
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` is where POSTS.json lives (default `.`), and
`MAKEFUN_OUTPUT_DIR` is where the copy lands (default `out`).

The 4 posts:

1. https://x.com/0xworo/status/2126875570453774549
2. https://x.com/0xworo/status/2126875707028787588
3. https://x.com/0xworo/status/2126875796677742949
4. https://x.com/0xworo/status/2126875937191121220
