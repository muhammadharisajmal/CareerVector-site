"use client";
import { useState } from "react";
import Link from "next/link";
import { SaveRole, type Role } from "@/components/Progress";
export default function Compare({
  roles,
  initial,
}: {
  roles: Role[];
  initial: string[];
}) {
  const [pair, set] = useState(initial);
  const selected = pair.map((s) => roles.find((r) => r.slug === s)!);
  const common = selected[0].skills.filter((x) =>
    selected[1].skills.includes(x),
  );
  return (
    <div className="cv-wrap space-y-6">
      <h1>Compare careers</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {selected.map((r, i) => (
          <label key={i} className="text-sm">
            Career {i + 1}
            <select
              className="mt-2 w-full bg-slate-900 border border-slate-600 rounded-xl p-3 text-white font-bold"
              value={r.slug}
              onChange={(e) => {
                const next = pair.map((v, j) => (j === i ? e.target.value : v));
                set(next);
                window.history.replaceState(
                  null,
                  "",
                  "?a=" + next[0] + "&b=" + next[1],
                );
              }}
            >
              {roles.map((x) => (
                <option
                  key={x.slug}
                  value={x.slug}
                  disabled={pair[1 - i] === x.slug}
                >
                  {x.title}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <p aria-live="polite" className="text-sky-300">
        Shared core skills ·{" "}
        {common.join(" · ") || "No overlap in the listed core skills"}
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        {selected.map((r) => (
          <section key={r.slug} className="cv-panel space-y-5">
            <Link
              className="text-xl text-white font-bold"
              href={"/careers/" + r.slug}
            >
              {r.title} ↗
            </Link>
            <p>{r.summary}</p>
            <p>
              <strong className="block text-white">Core skills</strong>
              {r.skills.join(" · ")}
            </p>
            <p>
              <strong className="block text-white">Typical task</strong>
              {r.task}
            </p>
            <p>
              <strong className="block text-white">First milestone</strong>
              {r.first}
            </p>
            <p>
              {r.level} · {r.count} milestones
              <br />
              Estimated study time · {r.time}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link className="cv-primary" href={"/roadmaps/" + r.map}>
                Roadmap →
              </Link>
              <SaveRole slug={r.slug} />
            </div>
          </section>
        ))}
      </div>
      <Link className="inline-block text-sky-300" href="/quiz">
        Unsure where to start? Take the quiz →
      </Link>
    </div>
  );
}
