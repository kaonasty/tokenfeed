export interface FeedSource {
  id: string;
  name: string;
  url: string;
  category: 'ai_labs' | 'hardware' | 'community' | 'technews';
  websiteUrl: string; // For linking to source
  description?: string;
}

export const FEED_SOURCES: FeedSource[] = [
  // AI Labs
  {
    id: 'openai',
    name: 'OpenAI',
    url: 'https://openai.com/index.xml',
    websiteUrl: 'https://openai.com/blog',
    category: 'ai_labs',
    description: 'Latest updates from OpenAI.'
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    url: 'https://www.anthropic.com/index.xml', 
    websiteUrl: 'https://www.anthropic.com/news',
    category: 'ai_labs',
    description: 'Research and company news from Anthropic.'
  },
  {
    id: 'google-deepmind',
    name: 'Google DeepMind',
    url: 'https://deepmind.google/blog/rss.xml',
    websiteUrl: 'https://deepmind.google/blog',
    category: 'ai_labs',
    description: 'Cutting-edge AI research from Google DeepMind.'
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    url: 'https://huggingface.co/blog/feed.xml',
    websiteUrl: 'https://huggingface.co/blog',
    category: 'community',
    description: 'The AI community blog.'
  },
  {
    id: 'meta-ai',
    name: 'Meta AI',
    url: 'https://ai.meta.com/blog/rss.xml',
    websiteUrl: 'https://ai.meta.com/blog',
    category: 'ai_labs',
    description: 'AI research and updates from Meta.'
  },

  // Hardware & Infra
  {
    id: 'nvidia-blog',
    name: 'NVIDIA Blog',
    url: 'https://nvidianews.nvidia.com/releases.xml', 
    websiteUrl: 'https://nvidianews.nvidia.com/',
    category: 'hardware',
    description: 'AI hardware and computing news.'
  },
  {
    id: 'groq',
    name: 'Groq',
    url: 'https://wow.groq.com/feed/', // Common WordPress feed structure, verified if possible later
    websiteUrl: 'https://wow.groq.com/',
    category: 'hardware',
    description: 'Fast AI inference chips.'
  },

  // Tech News / General
  {
    id: 'techcrunch-ai',
    name: 'TechCrunch AI',
    url: 'https://techcrunch.com/category/artificial-intelligence/feed/',
    websiteUrl: 'https://techcrunch.com/category/artificial-intelligence/',
    category: 'technews',
    description: 'General AI industry news.'
  },
   {
    id: 'simon-willison',
    name: 'Simon Willison',
    url: 'https://simonwillison.net/atom/entries/',
    websiteUrl: 'https://simonwillison.net/',
    category: 'community',
    description: 'Deep technical insights and LLM news.'
  }
];
