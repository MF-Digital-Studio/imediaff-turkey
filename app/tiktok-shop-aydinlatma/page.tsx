import { notice } from "@/lib/tiktok-shop-notice"

export const metadata = {
  title: "TikTok Shop Aydınlatma Metni | iMediaff Türkiye",
  robots: { index: false, follow: false },
}

export default function TikTokShopNoticePage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="mx-auto max-w-[800px] px-6 md:px-10">
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111111]">{notice.title}</h1>
        <p className="mt-6 leading-relaxed text-[#444444]">{notice.intro}</p>
        {notice.sections.map((section) => (
          <section key={section.heading} className="mt-10 leading-relaxed text-[#444444]">
            <h2 className="text-xl font-bold text-[#111111]">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-3">{paragraph}</p>)}
            {section.items && (
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {section.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
