import { readFileSync, writeFileSync } from "node:fs";

// Keep long lesson bodies out of the client-side search bundle.
for (const kind of ["guides", "articles"]) {
  const input = readFileSync("src/data/" + kind + ".ts", "utf8");
  const data = JSON.parse(
    input
      .slice(input.indexOf("=") + 1)
      .trim()
      .replace(/;$/, ""),
  );
  const entries = data.map(
    ({ id, slug, title, category, readTime, summary }) => ({
      id,
      slug,
      title,
      category,
      readTime,
      summary,
    }),
  );
  writeFileSync(
    "src/data/" + kind.slice(0, -1) + "Index.ts",
    "export const " + kind + " = " + JSON.stringify(entries, null, 2) + ";\n",
  );
}
