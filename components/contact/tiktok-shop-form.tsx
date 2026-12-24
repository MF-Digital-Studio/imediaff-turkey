"use client"

import { useState } from "react"
import Link from "next/link"
import { formDefs, MULTI_SEPARATOR, type FieldDef, type TikTokRole } from "@/lib/tiktok-shop-form"

const inputClass =
  "w-full min-w-0 rounded-none border-0 border-b border-[#E5E5E5] bg-transparent px-2 text-[#111111] font-sans text-lg placeholder:text-[#888888] focus:outline-none focus:border-[#FB430A] transition-colors"

const ROLES: { id: TikTokRole; label: string }[] = [
  { id: "creator", label: "Creator'ım" },
  { id: "brand", label: "Markayım" },
]

export default function TikTokShopForm({ initialRole }: { initialRole: TikTokRole }) {
  const [role, setRole] = useState<TikTokRole>(initialRole)
  const [formKey, setFormKey] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const def = formDefs[role]
  const numbered = def.sections.length > 1

  const changeRole = (next: TikTokRole) => {
    setRole(next)
    setSuccess(false)
    setError(null)
    window.history.replaceState(null, "", `${window.location.pathname}?type=tiktok-shop&role=${next}`)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const payload: Record<string, string> = { role, botfield: String(data.get("botfield") ?? "") }
    for (const field of def.sections.flatMap((section) => section.fields)) {
      payload[field.name] = data.getAll(field.name).map(String).join(MULTI_SEPARATOR)
    }
    if (data.get("notice")) payload.notice = "on"

    setIsSubmitting(true)
    setSuccess(false)
    setError(null)
    try {
      const response = await fetch("/api/tiktok-shop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error)
      setSuccess(true)
      setFormKey((key) => key + 1)
    } catch (err) {
      setError((err instanceof Error && err.message) || "Form gönderilirken bir hata oluştu. Lütfen tekrar deneyin.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const noticeLink = (label: string) => (
    <Link href="/tiktok-shop-aydinlatma" target="_blank" className="font-semibold text-[#111111] underline underline-offset-4 hover:text-[#FB430A]">
      {label}
    </Link>
  )

  return (
    <div>
      <div className="mb-8 grid grid-cols-2 gap-2 rounded-full border border-[#E5E5E5] bg-[#FAFAFA] p-1.5">
        {ROLES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={role === id}
            onClick={() => changeRole(id)}
            className={`rounded-full px-4 py-3 text-sm font-bold transition-colors cursor-pointer ${
              role === id ? "bg-[#111111] text-white" : "text-[#666666] hover:text-[#111111]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <h2 className="font-display text-2xl font-bold tracking-tight text-[#111111]">{def.title}</h2>
      <p className="mt-2 text-sm text-[#666666]">{def.intro} * işaretli alanlar zorunludur.</p>

      <form key={`${role}-${formKey}`} onSubmit={handleSubmit} className="mt-8 flex flex-col gap-10">
        {def.sections.map((section, index) => (
          <section key={section.title ?? index}>
            {section.title && (
              <h3 className="flex items-center gap-3 text-lg font-bold text-[#111111]">
                {numbered && (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FB430A] font-mono text-xs text-white">
                    {index + 1}
                  </span>
                )}
                {section.title}
              </h3>
            )}
            {section.note && <p className="mt-2 text-sm text-[#666666]">{section.note}</p>}
            <div className={`mt-5 grid gap-x-6 gap-y-6 ${section.compact ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`}>
              {section.fields.map((field) => (
                <Field key={field.name} field={field} />
              ))}
            </div>
          </section>
        ))}

        <div className="hidden" aria-hidden="true">
          <label>
            Do not fill this out if you are a human:
            <input name="botfield" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {def.requireNotice ? (
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#666666]">
            <input type="checkbox" name="notice" required className="mt-1 h-5 w-5 shrink-0 accent-[#FB430A]" />
            <span>
              {noticeLink("Aydınlatma metnini")} okudum. Bilgilerimin başvurumu değerlendirmek ve iş birliğini planlamak için işleneceğini biliyorum. *
            </span>
          </label>
        ) : (
          <p className="text-sm text-[#666666]">
            Bilgilerinin nasıl işlendiğini {noticeLink("aydınlatma metninde")} okuyabilirsin.
          </p>
        )}

        {success && (
          <div role="status" className="rounded-2xl border border-[#4ADE80]/20 bg-[#4ADE80]/10 p-4 text-sm leading-relaxed text-[#16A34A]">
            Ön başvurun alındı! Ekibimiz en kısa sürede seninle iletişime geçecek.
          </div>
        )}
        {error && (
          <div role="alert" className="rounded-2xl border border-[#DC2626]/20 bg-[#DC2626]/10 p-4 text-sm leading-relaxed text-[#DC2626]">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-gradient-to-br from-[#FB430A] to-[#FF6B00] px-8 py-5 font-mono text-sm font-bold uppercase tracking-widest text-[#111111] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          {isSubmitting ? "Gönderiliyor..." : "Başvuruyu Gönder →"}
        </button>
      </form>
    </div>
  )
}

function Label({ field }: { field: FieldDef }) {
  return (
    <span className="ml-2 font-mono text-xs uppercase tracking-widest text-[#666666]">
      {/* lang="en" keeps the Turkish dotted İ out of brand names when uppercased. */}
      {field.label.split(/(TikTok|Instagram)/).map((part, i) =>
        i % 2 ? <span key={i} lang="en">{part}</span> : part,
      )}
      {!field.optional && <span className="text-[#FB430A]"> *</span>}
    </span>
  )
}

function Field({ field }: { field: FieldDef }) {
  if (field.type === "multi") return <MultiField field={field} />

  const common = {
    name: field.name,
    required: !field.optional,
    maxLength: field.maxLength,
    placeholder: field.placeholder,
    autoComplete: field.autoComplete,
    autoCapitalize: field.autoCapitalize,
  }

  return (
    <label className={`flex min-w-0 flex-col justify-end gap-2 ${field.half ? "" : "col-span-full"}`}>
      <Label field={field} />
      {field.type === "select" ? (
        <select name={field.name} required={!field.optional} defaultValue="" className={`${inputClass} h-14 cursor-pointer`}>
          <option value="" disabled={!field.optional}>{field.placeholder}</option>
          {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      ) : field.type === "textarea" ? (
        <textarea {...common} rows={3} className={`${inputClass} resize-y py-4`} />
      ) : (
        <input
          {...common}
          type={field.type === "number" ? "text" : field.type}
          inputMode={field.type === "number" ? "numeric" : field.inputMode}
          pattern={field.type === "number" ? "[0-9][0-9.,\\s]*" : undefined}
          title={field.type === "number" ? "Yalnızca rakam yaz." : undefined}
          className={`${inputClass} h-14`}
        />
      )}
    </label>
  )
}

function MultiField({ field }: { field: FieldDef }) {
  const [count, setCount] = useState(0)

  return (
    <fieldset
      className="col-span-full min-w-0"
      onChange={(e) => setCount(e.currentTarget.querySelectorAll("input:checked").length)}
    >
      <legend><Label field={field} /></legend>
      <p className="ml-2 mt-1 text-xs text-[#888888]" aria-live="polite">
        {count ? `${count} kategori seçtin.` : "Birden fazla seçebilirsin."}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {field.options?.map((option, i) => (
          <label key={option} className="relative cursor-pointer">
            <input
              type="checkbox"
              name={field.name}
              value={option}
              // With nothing selected the browser stops the submit at the first box.
              required={i === 0 && count === 0 && !field.optional}
              className="peer absolute inset-0 h-full w-full cursor-pointer appearance-none outline-none"
            />
            <span className="pointer-events-none relative flex min-h-10 items-center rounded-full border border-[#E5E5E5] bg-white px-4 text-sm font-medium text-[#111111] transition-colors peer-checked:border-[#FB430A] peer-checked:bg-[#FB430A] peer-checked:text-white peer-hover:border-[#FB430A] peer-focus-visible:ring-2 peer-focus-visible:ring-[#FB430A] peer-focus-visible:ring-offset-2">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
