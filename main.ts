// The Best Advice I Ever Got — make.fun program/v1 entry.
// Writes one sentence (1-200 chars) to entry.txt — a real voice recalling a real moment, not a slogan.
const advice =
  "My grandmother, who raised six kids on a seamstress's wage, told me never to borrow trouble from tomorrow because today already charges enough interest.";

const outDir = Deno.env.get("MAKEFUN_OUTPUT_DIR") ?? "/output";
await Deno.mkdir(outDir, { recursive: true });
await Deno.writeTextFile(`${outDir}/entry.txt`, advice);
