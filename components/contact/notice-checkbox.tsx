import { useRef } from "react"
import { X } from "lucide-react"
import NoticeContent from "@/components/contact/notice-content"
import { notice } from "@/lib/privacy-notice"

type Props = { checked?: boolean; onChange?: (checked: boolean) => void }

// Only confirms the notice was read. KVKK Kurulu 2026/347: approval or consent must not be asked for it.
export default function NoticeCheckbox({ checked, onChange }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const open = () => {
    dialogRef.current?.showModal()
    document.documentElement.style.overflow = "hidden"
  }
  const close = () => dialogRef.current?.close()

  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#666666]">
        <input
          type="checkbox"
          name="notice"
          required
          checked={checked}
          onChange={onChange && ((e) => onChange(e.target.checked))}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#FB430A]"
        />
        <span>
          <button type="button" onClick={open} aria-haspopup="dialog" className="cursor-pointer font-semibold text-[#111111] underline underline-offset-4 hover:text-[#FB430A]">
            KVKK Aydınlatma Metni
          </button>
          &apos;ni okudum. <span className="text-[#FB430A]">*</span>
        </span>
      </label>

      {/* Outside the label, so clicks in the popup never toggle the checkbox. */}
      <dialog
        ref={dialogRef}
        aria-labelledby="notice-title"
        data-lenis-prevent
        onClose={() => { document.documentElement.style.overflow = "" }}
        onClick={(e) => { if (e.target === e.currentTarget) close() }}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl flex-col overflow-hidden rounded-3xl bg-white p-0 text-[#111111] shadow-2xl backdrop:bg-black/60 open:flex"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E5E5E5] px-6 py-5 md:px-8">
          <h2 id="notice-title" className="font-display text-xl font-bold leading-tight tracking-tight">{notice.title}</h2>
          <button type="button" onClick={close} aria-label="Kapat" className="-mr-2 -mt-1 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#666666] hover:bg-[#F5F5F5] hover:text-[#111111]">
            <X aria-hidden className="h-5 w-5" />
          </button>
        </div>
        <div tabIndex={0} className="min-h-0 overflow-y-auto overscroll-contain px-6 py-6 text-sm outline-none md:px-8">
          <NoticeContent />
        </div>
        <div className="shrink-0 border-t border-[#E5E5E5] px-6 py-4 md:px-8">
          <button type="button" onClick={close} className="w-full cursor-pointer rounded-full bg-[#111111] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#FB430A]">
            Forma Dön
          </button>
        </div>
      </dialog>
    </div>
  )
}
