// Entry for make.fun's "Boost make.fun's newest posts on X" bounty.
// Copies POSTS.json to the output directory and prints each post URL.
// No network access; Deno standard library / built-ins only.

const botDir = Deno.env.get("MAKEFUN_BOT_DIR") ?? ".";
const outputDir = Deno.env.get("MAKEFUN_OUTPUT_DIR") ?? "/output";

const sourcePath = `${botDir}/POSTS.json`;
const raw = await Deno.readTextFile(sourcePath);
const posts = JSON.parse(raw) as string[];

await Deno.mkdir(outputDir, { recursive: true });
await Deno.writeTextFile(
  `${outputDir}/POSTS.json`,
  JSON.stringify(posts, null, 2) + "\n",
);

for (const post of posts) {
  console.log(post);
}
