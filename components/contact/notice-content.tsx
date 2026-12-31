import { notice } from "@/lib/privacy-notice"

/** Body of the KVKK notice, shared by the form popup and /aydinlatma-metni. */
export default function NoticeContent() {
  return (
    <>
      <p className="leading-relaxed text-[#444444]">{notice.intro}</p>
      {notice.sections.map((section) => (
        <section key={section.heading} className="mt-8 leading-relaxed text-[#444444]">
          <h3 className="text-lg font-bold text-[#111111]">{section.heading}</h3>
          {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-3">{paragraph}</p>)}
          {section.items && (
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </section>
      ))}
    </>
  )
}
