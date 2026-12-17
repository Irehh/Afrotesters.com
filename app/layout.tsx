import type { Metadata, Viewport } from "next"
import { DM_Sans, Nunito_Sans } from "next/font/google"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { siteConfig } from "@/lib/site-config"
import "./globals.css"

const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-heading", display: "swap" })
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" })

const socialImage = siteConfig.siteUrl ? `${siteConfig.siteUrl}/og-cover.png` : undefined

export const metadata: Metadata = {
  metadataBase: siteConfig.siteUrl ? new URL(siteConfig.siteUrl) : undefined,
  title: { default: "Afrotesters | Coordinated App Testing", template: "%s | Afrotesters" },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  creator: siteConfig.name,
  publisher: siteConfig.name,
  verification: {
    google: "ES5HmPKP0twOjoFlHpnohAtba7w3GWg468DunAGcytk",
    yandex: "91a72d055aa4aa21",
    other: { "msvalidate.01": "3241963F112A12E6E5F3C1CC771CDED6" },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Afrotesters | Coordinated App Testing",
    description: siteConfig.description,
    url: siteConfig.siteUrl || undefined,
    images: socialImage ? [{ url: socialImage, width: 1200, height: 630, alt: "Afrotesters app testing illustration" }] : undefined,
  },
  twitter: {
    card: socialImage ? "summary_large_image" : "summary",
    title: "Afrotesters | Coordinated App Testing",
    description: siteConfig.description,
    images: socialImage ? [socialImage] : undefined,
  },
  icons: { icon: "/icon.svg" },
}

export const viewport: Viewport = { themeColor: "#fffdf7", colorScheme: "light" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background" data-scroll-behavior="smooth"><body className={`${nunito.variable} ${dmSans.variable} font-sans antialiased`}><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader />{children}<SiteFooter /></body></html>
}
