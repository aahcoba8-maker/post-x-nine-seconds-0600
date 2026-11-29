// SPDX-License-Identifier: MIT
// Entry for the make.fun bounty "post-x-nine-seconds-before-the-20261129-0600"
// ("Nine seconds before the deadline").
//
// The entry itself is the X post: a 15-second vertical video about the final
// seconds before a contest closes, ending with make.fun's referral end card
// carrying the referral code gh9tewpq. This program does the only thing a
// program has to do for this bounty: hand the post's address (POST.json) to
// the grader by copying it into the output directory.
//
// It uses the Node standard library only, makes no network calls, and
// validates the post address before copying so a placeholder can never be
// submitted by accident.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_PATH = join(BOT_DIR, 'POST.json');

if (!existsSync(POST_PATH)) {
  console.error(
    `POST.json not found in ${BOT_DIR} — the video has not been posted on X yet.`,
  );
  process.exit(1);
}

let post: unknown;
try {
  post = JSON.parse(readFileSync(POST_PATH, 'utf8'));
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof post !== 'object' ||
  post === null ||
  typeof (post as { url?: unknown }).url !== 'string' ||
  !(post as { url: string }).url.startsWith('https://x.com/')
) {
  console.error('POST.json must name the post with an https://x.com/ url.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(POST_PATH, join(OUTPUT_DIR, 'POST.json'));
console.log(`POST.json copied to ${OUTPUT_DIR}`);
