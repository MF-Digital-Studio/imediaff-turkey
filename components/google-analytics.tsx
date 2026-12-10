"use client"

import { useEffect, useState } from "react"
import Script from "next/script"
import { CONSENT_CHANGE_EVENT, hasAnalyticsConsent } from "@/lib/consent"

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

// Google Analytics is only loaded after the visitor allows analytics cookies.
export default function GoogleAnalytics() {
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    if (!GA_ID) return

    const sync = () => {
      const consent = hasAnalyticsConsent()
      // Official GA opt-out flag: stops an already loaded tag after consent is withdrawn.
      ;(window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = !consent
      if (!consent) removeAnalyticsCookies()
      setAllowed(consent)
    }

    sync()
    window.addEventListener(CONSENT_CHANGE_EVENT, sync)
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, sync)
  }, [])

  if (!GA_ID || !allowed) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  )
}

function removeAnalyticsCookies() {
  const domain = window.location.hostname.replace(/^www\./, "")
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim()
    if (name !== "_ga" && !name.startsWith("_ga_")) continue
    document.cookie = `${name}=; Max-Age=0; path=/`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`
  }
}
