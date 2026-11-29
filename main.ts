// main.ts — boost-x entry: deliver the entrant's list of boost posts.
//
// The bounty asks the app to hand over the posts to boost, so this
// entrypoint does one small, honest job: read POSTS.json out of the bot
// directory, check it is shaped the way we expect, and write it back
// unchanged into the output directory. No network calls, no dependencies.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Where the bot lives (POSTS.json sits here) and where the result goes.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath} — check MAKEFUN_BOT_DIR`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  fail(`${sourcePath} is not valid JSON: ${(err as Error).message}`);
}

// The file must be an object with a "posts" array holding only strings.
if (
  typeof data !== "object" ||
  data === null ||
  !("posts" in data) ||
  !Array.isArray((data as { posts: unknown }).posts) ||
  !(data as { posts: unknown[] }).posts.every((p) => typeof p === "string")
) {
  fail(`${sourcePath} must be an object with a "posts" array of strings`);
}

const posts = (data as { posts: string[] }).posts;

// A boost list with nothing in it is a mistake, not an entry — and every
// entry here should be an X post URL, so catch typos early instead of
// shipping a list the booster cannot use.
if (posts.length === 0) {
  fail(`${sourcePath} has an empty "posts" array — nothing to boost`);
}
for (const post of posts) {
  if (!post.startsWith("https://x.com/")) {
    fail(`${sourcePath} has a post that is not an x.com URL: ${post}`);
  }
}

// Make sure the output directory exists, then copy the file verbatim.
mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, raw);

console.log(`boost list ready: ${posts.length} posts copied to ${targetPath}`);
