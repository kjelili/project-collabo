"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          We couldn’t load this page. You can try again.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-xl bg-[#0052cc] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#0747a6] hover:scale-[1.02]"
        >
          Try again
        </button>
        <p className="mt-6">
          <a
            href="/"
            className="text-sm font-medium text-[#0052cc] hover:underline dark:text-blue-400"
          >
            Back to home
          </a>
        </p>
      </div>
    </div>
  );
}
