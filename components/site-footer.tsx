"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { ChevronDown } from "lucide-react"
import { CONSENT_OPEN_EVENT } from "@/lib/consent"

type FooterItem = { label: string; href: string; children?: { label: string; href: string }[] }

const FOOTER_LINKS: Record<string, FooterItem[]> = {
  "Keşfet": [
    { label: "Ana Sayfa", href: "/" },
    { label: "Hakkımızda", href: "/about" },
    { label: "Markalar", href: "/brands" },
    { label: "TikTok Shop", href: "/tiktok-shop" },
    { label: "Blog", href: "/blog" },
  ],
  "Hizmetler": [
    {
      label: "Affiliate Pazarlama",
      href: "/affiliate-programs",
      children: [
        { label: "TikTok Shop", href: "/tiktok-shop" },
        { label: "Tüm Programlar", href: "/affiliate-programs" },
      ],
    },
    { label: "Influencer İş Birlikleri", href: "/contact" },
    { label: "Kampanya Yönetimi", href: "/contact" },
    { label: "Creator Danışmanlığı", href: "/contact" },
  ],
  "İletişim": [
    { label: "info@imediaff.com", href: "mailto:info@imediaff.com" },
    { label: "İstanbul, Türkiye", href: "/contact" },
    { label: "Teklif Al", href: "/contact" },
  ],
}

const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/imediaff/" },
  { label: "LinkedIn", href: "https://tr.linkedin.com/company/imediaff" },
]

export default function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-background overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="md:col-span-4"
        >
          <Link href="/" className="font-display text-lg font-semibold tracking-tight text-[#111111]">iMediaff<span className="text-[#FB430A]">.</span></Link>
          <p className="mt-4 max-w-sm text-sm text-[#666666] leading-relaxed font-sans">Markalara ve içerik üreticilerine affiliate, prodüksiyon ve kampanya yönetimi çözümleri sunuyoruz.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-[#E5E5E5] px-3 py-1.5 text-xs font-mono tracking-widest text-[#666666] hover:border-[#E5E5E5] hover:text-[#111111] transition-colors">{s.label}<span aria-hidden>↗</span></a>
            ))}
          </div>
          <div className="mt-8">
            <img
              src="/iab_logo.svg"
              alt="IAB Member"
              className="h-10 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
            />
          </div>
        </motion.div>

        {Object.entries(FOOTER_LINKS).map(([heading, items], index) => (
          <motion.div 
            key={heading} 
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 + (index * 0.1) }}
            className="md:col-span-2"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#111111] font-bold">/ {heading}</p>
            <ul className="mt-6 flex flex-col gap-4">
              {items.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <details className="group font-sans text-sm leading-6 text-[#666666]">
                      <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 transition-colors hover:text-[#111111] [&::-webkit-details-marker]:hidden">
                        {item.label}
                        <ChevronDown aria-hidden className="h-4 w-4 transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="mt-3 flex flex-col gap-3 border-l border-[#E5E5E5] pl-4">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} className="transition-colors hover:text-[#111111]">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-sm text-[#666666] hover:text-[#111111] transition-colors font-sans"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        {/* Global Link Section */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: 0.5 }}
          className="md:col-span-2"
        >
          <a
            href="https://www.imediaffglobal.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="iMediaff Global"
            className="inline-flex items-center h-8 hover:opacity-80 transition-opacity"
          >
            <img src="/logo-global.png" alt="iMediaff Global" className="h-full w-auto object-contain" />
          </a>
          <div className="mt-6">
            <a 
              href="https://www.imediaffglobal.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="iMediaff Global sitesini yeni sekmede aç"
              className="group flex flex-col gap-2"
            >
              <span className="text-sm font-semibold text-[#111111] group-hover:text-[#FB430A] transition-colors inline-flex items-center gap-1">
                iMediaff Global <span aria-hidden>↗</span>
              </span>
              <span className="text-xs text-[#666666] leading-relaxed font-sans mt-1">
                Global operasyon ve uluslararası yapılanma için ana siteyi ziyaret edin.
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="border-t border-[#E5E5E5]"
      >
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#888888]">© {new Date().getFullYear()} iMediaff. Tüm hakları saklıdır.</p>
          <div className="flex items-center gap-6">
            <Link href="/kvkk" className="font-mono text-[10px] uppercase tracking-widest text-[#888888] hover:text-[#111111] transition-colors">KVKK</Link>
            <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))} className="font-mono text-[10px] uppercase tracking-widest text-[#888888] hover:text-[#111111] transition-colors cursor-pointer">Çerez Tercihleri</button>
            <Link href="#" className="font-mono text-[10px] uppercase tracking-widest text-[#888888] hover:text-[#111111] transition-colors">Gizlilik Politikası</Link>
            <a href="https://www.mfdigitalstudio.com" target="_blank" rel="noopener noreferrer" className="font-mono font-bold text-[10px] uppercase tracking-widest text-[#888888] hover:text-[#111111] transition-colors">Desıgned by MF Dıgıtal Studıo</a>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
