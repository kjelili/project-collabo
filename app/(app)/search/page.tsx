"use client";

import { useState } from "react";
import { Search as SearchIcon, Code, MessageSquare, FileText, GitBranch } from "lucide-react";

const results = [
  {
    id: 1,
    type: "code",
    title: "Authentication Middleware",
    snippet: "JWT token validation and user authentication...",
    meta: "TypeScript · src/middleware/auth.ts",
    icon: Code,
  },
  {
    id: 2,
    type: "discussion",
    title: "API Design Patterns",
    snippet: "RESTful API best practices...",
    meta: "Slack #backend",
    icon: MessageSquare,
  },
  {
    id: 3,
    type: "document",
    title: "Architecture Documentation",
    snippet: "System architecture overview...",
    meta: "Workspace",
    icon: FileText,
  },
  {
    id: 4,
    type: "pr",
    title: "PR #123: Add user authentication",
    snippet: "JWT-based authentication system...",
    meta: "Open",
    icon: GitBranch,
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  return (
    <div className="space-y-6 pb-24 lg:pb-0">
      <div>
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
          Search & Knowledge
        </h1>
        <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
          Search across code, discussions, and docs.
        </p>
      </div>

      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="w-full rounded-lg border border-zinc-200 bg-white py-2.5 pl-10 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#0052cc] focus:outline-none focus:ring-1 focus:ring-[#0052cc] dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500"
        />
      </div>

      <div className="space-y-3">
        {results.map((r) => (
          <div
            key={r.id}
            className="rounded-lg border border-zinc-200 bg-white p-4 transition-shadow hover:shadow dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                <r.icon className="h-5 w-5 text-[#0052cc] dark:text-blue-400" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-medium text-zinc-900 dark:text-white">
                  {r.title}
                </h3>
                <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">
                  {r.snippet}
                </p>
                <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {r.meta}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
