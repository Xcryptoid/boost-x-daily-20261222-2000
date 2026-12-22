// boost-x-daily-20261222-2000 — round 1 entry program.
//
// The real entry in this bounty is the set of quote posts on X that boost
// make.fun's newest posts. This program has one deliberately boring job:
// copy POSTS.json from the repository directory into the output directory
// byte for byte, then exit 0. The house reads POSTS.json from the repo
// itself and reads engagement counts from X, so nothing written here is
// scored — but a non-zero exit would fail the entry before scoring, which
// is why the copy is kept as small and predictable as possible.
//
// Environment contract (Node 22, standard library only, no network):
//   MAKEFUN_BOT_DIR     repository directory   (default: /bot)
//   MAKEFUN_OUTPUT_DIR  output directory       (default: /output)
// Local check: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath: string = join(botDir, "POSTS.json");
const targetPath: string = join(outputDir, "POSTS.json");

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);
} catch (error) {
  const reason: string = error instanceof Error ? error.message : String(error);
  console.error(`failed to copy POSTS.json from ${sourcePath} to ${targetPath}: ${reason}`);
  process.exit(1);
}

// Notes for the next round, once the four drafted quotes are posted:
//   1. Replace the placeholder pool addresses in POSTS.json with the quote
//      posts' own x.com addresses, keeping the {"posts": [...]} shape and
//      the same order as the pool posts they answer.
//   2. Like each answered make.fun post from the posting account before
//      resubmitting — the gate refuses an entry whose answered post the
//      account has not liked, and that like scores nothing by itself.
//   3. Re-run the local check above after editing POSTS.json; this program
//      needs no change, since it copies whatever list the repo carries.
// Determinism matters more than cleverness here: the grader runs this file
// twice and expects identical output bytes, so it reads no clock, no random
// source and no network — only the two directory variables and POSTS.json.
