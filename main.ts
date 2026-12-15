// Boost X entry: validates POSTS.json shape locally. No network.
import { readFileSync, existsSync } from "node:fs";
const file = existsSync("POSTS.json") ? "POSTS.json" : "POSTS.template.json";
const data = JSON.parse(readFileSync(file, "utf8"));
const posts: string[] = data.posts ?? [];
if (posts.length < 1 || posts.length > 4) throw new Error("Need 1-4 posts");
for (const p of posts) if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p) && !p.includes("POST")) throw new Error("Bad post URL: " + p);
console.log(`OK: ${posts.length} post(s) in ${file}`);
