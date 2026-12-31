import { ImageResponse } from "next/og";
import { guides } from "@/data/guides";
import { articles } from "@/data/articles";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...guides.map((g) => ({ kind: "guides", slug: g.slug })),
    ...articles.map((a) => ({ kind: "articles", slug: a.slug })),
  ];
}
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ kind: string; slug: string }> },
) {
  const { kind, slug } = await params;
  const item = (kind === "guides" ? guides : articles).find(
    (x) => x.slug === slug,
  );
  if (!item) return new Response(null, { status: 404 });
  const tint = kind === "guides" ? "#67e8f9" : "#a5b4fc";
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 68,
        flexDirection: "column",
        background: "linear-gradient(120deg,#080e1f,#162e5c)",
        color: "white",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 38,
          fontWeight: 700,
        }}
      >
        <svg width="62" height="62" viewBox="0 0 62 62">
          <rect width="62" height="62" rx="15" fill="#2563eb" />
          <path
            d="M14 41L31 24L48 41M23 21L31 13L39 21"
            fill="none"
            stroke="white"
            strokeWidth="4"
          />
        </svg>
        <span style={{ marginLeft: 18 }}>CareerVector</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: item.title.length > 70 ? 62 : 70,
          fontWeight: 700,
          letterSpacing: "-2px",
          maxWidth: 1060,
          lineHeight: 1.1,
        }}
      >
        {item.title}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid #385784",
          paddingTop: 26,
          fontSize: 28,
          color: tint,
        }}
      >
        <span>{item.category}</span>
        <span>{kind === "guides" ? "Practical guide" : "Career article"}</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
