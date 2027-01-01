import { getAbsoluteUrl } from "./site";
import type { Article, Guide } from "@/types";

export function lessonDetails(item: Article | Guide, url: string) {
  const words = [
    ...item.sections.map((s) => s.body),
    ...(item.faqs ?? []).flatMap((f) => [f.question, f.answer]),
    item.checkpoint.question,
    item.checkpoint.answer,
  ]
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return {
    "@id": url + "#article",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: item.category,
    isAccessibleForFree: true,
    wordCount: words,
    timeRequired: "PT" + Math.ceil(words / 180) + "M",
    isPartOf: {
      "@type": "WebSite",
      name: "CareerVector",
      url: getAbsoluteUrl("/"),
    },
    hasPart: item.sections.map((s, i) => ({
      "@type": "WebPageElement",
      name: s.heading,
      url: url + "#section-" + i,
    })),
  };
}

export function directory(
  kind: "articles" | "guides",
  title: string,
  rows: { title: string; slug: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url: getAbsoluteUrl("/" + kind),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: rows.length,
      itemListElement: rows.map(({ title, slug }, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: title,
        url: getAbsoluteUrl("/" + kind + "/" + slug),
      })),
    },
  };
}
