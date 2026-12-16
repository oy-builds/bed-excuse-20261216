import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Excuse me? You scrolled on my pillow till 2 a.m., begged the blanket for 'five more minutes,' and moulded this warm dent all night — now the alarm rings and I'M the clingy one?";

for (const dir of ["/output", "output"]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, line + "\n", "utf8");
    break;
  } catch {
    // fall through to local output dir when /output is unavailable
  }
}
console.log(line);
console.log(`chars=${[...line].length}`);
