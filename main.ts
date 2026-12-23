// Boost-x-daily 20261222: the quote posts from @_F3arlsss are the entry.
// This program checks the address list in POSTS.json and copies it into
// the output directory exactly as written.
//
// Round: boost-x-daily-20261222-2000, $100, free.
// Closes Thu 24 Dec 2026 03:00 WIB (2026-12-23T20:00:00Z).
// Play code: makefun-chalk-cocoa-harmony (code 0 of 4).
// Pool floor: 2134386836470653401.
// The submitted quotes answer the bounty entrants thread post,
// AI Trainer, the Maze Shortest Path thread post, and BroFri.
// Each @makefunai post was liked from @_F3arlsss before quoting.
// Entry posts verified against their targets before submission.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const parsed = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8")) as {
  posts?: unknown;
};

if (!Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json must hold a posts list");
}
if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("expected between 1 and 4 posts");
}

const ids = new Set<string>();
for (const address of parsed.posts) {
  if (typeof address !== "string") {
    throw new Error("every post address must be a string");
  }
  const found = address.match(
    /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/_F3arlsss\/status\/(\d+)$/,
  );
  if (!found) {
    throw new Error(`not a @_F3arlsss status address: ${address}`);
  }
  if (ids.has(found[1])) {
    throw new Error(`duplicate post id: ${found[1]}`);
  }
  ids.add(found[1]);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "POSTS.json"),
  JSON.stringify({ posts: parsed.posts }, null, 2) + "\n",
  "utf8",
);
console.log(`main.ts: wrote ${parsed.posts.length} post address(es) from @_F3arlsss to out/POSTS.json`);
