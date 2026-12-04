// main.ts — entrypoint for boost-x-daily-20261204-0800.
// Reads POSTS.json from the repository (MAKEFUN_BOT_DIR), validates the
// listed X posts, copies the file to MAKEFUN_OUTPUT_DIR, and reads the copy
// back to confirm the bytes match. Exits 0 on success, 1 on any failure.
// Standard library only; no network access.
//
// Validation rules (mirroring the bounty's gate):
//   - POSTS.json must be {"posts": [...]} with 1 to 4 items.
//   - Every item must be a string shaped like
//     https://x.com/<handle>/status/<digits> (twitter.com, www./mobile.
//     prefixes and /i/web/status/<id> forms are read the same way).
//   - Every status id must be 15 to 20 digits: X snowflake ids are 19
//     digits today, and anything shorter or longer is not a post id.
//   - All posts must come from one and the same X account.
//   - No status id may appear twice, in any address form.
//   - Every validation problem is collected and reported together; the
//     program never stops at the first error, so one run shows everything
//     that needs fixing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POSTS_FILE = "POSTS.json";

// Accept the address forms X shows for a post, and pull out
// { handle, id }. Anything else is not a post address.
const POST_URL =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/(\d+)|([A-Za-z0-9_]{1,15})\/status\/(\d+))(?:[?#].*)?$/;

function parsePost(raw, index, errors) {
  if (typeof raw !== "string" || raw.trim() === "") {
    errors.push(`posts[${index}]: not a non-empty string`);
    return null;
  }
  const text = raw.trim();
  const m = POST_URL.exec(text);
  if (!m) {
    errors.push(`posts[${index}]: not an X post address: ${text}`);
    return null;
  }
  const id = m[1] ?? m[3];
  const handle = m[2] ?? null;
  if (!/^\d{15,20}$/.test(id)) {
    errors.push(`posts[${index}]: status id is not 15-20 digits: ${id}`);
    return null;
  }
  if (handle === null) {
    // /i/web/status/<id> carries no handle; the account check below
    // treats it as unknown and flags it unless it is the only post.
    return { raw: text, handle: null, id, index };
  }
  return { raw: text, handle, id, index };
}

function main() {
  const errors = [];
  let postsJson;
  try {
    postsJson = readFileSync(join(BOT_DIR, POSTS_FILE), "utf8");
  } catch (e) {
    console.error(`error: cannot read ${POSTS_FILE} in ${BOT_DIR}: ${e.message}`);
    process.exit(1);
  }

  let data;
  try {
    data = JSON.parse(postsJson);
  } catch (e) {
    console.error(`error: ${POSTS_FILE} is not valid JSON: ${e.message}`);
    process.exit(1);
  }
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    console.error(`error: ${POSTS_FILE} must be an object {"posts": [...]}`);
    process.exit(1);
  }
  if (!Array.isArray(data.posts)) {
    console.error(`error: ${POSTS_FILE} must have a "posts" array`);
    process.exit(1);
  }
  if (data.posts.length < 1 || data.posts.length > 4) {
    errors.push(
      `posts: expected 1 to 4 posts, found ${data.posts.length}`,
    );
  }

  const parsed = data.posts.map((raw, i) => parsePost(raw, i, errors));

  // One account for the whole list.
  const handles = new Set(
    parsed.filter((p) => p !== null && p.handle !== null).map((p) => p.handle),
  );
  if (handles.size > 1) {
    errors.push(
      `posts: more than one X account in the list: ${[...handles].join(", ")}`,
    );
  }
  const unknownHandle = parsed.filter((p) => p !== null && p.handle === null);
  if (unknownHandle.length > 0 && handles.size > 0) {
    errors.push(
      `posts: ${unknownHandle.length} post(s) use /i/web/status/ form with no handle, cannot confirm the account`,
    );
  }

  // No status id twice, whatever the address form.
  const seen = new Map();
  for (const p of parsed) {
    if (p === null) continue;
    if (seen.has(p.id)) {
      errors.push(
        `posts: status ${p.id} appears twice (posts[${seen.get(p.id)}] and posts[${p.index}])`,
      );
    } else {
      seen.set(p.id, p.index);
    }
  }

  // Per-post summary, so a run's log shows exactly what was checked.
  for (const p of parsed) {
    if (p === null) continue;
    console.log(
      `post ${p.index + 1}/${parsed.length}: @${p.handle ?? "?"} status ${p.id}`,
    );
  }

  if (errors.length > 0) {
    for (const e of errors) console.error(`error: ${e}`);
    console.error(`validation failed: ${errors.length} problem(s)`);
    process.exit(1);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  const outPath = join(OUT_DIR, POSTS_FILE);
  writeFileSync(outPath, postsJson);
  const back = readFileSync(outPath, "utf8");
  if (back !== postsJson) {
    console.error(`error: ${outPath} read back differs from ${POSTS_FILE}`);
    process.exit(1);
  }
  console.log(
    `OK: ${parsed.length} post(s) from @${[...handles][0] ?? "?"} copied to ${outPath} (${Buffer.byteLength(postsJson, "utf8")} bytes, verified)`,
  );
}

main();
