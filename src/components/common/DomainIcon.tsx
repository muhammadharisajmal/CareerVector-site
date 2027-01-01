import {
  Braces,
  ChartNoAxesCombined,
  Cloud,
  Layers,
  Megaphone,
  PenTool,
  ShieldCheck,
  BriefcaseBusiness,
} from "lucide-react";
const icons = {
  Software: Braces,
  "Data & AI": ChartNoAxesCombined,
  Design: PenTool,
  "Product & Leadership": Layers,
  Security: ShieldCheck,
  "Cloud & Infrastructure": Cloud,
  "Marketing & Content": Megaphone,
  "IT & Business": BriefcaseBusiness,
};
export function DomainIcon({ name }: { name: string }) {
  const Icon = icons[name as keyof typeof icons] ?? Braces;
  return (
    <span
      className={"domain-icon tone-" + (Object.keys(icons).indexOf(name) % 4)}
    >
      <Icon aria-hidden size={21} />
    </span>
  );
}
