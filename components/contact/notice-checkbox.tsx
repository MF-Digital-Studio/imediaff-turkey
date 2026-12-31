import Link from "next/link"

type Props = { checked?: boolean; onChange?: (checked: boolean) => void }

// Only confirms the notice was read. KVKK Kurulu 2026/347: approval or consent must not be asked for it.
export default function NoticeCheckbox({ checked, onChange }: Props) {
  return (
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
        <Link href="/aydinlatma-metni" target="_blank" className="font-semibold text-[#111111] underline underline-offset-4 hover:text-[#FB430A]">
          KVKK Aydınlatma Metni
        </Link>
        &apos;ni okudum. <span className="text-[#FB430A]">*</span>
      </span>
    </label>
  )
}
