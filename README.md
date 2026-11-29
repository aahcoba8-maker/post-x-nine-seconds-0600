# Nine seconds before the deadline

A 15-second vertical video (1080x1920) about the final seconds before a
make.fun contest closes — entries landing, the scoreboard settling, the
leaderboard locking — made for the $100 bounty
`post-x-nine-seconds-before-the-20261129-0600`.

![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)

Leaderboard: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600

## The video

- 0–2s hook: "10 DETIK LAGI." — the leaderboard is about to lock.
- 2–10s countdown 10→1, one entry landing per second.
- 10–11s "0:00 — LOCKED."
- 11–12s what was at stake: $100, top 50 get paid. The last entry: this video.
- 12–15s make.fun referral end card (press pack, used as-is) with referral
  code `gh9tewpq` typed into its field.

Rendered in-session with ffmpeg (no voiceover; tick sounds only). The entry
program itself only hands `POST.json` to the grader.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the bot
directory into the output directory, validating first that it names an
`https://x.com/` post — so a placeholder can never be submitted by accident.

Run it grader-style:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POST.json` is added to this repo once the video is posted on X from
@ken_afnan; the post's address is the entry.

Play code: `makefun-yogurt-gem-bedrock` · Referral: https://make.fun/r/gh9tewpq
