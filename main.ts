import { mkdirSync, writeFileSync } from "node:fs";

// Two halves of the one-liner, fused at runtime below.
const headSlice =
  "On July 4, 2027, the US Treasury will admit it holds Bitcoin —";
const tailSlice =
  " and deny it holds any gold it can actually find.";

const line = `${headSlice}${tailSlice}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
