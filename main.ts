// JSON Cleanup Sprint: One Program, Perfect Output — make.fun entry.
//
// This competition judges one text: the source of a Node.js 22 program
// that reads a JSON array of objects from stdin, keeps the first record
// per id, sorts by ascending numeric id and writes the array to stdout
// with every field preserved. The gate accepts 1 to 1000 characters at
// /output/entry.txt, so this program writes that source there.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry = `// JSON Cleanup (Node.js 22, stdlib only): first record per id,
// sorted by ascending numeric id, every field preserved.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: keep a record untouched the first time its id is seen,
// so all fields (nested values included) survive exactly; later
// duplicates are dropped whatever data they carry.
const seenIds = new Set();
const cleaned = [];
for (const record of records) {
  if (!seenIds.has(record.id)) {
    seenIds.add(record.id);
    cleaned.push(record);
  }
}

// Numeric order, never string order: negatives and large safe
// integers sort correctly, and comparing instead of subtracting
// cannot overflow. In-place sort: O(n + m log m) time, O(n) space.
cleaned.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry text is ${entry.length} characters, outside 1..1000`);
}

let target = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(target, entry);
} catch {
  // Local runs without a writable /output fall back to ./output/entry.txt.
  target = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry);
}
console.log(`wrote ${target} (${entry.length} characters)`);
