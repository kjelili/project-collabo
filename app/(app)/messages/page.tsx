"use client";

import { useState } from "react";
import { MessageSquare, Send, Hash } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const channels = [
  { id: 1, name: "general", unread: 5 },
  { id: 2, name: "frontend", unread: 2 },
  { id: 3, name: "backend", unread: 0 },
];

const messages = [
  {
    id: 1,
    user: "John Doe",
    content: "Has anyone reviewed the auth PR yet?",
    time: new Date(Date.now() - 15 * 60 * 1000),
    channel: "general",
  },
  {
    id: 2,
    user: "Jane Smith",
    content: "I'll take a look this afternoon.",
    time: new Date(Date.now() - 10 * 60 * 1000),
    channel: "general",
  },
];

export default function MessagesPage() {
  const [channel, setChannel] = useState("general");
  const [input, setInput] = useState("");

  const list = messages.filter((m) => m.channel === channel);

  return (
    <div className="flex min-w-0 h-[calc(100vh-12rem)] gap-4 pb-24 lg:h-[calc(100vh-10rem)] lg:pb-0">
      <div className="hidden w-64 shrink-0 flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 md:flex">
        <div className="border-b border-zinc-200 p-3 dark:border-zinc-800">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
            Channels
          </h2>
        </div>
        <div className="flex-1 space-y-0.5 overflow-y-auto p-2">
          {channels.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setChannel(c.name)}
              className={`flex w-full min-h-[40px] items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium ${
                channel === c.name
                  ? "bg-blue-50 text-[#0052cc] dark:bg-blue-950/50 dark:text-blue-300"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              }`}
            >
              <span className="flex items-center gap-2">
                <Hash className="h-4 w-4" />
                {c.name}
              </span>
              {c.unread > 0 && (
                <span className="rounded-full bg-[#deebff] px-2 py-0.5 text-xs font-medium text-[#0052cc] dark:bg-blue-900/50 dark:text-blue-300">
                  {c.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 p-3 dark:border-zinc-800">
          <h2 className="text-sm font-semibold capitalize text-zinc-900 dark:text-white">
            {channel}
          </h2>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {list.map((m) => (
            <div key={m.id} className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-xs font-semibold text-white">
                {m.user[0]}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-zinc-900 dark:text-white">
                    {m.user}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {formatDistanceToNow(m.time, { addSuffix: true })}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                  {m.content}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-zinc-200 p-3 dark:border-zinc-800">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="min-w-0 flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#0052cc] focus:outline-none focus:ring-1 focus:ring-[#0052cc] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500"
            />
            <button
              type="button"
              className="rounded-lg bg-[#0052cc] px-4 py-2 text-sm font-medium text-white hover:bg-[#0747a6]"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
