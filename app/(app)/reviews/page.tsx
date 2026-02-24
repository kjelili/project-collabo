"use client";

import { CheckCircle, XCircle, Clock, Filter } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";

const reviews = [
  {
    id: 1,
    key: "PR-123",
    title: "Add authentication middleware",
    status: "open",
    author: "John Doe",
    reviewer: "Jane Smith",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    suggestions: ["Add rate limiting", "Use env for JWT secret"],
    files: 5,
    add: 234,
    del: 12,
  },
  {
    id: 2,
    key: "PR-122",
    title: "Refactor API routes",
    status: "approved",
    author: "Mike Johnson",
    reviewer: "John Doe",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    suggestions: [],
    files: 8,
    add: 456,
    del: 189,
  },
];

const statusConfig = {
  open: {
    label: "In progress",
    icon: Clock,
    bg: "bg-[#deebff] text-[#0052cc] dark:bg-blue-900/40 dark:text-blue-400",
  },
  approved: {
    label: "Done",
    icon: CheckCircle,
    bg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  },
  "changes-requested": {
    label: "To do",
    icon: XCircle,
    bg: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  },
} as const;

export default function ReviewsPage() {
  return (
    <div className="space-y-4 pb-24 lg:pb-0">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Code Reviews
          </h1>
          <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
            Backlog and open PRs
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex items-center gap-2 rounded border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Filter className="h-4 w-4" />
            Filter
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-800/50">
                <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-400">
                  Key
                </th>
                <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-400">
                  Summary
                </th>
                <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-400">
                  Status
                </th>
                <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-400">
                  Assignee
                </th>
                <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-400">
                  Updated
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {reviews.map((r) => {
                const st =
                  statusConfig[r.status as keyof typeof statusConfig] ??
                  statusConfig.open;
                return (
                  <tr
                    key={r.id}
                    className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                  >
                    <td className="px-4 py-2.5">
                      <Link
                        href="#"
                        className="font-medium text-[#0052cc] hover:underline dark:text-blue-400"
                      >
                        {r.key}
                      </Link>
                    </td>
                    <td className="px-4 py-2.5">
                      <Link
                        href="#"
                        className="font-medium text-zinc-900 hover:text-[#0052cc] dark:text-white dark:hover:text-blue-400"
                      >
                        {r.title}
                      </Link>
                      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {r.author} → {r.reviewer} · {r.files} files · +
                        {r.add}/-{r.del}
                      </p>
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${st.bg}`}
                      >
                        <st.icon className="h-3 w-3" />
                        {st.label}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0052cc] text-[10px] font-semibold text-white">
                          {r.reviewer.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <span className="text-zinc-700 dark:text-zinc-300">
                          {r.reviewer}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-zinc-500 dark:text-zinc-400">
                      {formatDistanceToNow(r.createdAt, { addSuffix: true })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {reviews.some((r) => r.suggestions.length > 0) && (
        <div className="rounded border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-900/20">
          <h3 className="text-sm font-semibold text-amber-900 dark:text-amber-100">
            AI Suggestions (PR-123)
          </h3>
          <ul className="mt-2 list-inside list-disc space-y-0.5 text-sm text-amber-800 dark:text-amber-200">
            {reviews[0].suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
