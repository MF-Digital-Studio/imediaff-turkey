"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Check, Heart, MessageCircle, Share2, ShoppingBag } from "lucide-react"

const SCENES = ["Videoda gör", "Ürünü aç", "Satışa dönüştür"]

// Illustrative video → product → sale loop shown in the hero.
export default function PhoneDemo() {
  const reducedMotion = useReducedMotion()
  const [scene, setScene] = useState(0)

  useEffect(() => {
    if (reducedMotion) return
    const timer = setInterval(() => setScene((current) => (current + 1) % SCENES.length), 3200)
    return () => clearInterval(timer)
  }, [reducedMotion])

  const card = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  }

  return (
    <figure className="mx-auto w-full max-w-[300px]">
      <div aria-hidden className="relative">
        <div className="absolute inset-0 -translate-x-2.5 translate-y-2.5 rounded-[2.75rem] bg-[#25F4EE]" />
        <div className="absolute inset-0 translate-x-2.5 -translate-y-2.5 rounded-[2.75rem] bg-[#FE2C55]" />
        <div className="relative aspect-[9/18] overflow-hidden rounded-[2.75rem] border-[8px] border-[#111111] bg-[#111111]">
          <Image src="/images/tiktok-shop-demo.jpg" alt="" fill priority unoptimized className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/75" />

          <div className="absolute inset-x-0 top-6 flex justify-center gap-5 text-sm font-semibold text-white/70">
            <span>Takip</span>
            <span className="border-b-2 border-white pb-1 text-white">Senin İçin</span>
          </div>

          <div className="absolute right-3 top-[34%] flex flex-col items-center gap-5 text-white drop-shadow">
            <Heart className="h-7 w-7 fill-[#FE2C55] text-[#FE2C55]" />
            <MessageCircle className="h-7 w-7" />
            <Share2 className="h-7 w-7" />
          </div>

          <div className="absolute inset-x-3 bottom-4">
            <AnimatePresence mode="wait" initial={false}>
              {scene === 0 && (
                <motion.div key="video" {...card} className="text-white">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-black/60 px-3 py-2 text-xs font-semibold">
                    <ShoppingBag className="h-4 w-4 text-[#25F4EE]" /> Günlük makyaj seti
                  </span>
                  <p className="mt-3 text-sm font-bold">@creator</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/85">Beş dakikada günlük makyaj. Kullandığım set bağlantıda.</p>
                </motion.div>
              )}
              {scene === 1 && (
                <motion.div key="product" {...card} className="rounded-2xl bg-white p-3 text-[#111111]">
                  <div className="flex gap-3">
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                      <Image src="/images/tiktok-shop-demo.jpg" alt="" fill unoptimized className="object-cover" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-tight">Günlük makyaj seti</p>
                      <p className="mt-1 text-xs text-[#666666]">Videodaki ürün</p>
                    </div>
                  </div>
                  <span className="mt-3 block rounded-full bg-[#FE2C55] py-2.5 text-center text-sm font-bold text-white">Satın Al</span>
                </motion.div>
              )}
              {scene === 2 && (
                <motion.div key="sale" {...card} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-[#111111]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25F4EE]">
                    <Check className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold leading-tight">Sipariş tamamlandı</p>
                    <p className="mt-1 text-xs text-[#666666]">Creator bu satıştan komisyon kazanır.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <figcaption className="mt-9">
        <span className="sr-only">Temsili gösterim: izleyici videodaki ürünü açar, uygulama içinde satın alır, creator komisyon kazanır.</span>
        <span aria-hidden className="grid grid-cols-3 gap-2">
          {SCENES.map((label, index) => (
            <span key={label} className={`border-t-2 pt-2 text-center text-[11px] leading-tight transition-colors ${index === scene ? "border-[#FE2C55] text-white" : "border-white/20 text-white/60"}`}>
              {label}
            </span>
          ))}
        </span>
      </figcaption>
    </figure>
  )
}
