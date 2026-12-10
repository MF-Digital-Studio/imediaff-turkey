import type { Metadata } from "next"
import { Instrument_Sans, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import SiteNav from "@/components/site-nav"
import SiteFooter from "@/components/site-footer"
import LenisProvider from "@/components/providers/LenisProvider"
import CookieConsent from "@/components/cookie-consent"
import GoogleAnalytics from "@/components/google-analytics"
import { SITE_URL } from "@/lib/seo"

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // "./" resolves to each page's own path.
  alternates: { canonical: "./" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  title: "iMediaff Türkiye | Influencer & Affiliate Pazarlama Ajansı",
  description:
    "iMediaff Türkiye, markalar ve içerik üreticilerini influencer ve affiliate iş birlikleriyle buluşturur.",
  openGraph: {
    title: "iMediaff Türkiye | Influencer & Affiliate Pazarlama Ajansı",
    description:
      "iMediaff Türkiye, markalar ve içerik üreticilerini influencer ve affiliate iş birlikleriyle buluşturur.",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
}

export const viewport = {
  themeColor: "#FB430A",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr" className={`${instrumentSans.variable} ${geistMono.variable} bg-background dark`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground overflow-x-hidden grain" suppressHydrationWarning>
        <LenisProvider>
          <SiteNav />
          <main>{children}</main>
          <SiteFooter />
          <CookieConsent />
          {process.env.NODE_ENV === "production" && <Analytics />}
          {process.env.NODE_ENV === "production" && <GoogleAnalytics />}
        </LenisProvider>
      </body>
    </html>
  )
}
