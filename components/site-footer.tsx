import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { developerWhatsAppUrl, paths, siteConfig } from "@/lib/site-config"

export function SiteFooter() {
  const whatsapp = developerWhatsAppUrl()
  return (
    <footer className="site-footer">
      <div className="footer-main wrap">
        <div className="footer-brand">
          <Link href={paths.home} className="brand brand-footer">
            <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
            <span>afrotesters</span>
          </Link>
          <p>Relax. Focus on building.<br />We&apos;ll help coordinate your testing.</p>
        </div>
        <div className="footer-links">
          <div><h2>For developers</h2><Link href={paths.closedTesting}>Google Play closed testing</Link><Link href={paths.customTesting}>Custom app testing</Link><Link href={paths.process}>How it works</Link></div>
          <div><h2>For testers</h2><Link href={paths.testers}>Join the community</Link><Link href={paths.about}>About Afrotesters</Link><Link href={paths.resources}>Resources</Link></div>
          <div><h2>Let&apos;s talk</h2>{whatsapp ? <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} /></a> : <Link href={paths.contact}>Contact options</Link>}{siteConfig.businessEmail && <a href={`mailto:${siteConfig.businessEmail}`}>{siteConfig.businessEmail}</a>}</div>
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>© {new Date().getFullYear()} Afrotesters. Independent app testing support.</span>
        <span>Afrotesters is not affiliated with Google, Android or Google Play.</span>
      </div>
    </footer>
  )
}
