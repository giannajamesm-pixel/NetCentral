// Checks the career data the daily research job edits.
//   node scripts/career-report.mjs                 -> totals per major, plus problems
//   node scripts/career-report.mjs 2026-12-10      -> also counts that day's file per major
// Exits 1 if it finds duplicate ids or titles, unknown major ids, or
// concentration careerIds that don't exist.
import { readFileSync, readdirSync } from "node:fs";

const root = new URL("../src/data/", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");

const majorIds = [...read("majors.ts").matchAll(/^\s*id: "([a-z-]+)",\s*\n\s*name: "/gm)].map((m) => m[1]);

function parseCareers(src, file) {
  return [...src.matchAll(/id: "([a-z0-9-]+)", title: "((?:[^"\\]|\\.)*)",\s*\n\s*majorIds: \[([^\]]*)\]/g)].map((m) => ({
    id: m[1],
    title: m[2],
    majors: (m[3].match(/"[^"]+"/g) || []).map((x) => x.slice(1, -1)),
    file,
  }));
}

const files = ["careers.ts", ...readdirSync(new URL("dailyCareers/", root)).filter((f) => /^\d{4}-\d{2}-\d{2}\.ts$/.test(f)).sort().map((f) => `dailyCareers/${f}`)];
const careers = files.flatMap((f) => parseCareers(read(f), f));

const problems = [];
const seenId = new Map();
const seenTitle = new Map();
for (const c of careers) {
  if (seenId.has(c.id)) problems.push(`duplicate id "${c.id}" (${seenId.get(c.id)} and ${c.file})`);
  seenId.set(c.id, c.file);
  const t = c.title.toLowerCase();
  if (seenTitle.has(t)) problems.push(`duplicate title "${c.title}" (${seenTitle.get(t)} and ${c.file})`);
  seenTitle.set(t, c.file);
  for (const m of c.majors) if (!majorIds.includes(m)) problems.push(`career "${c.id}" has unknown major "${m}"`);
}

// Daily files must also be imported in dailyCareers/index.ts.
const index = read("dailyCareers/index.ts");
for (const f of files.slice(1)) {
  const day = f.slice("dailyCareers/".length, -3);
  if (!index.includes(`"./${day}"`)) problems.push(`${f} is not imported in dailyCareers/index.ts`);
}

const conc = read("concentrations.ts");
for (const m of conc.matchAll(/careerIds: \[([^\]]*)\]/g)) {
  for (const id of (m[1].match(/"[^"]+"/g) || []).map((x) => x.slice(1, -1))) {
    if (!seenId.has(id)) problems.push(`concentrations.ts references missing career "${id}"`);
  }
}

console.log(`Total careers: ${careers.length}`);
const day = process.argv[2];
const dayFile = day ? `dailyCareers/${day}.ts` : null;
console.log(dayFile ? `\nmajor: total (primary in ${dayFile})` : "\nmajor: total");
for (const m of majorIds) {
  const all = careers.filter((c) => c.majors.includes(m)).length;
  const today = dayFile ? careers.filter((c) => c.file === dayFile && c.majors[0] === m).length : null;
  console.log(`  ${m}: ${all}${today === null ? "" : ` (${today} new today)`}`);
}
if (problems.length) {
  console.log(`\nPROBLEMS (${problems.length}):`);
  for (const p of problems) console.log("  - " + p);
  process.exit(1);
}
console.log("\nNo problems found.");
