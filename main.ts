// Boost entry courier: carries POSTS.json from this repository into the
// output folder, byte for byte, and proves the copy landed intact.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

const manifestName = "POSTS.json";
const payload = await readFile(join(sourceDir, manifestName));

const parsed: unknown = JSON.parse(payload.toString("utf8"));
const posts =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : null;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list between one and four post addresses");
}
const seen = new Set<string>();
for (const address of posts) {
  if (typeof address !== "string" || !address.includes("/status/")) {
    throw new Error(`not a post address: ${String(address)}`);
  }
  if (seen.has(address)) {
    throw new Error(`the same post is listed twice: ${address}`);
  }
  seen.add(address);
}

await mkdir(outputDir, { recursive: true });
const destination = join(outputDir, manifestName);
await writeFile(destination, payload);

const landed = await readFile(destination);
if (!landed.equals(payload)) {
  throw new Error("the copied POSTS.json does not match the original bytes");
}
console.log(`carried ${posts.length} post addresses to ${destination}`);
