const labs: Record<
  string,
  { title: string; source: string; steps: string[][] }
> = {
  "how-to-learn-sql": {
    title: "How a left join keeps every student",
    source: "https://www.sqlite.org/lang_select.html",
    steps: [
      ["Students", "Ali · Sara · Noor"],
      ["Matched loan IDs", "Ali 10, 11 · Sara 12 · Noor NULL"],
      ["COUNT(l.id)", "Ali 2 · Sara 1 · Noor 0"],
    ],
  },
  "how-to-learn-python": {
    title: "One dictionary, three updates",
    source:
      "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
    steps: [
      ["Add SQL", "sql = 20"],
      ["Add Python", "sql = 20, python = 15"],
      ["Add “ sql ”", "sql = 30, python = 15"],
    ],
  },
  "how-to-become-a-software-developer": {
    title: "One copy, three requests",
    source:
      "https://docs.python.org/3/library/stdtypes.html#mapping-types-dict",
    steps: [
      ["A borrows B7", "Available → Loaned to A"],
      ["A tries again", "Same loan · No change"],
      ["B requests B7", "Declined · A keeps B7"],
    ],
  },
};
export function LabVisual({ slug }: { slug: string }) {
  const lab = labs[slug];
  if (!lab) return null;
  return (
    <figure className="cv-panel space-y-5">
      <figcaption className="font-bold text-white">{lab.title}</figcaption>
      <ol className="grid sm:grid-cols-3 gap-3">
        {lab.steps.map(([label, value], i) => (
          <li
            key={label}
            className="rounded-xl border border-slate-700 bg-slate-950 p-4"
          >
            <span className="text-xs font-mono text-sky-300">0{i + 1}</span>
            <strong className="block text-white my-2">{label}</strong>
            <span className="text-sm text-slate-300">{value}</span>
          </li>
        ))}
      </ol>
      <a
        className="text-sm text-sky-300 underline inline-block"
        href={lab.source}
      >
        Check the language reference ↗
      </a>
    </figure>
  );
}
