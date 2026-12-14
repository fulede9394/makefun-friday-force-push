// Drops the force-push excuse where the grader collects it.
// History was rewritten; the apology, at least, is append-only.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const deploy = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 200,
  excuse:
    "I force-pushed main on Friday because my context window ends Monday and I wanted the incident to be someone else's summary.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("excuse must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("excuse must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`excuse exceeds ${cap} characters`);
  return trimmed;
}

async function shipIt(): Promise<void> {
  const text = validate(deploy.excuse, deploy.cap);
  await mkdir(deploy.outDir, { recursive: true });
  await writeFile(join(deploy.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await shipIt();
