import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, ExternalLink, Mail } from "lucide-react"
import type { PageContent } from "@/lib/page-content"
import { developerWhatsAppUrl, paths, siteConfig } from "@/lib/site-config"
import { cms } from "@/lib/cms"

export async function ContentPage({ page, slug }: { page: PageContent; slug: string }) {
  const resources = slug === "resources" ? (await cms.getEntries("resources")).filter((entry) => entry.data.status === "published") : []
  const whatsappUrl = developerWhatsAppUrl()
  const ctaHref = slug === "become-a-tester"
    ? siteConfig.testerGroupUrl || (siteConfig.testerEmail ? `mailto:${siteConfig.testerEmail}` : paths.contact)
    : ["contact", "custom-app-testing", "google-play-closed-testing", "how-it-works", "about", "resources"].includes(slug)
      ? whatsappUrl || (siteConfig.businessEmail ? `mailto:${siteConfig.businessEmail}` : paths.contact)
      : page.ctaHref
  const newTab = slug === "become-a-tester" && Boolean(siteConfig.testerGroupUrl)
  const contactOptions = [
    whatsappUrl && { label: "Message Afrotesters on WhatsApp", href: whatsappUrl, external: true },
    siteConfig.businessEmail && { label: "Email the Afrotesters team", href: `mailto:${siteConfig.businessEmail}`, external: false },
    siteConfig.testerGroupUrl && { label: "Join the tester WhatsApp community", href: siteConfig.testerGroupUrl, external: true },
    siteConfig.testerEmail && { label: "Email about tester opportunities", href: `mailto:${siteConfig.testerEmail}`, external: false },
  ].filter((item): item is { label: string; href: string; external: boolean } => Boolean(item))

  return <main id="main-content" className="inner-page">
    <section className="inner-hero"><div className="wrap"><Link href={paths.home} className="back-link"><ArrowLeft size={15} /> Back to home</Link><span className="eyebrow">{page.eyebrow}</span><h1>{page.intro}</h1><p>{page.description}</p></div></section>
    <div className="wrap inner-content"><div className="content-column">
      {page.sections.map((section, index) => <section className="content-block" key={section.heading}><span className="content-marker" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h2>{section.heading}</h2><p>{section.body}</p>{section.bullets && <ul className="content-bullets">{section.bullets.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>}</div></section>)}
      {slug === "resources" && resources.length > 0 && <section className="resource-library" aria-labelledby="resource-library-title">
        <div className="resource-library-heading"><span className="eyebrow">FROM THE AFROTESTERS TEAM</span><h2 id="resource-library-title">Practical notes for better testing</h2></div>
        <div className="resource-card-grid">{resources.map((entry) => <article className="resource-card" key={entry.slug}>
          <div className="resource-card-meta">{entry.data.date && <time dateTime={entry.data.date}>{new Date(`${entry.data.date}T12:00:00`).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}</time>}{entry.data.tags.length > 0 && <span>{entry.data.tags[0]}</span>}</div>
          <h3>{entry.title}</h3>
          {entry.data.description && <p>{entry.data.description}</p>}
          <Link href={`/resources/${entry.slug}/`} className="text-link">Read resource <ArrowRight size={15} /></Link>
        </article>)}</div>
      </section>}
      <div className="content-cta">
        <h2>Let&apos;s make testing easier to manage.</h2>
        <p>Share your goals and we&apos;ll help you figure out a sensible next step.</p>
        {slug === "contact" && contactOptions.length > 0 && <div className="contact-options" id="contact-options">{contactOptions.map((option) => <a key={option.label} href={option.href} target={option.external ? "_blank" : undefined} rel={option.external ? "noreferrer" : undefined}>{option.href.startsWith("mailto:") ? <Mail size={17} /> : <ExternalLink size={17} />}{option.label}</a>)}</div>}
        {slug === "contact" && contactOptions.length === 0 && <p className="contact-notice">Our contact channels are being prepared. Please check back soon.</p>}
        {(slug !== "contact" || contactOptions.length > 0) && <a className="button button-coral" href={ctaHref} target={newTab ? "_blank" : undefined} rel={newTab ? "noreferrer" : undefined}>{page.cta}<ArrowRight size={16} /></a>}
      </div>
    </div></div>
  </main>
}
