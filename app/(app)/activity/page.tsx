"use client";

import { GitBranch, MessageSquare, Code, FileText, CheckCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const activities = [
  {
    id: 1,
    key: "PR-123",
    type: "pr",
    title: "New PR assigned",
    desc: "Add auth middleware",
    icon: GitBranch,
    time: new Date(Date.now() - 15 * 60 * 1000),
    read: false,
  },
  {
    id: 2,
    key: "MSG-12",
    type: "message",
    title: "Mentioned in discussion",
    desc: "API design patterns",
    icon: MessageSquare,
    time: new Date(Date.now() - 30 * 60 * 1000),
    read: false,
  },
  {
    id: 3,
    key: "PR-122",
    type: "review",
    title: "Code review completed",
    desc: "PR #122 approved",
    icon: CheckCircle,
    time: new Date(Date.now() - 60 * 60 * 1000),
    read: true,
  },
  {
    id: 4,
    key: "DOC-8",
    type: "document",
    title: "Document updated",
    desc: "Architecture docs",
    icon: FileText,
    time: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: true,
  },
];

export default function ActivityPage() {
  const unread = activities.filter((a) => !a.read).length;

  return (
    <div className="space-y-4 pb-24 lg:pb-0">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Activity
          </h1>
          <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
            All project updates and notifications
          </p>
        </div>
        {unread > 0 && (
          <span className="rounded bg-[#deebff] px-2.5 py-0.5 text-xs font-medium text-[#0052cc] dark:bg-blue-900/40 dark:text-blue-400">
            {unread} unread
          </span>
        )}
      </div>

      <div className="rounded border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {activities.map((a) => (
            <li
              key={a.id}
              className={`flex items-start gap-4 px-4 py-3 ${
                !a.read ? "bg-blue-50/50 dark:bg-blue-950/20" : ""
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#deebff] text-[#0052cc] dark:bg-blue-900/40 dark:text-blue-400">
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
                  {!a.read && (
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#0052cc]" />
                  )}
                </p>
                <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                  {a.desc}
                </p>
                <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
                  {formatDistanceToNow(a.time, { addSuffix: true })}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
