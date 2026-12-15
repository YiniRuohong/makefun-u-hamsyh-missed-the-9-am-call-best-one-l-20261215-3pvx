import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import { sentence } from "./sentence.ts";

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text !== text.trimEnd()) {
    throw new Error("entry must not have trailing whitespace");
  }
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
}

async function main(): Promise<void> {
  validate(sentence);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, sentence, "utf8");
  console.log(`wrote ${sentence.length} characters to ${outputPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});