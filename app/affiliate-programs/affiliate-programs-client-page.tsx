"use client"

import Link from "next/link"
import { motion } from "motion/react"
import {
  Tag,
  Globe,
  Sparkles,
  Link2,
  Trophy,
  Award
} from "lucide-react"
import TikTokShopSection from "@/components/affiliate/tiktok-shop-section"

// ── Fade-in variant ──
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-8% 0px" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
})

const PARTNER_PROGRAMS = [
  {
    id: "trendyol",
    badge: "Resmi Partner Ajans",
    badgeBg: "bg-white text-[#FE9417]",
    cardBg: "bg-[#FE9417]",
    title: "Trendyol Influencer Affiliate Programı",
    logoSrc: "/logos/trendyol-logo.png",
    invertLogo: true,
    desc: "iMediaff Türkiye, Trendyol affiliate programı kapsamında içerik üreticilerine başvuru, yönlendirme ve operasyonel süreçlerde destek sağlar. İçerik üreticileri; kampanya dönemleri, link paylaşımı, performans takibi ve program kuralları konusunda düzenli bir yapı ile ilerleyebilir.",
    subDesc: "Amacımız, içerik üreticilerinin yalnızca link paylaşmasını değil; doğru kampanya, doğru içerik formatı ve doğru takip sistemiyle daha verimli sonuçlar elde etmesini sağlamaktır.",
    features: ["Program yönlendirmesi", "Kampanya bilgilendirmesi", "Performans takibi", "Operasyonel destek"],
  },
  {
    id: "hepsiburada",
    badge: "Affiliate Partnerliği",
    badgeBg: "bg-white text-[#FF5500]",
    cardBg: "bg-[#FF5500]",
    title: "Hepsiburada Influencer Affiliate Programı",
    logoSrc: "/logos/hepsiburada-logo.svg",
    invertLogo: false,
    desc: "iMediaff Türkiye, Hepsiburada influencer affiliate programı kapsamında içerik üreticilerine yüksek komisyon modelleri, ürün ve kampanya yönlendirmeleri ile tam ajans desteği sağlar.",
    subDesc: "Geniş ürün kataloğu ve popüler e-ticaret kampanyalarında doğru hedefleme ve stratejik link paylaşımlarıyla dönüşüm oranlarınızı maksimize edin.",
    features: ["Yüksek komisyon oranları", "Kategori yönlendirmesi", "Şeffaf gelir takibi", "Ajans desteği"],
  },
  {
    id: "n11",
    badge: "Affiliate Partnerliği",
    badgeBg: "bg-white text-[#E31E24]",
    cardBg: "bg-[#E31E24]",
    title: "N11 Influencer Affiliate Programı",
    logoSrc: "/logos/n11-logo.svg",
    invertLogo: false,
    desc: "iMediaff Türkiye, N11 affiliate programı kapsamında içerik üreticilerine özel kupon kodları, kategori bazlı komisyon avantajları ve operasyonel rehberlik sunar.",
    subDesc: "Kupon, kampanya ve özel gün aktivasyonlarıyla kitlenize en uygun fırsatları sunarken, performansa dayalı kazanç modelinizi güçlendirin.",
    features: ["Kupon & kampanya desteği", "Özel komisyon modelleri", "Performans raporlama", "Hızlı onay"],
  },
  {
    id: "tiktok-shop",
    badge: "Başvurular Açık",
    badgeBg: "bg-white text-[#FE2C55]",
    cardBg: "bg-[#0B0B0C]",
    title: "TikTok Shop Affiliate Programı",
    logoSrc: "",
    invertLogo: false,
    desc: "Kısa videoların ve canlı yayınlarınla ürün tanıt, bağlantından gerçekleşen uygun satışlardan komisyon kazan. iMediaff Türkiye, TikTok Shop için içerik üreticisi başvurularını kabul etmeye başladı.",
    subDesc: "TikTok Shop henüz Türkiye'de açık değil; katılım desteklenen pazarlara ve platform koşullarına bağlıdır.",
    features: ["Alışveriş videoları", "LIVE Shopping", "Ürün bağlantısı ile komisyon", "Ajans yönlendirmesi"],
  },
]

export default function AffiliateProgramsClientPage() {
  return (
    <main className="min-h-screen bg-white text-[#111111] overflow-hidden">

      {/* ── SECTION 1: HERO ── */}
      <section
        className="relative min-h-[90vh] flex items-center pt-32 pb-20 border-b border-black/10"
        style={{
          background: "linear-gradient(135deg, #FE9417 0%, #F97F00 60%, #FE9417 100%)",
        }}
      >
        {/* Subtle highlight overlay for depth */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 30% 40%, rgba(255,255,255,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 70%, rgba(0,0,0,0.06) 0%, transparent 50%)",
          }}
        />

        <div className="mx-auto max-w-[1600px] px-6 md:px-10 w-full relative z-10">
          <div className="max-w-5xl">
            <motion.div {...fadeUp(0)}>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60 mb-6">
                / AFFILIATE PROGRAMLARI
              </p>
              <h1 className="font-display text-[clamp(3.5rem,8vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.04em] mb-8 text-white text-balance font-sans">
                Etkinizi Ölçülebilir<br />
                <span className="text-white">Kazanca Dönüştürün.</span>
              </h1>
              <p className="max-w-3xl text-lg md:text-xl leading-relaxed text-white/80 mb-12 font-sans text-balance">
                iMediaff Türkiye, içerik üreticilerini performans odaklı affiliate programlarıyla buluşturur. Takip edilebilir linkler, kampanya yönlendirmeleri ve operasyonel destekle içerik üretiminizi sürdürülebilir bir gelir modeline dönüştürmenize yardımcı olur.
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.15)} className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/contact"
                className="group relative inline-flex items-center justify-center rounded-full px-8 py-4 font-bold text-[#111111] bg-white hover:bg-white/90 transition-all hover:scale-105 shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_6px_28px_rgba(0,0,0,0.2)] w-full sm:w-auto"
              >
                Başvuru Yap
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: PLATFORM OVERVIEW (TRENDYOL, HEPSIBURADA, N11) ── */}
      <section className="py-24 md:py-32 border-b border-black/[0.08] relative">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <motion.div {...fadeUp(0)} className="mb-16 md:mb-24">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#FE9417]">
              / Partner Platformlarımız
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-balance">
              Öncü <br />
              <span className="text-[#FE9417]">
                Affiliate Programları.
              </span>
            </h2>
          </motion.div>

          <div className="flex flex-col gap-8">
            {PARTNER_PROGRAMS.map((program, idx) => (
              <motion.div
                key={program.id}
                {...fadeUp(0.1 * (idx + 1))}
                className={`group relative p-8 md:p-12 ${program.cardBg} border border-[#E5E5E5] rounded-3xl transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div className="flex items-center">
                      {program.logoSrc ? (
                        <img
                          src={program.logoSrc}
                          alt={program.title}
                          className={`h-7 md:h-8 w-auto object-contain ${
                            program.invertLogo ? "brightness-0 invert" : ""
                          }`}
                        />
                      ) : (
                        <span className="text-2xl md:text-3xl font-bold tracking-tight text-white">TikTok Shop</span>
                      )}
                    </div>
                    <span className={`inline-flex ${program.badgeBg} px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] font-bold rounded-full shadow-sm`}>
                      {program.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-white mb-6">
                    {program.title}
                  </h3>

                  <p className="text-white leading-relaxed font-sans text-base md:text-lg mb-4 max-w-4xl">
                    {program.desc}
                  </p>
                  <p className="text-white/80 leading-relaxed font-sans text-sm md:text-base mb-8 max-w-4xl">
                    {program.subDesc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2.5">
                    {program.features.map((feat) => (
                      <span key={feat} className="inline-flex items-center gap-1.5 border border-white/30 bg-white/10 rounded-lg px-3.5 py-2 text-xs font-semibold text-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        {feat}
                      </span>
                    ))}
                  </div>

                  {program.id === "tiktok-shop" && (
                    <a href="#tiktok-shop" className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-bold text-[#111111] hover:bg-white/90">
                      Detayları İncele
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TikTokShopSection />

      {/* ── SECTION 3: HOW YOU EARN ── */}
      <section id="trendyol-programs" className="py-24 md:py-32 bg-[#FE9417] text-white relative overflow-hidden">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <motion.div {...fadeUp(0)} className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60">
                / Kazanç Modeli
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-white text-balance">
                Affiliate Geliri <br />
                Nasıl Oluşur?
              </h2>
              <p className="mt-6 max-w-2xl text-base md:text-lg text-white/80 font-sans">
                Affiliate gelir modeli, size özel takip linkleri üzerinden oluşan performansa dayanır. Kullanıcılar paylaştığınız linkler üzerinden alışveriş yaptığında, program kuralları kapsamında komisyon kazanımı oluşabilir.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Card A: In-Link */}
            <motion.div
              {...fadeUp(0.1)}
              className="group relative rounded-3xl p-8 md:p-10 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-500 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                    In Link Komisyonu
                  </h3>
                  <Link2 className="w-6 h-6 text-white" />
                </div>
                <p className="font-mono text-[10px] text-white/60 font-bold uppercase tracking-wider mb-6">Doğrudan Ürün Linki</p>
                <p className="text-white leading-relaxed font-sans mb-8 text-sm">
                  İçeriklerinizde paylaştığınız size özel affiliate linkleri üzerinden gerçekleşen uygun alışverişler, program kuralları kapsamında komisyon kazandırabilir.
                </p>

                <div className="space-y-4 border-t border-white/20 pt-6 mb-10">
                  {[
                    "Size özel takip linkleri",
                    "Ürün ve kampanya yönlendirmeleri",
                    "Performansa dayalı gelir modeli"
                  ].map((feat, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Sparkles className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                      <span className="text-xs text-white/80 font-medium leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Card B: Out-Link */}
            <motion.div
              {...fadeUp(0.2)}
              className="group relative rounded-3xl p-8 md:p-10 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-500 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                    Out Link Komisyonu
                  </h3>
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <p className="font-mono text-[10px] text-white/60 font-bold uppercase tracking-wider mb-6">Yönlendirme Bazlı Takip</p>
                <p className="text-white leading-relaxed font-sans mb-8 text-sm">
                  Kullanıcının linkiniz üzerinden platforma yönlendikten sonra yaptığı uygun alışverişler, belirlenen program kapsamına göre ayrıca değerlendirilebilir.
                </p>

                <div className="space-y-4 border-t border-white/20 pt-6 mb-10">
                  {[
                    "Yönlendirme bazlı takip",
                    "Program kurallarına bağlı komisyon",
                    "Kampanya dönemlerine göre değişebilen yapı"
                  ].map((feat, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Trophy className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                      <span className="text-xs text-white/80 font-medium leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Card C: Brand Offers */}
            <motion.div
              {...fadeUp(0.3)}
              className="group relative rounded-3xl p-8 md:p-10 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-500 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                    Marka Teklifleri
                  </h3>
                  <Award className="w-6 h-6 text-white" />
                </div>
                <p className="font-mono text-[10px] text-white/60 font-bold uppercase tracking-wider mb-6">Kampanya Bazlı Fırsatlar</p>
                <p className="text-white leading-relaxed font-sans mb-8 text-sm">
                  Uygun içerik üreticileri, kampanya dönemlerinde marka iş birlikleri, özel brief&apos;ler ve ek görünürlük fırsatları için değerlendirilebilir.
                </p>

                <div className="space-y-4 border-t border-white/20 pt-6 mb-10">
                  {[
                    "Kampanya brief'leri",
                    "Marka bazlı fırsatlar",
                    "İçerik performansına göre değerlendirme"
                  ].map((feat, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Tag className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                      <span className="text-xs text-white/80 font-medium leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
          <div className="mt-14 flex justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center rounded-full px-8 py-4 bg-white text-[#111111] hover:bg-white/90 transition-all hover:scale-105 shadow-xl font-bold"
            >
              Başvuru Yap
            </Link>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: HOW IT WORKS ── */}
      <section className="py-24 md:py-32 border-b border-black/[0.08] relative">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <motion.div {...fadeUp(0)} className="mb-16 md:mb-24">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#FE9417]">
              / Süreç
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-balance">
              Başvurudan <br />
              <span className="text-[#FE9417]">
                İlk Kazanca Doğru.
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-[#666666] font-sans">
              Süreci olabildiğince net ve takip edilebilir hale getiriyoruz. Başvurudan link kullanımına kadar her adımda program gerekliliklerine uygun ilerlemeniz için yönlendirme sağlıyoruz.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              {
                step: "01",
                title: "Başvuru",
                desc: "Form üzerinden bilgilerinizi ve sosyal medya hesaplarınızı iletin."
              },
              {
                step: "02",
                title: "Değerlendirme",
                desc: "Profiliniz, içerik türünüz ve programa uygunluğunuz ekip tarafından incelenir."
              },
              {
                step: "03",
                title: "Onay ve Yönlendirme",
                desc: "Uygun bulunan içerik üreticilerine program kuralları ve link kullanımı hakkında bilgilendirme yapılır."
              },
              {
                step: "04",
                title: "Paylaşım",
                desc: "Size iletilen kampanya, ürün veya kategori yönlendirmelerine göre içeriklerinizi planlayıp paylaşabilirsiniz."
              },
              {
                step: "05",
                title: "Kazanç Takibi",
                desc: "Performans ve komisyon süreçleri program altyapısı üzerinden takip edilir."
              }
            ].map((s, index) => (
              <motion.div
                key={s.step}
                {...fadeUp(index * 0.15)}
                className="relative flex flex-col group"
              >
                {/* Desktop Connecting Line */}
                {index < 4 && (
                  <div className="hidden md:block absolute top-6 left-12 w-full h-[1px] bg-black/10 group-hover:bg-[#FE9417]/50 transition-colors duration-500" />
                )}
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#E5E5E5] bg-white font-mono text-sm text-[#FE9417] transition-colors duration-500 group-hover:border-[#FE9417] mb-6 font-bold">
                  {s.step}
                </div>
                <h3 className="font-display text-xl font-bold text-[#111111] mb-3">{s.title}</h3>
                <p className="text-sm leading-relaxed text-[#888888]">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: CTA ── */}
      <section className="bg-[#FE9417] text-white py-24 md:py-36 relative overflow-hidden">
        {/* Subtle glow */}
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-white/8 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <motion.div
          {...fadeUp(0)}
          className="mx-auto max-w-[1600px] px-6 md:px-10 text-center relative z-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60 font-bold mb-6">
            / Ekosisteme Katılın
          </p>
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,5.5rem)] font-bold tracking-[-0.03em] text-white mb-6 text-balance">
            Affiliate Programına <br /> Katılmaya Hazır Mısınız?
          </h2>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto mb-10 font-sans">
            İçeriklerinizle performans odaklı gelir modeli oluşturmak ve kampanya fırsatlarından haberdar olmak için başvurunuzu iletin.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-10 py-5 text-base font-bold text-[#111111] transition-all hover:bg-white/90 hover:scale-105 shadow-xl w-full sm:w-auto"
            >
              Başvuru Yap
            </Link>
          </div>
        </motion.div>
      </section>

    </main>
  )
}
