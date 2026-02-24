import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

export default function AppLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#f4f5f7] dark:bg-zinc-950">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 safe-bottom">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
