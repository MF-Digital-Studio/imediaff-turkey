import { NextResponse } from "next/server"
import { Resend } from "resend"

type ContactFormType = "brand" | "creator" | "trendyol" | "hepsiburada" | "n11" | "tiktok-shop"
type Field = { key: string; label: string; required?: boolean }
type FormMetadata = {
  name: string
  subject: string
  accent: string
  replyToKey: "email" | "contactEmail"
  fields: Field[]
}

const FORM_TYPES: ContactFormType[] = ["brand", "creator", "trendyol", "hepsiburada", "n11", "tiktok-shop"]

const creatorFields: Field[] = [
  { key: "name", label: "Ad", required: true },
  { key: "surname", label: "Soyad", required: true },
  { key: "email", label: "E-posta Adresi", required: true },
  { key: "phone", label: "Telefon / WhatsApp", required: true },
  { key: "country", label: "Ülke", required: true },
  { key: "instagram", label: "Instagram" },
  { key: "tiktok", label: "TikTok" },
  { key: "youtube", label: "YouTube" },
  { key: "message", label: "Eklemek İstedikleriniz" },
]

const marketplaceFields = (marketplace: string): Field[] => [
  { key: "name", label: "Ad", required: true },
  { key: "surname", label: "Soyad", required: true },
  { key: "phone", label: "Telefon / WhatsApp", required: true },
  { key: "marketplaceEmail", label: marketplace + " Hesap E-postası", required: true },
  { key: "contactEmail", label: "İletişim E-postası", required: true },
  { key: "country", label: "Ülke", required: true },
  { key: "instagram", label: "Instagram" },
  { key: "tiktok", label: "TikTok" },
  { key: "youtube", label: "YouTube" },
  { key: "message", label: "Not" },
]

const FORM_METADATA: Record<ContactFormType, FormMetadata> = {
  brand: {
    name: "Marka Başvurusu",
    subject: "Yeni Marka Başvurusu - imediaff Türkiye",
    accent: "#FB430A",
    replyToKey: "email",
    fields: [
      { key: "name", label: "Ad Soyad", required: true },
      { key: "email", label: "Kurumsal E-posta Adresi", required: true },
      { key: "companyName", label: "Marka / Şirket Adı", required: true },
      { key: "website", label: "Web Sitesi", required: true },
      { key: "region", label: "Hedef Bölge", required: true },
      { key: "serviceInterest", label: "İlgilenilen Hizmet", required: true },
      { key: "message", label: "Mesaj / Kampanya Detayları", required: true },
    ],
  },
  creator: {
    name: "Creator Başvurusu",
    subject: "Yeni Creator Başvurusu - imediaff Türkiye",
    accent: "#7255B6",
    replyToKey: "email",
    fields: creatorFields,
  },
  trendyol: {
    name: "Trendyol Başvurusu",
    subject: "Yeni Trendyol Başvurusu - imediaff Türkiye",
    accent: "#E78A18",
    replyToKey: "contactEmail",
    fields: marketplaceFields("Trendyol"),
  },
  hepsiburada: {
    name: "Hepsiburada Başvurusu",
    subject: "Yeni Hepsiburada Başvurusu - imediaff Türkiye",
    accent: "#D75A4A",
    replyToKey: "contactEmail",
    fields: marketplaceFields("Hepsiburada"),
  },
  n11: {
    name: "N11 Başvurusu",
    subject: "Yeni N11 Başvurusu - imediaff Türkiye",
    accent: "#9D4B91",
    replyToKey: "contactEmail",
    fields: marketplaceFields("N11"),
  },
  "tiktok-shop": {
    name: "TikTok Shop Ön Başvurusu",
    subject: "Yeni TikTok Shop Başvurusu - imediaff Türkiye",
    accent: "#FE2C55",
    replyToKey: "email",
    fields: [
      { key: "name", label: "Ad", required: true },
      { key: "surname", label: "Soyad", required: true },
      { key: "email", label: "E-posta Adresi", required: true },
      { key: "phone", label: "Telefon / WhatsApp", required: true },
      { key: "country", label: "Ülke", required: true },
      { key: "tiktokFollowers", label: "TikTok Takipçi Sayısı", required: true },
      { key: "contentCategory", label: "İçerik Kategorisi", required: true },
      { key: "tiktok", label: "TikTok", required: true },
      { key: "instagram", label: "Instagram" },
      { key: "youtube", label: "YouTube" },
      { key: "message", label: "Eklemek İstedikleriniz" },
    ],
  },
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value)

const isContactFormType = (value: unknown): value is ContactFormType =>
  typeof value === "string" && FORM_TYPES.includes(value as ContactFormType)

const valueOf = (body: Record<string, unknown>, key: string) =>
  typeof body[key] === "string" ? body[key].trim() : ""

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] || character)

const isSafeHttpUrl = (value: string) => {
  try {
    const url = new URL(value)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

const renderValue = (key: string, value: string, accent: string) => {
  const escapedValue = escapeHtml(value)
  const isEmail = ["email", "marketplaceEmail", "contactEmail"].includes(key)
  const isLink = key === "website" || ["instagram", "tiktok", "youtube"].includes(key)

  if (isEmail) {
    return '<a href="mailto:' + escapedValue + '" style="color:' + accent + ';text-decoration:none;font-weight:600">' + escapedValue + "</a>"
  }

  if (isLink && isSafeHttpUrl(value)) {
    return '<a href="' + escapedValue + '" style="color:' + accent + ';text-decoration:none;font-weight:600" target="_blank" rel="noreferrer">' + escapedValue + "</a>"
  }

  return escapedValue
}

const renderRows = (fields: Field[], values: Record<string, string>, accent: string) =>
  fields.filter(({ key }) => values[key]).map(({ key, label }) =>
    '<tr><td style="padding:14px 0;border-bottom:1px solid #ECEAE7">' +
      '<div style="margin:0 0 4px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#77726C">' + escapeHtml(label) + "</div>" +
      '<div style="font-size:15px;line-height:1.55;color:#1A1918;word-break:break-word">' + renderValue(key, values[key], accent) + "</div>" +
    "</td></tr>"
  ).join("")

const errorResponse = (status: number, error: string) =>
  NextResponse.json({ success: false, error }, { status })

export async function POST(request: Request) {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return errorResponse(400, "Geçersiz istek gövdesi.")
  }

  if (!isRecord(body)) {
    return errorResponse(400, "Geçersiz istek gövdesi.")
  }

  if (valueOf(body, "botfield")) {
    return NextResponse.json({ success: true }, { status: 200 })
  }

  if (!isContactFormType(body.formType)) {
    return errorResponse(400, "Geçersiz form türü.")
  }

  const metadata = FORM_METADATA[body.formType]
  const values = Object.fromEntries(
    metadata.fields.map(({ key }) => [key, valueOf(body, key)])
  ) as Record<string, string>

  for (const field of metadata.fields) {
    if (field.required && !values[field.key]) {
      return errorResponse(400, field.label + " alanı zorunludur.")
    }
  }

  const emailKeys = metadata.replyToKey === "email"
    ? ["email"]
    : ["marketplaceEmail", "contactEmail"]

  for (const key of emailKeys) {
    if (!EMAIL_REGEX.test(values[key])) {
      const label = metadata.fields.find((field) => field.key === key)?.label || "E-posta"
      return errorResponse(400, label + " geçerli değil.")
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  const fromEmail = process.env.CONTACT_FROM_EMAIL
  const toEmail = process.env.CONTACT_TO_EMAIL

  if (!apiKey || !fromEmail || !toEmail) {
    console.error("Contact email configuration is incomplete.")
    return errorResponse(500, "E-posta gönderilemedi.")
  }

  const submittedAt = valueOf(body, "submittedAt")
  const submittedDate = submittedAt ? new Date(submittedAt) : new Date()
  const date = Number.isNaN(submittedDate.getTime()) ? new Date() : submittedDate
  const formattedDate = date.toLocaleString("tr-TR", {
    dateStyle: "long",
    timeStyle: "short",
  })

  const socialKeys = ["instagram", "tiktok", "youtube"]
  const messageField = metadata.fields.find(({ key }) => key === "message")
  const detailFields = metadata.fields.filter(({ key }) => key !== "message" && !socialKeys.includes(key))
  const socialFields = metadata.fields.filter(({ key }) => socialKeys.includes(key))
  const hasSocialFields = socialFields.some(({ key }) => values[key])
  const message = values.message
  const detailsRows = renderRows(detailFields, values, metadata.accent)
  const socialRows = renderRows(socialFields, values, metadata.accent)
  const textFields = metadata.fields
    .filter(({ key }) => values[key])
    .map(({ key, label }) => label + ": " + values[key])
    .join("\n")

  const socialSection = hasSocialFields
    ? '<tr><td style="padding:28px 32px 0">' +
        '<div style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:' + metadata.accent + '">Sosyal hesaplar</div>' +
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tbody>' + socialRows + "</tbody></table>" +
      "</td></tr>"
    : ""
  const messageSection = message && messageField
    ? '<tr><td style="padding:28px 32px 0">' +
        '<div style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:' + metadata.accent + '">' + escapeHtml(messageField.label) + "</div>" +
        '<div style="padding:16px 18px;border-left:3px solid ' + metadata.accent + ';background:#F7F6F4;color:#35322F;font-size:15px;line-height:1.65;white-space:pre-line">' + escapeHtml(message) + "</div>" +
      "</td></tr>"
    : ""

  const html = '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>' +
    escapeHtml(metadata.subject) +
    '</title></head><body style="margin:0;padding:0;background:#F5F4F2;font-family:Arial,Helvetica,sans-serif;color:#1A1918">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background:#F5F4F2"><tbody><tr><td align="center" style="padding:32px 16px">' +
      '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;background:#FFFFFF;border:1px solid #E8E5E1;border-radius:16px;overflow:hidden">' +
        '<tbody><tr><td style="height:5px;background:' + metadata.accent + ';font-size:0;line-height:0">&nbsp;</td></tr>' +
        '<tr><td style="padding:30px 32px 26px;border-bottom:1px solid #ECEAE7">' +
          '<div style="margin:0 0 14px"><span style="display:inline-block;padding:6px 9px;border-radius:999px;background:#F7F6F4;color:' + metadata.accent + ';font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase">' + escapeHtml(metadata.name) + "</span></div>" +
          '<div style="margin:0;color:#1A1918;font-size:25px;font-weight:700;line-height:1.25">Yeni başvuru alındı</div>' +
          '<div style="margin:8px 0 0;color:#77726C;font-size:14px;line-height:1.55">imediaff Türkiye web sitesinden yeni başvuru</div>' +
        "</td></tr>" +
        '<tr><td style="padding:28px 32px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tbody>' + detailsRows + "</tbody></table></td></tr>" +
        socialSection + messageSection +
        '<tr><td style="padding:28px 32px 30px"><div style="padding-top:18px;border-top:1px solid #ECEAE7;color:#85807A;font-size:12px;line-height:1.6">Başvuru tarihi: ' + escapeHtml(formattedDate) + '<br>Bu başvuru imediaff Türkiye web sitesinden yapılmıştır.</div></td></tr>' +
        "</tbody></table>" +
      "</td></tr></tbody></table>" +
    "</body></html>"

  const text = metadata.name + "\n" +
    "imediaff Türkiye web sitesinden yeni başvuru\n\n" +
    textFields + "\n\nBaşvuru tarihi: " + formattedDate +
    "\nBu başvuru imediaff Türkiye web sitesinden yapılmıştır."

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      subject: metadata.subject,
      html,
      text,
      replyTo: values[metadata.replyToKey],
    })

    if (error) {
      console.error("Contact email delivery failed.", {
        name: error.name,
        message: error.message,
      })
      return errorResponse(500, "E-posta gönderilemedi.")
    }
  } catch (error) {
    console.error("Contact email delivery failed.", {
      message: error instanceof Error ? error.message : "Unknown error",
    })
    return errorResponse(500, "E-posta gönderilemedi.")
  }

  return NextResponse.json({ success: true }, { status: 200 })
}
