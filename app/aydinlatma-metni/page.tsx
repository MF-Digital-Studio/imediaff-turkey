import NoticeContent from "@/components/contact/notice-content"
import { notice } from "@/lib/privacy-notice"

export const metadata = {
  title: "KVKK Aydınlatma Metni | iMediaff Türkiye",
  robots: { index: false, follow: false },
}

export default function PrivacyNoticePage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="mx-auto max-w-[800px] px-6 md:px-10">
        <h1 className="mb-6 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111111]">{notice.title}</h1>
        <NoticeContent />
      </div>
    </div>
  )
}
