import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/site-config"

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  const searchBots = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot", "ClaudeBot"]
  return {
    rules: [
      { userAgent: searchBots, allow: "/" },
      ...(siteConfig.allowGptBot ? [{ userAgent: "GPTBot", allow: "/" }] : [{ userAgent: "GPTBot", disallow: "/" }]),
      ...(siteConfig.allowGoogleExtended ? [{ userAgent: "Google-Extended", allow: "/" }] : [{ userAgent: "Google-Extended", disallow: "/" }]),
      { userAgent: "*", allow: "/" },
    ],
    ...(siteConfig.siteUrl ? { sitemap: `${siteConfig.siteUrl}/sitemap.xml` } : {}),
  }
}
