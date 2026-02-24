"use client";

import { formatDistanceToNow } from "date-fns";
import { GitBranch, MessageSquare, Code, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";

const activities = [
  {
    id: 1,
    key: "PR-123",
    title: "Add authentication middleware",
    user: "John Doe",
    time: new Date(Date.now() - 15 * 60 * 1000),
    icon: GitBranch,
    href: "/reviews",
    status: "In progress",
  },
  {
    id: 2,
    key: "MSG-45",
    title: "Discussion: API design patterns",
    user: "Jane Smith",
    time: new Date(Date.now() - 30 * 60 * 1000),
    icon: MessageSquare,
    href: "/messages",
    status: "Open",
  },
  {
    id: 3,
    key: "PR-122",
    title: "Code review completed",
    user: "Mike Johnson",
    time: new Date(Date.now() - 45 * 60 * 1000),
    icon: Code,
    href: "/reviews",
    status: "Done",
  },
  {
    id: 4,
    key: "DOC-8",
    title: "Architecture docs updated",
    user: "Sarah Williams",
    time: new Date(Date.now() - 60 * 60 * 1000),
    icon: FileText,
    href: "/workspaces",
    status: "Done",
  },
];

export function RecentActivity() {
  return (
    <div className="rounded border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
          Recent activity
        </h2>
        <Link
          href="/activity"
          className="text-sm font-medium text-[#0052cc] hover:underline dark:text-blue-400"
        >
          View all
        </Link>
      </div>
      <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {activities.map((a) => (
          <li key={a.id}>
            <Link
              href={a.href}
              className="flex items-center gap-3 px-4 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#deebff] text-[#0052cc] dark:bg-blue-900/40 dark:text-blue-400">
                <a.icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-sm">
                  <span className="font-medium text-zinc-500 dark:text-zinc-400">
                    {a.key}
                  </span>
                  <span className="font-medium text-zinc-900 dark:text-white">
                    {a.title}
                  </span>
                </p>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {a.user} · {formatDistanceToNow(a.time, { addSuffix: true })}
                </p>
              </div>
              <span className="shrink-0 rounded bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
                {a.status}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-zinc-300 dark:text-zinc-600" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
