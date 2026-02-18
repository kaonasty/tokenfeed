import { fetchAllFeeds } from "@/lib/harvester";
import NewsFeed from "@/components/NewsFeed";
import { Terminal } from "lucide-react";

export const revalidate = 300; // Revalidate every 5 minutes

export default async function Home() {
  const news = await fetchAllFeeds();

  return (
    <main className="min-h-screen pb-20">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-cyan-500/10 p-2 rounded-lg border border-cyan-500/20">
              <Terminal size={20} className="text-cyan-400" />
            </div>
            <h1 className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Tokenfeed
            </h1>
          </div>
          <div className="text-xs text-slate-500 font-mono hidden sm:block">
            SYSTEM STATUS: ONLINE. MONITORING {news.length} NODES.
          </div>
        </div>
      </header>

      <NewsFeed initialNews={news} />

      <footer className="text-center text-slate-600 text-sm py-10 font-mono">
        &copy; {new Date().getFullYear()} Tokenfeed. Built for the Intelligence Age.
      </footer>
    </main>
  );
}
