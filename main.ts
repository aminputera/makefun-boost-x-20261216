// Entry for the make.fun boost-posts bounty (Node 22, standard library only).
// Reads POSTS.json, checks its shape, and writes the same bytes to the output directory.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must be {"posts": [1 to 4 addresses]}');
  process.exit(1);
}

const STATUS_URL = /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of parsed.posts) {
  if (typeof post !== 'string' || !STATUS_URL.test(post)) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

const ids = parsed.posts.map((post) => String(post).split('/status/')[1]);
if (new Set(ids).size !== ids.length) {
  console.error('POSTS.json names the same post twice');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
