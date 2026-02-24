"use client";

import { useState } from "react";
import { Github, GitBranch, MessageSquare, CheckCircle, XCircle } from "lucide-react";

const list = [
  { id: 1, name: "GitHub", desc: "Repos, PRs, commits.", icon: Github, connected: true },
  { id: 2, name: "GitLab", desc: "Merge requests, CI/CD.", icon: GitBranch, connected: false },
  { id: 3, name: "Slack", desc: "Messages and channels.", icon: MessageSquare, connected: true },
  { id: 4, name: "Jira", desc: "Issues and sprints.", icon: CheckCircle, connected: true },
];

export default function IntegrationsPage() {
  const [items, setItems] = useState(list);

  const toggle = (id: number) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, connected: !i.connected } : i))
    );
  };

  return (
    <div className="space-y-6 pb-24 lg:pb-0">
      <div>
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
          Integrations
        </h1>
        <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
          Connect GitHub, Slack, Jira, and more.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((i) => (
          <div
            key={i.id}
            className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                <i.icon className="h-6 w-6 text-zinc-500 dark:text-zinc-400" />
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  i.connected
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                    : "bg-zinc-100 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300"
                }`}
              >
                {i.connected ? (
                  <>
                    <CheckCircle className="inline h-3 w-3" /> Connected
                  </>
                ) : (
                  <>
                    <XCircle className="inline h-3 w-3" /> Connect
                  </>
                )}
              </span>
            </div>
            <h3 className="mt-4 font-medium text-zinc-900 dark:text-white">
              {i.name}
            </h3>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              {i.desc}
            </p>
            <button
              type="button"
              onClick={() => toggle(i.id)}
              className="mt-4 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            >
              {i.connected ? "Disconnect" : "Connect"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
