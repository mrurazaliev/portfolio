// Проверяет, что во всех messages/*.json одинаковый набор ключей.
// Запуск: npm run i18n:check
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(import.meta.dirname, "..", "messages");
const files = readdirSync(dir).filter((f) => f.endsWith(".json"));

function keys(obj, prefix = "") {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );
}

const sets = Object.fromEntries(
  files.map((f) => [f, new Set(keys(JSON.parse(readFileSync(join(dir, f), "utf8"))))]),
);
const all = new Set(Object.values(sets).flatMap((s) => [...s]));

let ok = true;
for (const [file, set] of Object.entries(sets)) {
  const missing = [...all].filter((k) => !set.has(k));
  if (missing.length) {
    ok = false;
    console.error(`${file}: не хватает ключей:\n  ${missing.join("\n  ")}`);
  }
}

if (!ok) process.exit(1);
console.log(`OK: ${files.join(", ")} — ${all.size} ключей совпадают`);
