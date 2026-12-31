"use client";
import { useEffect, useRef, useState } from "react";
export function ProgressLine() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const lesson = document.querySelector("[data-reading]");
    function update() {
      if (!lesson || !bar.current) return;
      const bottom = lesson.getBoundingClientRect().bottom + window.scrollY;
      const fraction = Math.min(
        1,
        window.scrollY / Math.max(1, bottom - window.innerHeight),
      );
      bar.current.style.transform = "scaleX(" + fraction + ")";
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <div
      ref={bar}
      aria-hidden="true"
      className="fixed top-20 left-0 w-full z-30 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-blue-600 to-cyan-300"
    />
  );
}
export function Example({ text }: { text: string }) {
  const [status, set] = useState("Copy code");
  return (
    <div className="bg-slate-950 rounded-2xl border border-slate-700 overflow-hidden">
      <div className="flex justify-end border-b border-slate-800">
        <button
          type="button"
          aria-live="polite"
          className="text-sky-300 px-4 py-2 text-sm"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              set("Copied");
            } catch {
              set("Select the code to copy");
            }
            setTimeout(() => set("Copy code"), 2200);
          }}
        >
          {status}
        </button>
      </div>
      <pre
        tabIndex={0}
        className="overflow-x-auto text-sky-100 p-4 text-sm leading-7"
      >
        <code>{text}</code>
      </pre>
    </div>
  );
}
export function CheckAnswer({
  item,
}: {
  item: { question: string; answer: string };
}) {
  const [open, set] = useState(false);
  return (
    <section id="practice" className="cv-panel scroll-mt-24 space-y-5">
      <p className="text-xs text-sky-300 font-bold tracking-widest uppercase">
        Check your understanding
      </p>
      <h2 className="text-xl leading-snug font-bold text-white">
        {item.question}
      </h2>
      <button
        type="button"
        className="cv-action"
        aria-expanded={open}
        aria-controls="worked-answer"
        onClick={() => set(!open)}
      >
        {open ? "Hide explanation" : "Show worked answer"}
      </button>
      <div
        id="worked-answer"
        hidden={!open}
        className="border-l-2 border-sky-400 pl-5 text-slate-200 leading-8"
      >
        {item.answer}
      </div>
    </section>
  );
}
