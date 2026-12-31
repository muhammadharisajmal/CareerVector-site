import { roles } from "@/data/roles";
import Compare from "./Compare";
export const metadata = {
  title: "Compare tech careers",
  description:
    "Compare skills, starter tasks and learning paths for two technology roles.",
  alternates: { canonical: "/compare" },
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ a?: string; b?: string }>;
}) {
  const { a, b } = await searchParams;
  const left = roles.find((r) => r.slug === a) || roles[1];
  const right =
    roles.find((r) => r.slug === b && r !== left) ||
    roles.find((r) => r !== left && r.slug === "backend-developer") ||
    roles[0];
  return (
    <Compare
      key={left.slug + right.slug}
      roles={roles}
      initial={[left.slug, right.slug]}
    />
  );
}
