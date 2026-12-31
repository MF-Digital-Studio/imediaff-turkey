"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "motion/react"
import { Play, Plus, Radio, ShoppingBag } from "lucide-react"
import PostCard from "@/components/blog/post-card"
import PhoneDemo from "@/components/tiktok-shop/phone-demo"
import { TIKTOK_SHOP_POSTS } from "@/lib/tiktok-shop-posts"

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-8% 0px" },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
})

const applyHref = (role: Role) => `/contact?type=tiktok-shop&role=${role}`

const headingClass = "mt-7 font-display text-[clamp(2.5rem,5vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-balance"

const FORMATS = [
  {
    icon: Play,
    title: "Alışveriş Videoları",
    desc: "Ürünü kısa videoda dener, gösterir ve videoya ürün bağlantısı eklersin. İzleyici uygulamadan çıkmadan ürünü açıp satın alabilir.",
  },
  {
    icon: Radio,
    title: "LIVE Shopping",
    desc: "Canlı yayında ürünü anlatır, soruları anında yanıtlarsın. Öne çıkardığın ürün izleyicinin ekranında bağlantısıyla görünür.",
  },
  {
    icon: ShoppingBag,
    title: "Profil Vitrini",
    desc: "Tanıttığın ürünler profilinde bir arada durur. Videonu sonradan keşfeden takipçilerin de ürünlere ulaşabilir.",
  },
]

type Role = "creator" | "brand"

const ROLES: Record<Role, { tab: string; title: string; text: string; cta: string; steps: { title: string; desc: string }[] }> = {
  creator: {
    tab: "Creator'ım",
    title: "İçeriğinden komisyon kazan.",
    text: "Kendi ürününe veya stoğuna ihtiyacın yok. Kitlene uyan ürünü seç, kendi dilinle anlat, bağlantından gelen uygun satışlardan komisyon kazan.",
    cta: "Creator Ön Başvurusu",
    steps: [
      { title: "Ürünü seç", desc: "Kitlene ve içerik tarzına uyan ürünleri belirle." },
      { title: "Dene ve planla", desc: "Numune varsa ürünü kullan, videonun cevaplayacağı tek bir soru seç." },
      { title: "Bağlantıyla paylaş", desc: "Videona veya yayınına ürünü ekle, iş birliğini açıkça belirt." },
      { title: "Komisyon kazan", desc: "Uygun satışlarda ürünün komisyon oranına göre kazanç oluşur." },
    ],
  },
  brand: {
    tab: "Markayım",
    title: "Ürününü doğru creator'la buluştur.",
    text: "Mağazanı ve ürünlerini hazırla, creator'lar ürününü kendi kitlesine göstersin. Affiliate komisyonunu gerçekleşen satış üzerinden öde.",
    cta: "Marka Ön Başvurusu",
    steps: [
      { title: "Ürünleri hazırla", desc: "Kamerada kolay gösterilen birkaç ürünle başla, sayfalarını tamamla." },
      { title: "Komisyonu belirle", desc: "Kâr marjına uygun, creator için de cazip bir oran seç." },
      { title: "Creator'larla eşleş", desc: "Doğru profilleri bul, numuneyi ve kısa bir brief'i ilet." },
      { title: "Ölç ve büyüt", desc: "İzlenme, tıklama ve siparişi takip et, işe yarayanı çoğalt." },
    ],
  },
}

const SUPPORT = [
  { title: "Uygunluk değerlendirmesi", desc: "Hesabını veya markanı inceler, programa nasıl hazırlanacağını birlikte belirleriz." },
  { title: "İçerik yönlendirmesi", desc: "Ürün seçimi, video kurgusu ve canlı yayın akışı için yol gösteririz." },
  { title: "Marka ve creator eşleşmesi", desc: "Kampanya fırsatlarını uygun taraflara iletir, süreci takip ederiz." },
]

const FAQS = [
  {
    q: "Neden şimdi başvurmalıyım?",
    a: "TikTok Shop Türkiye'de açılmadan önce ön başvuruları topluyoruz. Erken başvurarak hesabını ve içerik planını açılışa hazırlayabilirsin.",
  },
  {
    q: "Başvurduktan sonra ne olacak?",
    a: "Ekibimiz başvurunu ve hesaplarını inceler, süreç ve sonraki adımlar hakkında seninle iletişime geçer.",
  },
  {
    q: "Creator olmak için kaç takipçim olmalı?",
    a: "Takipçi ve yaş gibi koşulları TikTok belirler. Başvurunu bırak, hesabını inceleyip güncel koşullar hakkında bilgi verelim.",
  },
  {
    q: "Komisyon oranı ne kadar?",
    a: "Oranı marka belirler, ürüne ve kampanyaya göre değişir. Bir ürünü tanıtmadan önce oranını ve koşullarını görebilirsin.",
  },
]

export default function TikTokShopClientPage() {
  const [role, setRole] = useState<Role>("creator")
  const active = ROLES[role]
  const [featured, ...posts] = TIKTOK_SHOP_POSTS

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* ── HERO ── */}
      <section className="bg-[#0a0a0a] text-white pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-16 px-6 md:px-10 lg:grid-cols-12">
          <motion.div {...fadeUp()} className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#25F4EE]">
              / <span lang="en">TikTok Shop</span> Ön Başvuruları Açık
            </p>
            <h1 className="mt-9 font-display text-[clamp(3rem,7vw,6.75rem)] font-bold leading-[0.92] tracking-[-0.04em] text-white">
              İzlenen İçerik,
              <br />
              <span className="text-[#FE2C55]">Alışverişe Dönüşsün.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
              TikTok Shop, ürünlerin video ve canlı yayın içinde keşfedilip satın alındığı alışveriş kanalı. Türkiye&apos;de açılmadan yerini al.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href={applyHref("creator")} className="inline-flex items-center justify-center rounded-full bg-[#FE2C55] px-8 py-4 font-bold text-white transition-transform hover:scale-105">
                Creator Ön Başvurusu
              </Link>
              <Link href={applyHref("brand")} className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 font-bold text-[#111111] transition-transform hover:scale-105">
                Marka Ön Başvurusu
              </Link>
            </div>
          </motion.div>
          <motion.div {...fadeUp(0.15)} className="lg:col-span-5">
            <PhoneDemo />
          </motion.div>
        </div>
      </section>

      {/* ── FORMATS ── */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <motion.div {...fadeUp()} className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#FB430A]">/ Nasıl Çalışır</p>
              <h2 className={headingClass}>Ürün, videonun tam içinde.</h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-[#666666] lg:justify-self-end">
              İzleyici ürünü başka bir sitede aramak zorunda kalmaz. Gördüğü anda açar, inceler ve satın alır.
            </p>
          </motion.div>
          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {FORMATS.map(({ icon: Icon, title, desc }, index) => (
              <motion.div key={title} {...fadeUp(index * 0.1)} className="rounded-3xl border border-[#E5E5E5] bg-[#FAFAFA] p-8 md:p-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111111] text-white shadow-[-3px_3px_0_#25F4EE,3px_-3px_0_#FE2C55]">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-10 font-display text-2xl font-bold tracking-tight">{title}</h3>
                <p className="mt-4 leading-relaxed text-[#666666]">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROLES ── */}
      <section className="bg-[#FB430A] py-24 text-white md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="inline-grid grid-cols-2 gap-1.5 rounded-full bg-white/20 p-1.5">
            {(Object.keys(ROLES) as Role[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={role === key}
                onClick={() => setRole(key)}
                className={`cursor-pointer rounded-full px-7 py-3 font-bold transition-colors ${role === key ? "bg-white text-[#111111]" : "text-white hover:bg-white/15"}`}
              >
                {ROLES[key].tab}
              </button>
            ))}
          </div>
          <motion.div key={role} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-end">
              <h2 className={`${headingClass} text-white`}>{active.title}</h2>
              <p className="max-w-xl text-lg leading-relaxed text-white lg:justify-self-end">{active.text}</p>
            </div>
            <ol className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {active.steps.map((step, index) => (
                <li key={step.title} className="border-t border-white/50 pt-6">
                  <span className="font-mono text-sm font-bold">0{index + 1}</span>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-white">{step.desc}</p>
                </li>
              ))}
            </ol>
            <Link href={applyHref(role)} className="mt-14 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 font-bold text-[#111111] transition-transform hover:scale-105">
              {active.cta}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── SUPPORT ── */}
      <section className="border-b border-[#E5E5E5] bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-6 md:px-10 lg:grid-cols-2 lg:gap-24">
          <motion.div {...fadeUp()}>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#FB430A]">/ Ajans Desteği</p>
            <h2 className={headingClass}>Başvurudan yayına kadar yanındayız.</h2>
          </motion.div>
          <motion.dl {...fadeUp(0.1)} className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
            {SUPPORT.map((item) => (
              <div key={item.title} className="py-8">
                <dt className="font-display text-2xl font-bold tracking-tight">{item.title}</dt>
                <dd className="mt-3 leading-relaxed text-[#666666]">{item.desc}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* ── BLOG ── */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <motion.div {...fadeUp()}>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#FB430A]">/ Rehberler</p>
            <h2 className={headingClass}>Başlamadan önce oku.</h2>
          </motion.div>
          <motion.div {...fadeUp()} className="mt-14">
            <Link href={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-[#E5E5E5] bg-[#FAFAFA] lg:grid-cols-2">
              <div className="relative min-h-[260px] overflow-hidden lg:min-h-[440px]">
                <img src={featured.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-14">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">Buradan başla / {featured.readTime}</span>
                <h3 className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] transition-colors group-hover:text-[#FB430A] md:text-5xl">{featured.title}</h3>
                <p className="mt-5 text-lg leading-relaxed text-[#666666]">{featured.summary}</p>
                <span className="mt-8 font-mono text-[11px] font-bold uppercase tracking-[0.15em]">Yazıyı Oku →</span>
              </div>
            </Link>
          </motion.div>
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {posts.slice(0, 6).map((post, index) => (
              <motion.div key={post.slug} {...fadeUp(index * 0.1)}>
                <PostCard post={post} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="border-t border-[#E5E5E5] bg-[#fafafa] py-24 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-24">
          <motion.div {...fadeUp()}>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#FB430A]">/ Sık Sorulanlar</p>
            <h2 className={headingClass}>Aklındaki sorular.</h2>
          </motion.div>
          <motion.div {...fadeUp(0.1)} className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
            {FAQS.map((faq) => (
              <details key={faq.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <Plus className="h-5 w-5 shrink-0 text-[#FB430A] transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-4 leading-relaxed text-[#666666]">{faq.a}</p>
              </details>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#0a0a0a] py-24 text-center text-white md:py-32">
        <motion.div {...fadeUp()} className="mx-auto max-w-[1600px] px-6 md:px-10">
          <h2 className={`${headingClass} mx-auto max-w-4xl text-white`}>Açılışta hazır olanlardan ol.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80">Ön başvurunu bırak, ekibimiz inceleyip seninle iletişime geçsin.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href={applyHref("creator")} className="inline-flex items-center justify-center rounded-full bg-[#FE2C55] px-8 py-4 font-bold text-white transition-transform hover:scale-105">
              Creator Ön Başvurusu
            </Link>
            <Link href={applyHref("brand")} className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 font-bold text-[#111111] transition-transform hover:scale-105">
              Marka Ön Başvurusu
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
