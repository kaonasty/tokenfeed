"use client";

import { NewsItem } from "@/lib/harvester";
import { formatDistanceToNow } from "date-fns";
import { ExternalLink, Calendar, Tag } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FeedSource } from "@/lib/feeds";

interface NewsCardProps {
    item: NewsItem;
    index: number;
}

const CATEGORY_COLORS: Record<FeedSource['category'], string> = {
    dev_tools: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    ai_labs: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    hardware: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    community: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    technews: "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

export function NewsCard({ item, index }: NewsCardProps) {
    const timeAgo = formatDistanceToNow(new Date(item.pubDate), { addSuffix: true });

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ y: -5, boxShadow: "0 0 20px rgba(6, 182, 212, 0.15)" }}
            className="group relative flex flex-col justify-between h-full bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-colors duration-300"
        >
            <div className="p-5 flex flex-col h-full">
                <div className="flex items-center justify-between mb-3 text-xs">
                    <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-full border ${CATEGORY_COLORS[item.category] || 'bg-slate-800'}`}>
                            {item.category.replace('_', ' ').toUpperCase()}
                        </span>
                        <span className="text-slate-400 font-mono">{item.sourceName}</span>
                    </div>
                    <span className="text-slate-500 flex items-center gap-1">
                        <Calendar size={12} />
                        {timeAgo}
                    </span>
                </div>

                <h3 className="text-lg font-bold text-slate-100 leading-tight mb-2 group-hover:text-cyan-400 transition-colors">
                    <Link href={item.link} target="_blank" rel="noopener noreferrer" className="focus:outline-none">
                        <span className="absolute inset-0" />
                        {item.title}
                    </Link>
                </h3>

                <p className="text-sm text-slate-400 mb-4 line-clamp-3">
                    {item.contentSnippet}
                </p>

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-800/50 text-xs text-slate-500">
                    <span>{item.author !== 'Unknown' ? `By ${item.author}` : ''}</span>
                    <ExternalLink size={14} className="group-hover:text-cyan-400 transition-colors" />
                </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </motion.div>
    );
}
