import { Plan } from "@/components/Progress";
import { roles } from "@/data/roles";
import { roadmaps } from "@/data/roadmaps";
export const metadata = {
  title: "My plan",
  robots: { index: false },
  alternates: { canonical: "/plan" },
};
export default function Page() {
  return (
    <div className="cv-wrap">
      <h1>My plan</h1>
      <Plan
        roles={roles.concat(
          roadmaps
            .filter((m) => !roles.some((r) => r.map === m.slug))
            .map((m) => ({
              ...roles.find((r) => r.slug === m.targetCareerSlug)!,
              title: m.title,
              map: m.slug,
              count: m.steps.length,
            })),
        )}
      />
    </div>
  );
}
