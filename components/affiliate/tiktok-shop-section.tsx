"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { Play, Radio, ShoppingBag, Plus } from "lucide-react"

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-8% 0px" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
})

const APPLY_HREF = "/contact?type=tiktok-shop&role="

const FORMATS = [
  {
    icon: Play,
    title: "Alışveriş Videoları",
    desc: "Ürünü kısa videonda dener, gösterir ve videoya ürün bağlantısı eklersin. İzleyici ürünü uygulamadan çıkmadan açıp satın alabilir.",
  },
  {
    icon: Radio,
    title: "LIVE Shopping",
    desc: "Canlı yayında ürünü anlatır, soruları anında yanıtlarsın. Yayında öne çıkardığın ürünler izleyicinin ekranında alışveriş bağlantısıyla görünür.",
  },
  {
    icon: ShoppingBag,
    title: "Profil Vitrini",
    desc: "Tanıttığın ürünleri profilindeki vitrinde toplarsın. Videonu sonradan keşfeden takipçilerin de ürünlere ulaşabilir.",
  },
]

const STEPS = [
  { title: "Ürünü seç", desc: "Kitlene ve içerik tarzına uyan ürünleri affiliate pazarından ya da marka davetlerinden belirle." },
  { title: "Dene ve planla", desc: "Numune imkânı varsa ürünü kendin dene. Videonun cevaplayacağı tek bir soru seç." },
  { title: "Bağlantıyla paylaş", desc: "Videona veya canlı yayınına ürün bağlantısını ekle, iş birliğini açıkça belirt." },
  { title: "Komisyon kazan", desc: "Bağlantından gerçekleşen uygun satışlar için ürünün komisyon oranına göre kazanç oluşur." },
]

const SUPPORT = [
  "Hesabının ve içerik tarzının programa uygunluğunu birlikte değerlendiririz",
  "Hedef pazarın katılım koşulları hakkında bilgilendiririz",
  "Ürün seçimi, video kurgusu ve canlı yayın akışı için yönlendirme yaparız",
  "Marka iş birliği ve kampanya fırsatlarını sana iletiriz",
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
    q: "Kaç takipçim olmalı?",
    a: "Takipçi ve yaş gibi koşulları TikTok belirler. Başvurunu bırak, hesabını inceleyip güncel koşullar hakkında bilgi verelim.",
  },
  {
    q: "Komisyon oranı ne kadar?",
    a: "Sabit bir oran yoktur. Oran ürüne, markaya ve kampanyaya göre belirlenir; bir ürünü tanıtmadan önce oranını ve koşullarını görebilirsin.",
  },
]

export default function TikTokShopSection() {
  return (
    <section id="tiktok-shop" className="scroll-mt-24 py-24 md:py-32 bg-[#0B0B0C] text-white">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <motion.div {...fadeUp()} className="max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#25F4EE]">/ <span lang="en">TikTok Shop</span></p>
          <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-white text-balance">
            İzlenen İçerik, <br />
            <span className="text-[#FE2C55]">Alışverişe Dönüşsün.</span>
          </h2>
          <p className="mt-8 text-base md:text-lg leading-relaxed text-white/80">
            TikTok Shop, ürünlerin doğrudan TikTok içinde keşfedilip satın alınabildiği alışveriş altyapısıdır. İçerik üreticileri başka markaların ürünlerini videolarında ve canlı yayınlarında tanıtır, kendi ürününe veya stoğuna ihtiyaç duymadan satıştan komisyon kazanabilir.
          </p>
          <p className="mt-6 border-l-2 border-[#25F4EE] pl-4 text-sm leading-relaxed text-white/70">
            TikTok Shop Türkiye&apos;de açılmadan yerini al. Ön başvurunu şimdi bırak, açılış sürecinde ilk haberdar olanlardan ol.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {FORMATS.map(({ icon: Icon, title, desc }, index) => (
            <motion.div key={title} {...fadeUp(index * 0.1)} className="rounded-3xl border border-white/15 bg-white/5 p-8 md:p-10">
              <Icon className="h-7 w-7 text-[#25F4EE]" />
              <h3 className="mt-8 font-display text-2xl font-bold tracking-tight text-white">{title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/70">{desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.h3 {...fadeUp()} className="mt-24 font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
          Creator olarak nasıl ilerlersin?
        </motion.h3>
        <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, index) => (
            <motion.li key={step.title} {...fadeUp(index * 0.1)} className="border-t border-white/20 pt-6">
              <span className="font-mono text-sm font-bold text-[#FE2C55]">0{index + 1}</span>
              <h4 className="mt-4 font-display text-xl font-bold text-white">{step.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{step.desc}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div {...fadeUp()}>
            <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
              Ajans olarak yanında olduğumuz noktalar
            </h3>
            <ul className="mt-8 space-y-4">
              {SUPPORT.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-white/80">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#25F4EE]" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href={`${APPLY_HREF}creator`}
                className="inline-flex items-center justify-center rounded-full bg-[#FE2C55] px-8 py-4 font-bold text-white transition-all hover:scale-105"
              >
                Creator Ön Başvurusu
              </Link>
              <Link
                href={`${APPLY_HREF}brand`}
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-4 font-bold text-white transition-all hover:scale-105 hover:border-white"
              >
                Marka Ön Başvurusu
              </Link>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.1)}>
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-white/60">/ Sık Sorulanlar</h3>
            <div className="mt-4 divide-y divide-white/15 border-b border-white/15">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-bold text-white [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <Plus className="h-5 w-5 shrink-0 text-[#25F4EE] transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{faq.a}</p>
                </details>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
