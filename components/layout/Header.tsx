"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  Bell,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Plus,
  FileText,
  MessageSquare,
  Video,
  Code,
} from "lucide-react";

const pages: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/search": "Search",
  "/expertise": "Expertise",
  "/messages": "Messages",
  "/meetings": "Meetings",
  "/reviews": "Reviews",
  "/workspaces": "Workspaces",
  "/activity": "Activity",
  "/integrations": "Integrations",
  "/settings": "Settings",
};

const notifications = [
  { id: 1, title: "New PR assigned", desc: "PR #123", time: "5m ago", read: false },
  { id: 2, title: "Review completed", desc: "PR #122 approved", time: "1h ago", read: false },
  { id: 3, title: "New message", desc: "#backend", time: "2h ago", read: true },
];

const createItems = [
  { label: "New issue", href: "/reviews", icon: Code },
  { label: "New workspace", href: "/workspaces", icon: FileText },
  { label: "Message", href: "/messages", icon: MessageSquare },
  { label: "Meeting", href: "/meetings", icon: Video },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const pageTitle = pages[pathname] ?? "Project Collabo";
  const unread = notifications.filter((n) => !n.read).length;

  const handleSignOut = () => {
    setUserOpen(false);
    router.push("/");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setNotifOpen(false);
        setUserOpen(false);
        setCreateOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-zinc-200 bg-white px-4 dark:border-zinc-800 dark:bg-zinc-950 sm:px-6 lg:px-8">
        <button
          type="button"
          className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden dark:hover:bg-zinc-800 dark:hover:text-white"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex min-w-0 flex-1 items-center gap-3">
          <h1 className="truncate text-base font-semibold text-zinc-900 dark:text-white lg:hidden">
            {pageTitle}
          </h1>
          <div className="hidden flex-1 items-center gap-2 lg:flex">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              Project Collabo
            </span>
            <span className="text-zinc-300 dark:text-zinc-600">/</span>
            <span className="text-sm font-medium text-zinc-900 dark:text-white">
              {pageTitle}
            </span>
          </div>
          <button
            type="button"
            className="hidden w-full max-w-md items-center gap-2 rounded border border-zinc-200 bg-[#f4f5f7] py-2 pl-3 pr-2 text-left text-sm text-zinc-500 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 lg:flex"
            onClick={() => setSearchOpen(true)}
          >
            <Search className="h-4 w-4 shrink-0" />
            <span className="flex-1 truncate">Search issues, repos, people...</span>
            <kbd className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] text-zinc-400 dark:border-zinc-600 dark:bg-zinc-800">
              ⌘K
            </kbd>
          </button>
        </div>

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden dark:hover:bg-zinc-800 dark:hover:text-white"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          <div className="relative hidden sm:block">
            <button
              type="button"
              className="flex items-center gap-1.5 rounded bg-[#0052cc] px-3 py-2 text-sm font-medium text-white hover:bg-[#0747a6]"
              onClick={() => setCreateOpen(!createOpen)}
              aria-expanded={createOpen}
            >
              <Plus className="h-4 w-4" />
              Create
            </button>
            {createOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  role="presentation"
                  onClick={() => setCreateOpen(false)}
                />
                <div className="absolute right-0 top-full z-50 mt-1 w-52 overflow-hidden rounded border border-zinc-200 bg-white shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
                  <div className="border-b border-zinc-100 px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:border-zinc-700 dark:text-zinc-500">
                    Create
                  </div>
                  {createItems.map((c) => (
                    <Link
                      key={c.label}
                      href={c.href}
                      className="flex min-h-[40px] items-center gap-2 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-800"
                      onClick={() => setCreateOpen(false)}
                    >
                      <c.icon className="h-4 w-4 text-zinc-400" />
                      {c.label}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              className="relative flex min-h-[40px] min-w-[40px] items-center justify-center rounded text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
              onClick={() => setNotifOpen(!notifOpen)}
              aria-label="Notifications"
              aria-expanded={notifOpen}
            >
              <Bell className="h-5 w-5" />
              {unread > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#0052cc] ring-2 ring-white dark:ring-zinc-950" />
              )}
            </button>
            {notifOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  role="presentation"
                  onClick={() => setNotifOpen(false)}
                />
                <div className="absolute right-0 top-full z-50 mt-1 w-72 overflow-hidden rounded border border-zinc-200 bg-white shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
                  <div className="flex items-center justify-between border-b border-zinc-100 px-3 py-2 dark:border-zinc-700">
                    <span className="text-sm font-semibold text-zinc-900 dark:text-white">
                      Notifications
                    </span>
                    {unread > 0 && (
                      <span className="text-xs text-zinc-500">{unread} new</span>
                    )}
                  </div>
                  <div className="max-h-[280px] overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`border-b border-zinc-50 px-3 py-2.5 last:border-0 dark:border-zinc-800 ${
                          !n.read ? "bg-blue-50/50 dark:bg-blue-950/20" : ""
                        }`}
                      >
                        <p className="text-sm font-medium text-zinc-900 dark:text-white">
                          {n.title}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {n.desc} · {n.time}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-zinc-100 p-2 dark:border-zinc-700">
                    <Link
                      href="/activity"
                      className="block rounded px-2 py-1.5 text-center text-sm font-medium text-[#0052cc] hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/30"
                      onClick={() => setNotifOpen(false)}
                    >
                      View all
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              className="flex min-h-[40px] items-center gap-2 rounded px-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              onClick={() => setUserOpen(!userOpen)}
              aria-expanded={userOpen}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0052cc] text-xs font-semibold text-white">
                JD
              </div>
              <ChevronDown className="hidden h-4 w-4 text-zinc-500 sm:block dark:text-zinc-400" />
            </button>
            {userOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  role="presentation"
                  onClick={() => setUserOpen(false)}
                />
                <div className="absolute right-0 top-full z-50 mt-1 w-52 overflow-hidden rounded border border-zinc-200 bg-white shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
                  <div className="border-b border-zinc-100 px-3 py-2 dark:border-zinc-700">
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                      John Doe
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      john.doe@company.com
                    </p>
                  </div>
                  <div className="p-1">
                    <Link
                      href="/settings"
                      className="flex min-h-[40px] items-center gap-2 rounded px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-800"
                      onClick={() => setUserOpen(false)}
                    >
                      <User className="h-4 w-4 text-zinc-400" />
                      Profile
                    </Link>
                    <Link
                      href="/settings"
                      className="flex min-h-[40px] items-center gap-2 rounded px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-800"
                      onClick={() => setUserOpen(false)}
                    >
                      <Settings className="h-4 w-4 text-zinc-400" />
                      Settings
                    </Link>
                  </div>
                  <div className="border-t border-zinc-100 p-1 dark:border-zinc-700">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="cursor-pointer flex min-h-[40px] w-full items-center gap-2 rounded px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-[15vh]">
          <div
            className="absolute inset-0"
            role="presentation"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative w-full max-w-xl overflow-hidden rounded border border-zinc-200 bg-white shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
            <div className="flex items-center gap-2 border-b border-zinc-100 p-3 dark:border-zinc-700">
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                type="search"
                placeholder="Search issues, repos, people..."
                className="min-w-0 flex-1 bg-transparent text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-white dark:placeholder:text-zinc-500"
                autoFocus
              />
              <kbd className="rounded border border-zinc-200 px-1.5 py-0.5 text-[10px] text-zinc-400 dark:border-zinc-600">
                ESC
              </kbd>
            </div>
            <p className="border-t border-zinc-50 px-3 py-2 text-xs text-zinc-400 dark:border-zinc-800 dark:text-zinc-500">
              Search by keyword, PR number, or assignee
            </p>
          </div>
        </div>
      )}

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            role="presentation"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-64 border-r border-zinc-200 bg-[#172b4d] dark:border-zinc-800">
            <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
              <span className="font-semibold text-white">Project Collabo</span>
              <button
                type="button"
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded text-white/80 hover:bg-white/10"
                onClick={() => setMobileNavOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col p-2">
              {Object.entries(pages).map(([href, name]) => (
                <Link
                  key={href}
                  href={href}
                  className="min-h-[40px] rounded px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10"
                  onClick={() => setMobileNavOpen(false)}
                >
                  {name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
