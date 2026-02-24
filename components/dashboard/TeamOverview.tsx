"use client";

import { Code, MessageSquare, ArrowRight } from "lucide-react";
import Link from "next/link";

const members = [
  { id: 1, name: "John Doe", role: "Senior Dev", commits: 45, reviews: 12 },
  { id: 2, name: "Jane Smith", role: "Full Stack", commits: 38, reviews: 8 },
  { id: 3, name: "Mike Johnson", role: "DevOps", commits: 22, reviews: 15 },
  { id: 4, name: "Sarah Williams", role: "Frontend", commits: 52, reviews: 10 },
];

export function TeamOverview() {
  return (
    <div className="rounded border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
          Team
        </h2>
        <Link
          href="/expertise"
          className="text-sm font-medium text-[#0052cc] hover:underline dark:text-blue-400"
        >
          View all
        </Link>
      </div>
      <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {members.map((m) => (
          <li
            key={m.id}
            className="flex items-center justify-between px-4 py-2.5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0052cc] text-xs font-semibold text-white">
                {m.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-900 dark:text-white">
                  {m.name}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {m.role}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1">
                <Code className="h-3.5 w-3.5" />
                {m.commits}
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare className="h-3.5 w-3.5" />
                {m.reviews}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
