"use client";

import { Calendar, Video, FileText, CheckCircle, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const meetings = [
  {
    id: 1,
    title: "Sprint Planning",
    date: new Date(Date.now() - 2 * 60 * 60 * 1000),
    duration: "45 min",
    summary: "Q1 roadmap, auth tasks, API review.",
    actions: [
      { title: "Implement JWT auth", assignee: "John", status: "pending" },
      { title: "Review API docs", assignee: "Jane", status: "in-progress" },
    ],
    participants: 4,
  },
  {
    id: 2,
    title: "Code Review Discussion",
    date: new Date(Date.now() - 24 * 60 * 60 * 1000),
    duration: "30 min",
    summary: "PR #123 reviewed and approved.",
    actions: [{ title: "Fix lint errors", assignee: "Mike", status: "completed" }],
    participants: 2,
  },
];

export default function MeetingsPage() {
  return (
    <div className="space-y-6 pb-24 lg:pb-0">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Meetings & Action Items
          </h1>
          <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
            Summaries and action item tracking.
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg bg-[#0052cc] px-4 py-2 text-sm font-medium text-white hover:bg-[#0747a6]"
        >
          <Video className="h-4 w-4" />
          Schedule Meeting
        </button>
      </div>

      <div className="space-y-6">
        {meetings.map((m) => (
          <div
            key={m.id}
            className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/50">
                <Calendar className="h-6 w-6 text-[#0052cc] dark:text-blue-400" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-zinc-900 dark:text-white">
                  {m.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {formatDistanceToNow(m.date, { addSuffix: true })} · {m.duration} · {m.participants} participants
                </p>
                <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800/50">
                  <h4 className="flex items-center gap-2 font-medium text-zinc-900 dark:text-white">
                    <FileText className="h-4 w-4" />
                    Summary
                  </h4>
                  <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                    {m.summary}
                  </p>
                </div>
                <div className="mt-4">
                  <h4 className="font-medium text-zinc-900 dark:text-white">
                    Action Items
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {m.actions.map((a, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-between rounded-lg border border-zinc-200 p-3 dark:border-zinc-700"
                      >
                        <div className="flex items-center gap-3">
                          {a.status === "completed" ? (
                            <CheckCircle className="h-5 w-5 text-emerald-600" />
                          ) : (
                            <Clock className="h-5 w-5 text-zinc-400" />
                          )}
                          <div>
                            <p className="font-medium text-zinc-900 dark:text-white">
                              {a.title}
                            </p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">
                              {a.assignee}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
                          {a.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
