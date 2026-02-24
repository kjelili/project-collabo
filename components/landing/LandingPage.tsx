"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Users,
  MessageSquare,
  Code,
  Calendar,
  ArrowRight,
  CheckCircle,
  Menu,
  X,
  BarChart3,
} from "lucide-react";

const features = [
  { icon: Search, title: "AI-Powered Search", description: "Find code, discussions, and docs in one place.", color: "blue" },
  { icon: Users, title: "Expertise Mapping", description: "Discover experts from contributions and domain knowledge.", color: "emerald" },
  { icon: Calendar, title: "Meeting Notes & Actions", description: "Auto summaries and action items, linked to Jira.", color: "violet" },
  { icon: MessageSquare, title: "Unified Communications", description: "Slack, Teams, email — one searchable hub.", color: "amber" },
  { icon: Code, title: "Code Review Assistant", description: "AI suggestions for improvements and style.", color: "rose" },
  { icon: BarChart3, title: "Sentiment & Alerts", description: "Team health and configurable alerts.", color: "cyan" },
];

const stats = [
  { value: "85%", label: "Faster discovery", color: "blue" },
  { value: "60%", label: "Less meeting time", color: "emerald" },
  { value: "3x", label: "Review speed", color: "violet" },
  { value: "99.9%", label: "Uptime", color: "amber" },
];

const iconColors: Record<string, string> = {
  blue: "from-blue-500 to-blue-600 text-white shadow-blue-500/30 dark:from-blue-600 dark:to-blue-700",
  emerald: "from-emerald-500 to-emerald-600 text-white shadow-emerald-500/30 dark:from-emerald-600 dark:to-emerald-700",
  violet: "from-violet-500 to-violet-600 text-white shadow-violet-500/30 dark:from-violet-600 dark:to-violet-700",
  amber: "from-amber-500 to-amber-600 text-white shadow-amber-500/30 dark:from-amber-600 dark:to-amber-700",
  rose: "from-rose-500 to-rose-600 text-white shadow-rose-500/30 dark:from-rose-600 dark:to-rose-700",
  cyan: "from-cyan-500 to-cyan-600 text-white shadow-cyan-500/30 dark:from-cyan-600 dark:to-cyan-700",
};

const statAccent: Record<string, string> = {
  blue: "text-blue-600 dark:text-blue-400",
  emerald: "text-emerald-600 dark:text-emerald-400",
  violet: "text-violet-600 dark:text-violet-400",
  amber: "text-amber-600 dark:text-amber-400",
};

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full max-w-[100vw] flex-col items-stretch bg-white text-zinc-900 dark:bg-zinc-950 dark:text-white">
      {/* Header: logo top-left, actions extreme top-right */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/95 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/95">
        <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo: extreme left */}
          <Link href="/" className="flex min-h-[44px] min-w-[44px] shrink-0 items-center gap-2.5 rounded-xl transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 focus-visible:outline-offset-2 hover:opacity-90">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25">
              <span className="text-base font-bold">P</span>
            </div>
            <span className="font-semibold tracking-tight text-zinc-900 dark:text-white">Project Collabo</span>
          </Link>

          {/* Nav (center on large screens) */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
            <a href="#features" className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-blue-50 hover:text-blue-600 dark:text-zinc-400 dark:hover:bg-blue-950/30 dark:hover:text-blue-400">
              Features
            </a>
            <a href="#features" className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-blue-50 hover:text-blue-600 dark:text-zinc-400 dark:hover:bg-blue-950/30 dark:hover:text-blue-400">
              Integrations
            </a>
          </nav>

          {/* Right: Sign in + prominent Get started at extreme right */}
          <div className="flex shrink-0 items-center gap-3 md:gap-4">
            <Link href="/dashboard" className="hidden rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 sm:inline-block dark:text-zinc-400 dark:hover:text-white">
              Sign in
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 text-base font-bold text-white shadow-xl shadow-blue-500/30 transition-all duration-200 hover:from-blue-600 hover:to-blue-700 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/35 md:min-h-[52px] md:px-8 md:py-3.5 md:text-lg"
            >
              Get started
            </Link>
            <button
              type="button"
              className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-zinc-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 hover:bg-zinc-100 md:hidden dark:hover:bg-zinc-800"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-zinc-200 px-4 py-3 dark:border-zinc-800 md:hidden">
            <a href="#features" className="block rounded-lg px-3 py-2 text-sm font-medium" onClick={() => setMenuOpen(false)}>Features</a>
            <Link href="/dashboard" className="block rounded-lg px-3 py-2 text-sm font-medium" onClick={() => setMenuOpen(false)}>Sign in</Link>
            <Link href="/dashboard" className="mt-2 block rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-3.5 text-center text-base font-bold text-white" onClick={() => setMenuOpen(false)}>Get started</Link>
          </div>
        )}
      </header>

      {/* Hero: colourful gradient + orbs */}
      <section className="relative flex w-full justify-center overflow-hidden px-4 py-20 sm:py-28 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50/30 to-violet-50/50 dark:from-blue-950/30 dark:via-indigo-950/20 dark:to-violet-950/20" aria-hidden />
        <div className="absolute left-1/4 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-500/10" aria-hidden />
        <div className="absolute right-1/4 top-2/3 h-72 w-72 -translate-y-1/2 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/10" aria-hidden />
        <div className="absolute bottom-1/4 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-500/10" aria-hidden />
        <div className="relative w-full max-w-4xl text-center">
          <h1 className="animate-fade-in-up text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl sm:leading-tight md:text-5xl lg:text-6xl animation-fill-both">
            Collaborative intelligence{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-400 dark:to-violet-400">
              for dev teams
            </span>
          </h1>
          <p className="animate-fade-in-up mx-auto mt-6 max-w-2xl text-lg text-zinc-600 animation-delay-100 dark:text-zinc-400 animation-fill-both sm:text-xl">
            Break down silos. Surface knowledge. Automate the mundane.
          </p>
          <div className="animate-fade-in-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 animation-delay-200 animation-fill-both">
            <Link
              href="/dashboard"
              className="group inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-blue-500/30 transition-all duration-200 hover:from-blue-600 hover:to-blue-700 hover:shadow-2xl hover:shadow-blue-500/35 hover:scale-[1.02] sm:w-auto"
            >
              Start free trial
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">No credit card · 14-day trial</p>
          </div>
          <div className="animate-fade-in-up mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-zinc-500 animation-delay-300 dark:text-zinc-400 animation-fill-both">
            <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
              <CheckCircle className="h-4 w-4" /> No credit card
            </span>
            <span className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400">
              <CheckCircle className="h-4 w-4" /> 14-day trial
            </span>
            <span className="flex items-center gap-2 rounded-full bg-violet-50 px-4 py-1.5 text-violet-700 dark:bg-violet-950/50 dark:text-violet-400">
              <CheckCircle className="h-4 w-4" /> Cancel anytime
            </span>
          </div>
        </div>
      </section>

      {/* Stats: coloured cards */}
      <section className="flex w-full justify-center border-y border-zinc-200/80 py-14 dark:border-zinc-800/80">
        <div className="w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 place-items-center gap-6 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={i}
                className="w-full max-w-[200px] rounded-2xl border border-zinc-200/80 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800/80 dark:bg-zinc-900/50"
              >
                <p className={`text-3xl font-bold tracking-tight sm:text-4xl ${statAccent[s.color]}`}>
                  {s.value}
                </p>
                <p className="mt-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features: colourful cards */}
      <section id="features" className="flex w-full justify-center bg-gradient-to-b from-zinc-50/80 to-white px-4 py-20 dark:from-zinc-900/30 dark:to-zinc-950 sm:py-24 lg:px-8">
        <div className="w-full max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-3xl lg:text-4xl">
              Features
            </h2>
            <p className="mt-3 text-zinc-500 dark:text-zinc-400">Built for modern dev teams.</p>
          </div>
          <div className="mt-14 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div
                key={i}
                className="animate-fade-in-up group flex flex-col rounded-2xl border border-zinc-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-zinc-300/80 hover:shadow-xl dark:border-zinc-800/80 dark:bg-zinc-900/80 dark:hover:border-zinc-700/80 animation-fill-both"
                style={{ animationDelay: `${400 + i * 80}ms` }}
              >
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg ${iconColors[f.color]}`}
                >
                  <f.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-zinc-900 dark:text-white">{f.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA: gradient strip */}
      <section className="relative flex w-full justify-center overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-blue-700 dark:via-indigo-700 dark:to-violet-700" aria-hidden />
        <div className="absolute inset-0 bg-white/5" aria-hidden />
        <div className="relative flex w-full max-w-2xl flex-col items-center text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Ready to get started?</h2>
          <p className="mt-3 text-blue-100">Start your free trial. No credit card required.</p>
          <Link
            href="/dashboard"
            className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-blue-600 shadow-xl transition-all duration-200 hover:scale-[1.02] hover:bg-blue-50 hover:shadow-2xl"
          >
            Start free trial
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto flex w-full justify-center border-t border-zinc-200/80 bg-zinc-50/50 px-4 py-10 sm:px-6 dark:border-zinc-800/80 dark:bg-zinc-900/30 lg:px-8">
        <div className="w-full max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-md shadow-blue-500/20">
                <span className="text-sm font-bold">P</span>
              </div>
              <span className="font-semibold tracking-tight text-zinc-900 dark:text-white">Project Collabo</span>
            </div>
            <div className="flex gap-8 text-sm">
              <a href="#features" className="font-medium text-zinc-600 transition-colors hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400">Features</a>
              <a href="#" className="font-medium text-zinc-600 transition-colors hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400">Privacy</a>
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">© {new Date().getFullYear()} Project Collabo</p>
        </div>
      </footer>
    </div>
  );
}
