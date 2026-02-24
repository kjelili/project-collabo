"use client";

import { Plus, Search, Users, Video, Sparkles } from "lucide-react";
import Link from "next/link";

const actions = [
  { name: "New workspace", icon: Plus, href: "/workspaces" },
  { name: "Search", icon: Search, href: "/search" },
  { name: "Find expert", icon: Users, href: "/expertise" },
  { name: "Schedule meeting", icon: Video, href: "/meetings" },
  { name: "AI Assistant", icon: Sparkles, href: "/search" },
];

export function QuickActions() {
  return (
    <div className="rounded border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <h2 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">
        Quick actions
      </h2>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {actions.map((a) => (
          <Link
            key={a.name}
            href={a.href}
            className="flex flex-col items-center gap-2 rounded border border-zinc-100 py-3 text-center transition-colors hover:border-[#0052cc]/30 hover:bg-blue-50/50 dark:border-zinc-800 dark:hover:border-blue-900/50 dark:hover:bg-blue-950/20"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded bg-[#deebff] text-[#0052cc] dark:bg-blue-900/40 dark:text-blue-400">
              <a.icon className="h-5 w-5" />
            </div>
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {a.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
