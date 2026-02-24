"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Search,
  Users,
  MessageSquare,
  FileText,
  Code,
  GitBranch,
  Settings,
  Bell,
  Calendar,
  ChevronLeft,
  ChevronRight,
  LogOut,
  ClipboardList,
} from "lucide-react";

const nav = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, group: "overview" },
  { name: "Backlog", href: "/reviews", icon: ClipboardList, group: "project" },
  { name: "Search", href: "/search", icon: Search, group: "project" },
  { name: "Workspaces", href: "/workspaces", icon: FileText, group: "project" },
  { name: "Expertise", href: "/expertise", icon: Users, group: "people" },
  { name: "Messages", href: "/messages", icon: MessageSquare, group: "people" },
  { name: "Meetings", href: "/meetings", icon: Calendar, group: "plan" },
  { name: "Activity", href: "/activity", icon: Bell, group: "track" },
  { name: "Integrations", href: "/integrations", icon: GitBranch, group: "track" },
];

const groupLabels: Record<string, string> = {
  overview: "Overview",
  project: "Project",
  people: "People",
  plan: "Plan",
  track: "Track",
};

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  const handleSignOut = () => {
    router.push("/");
  };

  const byGroup = nav.reduce<Record<string, typeof nav>>((acc, item) => {
    const g = item.group;
    if (!acc[g]) acc[g] = [];
    acc[g].push(item);
    return acc;
  }, {});

  return (
    <>
      <aside
        className={`hidden bg-[#172b4d] transition-[width] duration-200 lg:flex lg:flex-col ${
          collapsed ? "w-[52px]" : "w-[260px]"
        }`}
      >
        <div
          className={`flex h-14 shrink-0 items-center border-b border-white/10 ${
            collapsed ? "justify-center px-0" : "px-4"
          }`}
        >
          <Link href="/dashboard" className="flex items-center gap-2.5 text-white">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#0052cc]">
              <span className="text-sm font-bold">P</span>
            </div>
            {!collapsed && (
              <span className="text-[15px] font-semibold">Project Collabo</span>
            )}
          </Link>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto py-3">
          {Object.entries(byGroup).map(([groupKey, items]) => (
            <div key={groupKey} className={collapsed ? "px-0" : "px-4"}>
              {!collapsed && (
                <p className="mb-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-white/45">
                  {groupLabels[groupKey]}
                </p>
              )}
              <div className="space-y-0.5">
                {items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`relative flex min-h-[36px] items-center gap-2 rounded px-2 py-1.5 text-[14px] ${
                        active
                          ? "bg-white/10 font-medium text-white"
                          : "text-white/75 hover:bg-white/5 hover:text-white"
                      } ${collapsed ? "justify-center px-0" : ""}`}
                      title={collapsed ? item.name : undefined}
                    >
                      {active && !collapsed && (
                        <span className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r bg-[#0052cc]" />
                      )}
                      <item.icon className="h-4 w-4 shrink-0 opacity-90" />
                      {!collapsed && <span>{item.name}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3">
          <Link
            href="/settings"
            className={`flex min-h-[36px] items-center gap-2 rounded px-2 py-1.5 text-[14px] ${
              pathname === "/settings"
                ? "bg-white/10 font-medium text-white"
                : "text-white/75 hover:bg-white/5 hover:text-white"
            } ${collapsed ? "justify-center" : ""}`}
          >
            <Settings className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Settings</span>}
          </Link>
          <button
            type="button"
            className="flex w-full min-h-[36px] items-center gap-2 rounded px-2 py-1.5 text-[14px] text-white/75 hover:bg-white/5 hover:text-white"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Collapse</span>
              </>
            )}
          </button>
          <div className={`mt-2 flex items-center gap-2 border-t border-white/10 pt-2 ${collapsed ? "flex-col" : ""}`}>
            {!collapsed && (
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#0052cc] text-xs font-semibold text-white">
                  JD
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">
                    John Doe
                  </p>
                  <p className="truncate text-xs text-white/60">
                    Developer
                  </p>
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="cursor-pointer rounded p-2 text-white/60 hover:bg-white/5 hover:text-white"
              aria-label="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200 bg-white px-4 safe-bottom lg:hidden dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex justify-around py-3">
          {[
            { name: "Home", href: "/dashboard", icon: LayoutDashboard },
            { name: "Search", href: "/search", icon: Search },
            { name: "Messages", href: "/messages", icon: MessageSquare },
            { name: "Reviews", href: "/reviews", icon: Code },
            { name: "More", href: "/settings", icon: Settings },
          ].map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${
                  active
                    ? "text-[#0052cc] dark:text-blue-400"
                    : "text-zinc-500 dark:text-zinc-400"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
