import Link from "next/link";
import { guides } from "@/data/guides";
import { articles } from "@/data/articles";
import { roadmaps } from "@/data/roadmaps";
import type { Guide, Article } from "@/types";
export function ReadingLinks({
  item,
  kind,
}: {
  item: Guide | Article;
  kind: string;
}) {
  const links = [
    ...guides
      .filter((g) => item.relatedGuideSlugs?.includes(g.slug))
      .map((g) => ({
        href: "/guides/" + g.slug,
        title: g.title,
        type: "Workshop",
      })),
    ...roadmaps
      .filter((m) => item.relatedRoadmapSlugs?.includes(m.slug))
      .map((m) => ({
        href: "/roadmaps/" + m.slug,
        title: m.title,
        type: "Learning path",
      })),
    ...(kind === "guides"
      ? articles
          .filter((a) => item.relatedArticleSlugs?.includes(a.slug))
          .map((a) => ({
            href: "/articles/" + a.slug,
            title: a.title,
            type: "Article",
          }))
      : []),
  ];
  return (
    <section className="cv-panel space-y-5">
      <h2 className="text-xl font-bold">Continue learning</h2>
      <div className="grid sm:grid-cols-2 gap-3">
        {links.slice(0, 4).map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-xl bg-slate-950/70 p-4 hover:bg-blue-950 border border-slate-700"
          >
            <span className="block text-xs text-sky-300 mb-1">{l.type} →</span>
            {l.title}
          </Link>
        ))}
      </div>
      <div className="flex gap-3 justify-between flex-wrap text-sm text-slate-300">
        <a className="underline text-sky-300" href={item.reference}>
          Further reading ·{" "}
          {new URL(item.reference).hostname.replace("www.", "")} ↗
        </a>
        <Link href="/contact">Suggest a correction →</Link>
      </div>
    </section>
  );
}
