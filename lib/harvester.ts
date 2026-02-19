import Parser from 'rss-parser';
import { FEED_SOURCES, FeedSource } from './feeds';

export interface NewsItem {
    id: string; // Unique ID (usually guid or url)
    title: string;
    link: string;
    pubDate: string; // ISO string
    contentSnippet?: string;
    content?: string;
    sourceId: string;
    sourceName: string;
    category: FeedSource['category'];
    author?: string;
    thumbnail?: string; // If available
}

interface ParsedMediaNode {
    $?: {
        url?: string;
    };
}

interface ParsedEnclosure {
    url?: string;
    type?: string;
}

interface ParsedFeedItem {
    guid?: string;
    link?: string;
    title?: string;
    pubDate?: string;
    isoDate?: string;
    contentSnippet?: string;
    summary?: string;
    creator?: string;
    author?: string;
    mediaContent?: ParsedMediaNode;
    mediaThumbnail?: ParsedMediaNode;
    enclosure?: ParsedEnclosure;
}

const parser = new Parser({
    customFields: {
        item: [
            ['media:content', 'mediaContent'],
            ['media:thumbnail', 'mediaThumbnail'],
            ['enclosure', 'enclosure'],
            ['dc:creator', 'creator'],
        ],
    },
});

export async function fetchAllFeeds(): Promise<NewsItem[]> {
    const allNews: NewsItem[] = [];

    const promises = FEED_SOURCES.map(async (source) => {
        try {
            const feed = await parser.parseURL(source.url);

            const items = (feed.items as ParsedFeedItem[]).map((item) => {
                // Normalizing data
                const pubDate = item.pubDate || item.isoDate || new Date().toISOString();

                // Extract an image if possible
                let thumbnail = '';
                if (item.mediaContent?.$?.url) {
                    thumbnail = item.mediaContent.$.url;
                } else if (item.mediaThumbnail?.$?.url) {
                    thumbnail = item.mediaThumbnail.$.url;
                } else if (item.enclosure?.url && item.enclosure.type?.startsWith('image')) {
                    thumbnail = item.enclosure.url;
                }

                // Clean snippet (remove HTML tags if any, though snippet usually is text)
                const contentSnippet = item.contentSnippet || item.summary || '';

                return {
                    id: item.guid || item.link || Math.random().toString(),
                    title: item.title || 'Untitled',
                    link: item.link || '#',
                    pubDate,
                    contentSnippet: contentSnippet.slice(0, 300) + (contentSnippet.length > 300 ? '...' : ''),
                    sourceId: source.id,
                    sourceName: source.name,
                    category: source.category,
                    author: item.creator || item.author || 'Unknown',
                    thumbnail,
                } as NewsItem;
            });

            return items;
        } catch (error) {
            console.error(`Error fetching feed ${source.name}:`, error);
            return [];
        }
    });

    const results = await Promise.all(promises);
    results.forEach((feedItems) => {
        allNews.push(...feedItems);
    });

    // Sort by date descending
    return allNews.sort((a, b) => {
        const dateA = new Date(a.pubDate).getTime();
        const dateB = new Date(b.pubDate).getTime();
        return dateB - dateA;
    });
}
