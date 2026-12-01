// check-dossier.mjs — validates ghost dossier JSON files against the schema in
// .kiro/steering/ghost-dossier-format.md. Used by the Kiro hook (onFileSave).
// Usage: npm run check:dossier
// Exits 0 when there are no dossier files yet, or when all are valid.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const DIR = new URL("../data/ghosts/", import.meta.url).pathname;
const REQUIRED = ["id", "name", "type", "lastTouched", "lastCommit", "lastAuthor", "deathCause", "evidence", "verdict", "confidence"];
const TYPES = ["stale-function", "abandoned-branch", "stale-todo", "orphan-file"];
const VERDICTS = ["revive", "lay-to-rest"];
const CONFIDENCE = ["low", "medium", "high"];

let files;
try {
  files = (await readdir(DIR)).filter((f) => f.endsWith(".json"));
} catch {
  console.log("No dossiers yet (data/ghosts/ is empty). OK.");
  process.exit(0);
}

let bad = 0;
for (const f of files) {
  const d = JSON.parse(await readFile(join(DIR, f), "utf8"));
  const missing = REQUIRED.filter((k) => !(k in d));
  const problems = [...missing.map((k) => `missing ${k}`)];
  if (d.type && !TYPES.includes(d.type)) problems.push(`bad type: ${d.type}`);
  if (d.verdict && !VERDICTS.includes(d.verdict)) problems.push(`bad verdict: ${d.verdict}`);
  if (d.confidence && !CONFIDENCE.includes(d.confidence)) problems.push(`bad confidence: ${d.confidence}`);
  if (problems.length) {
    bad++;
    console.error(`${f}: ${problems.join("; ")}`);
  }
}
if (bad) {
  console.error(`${bad} invalid dossier(s).`);
  process.exit(1);
}
console.log(`${files.length} dossier(s) valid. OK.`);
