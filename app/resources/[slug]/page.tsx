import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Content, formatDate } from "v0-cms/react"
import { cms } from "@/lib/cms"
import { paths, siteConfig } from "@/lib/site-config"

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const entries = await cms.getEntries("resources")
  return entries.filter((entry) => entry.data.status === "published").map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const entry = await cms.getEntry("resources", slug)
  if (!entry || entry.data.status !== "published") return {}
  const canonical = siteConfig.siteUrl ? `${siteConfig.siteUrl}/resources/${slug}/` : undefined
  const description = entry.data.description || siteConfig.description
  const socialImage = siteConfig.siteUrl ? `${siteConfig.siteUrl}/og-cover.png` : undefined
  return {
    title: `${entry.title} | Afrotesters Resources`,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title: entry.title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      type: "article",
      images: socialImage ? [{ url: socialImage, width: 1200, height: 630, alt: "Afrotesters app testing illustration" }] : undefined,
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title: entry.title,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
  }
}

export default async function ResourceArticle({ params }: Props) {
  const { slug } = await params
  const entry = await cms.getEntry("resources", slug)
  if (!entry || entry.data.status !== "published") notFound()

  return <main id="main-content" className="resource-article-page">
    <div className="wrap resource-article-wrap">
      <Link href={paths.resources} className="back-link"><ArrowLeft size={15} /> All resources</Link>
      <article>
        <header className="resource-article-header">
          <span className="eyebrow">AFROTESTERS FIELD NOTES</span>
          <h1>{entry.title}</h1>
          {entry.data.description && <p>{entry.data.description}</p>}
          {entry.data.date && <time dateTime={entry.data.date}>{formatDate(entry.data.date)}</time>}
        </header>
        <Content markdown={entry.body} className="cms-prose" />
      </article>
      <Link href={paths.contact} className="resource-back-cta">Discuss your app testing needs <ArrowRight size={16} /></Link>
    </div>
  </main>
}
