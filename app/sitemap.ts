import type { MetadataRoute } from "next"
import { contentPages } from "@/lib/page-content"
import { cms } from "@/lib/cms"

export const dynamic = "force-static"
import { siteConfig } from "@/lib/site-config"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteConfig.siteUrl) return []
  const now = new Date()
  const resources = (await cms.getEntries("resources")).filter((entry) => entry.data.status === "published")
  return [
    { url: `${siteConfig.siteUrl}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...Object.keys(contentPages).map((slug) => ({ url: `${siteConfig.siteUrl}/${slug}/`, lastModified: now, changeFrequency: "monthly" as const, priority: slug === "resources" ? 0.6 : 0.8 })),
    ...resources.map((entry) => ({ url: `${siteConfig.siteUrl}/resources/${entry.slug}/`, lastModified: entry.data.date ? new Date(`${entry.data.date}T12:00:00`) : now, changeFrequency: "yearly" as const, priority: 0.5 })),
  ]
}
