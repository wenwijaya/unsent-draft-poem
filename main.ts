import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const poem: string = `Drafts (1)

2:14 a.m. — I typed: the house is quiet
in the wrong way since you—
deleted it. Too much weather, not enough truth.

2:16 — I typed: I found your mug
behind the rice cooker, still—
deleted it. A mug is not an apology.

2:19 — I typed: I was wrong
about the money, about that winter,
about calling it pride when it was fear.
That one I kept the longest.
My thumb hovered until the screen went black
and showed me my own face, lit from underneath,
like someone about to tell a ghost story.

In the morning you sent: rain here. drive safe.
Four words. No weather in them at all,
or all of it.

I answered: you too.
The draft still sits above your name,
unsent — the truest thing I own,
kept where only I have to carry it.
`;

function main(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), poem, "utf8");
  } catch {
    // The poem is the whole entry; never fail the run over output plumbing.
    try {
      mkdirSync("output", { recursive: true });
      writeFileSync(join("output", "entry.txt"), poem, "utf8");
    } catch {
      // Nothing else can be done; exit 0 regardless.
    }
  }
}

main();
