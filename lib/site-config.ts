const clean = (value?: string) => value?.trim() || ""
const webUrl = (value?: string) => {
  try {
    const url = new URL(clean(value))
    return url.protocol === "https:" ? url.toString().replace(/\/$/, "") : ""
  } catch {
    return ""
  }
}
const emailAddress = (value?: string) => {
  const email = clean(value)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : ""
}

export const siteConfig = {
  name: "Afrotesters",
  tagline: "Coordinated app testing. Real tester participation. Meaningful feedback.",
  description:
    "Afrotesters is an independent mobile application testing service that helps developers organize Google Play closed testing and custom app testing through real tester participation, coordinated communication and structured feedback.",
  siteUrl: webUrl(process.env.NEXT_PUBLIC_SITE_URL),
  whatsappNumber: clean(process.env.NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER).replace(/[^\d]/g, ""),
  testerGroupUrl: webUrl(process.env.NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL),
  businessEmail: emailAddress(process.env.NEXT_PUBLIC_BUSINESS_EMAIL),
  testerEmail: emailAddress(process.env.NEXT_PUBLIC_TESTER_RECRUITMENT_EMAIL),
  blueprintUrl: webUrl(process.env.NEXT_PUBLIC_CLOSED_TESTING_BLUEPRINT_URL),
  allowGptBot: process.env.ALLOW_GPTBOT === "true",
  allowGoogleExtended: process.env.ALLOW_GOOGLE_EXTENDED === "true",
}

export const paths = {
  home: "/",
  closedTesting: "/google-play-closed-testing/",
  customTesting: "/custom-app-testing/",
  testers: "/become-a-tester/",
  process: "/how-it-works/",
  about: "/about/",
  contact: "/contact/",
  resources: "/resources/",
}

export function developerWhatsAppUrl(message?: string) {
  if (!siteConfig.whatsappNumber) return ""
  const text = message ?? "Hello Afrotesters. I am interested in your app testing services. I would like to discuss my application and testing requirements."
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`
}
