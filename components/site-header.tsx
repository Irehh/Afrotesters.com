import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { developerWhatsAppUrl, paths, siteConfig } from "@/lib/site-config"

const links = [
  ["How it works", paths.process],
  ["Closed testing", paths.closedTesting],
  ["Custom testing", paths.customTesting],
  ["For testers", paths.testers],
] as const

export function SiteHeader() {
  const contactHref = developerWhatsAppUrl() || paths.contact
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href={paths.home} className="brand" aria-label={`${siteConfig.name} home`}>
          <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
          <span>afrotesters</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
        </nav>
        <Link className="button button-small button-coral header-cta" href={contactHref}>
          Coordinate my testing <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </header>
  )
}
