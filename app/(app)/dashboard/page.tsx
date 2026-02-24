"use client";

import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { TeamOverview } from "@/components/dashboard/TeamOverview";

export default function DashboardPage() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-5 pb-24 lg:pb-0">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
          {greeting}, John
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Here’s what’s happening in your project.
        </p>
      </div>

      <DashboardStats />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <RecentActivity />
          <QuickActions />
        </div>
        <div className="space-y-5">
          <TeamOverview />
          <div className="rounded border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
              AI Insights
            </h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Team velocity is up 12% this week. 3 PRs awaiting your review.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
