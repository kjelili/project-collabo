"use client";

import { MessageSquare, Code, Users, TrendingUp } from "lucide-react";

const stats = [
  { name: "Messages", value: "1,234", change: "+12%", icon: MessageSquare },
  { name: "Reviews", value: "45", change: "+8%", icon: Code },
  { name: "Team", value: "28", change: "+2", icon: Users },
  { name: "Productivity", value: "87%", change: "+5%", icon: TrendingUp },
];

export function DashboardStats() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.name}
          className="min-w-0 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {s.name}
          </p>
          <p className="mt-1 text-xl font-semibold text-zinc-900 dark:text-white">
            {s.value}
          </p>
          <p className="mt-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {s.change}
          </p>
        </div>
      ))}
    </div>
  );
}
