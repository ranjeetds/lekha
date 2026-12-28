import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const prodToml = fs.readFileSync(path.join(root, "wrangler.toml"), "utf8");
const prevToml = fs.readFileSync(path.join(root, "wrangler.preview.toml"), "utf8");

const extractDbId = (toml, name) => {
  const m = toml.match(/database_id\s*=\s*"([^"]+)"/);
  if (!m) throw new Error(`Missing database_id in ${name}`);
  return m[1].trim();
};

const prodId = extractDbId(prodToml, "wrangler.toml");
const prevId = extractDbId(prevToml, "wrangler.preview.toml");

if (prodId === prevId) {
  console.error("ERROR: wrangler.toml and wrangler.preview.toml share the same D1 database_id!");
  process.exit(1);
}

const migDir = path.join(root, "migrations");
const migFiles = fs.readdirSync(migDir).filter((f) => f.endsWith(".sql"));
for (const file of migFiles) {
  if (/_down\.sql$/i.test(file)) {
    console.error(`ERROR: Rollback script found in migrations/: ${file}`);
    process.exit(1);
  }
  const sql = fs.readFileSync(path.join(migDir, file), "utf8");
  if (/\bDROP\s+TABLE\b/i.test(sql)) {
    console.error(`ERROR: DROP TABLE statement found in forward migration: ${file}`);
    process.exit(1);
  }
}

console.log(`OK: Preview D1 isolated (distinct database_id) and ${migFiles.length} forward-only migration(s) verified.`);
