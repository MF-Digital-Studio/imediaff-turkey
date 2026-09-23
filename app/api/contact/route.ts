import { NextResponse } from "next/server"
import { Resend } from "resend"

type ContactFormType = "brand" | "creator" | "trendyol" | "hepsiburada" | "n11"
type Field = { key: string; label: string; required?: boolean }
type FormMetadata = {
  name: string
  subject: string
  replyToKey: "email" | "contactEmail"
  fields: Field[]
}

const FORM_TYPES: ContactFormType[] = ["brand", "creator", "trendyol", "hepsiburada", "n11"]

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
    replyToKey: "email",
    fields: creatorFields,
  },
  trendyol: {
    name: "Trendyol Başvurusu",
    subject: "Yeni Trendyol Başvurusu - imediaff Türkiye",
    replyToKey: "contactEmail",
    fields: marketplaceFields("Trendyol"),
  },
  hepsiburada: {
    name: "Hepsiburada Başvurusu",
    subject: "Yeni Hepsiburada Başvurusu - imediaff Türkiye",
    replyToKey: "contactEmail",
    fields: marketplaceFields("Hepsiburada"),
  },
  n11: {
    name: "N11 Başvurusu",
    subject: "Yeni N11 Başvurusu - imediaff Türkiye",
    replyToKey: "contactEmail",
    fields: marketplaceFields("N11"),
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

  const emailKeys = body.formType === "brand" || body.formType === "creator"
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

  const submittedFields = metadata.fields.filter(({ key }) => values[key])
  const htmlRows = submittedFields.map(({ key, label }) => {
    const value = escapeHtml(values[key])
    const isEmail = ["email", "marketplaceEmail", "contactEmail"].includes(key)
    const displayedValue = isEmail ? '<a href="mailto:' + value + '">' + value + "</a>" : value
    return "<tr><th>" + escapeHtml(label) + "</th><td>" + displayedValue + "</td></tr>"
  }).join("")
  const textFields = submittedFields.map(({ key, label }) => label + ": " + values[key]).join("\\n")

  const html = '<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>' +
    escapeHtml(metadata.subject) +
    '</title></head><body style="font-family:Arial,sans-serif;color:#111;line-height:1.5">' +
    '<h1 style="font-size:20px">' + escapeHtml(metadata.name) + "</h1>" +
    "<p>Form türü: <strong>" + escapeHtml(metadata.name) + "</strong></p>" +
    '<table style="border-collapse:collapse;width:100%;max-width:640px"><tbody>' +
    htmlRows +
    "</tbody></table><p>Başvuru tarihi: " + escapeHtml(formattedDate) + "</p>" +
    '<p style="color:#666">Bu başvuru imediaff Türkiye web sitesinden yapılmıştır.</p>' +
    "</body></html>"

  const text = metadata.name + "\\nForm türü: " + metadata.name + "\\n\\n" +
    textFields + "\\n\\nBaşvuru tarihi: " + formattedDate +
    "\\n\\nBu başvuru imediaff Türkiye web sitesinden yapılmıştır."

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
