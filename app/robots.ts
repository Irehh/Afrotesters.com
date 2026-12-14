import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';

export const dynamic = 'force-static';

/**
 * Robots configuration separating traditional/AI search & retrieval crawlers
 * from optional model-training crawlers (configurable via AI_TRAINING_CRAWL_POLICY).
 */
export default function robots(): MetadataRoute.Robots {
  const allowTrainingCrawlers =
    process.env.AI_TRAINING_CRAWL_POLICY?.toLowerCase() === 'allow';

  const trainingRule = allowTrainingCrawlers
    ? { allow: '/' }
    : { disallow: '/' };

  return {
    rules: [
      { userAgent: 'Googlebot', allow: '/' },
      { userAgent: 'Bingbot', allow: '/' },
      { userAgent: 'OAI-SearchBot', allow: '/' },
      { userAgent: 'ChatGPT-User', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'Claude-SearchBot', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'GPTBot', ...trainingRule },
      { userAgent: 'Google-Extended', ...trainingRule },
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
    ],
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
