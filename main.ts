// Boost-X entry for make.fun bounty boost-x-daily-20261211-2000 (Node 22, standard library only).
// The real entry is the list of X post addresses in POSTS.json at the repository root: up to four
// posts by @dansam97, each quoting or directly replying to a different recent @makefunai post.
// This program's only job is to hand that list to the grader unchanged: it copies POSTS.json from
// the bot directory into the output directory and exits 0. Nothing it writes is scored; the house
// reads POSTS.json from the repository and the posts' counts from X itself.
//
// Local check, mirroring the grader's setup:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// An env var that is set but empty (or only whitespace) counts as unset: `??` alone would let
// "" through, and mkdirSync("") throws instead of falling back to the grader's defaults.
function dirFromEnv(name: string, fallback: string): string {
  const value = process.env[name]?.trim();
  return value ? value : fallback;
}

const botDir = dirFromEnv('MAKEFUN_BOT_DIR', '/bot');
const outputDir = dirFromEnv('MAKEFUN_OUTPUT_DIR', '/output');

const sourcePath = join(botDir, 'POSTS.json');
const targetPath = join(outputDir, 'POSTS.json');

let stage = `create output directory ${outputDir}`;
try {
  mkdirSync(outputDir, { recursive: true });
  stage = `copy POSTS.json from ${sourcePath} to ${targetPath}`;
  copyFileSync(sourcePath, targetPath);
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`main.ts: could not ${stage}: ${reason}`);
  process.exit(1);
}
