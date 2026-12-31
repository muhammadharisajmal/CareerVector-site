// Run after next build. Dynamic routes are covered by the browser checks.
import { readdirSync, readFileSync } from "node:fs";
import { join, sep } from "node:path";
const root = ".next/server/app";
const files = readdirSync(root, { recursive: true }).filter((f) =>
  f.endsWith(".html"),
);
if (!files.length) throw Error("Run npm run build first");
const paths = new Set(
  files.map(
    (f) =>
      "/" +
      f
        .split(sep)
        .join("/")
        .replace(/\.html$/, "")
        .replace(/^index$/, ""),
  ),
);
paths.add("/compare");
const missing = new Map();
let count = 0;
for (const file of files) {
  const html = readFileSync(join(root, file), "utf8");
  for (const [, href] of html.matchAll(/<a\b[^>]*?\bhref="(\/[^"]*)"/g)) {
    const path = href.split(/[?#]/)[0];
    count++;
    if (!paths.has(path)) missing.set(path, file);
  }
}
console.log(
  files.length,
  "HTML files,",
  count,
  "internal links,",
  missing.size,
  "unresolved paths",
);
if (missing.size) {
  console.log([...missing].slice(0, 20));
  process.exitCode = 1;
}
