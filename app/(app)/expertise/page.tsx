"use client";

import { useState } from "react";
import { Search, Code, MessageSquare } from "lucide-react";

const experts = [
  {
    id: 1,
    name: "John Doe",
    role: "Senior Developer",
    tech: [
      { name: "React", pct: 95, commits: 234 },
      { name: "TypeScript", pct: 92, commits: 189 },
    ],
    totalCommits: 579,
    reviews: 45,
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Full Stack",
    tech: [
      { name: "Python", pct: 93, commits: 198 },
      { name: "Django", pct: 90, commits: 167 },
    ],
    totalCommits: 499,
    reviews: 38,
  },
  {
    id: 3,
    name: "Mike Johnson",
    role: "DevOps",
    tech: [
      { name: "Kubernetes", pct: 91, commits: 145 },
      { name: "Docker", pct: 89, commits: 178 },
    ],
    totalCommits: 446,
    reviews: 52,
  },
];

export default function ExpertisePage() {
  const [q, setQ] = useState("");

  return (
    <div className="space-y-6 pb-24 lg:pb-0">
      <div>
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
          Expertise Mapping
        </h1>
        <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
          Find team members by technology or skill.
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by technology..."
          className="w-full rounded-lg border border-zinc-200 bg-white py-2.5 pl-10 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#0052cc] focus:outline-none focus:ring-1 focus:ring-[#0052cc] dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {experts.map((e) => (
          <div
            key={e.id}
            className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0052cc] text-lg font-bold text-white">
                  {e.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">
                    {e.name}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {e.role}
                  </p>
                  <div className="mt-2 flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Code className="h-4 w-4" />
                      {e.totalCommits}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4" />
                      {e.reviews}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {e.tech.map((t) => (
                <div key={t.name}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-zinc-900 dark:text-white">
                      {t.name}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {t.commits} commits · {t.pct}%
                    </span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                    <div
                      className="h-full rounded-full bg-[#0052cc]"
                      style={{ width: `${t.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-2">
              <button
                type="button"
                className="rounded-lg bg-[#0052cc] px-4 py-2 text-sm font-medium text-white hover:bg-[#0747a6]"
              >
                Request Review
              </button>
              <button
                type="button"
                className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
              >
                Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
