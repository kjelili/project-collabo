"use client";

import { FileText, Users, Clock, Plus } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const workspaces = [
  {
    id: 1,
    name: "Frontend Architecture",
    description: "Docs and decisions for frontend.",
    members: 8,
    documents: 12,
    updated: new Date(Date.now() - 3 * 60 * 60 * 1000),
    project: "Project Alpha",
  },
  {
    id: 2,
    name: "API Design",
    description: "API specs and patterns.",
    members: 6,
    documents: 15,
    updated: new Date(Date.now() - 12 * 60 * 60 * 1000),
    project: "Project Beta",
  },
];

export default function WorkspacesPage() {
  return (
    <div className="space-y-6 pb-24 lg:pb-0">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Workspaces
          </h1>
          <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
            Shared docs with version control.
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg bg-[#0052cc] px-4 py-2 text-sm font-medium text-white hover:bg-[#0747a6]"
        >
          <Plus className="h-4 w-4" />
          New Workspace
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {workspaces.map((w) => (
          <div
            key={w.id}
            className="rounded-lg border border-zinc-200 bg-white p-6 transition-shadow hover:shadow dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#0052cc] text-white">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-zinc-900 dark:text-white">
              {w.name}
            </h3>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">
              {w.description}
            </p>
            <div className="mt-4 flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {w.members}
              </span>
              <span className="flex items-center gap-1">
                <FileText className="h-4 w-4" />
                {w.documents}
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-zinc-700">
              <span className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                <Clock className="h-3 w-3" />
                {formatDistanceToNow(w.updated, { addSuffix: true })}
              </span>
              <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
                {w.project}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
