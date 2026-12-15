import type { Metadata } from "next"
import { HomePageSections } from "@/components/home-sections"
import { paths, siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Afrotesters | Coordinated App Testing, Real Tester Feedback",
  description: siteConfig.description,
  alternates: siteConfig.siteUrl ? { canonical: siteConfig.siteUrl } : undefined,
  openGraph: { title: "Afrotesters | Coordinated App Testing", description: siteConfig.description, url: siteConfig.siteUrl || undefined, siteName: siteConfig.name, type: "website" },
  twitter: { card: "summary_large_image", title: "Afrotesters | Coordinated App Testing", description: siteConfig.description },
}

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${siteConfig.siteUrl || ""}/#organization`, name: siteConfig.name, url: siteConfig.siteUrl || undefined, description: siteConfig.description, email: siteConfig.businessEmail || undefined, logo: siteConfig.siteUrl ? `${siteConfig.siteUrl}/icon.svg` : undefined },
    { "@type": "WebSite", "@id": `${siteConfig.siteUrl || ""}/#website`, name: siteConfig.name, url: siteConfig.siteUrl || undefined, publisher: { "@id": `${siteConfig.siteUrl || ""}/#organization` } },
    { "@type": "Service", name: "Google Play closed testing coordination", provider: { "@id": `${siteConfig.siteUrl || ""}/#organization` }, description: "Coordination for eligible Google Play closed testing engagements, including tester communication, participation updates and feedback collection." },
    { "@type": "Service", name: "Custom app testing", provider: { "@id": `${siteConfig.siteUrl || ""}/#organization` }, description: "Custom mobile application testing coordination shaped around a developer’s testing goals." },
  ],
}

export default function Home() {
  return <main id="main-content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }} />
    <HomePageSections />
  </main>
}
