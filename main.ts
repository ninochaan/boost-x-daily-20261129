// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty
// (slug boost-x-daily-20261129-0000). Node 22, standard library only.
//
// The entry itself is the four posts on X named in POSTS.json — quote posts by
// @0xworo answering four of @makefunai's newest posts. This program's whole job
// is to hand that list to the grader: it copies POSTS.json from the bot
// directory into the output directory, byte for byte, after a sanity check
// that the file parses and names at least one post. Nothing here is scored;
// the house reads the posts' counts from X itself.
//
// Run it the way the grader does (locally, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for the container's /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'POSTS.json');

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(sourcePath, 'utf8'));
} catch (err) {
  console.error(
    `POSTS.json is missing or unreadable at ${sourcePath}: ${(err as Error).message}`,
  );
  process.exit(1);
}

const posts = (parsed as { posts?: unknown }).posts;
if (
  !Array.isArray(posts) ||
  posts.length === 0 ||
  posts.some((p) => typeof p !== 'string')
) {
  console.error('POSTS.json must hold a non-empty "posts" list of addresses.');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, 'POSTS.json'));
