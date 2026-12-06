import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "On July 4, 2027, the US Treasury will admit it holds Bitcoin — and deny it holds any gold it can actually find.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
