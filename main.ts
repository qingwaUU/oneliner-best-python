// Entry for the make.fun bounty "Best One Line of Python".
// One line of Python that plots a five-petalled rose (r = cos(5θ)) as ASCII art.
// The rose has five petals because cos(5θ) traces five lobes as θ runs 0..2π;
// the wrapper below is plain Node (no Deno), so it runs on the node22 scorer.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `import math;print(chr(10).join(''.join('*' if (i,j) in {(int(39+18*math.cos(5*t)*math.cos(t)),int(11-9*math.cos(5*t)*math.sin(t))) for t in [i/100 for i in range(629)]} else ' ' for i in range(78)) for j in range(22)))`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n");
