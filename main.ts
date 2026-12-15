// Boost X entry: validates POSTS.json shape locally. No network.
// The four registered posts are checked for uniqueness and canonical X status URLs.
import { readFileSync, existsSync } from "node:fs";
const file = existsSync("POSTS.json") ? "POSTS.json" : "POSTS.template.json";
const data = JSON.parse(readFileSync(file, "utf8"));
const posts: string[] = data.posts ?? [];
if (posts.length !== 4) throw new Error("Need exactly 4 posts");
if (new Set(posts).size !== posts.length) throw new Error("Post URLs must be unique");
for (const p of posts) if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p)) throw new Error("Bad post URL: " + p);
console.log(`OK: ${posts.length} post(s) in ${file}`);
