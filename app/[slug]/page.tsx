import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ContentPage } from "@/components/content-page"
import { contentPages } from "@/lib/page-content"
import { siteConfig } from "@/lib/site-config"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return Object.keys(contentPages).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = contentPages[slug]
  if (!page) return {}
  const canonical = siteConfig.siteUrl ? `${siteConfig.siteUrl}/${slug}/` : undefined
  const socialImage = siteConfig.siteUrl ? `${siteConfig.siteUrl}/og-cover.png` : undefined
  return {
    title: page.title,
    description: page.description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonical,
      siteName: siteConfig.name,
      type: "website",
      images: socialImage ? [{ url: socialImage, width: 1200, height: 630, alt: "Afrotesters app testing illustration" }] : undefined,
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title: page.title,
      description: page.description,
      images: socialImage ? [socialImage] : undefined,
    },
  }
}

export default async function PublicPage({ params }: Props) {
  const { slug } = await params
  const page = contentPages[slug]
  if (!page) notFound()
  return <ContentPage page={page} slug={slug} />
}
