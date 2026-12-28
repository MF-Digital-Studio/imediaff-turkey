"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { Check, Heart, MessageCircle, Package, Pause, Play, Share2, ShoppingBag, Wallet } from "lucide-react"

const IMAGE = "/images/tiktok-shop-demo.jpg"
const EASE = [0.22, 1, 0.36, 1] as const

const SCENES = [
  { label: "İzle", seconds: 6, text: "Creator ürünü videosunda kullanır, ürün bağlantısını videoya ekler." },
  { label: "Ürünü aç", seconds: 4.5, text: "İzleyici bağlantıya dokunur, ürün videonun üzerinde açılır." },
  { label: "Satın al", seconds: 3.5, text: "Sipariş aynı uygulamada tamamlanır, başka siteye geçilmez." },
  { label: "Kazan", seconds: 6, text: "Marka satış yapar, creator bu satıştan komisyon kazanır." },
]

// Three quick cuts over one photo, so it plays like an edited clip.
const CUTS = {
  scale: [1, 1.1, 1.9, 2.05, 1.9, 2.05, 1.05, 1],
  x: ["0%", "0%", "-28%", "-34%", "36%", "30%", "0%", "0%"],
  y: ["0%", "-2%", "34%", "30%", "-22%", "-28%", "0%", "0%"],
}
const CUT_TIMES = [0, 0.3, 0.301, 0.55, 0.551, 0.78, 0.781, 1]
const CLIP_TEXT = ["5 dakikada günlük makyaj", "Önce yüz", "Sonra dudak"]

function Tap({ delay, className }: { delay: number; className: string }) {
  return (
    <motion.span
      className={`pointer-events-none absolute h-11 w-11 rounded-full border-2 border-white bg-white/40 shadow-lg ${className}`}
      initial={{ opacity: 0, scale: 1.8 }}
      animate={{ opacity: [0, 1, 1, 0], scale: [1.8, 1, 0.75, 1.5] }}
      transition={{ delay, duration: 0.9, times: [0, 0.4, 0.6, 1] }}
    />
  )
}

function WatchScene() {
  return (
    <>
      {CLIP_TEXT.map((text, index) => (
        <motion.p
          key={text}
          className="absolute inset-x-6 top-[17%] text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, 0] }}
          transition={{ delay: [0.2, 1.8, 3.3][index], duration: 1.35, times: [0, 0.15, 0.9, 1] }}
        >
          <span className="inline-block rounded-md bg-white px-3 py-1.5 text-sm font-bold text-[#111111]">{text}</span>
        </motion.p>
      ))}

      <div className="absolute bottom-[25%] right-3 flex flex-col items-center gap-5 text-white drop-shadow">
        <motion.span className="relative" animate={{ scale: [1, 1, 1.4, 1] }} transition={{ duration: 1.4, times: [0, 0.7, 0.85, 1] }}>
          <Heart className="h-7 w-7 fill-[#FE2C55] text-[#FE2C55]" />
          {[0, 1, 2, 3].map((heart) => (
            <motion.span
              key={heart}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0], y: [0, -60, -130], x: [0, heart % 2 ? 8 : -16, heart % 2 ? -10 : 6], scale: [0.5, 0.9, 0.6] }}
              transition={{ delay: 1.2 + heart * 0.55, duration: 1.7, ease: "easeOut" }}
            >
              <Heart className="h-7 w-7 fill-[#FE2C55] text-[#FE2C55]" />
            </motion.span>
          ))}
        </motion.span>
        <MessageCircle className="h-7 w-7" />
        <Share2 className="h-7 w-7" />
      </div>

      <div className="absolute inset-x-4 bottom-6 text-white">
        <motion.div
          className="relative w-fit"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.2, duration: 0.6, ease: EASE }}
        >
          <span className="flex items-center gap-2 rounded-lg bg-black/70 px-3 py-2.5 text-xs font-bold">
            <ShoppingBag className="h-4 w-4 text-[#25F4EE]" /> Günlük makyaj seti
          </span>
          <Tap delay={4.9} className="-bottom-3 right-3" />
        </motion.div>
        <p className="mt-3 text-sm font-bold">@creator</p>
        <p className="mt-1 pr-10 text-xs leading-relaxed text-white/90">Kullandığım set bağlantıda.</p>
      </div>
    </>
  )
}

function ProductScene() {
  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white p-4 pb-6 text-[#111111]"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <span className="mx-auto block h-1 w-10 rounded-full bg-[#E5E5E5]" />
      <span className="relative mt-4 block h-36 overflow-hidden rounded-2xl">
        <Image src={IMAGE} alt="" fill unoptimized className="object-cover object-[50%_35%]" />
      </span>
      <p className="mt-4 font-bold leading-tight">Günlük makyaj seti</p>
      <p className="mt-1 text-xs text-[#666666]">Videoda kullanılan ürün</p>
      <div className="mt-3 flex items-center gap-2">
        {["#D98880", "#B03A2E", "#C99A72"].map((color, index) => (
          <motion.span
            key={color}
            className="h-7 w-7 rounded-full border-2 border-white"
            style={{ backgroundColor: color }}
            initial={{ boxShadow: "0 0 0 0px #111111" }}
            animate={{ boxShadow: index === 1 ? "0 0 0 2px #111111" : "0 0 0 0px #111111" }}
            transition={{ delay: 1.7, duration: 0.2 }}
          />
        ))}
      </div>
      <motion.span
        className="relative mt-4 block rounded-full bg-[#FE2C55] py-3 text-center text-sm font-bold text-white"
        animate={{ scale: [1, 1, 0.94, 1] }}
        transition={{ duration: 4, times: [0, 0.88, 0.93, 1] }}
      >
        Satın Al
        <Tap delay={3.2} className="left-1/2 top-1 -ml-5" />
      </motion.span>
      <Tap delay={1.2} className="bottom-[84px] left-11" />
    </motion.div>
  )
}

function OrderScene() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white px-6 text-center text-[#111111]">
      <span className="relative flex h-24 w-24 items-center justify-center">
        <motion.span className="absolute inset-0 rounded-full bg-[#25F4EE]" initial={{ scale: 0 }} animate={{ scale: [0, 1.15, 1] }} transition={{ duration: 0.6, ease: EASE }} />
        <motion.span className="absolute inset-0 rounded-full border-2 border-[#FE2C55]" initial={{ scale: 1, opacity: 0 }} animate={{ scale: 1.7, opacity: [0, 1, 0] }} transition={{ delay: 0.4, duration: 1 }} />
        <svg viewBox="0 0 48 48" className="relative h-12 w-12" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <motion.path d="M11 25l9 9 18-20" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 0.5 }} />
        </svg>
      </span>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5, ease: EASE }}>
        <p className="mt-7 text-xl font-bold leading-tight tracking-tight">Sipariş tamamlandı</p>
        <p className="mt-2 text-sm leading-relaxed text-[#666666]">Videodan siparişe, tek uygulamada.</p>
      </motion.div>
    </div>
  )
}

function EarnScene() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-4 bg-[#2A2A2E] px-4 text-white">
      <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6, ease: EASE }} className="rounded-3xl bg-[#FE2C55] p-5">
        <span className="flex items-center gap-2 text-sm font-bold"><Wallet className="h-5 w-5" /> Creator</span>
        <span className="mt-5 flex h-20 items-end gap-2">
          {[28, 42, 36, 60, 74, 100].map((height, index) => (
            <motion.span
              key={index}
              className="flex-1 origin-bottom rounded-t-md bg-white"
              style={{ height: `${height}%` }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.7 + index * 0.13, duration: 0.6, ease: EASE }}
            />
          ))}
        </span>
        <p className="mt-4 font-bold leading-tight">Komisyon kazandı</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.7, duration: 0.6, ease: EASE }} className="rounded-3xl bg-white p-5 text-[#111111]">
        <span className="flex items-center gap-2 text-sm font-bold"><ShoppingBag className="h-5 w-5" /> Marka</span>
        <span className="mt-4 flex gap-2">
          {[0, 1, 2].map((box) => (
            <motion.span
              key={box}
              className="relative flex h-14 flex-1 items-center justify-center rounded-xl bg-[#25F4EE]"
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.3 + box * 0.3, type: "spring", stiffness: 260, damping: 16 }}
            >
              <Package className="h-6 w-6" />
              <motion.span className="absolute -right-1 -top-1 rounded-full bg-[#111111] p-0.5 text-white" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 3.4 + box * 0.2 }}>
                <Check className="h-3 w-3" />
              </motion.span>
            </motion.span>
          ))}
        </span>
        <p className="mt-4 font-bold leading-tight">Yeni siparişler aldı</p>
      </motion.div>
    </div>
  )
}

const SCENE_VIEWS = [WatchScene, ProductScene, OrderScene, EarnScene]

// Illustrative story of a TikTok Shop sale: watch → open product → buy → creator and brand earn.
export default function PhoneDemo() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reducedMotion = useReducedMotion()
  const [scene, setScene] = useState(0)
  const [paused, setPaused] = useState(false)
  const playing = inView && !paused && !reducedMotion
  const SceneView = SCENE_VIEWS[scene]

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setScene((scene + 1) % SCENES.length), SCENES[scene].seconds * 1000)
    return () => clearTimeout(timer)
  }, [playing, scene])

  return (
    <figure ref={ref} className="mx-auto w-full max-w-[320px]">
      <div aria-hidden className="relative mx-auto w-[92%]">
        <div className="absolute inset-0 -translate-x-2.5 translate-y-2.5 rounded-[2.75rem] bg-[#25F4EE]" />
        <div className="absolute inset-0 translate-x-2.5 -translate-y-2.5 rounded-[2.75rem] bg-[#FE2C55]" />
        <div className="relative isolate aspect-[9/18] overflow-hidden rounded-[2.75rem] border-[8px] border-[#111111] bg-[#111111]">
          <motion.div
            key={scene === 0 ? "clip" : "still"}
            className="absolute inset-0"
            initial={false}
            animate={scene === 0 && !reducedMotion ? CUTS : { scale: 1, x: "0%", y: "0%" }}
            transition={scene === 0 ? { duration: SCENES[0].seconds, times: CUT_TIMES, ease: "linear" } : { duration: 0 }}
          >
            <Image src={IMAGE} alt="" fill priority unoptimized className="object-cover" />
          </motion.div>
          <div className={`absolute inset-0 transition-colors duration-500 ${scene === 0 ? "bg-gradient-to-b from-black/40 via-transparent to-black/75" : "bg-black/45"}`} />
          <div className="absolute inset-x-0 top-6 flex justify-center gap-5 text-sm font-semibold text-white/80">
            <span>Takip</span>
            <span className="border-b-2 border-white pb-1 text-white">Senin İçin</span>
          </div>
          <AnimatePresence initial={false}>
            <motion.div key={scene} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <SceneView />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <figcaption className="mt-9">
        <div className="flex items-start gap-3">
          <div className="grid flex-1 grid-cols-4 gap-2">
            {SCENES.map((item, index) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={index === scene}
                onClick={() => setScene(index)}
                className={`cursor-pointer pb-2 text-left text-xs transition-colors ${index === scene ? "font-bold text-white" : "text-white/65 hover:text-white"}`}
              >
                <span className="mb-2 block h-1 overflow-hidden rounded-full bg-white/20">
                  {index === scene && (
                    <motion.span
                      key={`${scene}-${playing}`}
                      className="block h-full origin-left bg-[#FE2C55]"
                      initial={{ scaleX: playing ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: playing ? item.seconds : 0, ease: "linear" }}
                    />
                  )}
                </span>
                {item.label}
              </button>
            ))}
          </div>
          {!reducedMotion && (
            <button
              type="button"
              aria-label={paused ? "Animasyonu oynat" : "Animasyonu duraklat"}
              onClick={() => setPaused(!paused)}
              className="-mt-2 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-[#111111]"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          )}
        </div>
        <p className="mt-2 min-h-[3rem] text-sm leading-6 text-white/80">{SCENES[scene].text}</p>
      </figcaption>
    </figure>
  )
}
