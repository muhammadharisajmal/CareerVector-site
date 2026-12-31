"use client";
import { useState } from "react";
export default function Feedback() {
  const [topic, setTopic] = useState("Content correction");
  const [body, setBody] = useState("");
  const url =
    "https://github.com/muhammadharisajmal/CareerVector-site/issues/new?" +
    new URLSearchParams({ title: topic, body: body.trim() });
  return (
    <form
      className="cv-panel space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (body.trim().length >= 10) window.location.assign(url);
      }}
    >
      <h2 className="text-xl font-bold text-white">Prepare public feedback</h2>
      <p>
        This opens a draft on GitHub. Sign in and review it before posting
        publicly. Leave out names, email addresses, private data and security
        details.
      </p>
      <label className="block">
        Topic
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 w-full rounded-xl bg-slate-900 border border-slate-600 p-3"
        >
          {[
            "Content correction",
            "Broken link",
            "Feature suggestion",
            "General question",
          ].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label className="block">
        Page and feedback
        <textarea
          className="mt-2 w-full rounded-xl bg-slate-900 border border-slate-600 p-3"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={5}
          minLength={10}
          maxLength={450}
          required
        />
      </label>
      <button
        disabled={body.trim().length < 10}
        className="cv-primary disabled:opacity-50"
      >
        Review on GitHub ↗
      </button>{" "}
      <small>{body.length}/450 · Minimum 10 characters</small>
    </form>
  );
}
