import Quiz from "./Quiz";
import { roles } from "@/data/roles";
export const metadata = {
  title: "Find my tech career",
  description:
    "Answer five questions to explore careers, compare skills and choose your first project.",
  alternates: { canonical: "/quiz" },
};
export default function Page() {
  return <Quiz roles={roles} />;
}
