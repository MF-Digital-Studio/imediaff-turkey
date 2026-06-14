"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "motion/react"

const DETAILED_SERVICES = [
  {
    title: "Affiliate Marketing Yönetimi",
    description: "Türkiye'nin en büyük affiliate ekosistemi olan TrendFam'ın resmi yöneticisi olarak program kurulumundan aktif koordinasyona kadar her süreci biz yürütüyoruz. 10.000'den fazla aktif içerik üreticisiyle kanalın gerçek kapasitesini kullanıyorsunuz.",
    image: "/services/service-01.jpg",
    features: ["Program Kurulumu", "TrendFam Erişimi", "Aktif Koordinasyon"],
  },
  {
    title: "Influencer & Marka İş Birlikleri",
    description: "Bir kez çalışıp geçen değil, uzun vadeli performans üreten iş birliği yapıları kuruyoruz. Eşleştirme kitleye ve bütçeye göre yapılandırılır; taahhüt en az 6 ay, minimum 10 influencer.",
    image: "/services/service-02.jpg",
    features: ["6 Aylık Yazılı Taahhüt", "10+ Influencer", "Performansa Dayalı"],
  },
  {
    title: "Creator Danışmanlığı & Büyüme",
    description: "İçerik üreticileri için kariyer planlaması yapıyor, marka müzakerelerini yürütüyor ve gelir modellerini optimize ediyoruz. Danışmanlığı sektörün dışından değil, içinden veriyoruz.",
    image: "/services/service-06.jpg",
    features: ["Kariyer Planlaması", "Müzakere Yönetimi", "Gelir Optimizasyonu"],
  },
  {
    title: "Kampanya Prodüksiyonu & İçerik",
    description: "Brief'ten teslimat onayına kadar tüm prodüksiyon sürecini biz yönetiyoruz. Konsept, çekim, kurgu — platforma göre optimize edilmiş, performans verisiyle desteklenmiş.",
    image: "/services/service-03.jpg",
    features: ["Brief'ten Teslimata", "Kreatif Strateji", "Platform Optimizasyonu"],
  },
  {
    title: "Pazar Stratejisi & Kategori Büyümesi",
    description: "Platform dinamiklerini, affiliate ağlarını ve influencer etkisini birlikte okuyan bir büyüme modeli kuruyoruz. Rakibinizin tepki verdiği yere değil, pazarın gideceği yere konumlanıyorsunuz.",
    image: "/services/service-04.jpg",
    features: ["Pazar Analizi", "Kategori Konumlandırma", "Büyüme Modeli"],
  },
  {
    title: "Hukuki & Finansal Danışmanlık",
    description: "Sözleşme yapısı, vergi yükümlülükleri ve ödeme modeli — bunları siz araştırmak zorunda değilsiniz. Creator ve marka için ayrı ayrı yapılandırıyoruz, riskleri önceden kapatıyoruz.",
    image: "/services/service-05.jpg",
    features: ["Sözleşme Yapısı", "Vergi Planlaması", "Ödeme Modeli"],
  },
]

const PROCESS = [
  {
    step: "01",
    title: "Onboarding & Uyarlık İncelemesi",
    description: "Marka veya creator profilinizi alıyoruz; hedef, bütçe ve kapasite uyumunu ilk toplantıda netleştiriyoruz. Başlamadan önce neyin işe yarayacağını biliyoruz.",
  },
  {
    step: "02",
    title: "Eşleşme & Anlaşma",
    description: "Veriye dayalı eşleştirme profili çıkarıyor, tarafları bir araya getiriyor ve sözleşme yapısını kuruyoruz. Ağ büyüklüğü değil, uyum kalitesi belirleyicidir.",
  },
  {
    step: "03",
    title: "Program Aktivasyonu",
    description: "Teknik entegrasyon, içerik brief'leri ve zaman planı belirleniyor; tüm taraflar aynı anda başlıyor. İlk gün kayıp yaşanmadan yayına geçiyorsunuz.",
  },
  {
    step: "04",
    title: "Aktif Yönetim & Optimizasyon",
    description: "Kampanya süresince performansı izliyor, düşük verimli alanları tespit ediyor ve gerçek zamanlı düzeltmeler yapıyoruz. Program kendi kendine çalışmaz — biz çalıştırıyoruz.",
  },
  {
    step: "05",
    title: "Raporlama & Ödeme",
    description: "Dönem sonunda şeffaf performans raporu ve zamanında ödeme. Hangi kanal ne üretiyor, rakamlar bozulmadan karşınızda.",
  },
]

export default function ServicesClientPage() {
  return (
    <main className="min-h-screen bg-white text-[#111111]">
      {/* ── Hero Section (Orange Theme) ── */}
      <section className="bg-[#FB430A] text-white border-b border-white/20 pt-32 pb-16 md:pt-48 md:pb-24 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1600px] px-6 md:px-10 relative z-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/80 font-bold">
            / HİZMETLER
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,8vw,8rem)] font-bold leading-[0.9] tracking-[-0.04em] text-balance text-white">
            Sadece Büyüme Değil, Dönüşüm.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 md:text-xl font-sans">
            Affiliate program kurulumundan influencer kampanyalarına, içerik prodüksiyonundan sözleşme ve vergi yapılandırmasına — markaların ve içerik üreticilerinin işini büyüten her adımda varız.
          </p>
        </motion.div>
      </section>

      {/* ── 6 Detailed Pillars (White Theme) ── */}
      <section className="bg-white text-[#111111] border-b border-[#E5E5E5] py-16 md:py-32 relative overflow-hidden">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7 }}
            className="mb-16 md:mb-32 text-center md:text-left"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#FB430A] font-bold">
              / YETKİNLİKLER
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-balance text-[#111111]">
              Her Hizmet, Ölçülebilir Bir Çıktı İçin.
            </h2>
          </motion.div>

          <div className="flex flex-col gap-24 md:gap-40">
            {DETAILED_SERVICES.map((service, i) => {
              const isEven = i % 2 === 0
              const serviceIds = [
                "affiliate-marketing-yonetimi",
                "influencer-ve-marka-is-birlikleri",
                "creator-danismanligi-ve-buyume",
                "kampanya-produksiyonu-ve-icerik",
                "pazar-stratejisi-ve-kategori-buyumesi",
                "hukuki-ve-finansal-danismanlik"
              ]
              return (
                <div
                  id={serviceIds[i]}
                  key={service.title}
                  className={`relative flex flex-col items-center ${isEven ? "md:flex-row" : "md:flex-row-reverse"} scroll-mt-28`}
                >

                  {/* Image Side */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full md:w-2/3 relative aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden group shadow-lg"
                  >
                    <div className="absolute inset-0 bg-black/5 z-10 transition-colors duration-700 group-hover:bg-transparent" />
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="w-full h-full relative"
                    >
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </motion.div>
                  </motion.div>

                  {/* Text Side (Overlapping Glassmorphism Card on White) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                    className={`w-[90%] md:w-1/2 lg:w-5/12 -mt-20 md:mt-0 relative z-20 rounded-[2rem] bg-white/80 backdrop-blur-2xl border border-[#E5E5E5] p-8 md:p-14 shadow-xl ${isEven ? "md:-ml-24 lg:-ml-32" : "md:-mr-24 lg:-mr-32"}`}
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#FB430A] mb-6 font-bold">
                      / {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#111111] mb-6 leading-[1.05]">
                      {service.title}
                    </h3>
                    <p className="text-base md:text-lg leading-relaxed text-[#555555] font-sans mb-10">
                      {service.description}
                    </p>

                    <div className="flex flex-col gap-5">
                      {service.features.map(feat => (
                        <div key={feat} className="flex items-center gap-4 group/feat">
                          <div className="h-px w-6 bg-[#E5E5E5] transition-all duration-300 group-hover/feat:w-10 group-hover/feat:bg-gradient-to-r group-hover/feat:from-[#FB430A] group-hover/feat:to-[#FB430A]" />
                          <span className="font-mono text-[11px] md:text-xs uppercase tracking-[0.15em] text-[#888888] font-bold transition-colors duration-300 group-hover/feat:text-[#111111]">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 5-Step Process (Black Theme) ── */}
      <section className="bg-white text-[#111111] border-b border-[#E5E5E5] py-16 md:py-28">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7 }}
            className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#FB430A]">
                / NASIL ÇALIŞIYORUZ
              </p>
              <h2 className="mt-5 font-display text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-balance text-[#111111]">
                Operasyonel <br /> Mükemmellik.
              </h2>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {PROCESS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative flex flex-col group"
              >
                {/* Connecting line for desktop */}
                {i < PROCESS.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-12 w-full h-[1px] bg-white/10 group-hover:bg-[#FB430A]/50 transition-colors duration-500" />
                )}

                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#E5E5E5] bg-white font-mono text-sm text-[#FB430A] transition-colors duration-500 group-hover:border-[#FB430A] group-hover:text-[#FB430A] mb-6">
                  {step.step}
                </div>

                <h3 className="font-display text-xl font-bold text-[#111111] mb-3">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#888888]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA (Sunset Gradient Theme) ── */}
      <section className="bg-gradient-to-br from-[#FB430A] to-[#FF6B00] text-white py-24 md:py-36 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1600px] px-6 md:px-10 text-center relative z-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/80 font-bold mb-6">
            / BAŞLAYALIM
          </p>
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.9] tracking-[-0.04em] text-balance mb-6 text-white">
            Ölçülebilir Momentum Kurun.
          </h2>
          <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium">
            Markalar için doğru içerik üreticisi ağı, içerik üreticileri için gerçek iş birliği fırsatları. 150'den fazla marka ve 10.000'den fazla creator ile kurduğumuz sistemin içine girin.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-12 py-6 text-lg font-bold text-[#FB430A] transition-transform hover:scale-105 shadow-xl"
          >
            Görüşme Talep Edin
          </Link>
        </motion.div>
      </section>
    </main>
  )
}
