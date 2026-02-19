"use client";

import { useState, useMemo } from "react";
import { NewsItem } from "@/lib/harvester";
import { NewsCard } from "./NewsCard";
import { Search, Filter, RefreshCw } from "lucide-react";
import { FeedSource } from "@/lib/feeds";

interface NewsFeedProps {
    initialNews: NewsItem[];
}

export default function NewsFeed({ initialNews }: NewsFeedProps) {
    const [filter, setFilter] = useState<FeedSource['category'] | 'all'>('all');
    const [search, setSearch] = useState("");

    const filteredNews = useMemo(() => {
        return initialNews.filter(item => {
            const matchesCategory = filter === 'all' || item.category === filter;
            const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) ||
                item.contentSnippet?.toLowerCase().includes(search.toLowerCase()) ||
                item.sourceName.toLowerCase().includes(search.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [initialNews, filter, search]);

    const categories: { id: FeedSource['category'] | 'all'; label: string }[] = [
        { id: 'all', label: 'All Feeds' },
        { id: 'dev_tools', label: 'Dev Tools' },
        { id: 'ai_labs', label: 'AI Labs' },
        { id: 'hardware', label: 'Hardware' },
        { id: 'community', label: 'Community' },
        { id: 'technews', label: 'Tech News' },
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4 backdrop-blur-sm bg-black/20 p-4 rounded-2xl border border-white/5 sticky top-20 z-10 shadow-2xl shadow-cyan-900/10">

                {/* Chips */}
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 border ${filter === cat.id
                                ? "bg-cyan-500 text-white border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                                : "bg-slate-800/50 text-slate-400 border-slate-700 hover:border-slate-500 hover:text-slate-200"
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="relative w-full md:w-80">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-slate-500" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search AI news..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2 border border-slate-700 rounded-lg leading-5 bg-slate-900/50 text-slate-300 placeholder-slate-500 focus:outline-none focus:bg-slate-900 focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm transition-all duration-200"
                    />
                </div>
            </div>

            {/* Grid */}
            {filteredNews.length === 0 ? (
                <div className="text-center py-20 text-slate-500">
                    <p className="text-xl">No insights found.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredNews.map((item, idx) => (
                        <NewsCard key={item.id} item={item} index={idx} />
                    ))}
                </div>
            )}
        </div>
    );
}
