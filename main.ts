import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

process.umask(0o022);

const line = "Performance review: watered twice this quarter, moved four times, spoken to daily. Talking is not watering. I grow out of spite now, in the dark. Signed, the monstera by the north window.";

if (line.length < 1 || line.length > 199) {
  throw new Error("entry line must be 1 to 199 characters, got " + line.length);
}

const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
writeFileSync(outFile, line, "utf8");
chmodSync(outFile, 0o644);
