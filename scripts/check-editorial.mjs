import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const root = ".next/server/app";
const sitemap = readFileSync(root + "/sitemap.xml.body", "utf8");
const titles = new Set();
const descriptions = new Set();
for (const [kind, count] of Object.entries({ guides: 79, articles: 67 })) {
  const schemaPattern =
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  const listing = readFileSync(root + "/" + kind + ".html", "utf8");
  const collection = [...listing.matchAll(schemaPattern)]
    .map((m) => JSON.parse(m[1]))
    .find((d) => d["@type"] === "CollectionPage");
  assert.equal(collection.mainEntity.numberOfItems, count);
  const listed = new Set(
    collection.mainEntity.itemListElement.map((row) => row.url),
  );
  assert.equal(listed.size, count);
  const files = readdirSync(root + "/" + kind).filter((f) =>
    f.endsWith(".html"),
  );
  assert.equal(files.length, count);
  for (const file of files) {
    const path = "/" + kind + "/" + file.slice(0, -5);
    const html = readFileSync(root + path + ".html", "utf8");
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert(
      canonical?.endsWith(path) &&
        sitemap.includes("<loc>" + canonical + "</loc>"),
      path,
    );
    assert.equal(html.match(/<h1\b/g)?.length, 1, path);
    assert(html.includes("Show worked answer"), path);
    const title = html.match(/<title>([^<]+)</)?.[1];
    const description = html.match(
      /<meta name="description" content="([^"]+)"/,
    )?.[1];
    assert(title && !titles.has(title), path);
    assert(description && !descriptions.has(description), path);
    titles.add(title);
    descriptions.add(description);
    const schemas = [
      ...html.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
      ),
    ];
    assert(schemas.length >= 3, path);
    assert(listed.has(canonical), path);
    const lesson = schemas
      .map((m) => JSON.parse(m[1]))
      .find((d) => d["@type"] === "Article");
    assert.equal(lesson.mainEntityOfPage["@id"], canonical);
    assert.equal(lesson.isAccessibleForFree, true);
    assert(
      lesson.articleSection &&
        lesson.wordCount > 0 &&
        lesson.dateModified >= lesson.datePublished,
      path,
    );
    assert.equal(
      lesson.hasPart.length,
      html.match(/<article id="section-\d+"/g)?.length,
      path,
    );
    for (const part of lesson.hasPart) {
      const target = new URL(part.url).hash.slice(1);
      assert(
        html.includes('id="' + target + '"') &&
          html.includes('href="#' + target + '"'),
        path,
      );
    }
    assert(
      html.includes(
        'property="og:image" content="' +
          new URL(canonical).origin +
          "/share" +
          path +
          '"',
      ),
      path,
    );
    const png = readFileSync(root + "/share" + path + ".body");
    assert.equal(png.toString("ascii", 1, 4), "PNG");
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
  }
  console.log(count, kind, "passed editorial checks");
}
