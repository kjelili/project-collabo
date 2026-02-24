"use client";

import { User, Bell, Shield, Palette } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8 pb-24 lg:pb-0">
      <div>
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
          Settings
        </h1>
        <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
          Account and preferences.
        </p>
      </div>

      <div className="space-y-6">
        <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-3">
            <User className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
            <h2 className="font-semibold text-zinc-900 dark:text-white">
              Profile
            </h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Name
              </label>
              <input
                type="text"
                defaultValue="John Doe"
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[#0052cc] focus:outline-none focus:ring-1 focus:ring-[#0052cc] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Email
              </label>
              <input
                type="email"
                defaultValue="john.doe@company.com"
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[#0052cc] focus:outline-none focus:ring-1 focus:ring-[#0052cc] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Role
              </label>
              <select className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[#0052cc] focus:outline-none focus:ring-1 focus:ring-[#0052cc] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white">
                <option>Developer</option>
                <option>Senior Developer</option>
                <option>Tech Lead</option>
              </select>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-3">
            <Bell className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
            <h2 className="font-semibold text-zinc-900 dark:text-white">
              Notifications
            </h2>
          </div>
          <div className="space-y-3">
            {["Email notifications", "PR assignments", "Code review requests"].map(
              (label) => (
                <label
                  key={label}
                  className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800"
                >
                  <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {label}
                  </span>
                  <input type="checkbox" defaultChecked className="rounded" />
                </label>
              )
            )}
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-3">
            <Palette className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
            <h2 className="font-semibold text-zinc-900 dark:text-white">
              Appearance
            </h2>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Theme
            </label>
            <select className="w-48 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[#0052cc] focus:outline-none focus:ring-1 focus:ring-[#0052cc] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white">
              <option>System</option>
              <option>Light</option>
              <option>Dark</option>
            </select>
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-3">
            <Shield className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
            <h2 className="font-semibold text-zinc-900 dark:text-white">
              Security
            </h2>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Two-factor authentication and password settings.
          </p>
          <button
            type="button"
            className="mt-4 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            Change password
          </button>
        </section>
      </div>
    </div>
  );
}
