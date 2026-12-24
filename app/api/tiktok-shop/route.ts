import { NextResponse } from "next/server"
import { Resend } from "resend"
import { formDefs, MULTI_SEPARATOR, type FieldDef } from "@/lib/tiktok-shop-form"

const ACCENT = "#FE2C55"

const FORMATS: Partial<Record<FieldDef["type"], RegExp>> = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  tel: /^\+?[\d\s()-]{7,}$/,
  number: /^\d[\d.,\s]*$/,
  date: /^\d{4}-\d{2}-\d{2}$/,
}

const isValid = (field: FieldDef, value: string) => {
  if (!value) return Boolean(field.optional)
  if (value.length > field.maxLength) return false
  if (field.options) {
    const picked = field.type === "multi" ? value.split(MULTI_SEPARATOR) : [value]
    return picked.every((option) => field.options!.includes(option))
  }
  return FORMATS[field.type]?.test(value) ?? true
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`)

const errorResponse = (status: number, error: string) =>
  NextResponse.json({ success: false, error }, { status })

export async function POST(request: Request) {
  const body: Record<string, unknown> | null = await request.json().catch(() => null)
  if (!body || typeof body !== "object") return errorResponse(400, "Geçersiz istek gövdesi.")
  if (body.botfield) return NextResponse.json({ success: true })
  if (body.role !== "brand" && body.role !== "creator") return errorResponse(400, "Geçersiz form türü.")

  const def = formDefs[body.role]
  const valueOf = (field: FieldDef) => {
    const value = body[field.name]
    return typeof value === "string" ? value.trim() : ""
  }

  const invalid = def.sections.flatMap((section) => section.fields).find((field) => !isValid(field, valueOf(field)))
  if (invalid) return errorResponse(400, `Şu alanı kontrol et: ${invalid.label}`)
  if (def.requireNotice && body.notice !== "on") {
    return errorResponse(400, "Devam etmek için aydınlatma metnini okuduğunu işaretle.")
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !from || !to) {
    console.error("TikTok Shop email configuration is incomplete.")
    return errorResponse(500, "E-posta gönderilemedi.")
  }

  const sections = def.sections
    .map((section) => ({
      title: section.title,
      rows: section.fields
        .map((field) => ({
          label: field.label,
          value: field.type === "date" ? valueOf(field).split("-").reverse().join(".") : valueOf(field),
        }))
        .filter((row) => row.value),
    }))
    .filter((section) => section.rows.length > 0)

  const date = new Date().toLocaleString("tr-TR", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Istanbul" })

  const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${escapeHtml(def.subject)}</title></head>
<body style="margin:0;padding:0;background:#F5F4F2;font-family:Arial,Helvetica,sans-serif;color:#1A1918">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tbody><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;background:#FFFFFF;border:1px solid #E8E5E1;border-radius:16px;overflow:hidden"><tbody>
<tr><td style="height:5px;background:${ACCENT};font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="padding:30px 32px 26px;border-bottom:1px solid #ECEAE7">
<div style="font-size:11px;font-weight:700;letter-spacing:1.2px;color:${ACCENT}">${escapeHtml(def.title)}</div>
<div style="margin-top:12px;font-size:25px;font-weight:700;line-height:1.25">Yeni başvuru alındı</div>
<div style="margin-top:8px;color:#77726C;font-size:14px">imediaff Türkiye web sitesinden yeni başvuru</div></td></tr>
${sections.map((section) => `<tr><td style="padding:24px 32px 0">${section.title ? `<div style="font-size:16px;font-weight:700;color:${ACCENT}">${escapeHtml(section.title)}</div>` : ""}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tbody>${section.rows.map((row) => `<tr><td style="padding:12px 0;border-bottom:1px solid #ECEAE7"><div style="font-size:11px;font-weight:700;color:#77726C">${escapeHtml(row.label)}</div><div style="margin-top:4px;font-size:15px;line-height:1.55;word-break:break-word;white-space:pre-line">${escapeHtml(row.value)}</div></td></tr>`).join("")}</tbody></table></td></tr>`).join("\n")}
<tr><td style="padding:28px 32px 30px;color:#85807A;font-size:12px;line-height:1.6">Başvuru tarihi: ${escapeHtml(date)}<br>Bu iletiyi yanıtlarsan yanıt başvuru sahibine gider.</td></tr>
</tbody></table></td></tr></tbody></table></body></html>`

  const text = [
    def.title,
    ...sections.flatMap((section) => ["", ...(section.title ? [`# ${section.title}`] : []), ...section.rows.map((row) => `${row.label}: ${row.value}`)]),
    "",
    `Başvuru tarihi: ${date}`,
  ].join("\n")

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      subject: def.subject,
      html,
      text,
      replyTo: String(body.email).trim(),
    })
    if (error) throw new Error(error.message)
  } catch (error) {
    console.error("TikTok Shop email delivery failed.", { message: error instanceof Error ? error.message : "Unknown error" })
    return errorResponse(500, "E-posta gönderilemedi.")
  }

  return NextResponse.json({ success: true })
}
