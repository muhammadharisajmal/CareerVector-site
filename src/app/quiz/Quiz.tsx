"use client";
import { useState } from "react";
import Link from "next/link";
import { SaveRole, type Role } from "@/components/Progress";
import { domains } from "@/data/domains";

const prompts = [
  [
    "Which area are you most curious about?",
    ...Array.from(new Set(Object.values(domains))),
  ],
  [
    "What would you enjoy making?",
    "An app or website",
    "A report or prediction",
    "A reliable service",
    "A design or story",
    "A plan for a team",
  ],
  [
    "What sounds most satisfying?",
    "Writing code",
    "Finding patterns",
    "Fixing a problem",
    "Understanding people",
    "Explaining an idea",
  ],
  [
    "What would you like to practice?",
    "Programming",
    "Statistics and spreadsheets",
    "Networks and infrastructure",
    "Design and writing",
    "Planning and communication",
  ],
  [
    "Which project would you pick?",
    "Launch a mobile tool",
    "Analyze a dataset",
    "Keep a service running",
    "Improve a user experience",
    "Coordinate a launch",
  ],
];
// Each digit identifies an option (one-based) in the four activity questions.
const profiles: Record<string, string> = {
  "software-developer": "1113",
  "frontend-developer": "1414",
  "backend-developer": "1313",
  "full-stack-developer": "1114",
  "mobile-developer": "1111",
  "qa-engineer": "1314",
  "data-analyst": "2222",
  "data-scientist": "2212",
  "machine-learning-engineer": "2112",
  "ai-engineer": "2111",
  "data-engineer": "2312",
  "cybersecurity-analyst": "3233",
  "security-engineer": "3313",
  "devops-engineer": "3133",
  "cloud-engineer": "3331",
  "solutions-architect": "3533",
  "site-reliability-engineer": "3333",
  "database-administrator": "3322",
  "network-engineer": "3335",
  "ux-ui-designer": "4444",
  "product-designer": "4441",
  "product-manager": "5454",
  "project-manager": "5555",
  "technical-writer": "4543",
  "business-analyst": "5252",
  "systems-analyst": "5353",
  "digital-marketer": "4255",
  "seo-specialist": "4242",
  "content-strategist": "4545",
  "it-support-specialist": "3353",
};
export default function Quiz({ roles }: { roles: Role[] }) {
  const [answers, set] = useState<number[]>([]);
  const n = answers.length;
  const q = prompts[n];
  const ranked = roles
    .map((role) => {
      const matches = answers.map((a, i) =>
        i === 0
          ? domains[role.slug] === prompts[0][a]
          : Number(profiles[role.slug][i - 1]) === a,
      );
      const score = matches.reduce(
        (sum, m, i) => sum + (m ? (i === 0 ? 3 : 1) : 0),
        0,
      );
      return {
        role,
        score,
        reasons: answers
          .map((a, i) => (matches[i] ? prompts[i][a] : ""))
          .filter(Boolean),
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  return (
    <div className="cv-wrap">
      <p className="text-sky-300 uppercase tracking-widest text-xs font-bold mb-4">
        Career finder · 5 questions
      </p>
      <h1>{q ? "What fits you?" : "Three paths to explore"}</h1>
      <div aria-live="polite">
        {q ? (
          <section className="cv-panel space-y-6 quiz-panel">
            <div className="flex gap-2">
              {prompts.map((p, i) => (
                <div
                  key={p[0]}
                  className={
                    "h-1.5 rounded-full flex-1 " +
                    (i <= n ? "bg-sky-400" : "bg-slate-700")
                  }
                />
              ))}
            </div>
            <h2 className="text-xl font-bold text-white">
              {n + 1}. {q[0]}
            </h2>
            <div key={n} className="enter grid sm:grid-cols-2 gap-3">
              {q.slice(1).map((option, i) => (
                <button
                  key={option}
                  className="cv-choice"
                  onClick={() => set([...answers, i + 1])}
                >
                  <span className="text-sky-300">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {option}
                </button>
              ))}
            </div>
          </section>
        ) : (
          <section className="space-y-4">
            <p>
              Your preferred field counts for three points. Each matching
              activity adds one. These suggestions reflect your interests and do
              not measure aptitude. Ties follow directory order.
            </p>
            <Link
              className="cv-primary"
              href={
                "/compare?a=" +
                ranked[0].role.slug +
                "&b=" +
                ranked[1].role.slug
              }
            >
              Compare the first two →
            </Link>
            {ranked.map(({ role: r, score, reasons }) => (
              <article key={r.slug} className="cv-panel space-y-4 match enter">
                <p className="text-sky-300 text-sm">
                  {score}/7 points ·{" "}
                  {reasons.join(" · ") || "Another option to consider"}
                </p>
                <Link
                  href={"/careers/" + r.slug}
                  className="inline-block text-white font-bold text-xl"
                >
                  {r.title} ↗
                </Link>
                <p>{r.summary}</p><p className="text-teal-200 text-sm">{r.level} · {r.time}</p><p>{r.task}</p>
                <p>
                  Start with <strong>{r.first}</strong>
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link className="cv-primary" href={"/roadmaps/" + r.map}>
                    Start roadmap →
                  </Link>
                  <SaveRole slug={r.slug} />
                </div>
              </article>
            ))}
            <button className="cv-action" onClick={() => set([])}>
              Start again
            </button>
          </section>
        )}
      </div>
      <div className="flex gap-6 mt-6 items-center">
        {n > 0 && (
          <button onClick={() => set(answers.slice(0, -1))}>← Back</button>
        )}
        <Link className="text-sky-300" href="/careers">
          Browse all careers
        </Link>
      </div>
    </div>
  );
}
