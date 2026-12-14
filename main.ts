// Alarm Clock Excuse — writes the champion line in the clock's own voice.
// Gate: /output/entry.txt UTF-8, 1-200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "You unplugged me to charge your phone. Then your phone slept in. I'm not mad — I'm just the only one here with a job.";

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("empty entry");
  if (text.length > 200) throw new Error(`over gate: ${text.length}`);
  if (text.includes("\n")) throw new Error("must be one line");
}

validate(excuse);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`wrote ${excuse.length} chars`);
