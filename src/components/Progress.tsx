"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";

const key = "cv-plan-v1";
let memory: string | undefined;
function read() {
  try {
    return memory ?? localStorage.getItem(key) ?? "[]";
  } catch {
    return memory ?? "[]";
  }
}
function subscribe(fn: () => void) {
  window.addEventListener("storage", fn);
  window.addEventListener("cv-change", fn);
  return () => {
    window.removeEventListener("storage", fn);
    window.removeEventListener("cv-change", fn);
  };
}
function usePlan() {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  let ids: string[] = [];
  try {
    const value = JSON.parse(raw);
    if (Array.isArray(value)) ids = value.filter((i) => typeof i === "string");
  } catch {}
  function toggle(id: string) {
    const updated = JSON.stringify(
      ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id],
    );
    try {
      localStorage.setItem(key, updated);
      memory = undefined;
    } catch {
      memory = updated;
    }
    window.dispatchEvent(new Event("cv-change"));
  }
  return { ids, toggle };
}
export function SaveRole({ slug }: { slug: string }) {
  const { ids, toggle } = usePlan();
  const saved = ids.includes(slug);
  return (
    <button
      className="cv-action"
      aria-pressed={saved}
      onClick={() => toggle(slug)}
    >
      {saved ? "✓ Saved · Remove" : "+ Save to my plan"}
    </button>
  );
}
export function Milestone({ slug, number }: { slug: string; number: number }) {
  const { ids, toggle } = usePlan();
  const id = slug + ":" + number;
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer text-sky-300 py-3 text-sm">
      <input
        className="w-5 h-5 accent-blue-500"
        type="checkbox"
        checked={ids.includes(id)}
        onChange={() => toggle(id)}
      />
      Step {number} complete
    </label>
  );
}
export function Meter({ slug, count }: { slug: string; count: number }) {
  const { ids } = usePlan();
  const done = ids.filter((x) => x.startsWith(slug + ":")).length;
  return (
    <div className="py-4 text-sm text-slate-300">
      <div className="flex justify-between">
        <span aria-live="polite">
          {done} of {count} complete {done === count ? "✓" : ""}
        </span>
        <Link className="text-sky-300" href="/plan">
          My plan →
        </Link>
      </div>
      <progress
        className="w-full h-2 accent-sky-400"
        aria-label="Roadmap progress"
        max={count}
        value={done}
      />
      {memory !== undefined && (
        <p>Storage unavailable. Progress lasts for this session only.</p>
      )}
    </div>
  );
}
export type Role = {
  title: string;
  slug: string;
  summary: string;
  level: string;
  skills: string[];
  map: string;
  time: string;
  count: number;
  first: string;
  task: string;
};
export function Plan({ roles }: { roles: Role[] }) {
  const { ids } = usePlan();
  const active = roles.filter(
    (r, i) =>
      (roles.findIndex((x) => x.slug === r.slug) === i &&
        ids.includes(r.slug)) ||
      ids.some((x) => x.startsWith(r.map + ":")),
  );
  return (
    <div className="space-y-5">
      <p>
        Saved roles and roadmaps you’ve started appear here. Progress stays in
        this browser.
      </p>
      {memory !== undefined && (
        <p>Storage unavailable. Changes are temporary.</p>
      )}
      {!active.length && (
        <div className="cv-panel">
          Start by saving a career or checking off a roadmap step.
        </div>
      )}
      {active.map((r) => (
        <article key={r.map} className="cv-panel">
          <Link
            className="text-xl font-bold text-white"
            href={"/careers/" + r.slug}
          >
            {r.title}
          </Link>
          <Meter slug={r.map} count={r.count} />
          <div className="flex gap-4 flex-wrap items-center">
            <Link className="cv-primary" href={"/roadmaps/" + r.map}>
              Open roadmap →
            </Link>
            <SaveRole slug={r.slug} />
          </div>
        </article>
      ))}
      <div className="flex flex-wrap gap-5 text-sky-300">
        <Link href="/quiz">Find my career →</Link>
        <Link href="/compare">Compare roles →</Link>
        <Link href="/careers">All careers →</Link>
      </div>
    </div>
  );
}
