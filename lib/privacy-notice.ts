// Sitedeki bütün başvuru formlarının aydınlatma metni. Hukukçu onayından geçmeden "nihai" sayılmamalı.
// Adres müşterinin isteğiyle bilerek yazılmıyor; iletişim için yalnızca e-posta var.

export const controller = {
  name: "iMediaff Dijital Medya Ajansı LTD. ŞTİ.",
  contactEmail: "info@imediaff.com",
}

// TODO: müşteriyle netleştir. "Süresiz" saklama KVKK m.4'e aykırıdır.
export const retention = "başvuru tarihinden itibaren 2 yıl"

export type LegalSection = { heading: string; paragraphs?: string[]; items?: string[] }

export const notice: { title: string; intro: string; sections: LegalSection[] } = {
  title: "Başvuru Formları KVKK Aydınlatma Metni",
  intro:
    "Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (KVKK) 10. maddesi uyarınca, imediaff.com üzerindeki başvuru formlarını doldururken paylaştığınız kişisel verilerin nasıl işlendiğini açıklar. Marka, Creator, TikTok Shop, Trendyol, Hepsiburada ve N11 başvuru formlarının tamamı için geçerlidir.",
  sections: [
    {
      heading: "Veri sorumlusu",
      paragraphs: [`Kişisel verilerinizin veri sorumlusu ${controller.name}’dir.`],
    },
    {
      heading: "Hangi verileri işliyoruz?",
      items: [
        "Bütün başvurular: ad, soyad, e-posta adresi ve mesaj alanına kendi isteğinizle yazdıklarınız. Sağlık, inanç gibi özel nitelikli kişisel verilerinizi bu alana yazmamanızı rica ederiz.",
        "Marka başvuruları: marka veya şirket adı, web sitesi veya mağaza linki, ilgilendiğiniz hizmet veya ürün kategorisi.",
        "Creator, Trendyol, Hepsiburada ve N11 başvuruları: telefon numarası, ülke, isteğe bağlı sosyal medya hesapları; pazaryeri başvurularında ayrıca ilgili pazaryeri hesabınızın e-posta adresi.",
        "TikTok Shop creator başvurusu: telefon numarası, TikTok kullanıcı adı, takipçi sayısı ve içerik kategorileri. İsteğe bağlı olarak cinsiyet, doğum tarihi, Instagram ve YouTube hesapları, bağlı olduğunuz ajans, adres bilgileri, beden ölçüleri (boy, kilo, ayakkabı ve kıyafet bedeni) ve içerik başına ücretler.",
        "Teknik kayıtlar: siteyi barındıran sunucuların tuttuğu IP adresi, tarih, saat ve tarayıcı bilgisi.",
      ],
    },
    {
      heading: "Hangi amaçla ve hangi hukuki sebeple işliyoruz?",
      paragraphs: [
        "Verilerinizi yalnızca başvurunuzu değerlendirmek, uygun iş birliğini veya programı belirlemek ve başvurunuz hakkında sizinle iletişime geçmek için işliyoruz. Pazarlama veya bülten amacıyla kullanmıyoruz.",
        "Adres ve beden bilgilerini ürün veya kıyafet gönderimi olan iş birliklerini planlamak, ücret bilgilerini size uygun iş birliklerini belirlemek için kullanıyoruz. İsteğe bağlı alanları boş bırakmanız başvurunuzu engellemez.",
        "Hukuki sebepler: bir sözleşmenin kurulmasıyla doğrudan ilgili olması (KVKK m.5/2-c) ve temel hak ve özgürlüklerinize zarar vermemek kaydıyla başvuruları yönetmekteki meşru menfaatimiz (KVKK m.5/2-f).",
      ],
    },
    {
      heading: "Verileri nasıl topluyoruz?",
      paragraphs: ["Verilerinizi bu sitedeki başvuru formları aracılığıyla, elektronik ortamda ve otomatik yolla topluyoruz."],
    },
    {
      heading: "Kimlere, hangi amaçla aktarıyoruz?",
      paragraphs: [
        "Başvurunuzu değerlendiren ekibimiz dışında verileriniz, yalnızca formun çalışması ve başvurunun bize ulaşması amacıyla aşağıdaki hizmet sağlayıcılara aktarılır. Bu sağlayıcıların sunucuları yurt dışındadır:",
      ],
      items: [
        "Vercel Inc. (ABD): siteyi barındırır ve formu alır.",
        "Resend / Amazon Web Services (ABD ve Japonya): başvurunun e-posta ile bize iletilmesini sağlar.",
        "Google (ABD): başvurunun ulaştığı e-posta kutusunu barındırır.",
      ],
    },
    {
      heading: "Ne kadar saklıyoruz?",
      paragraphs: [
        `Başvurunuzu ${retention} saklıyoruz; ardından siliyoruz veya anonim hâle getiriyoruz. Daha önce silinmesini talep ederseniz, yasal bir saklama zorunluluğu yoksa talebiniz üzerine siliyoruz.`,
      ],
    },
    {
      heading: "Haklarınız",
      paragraphs: ["KVKK’nın 11. maddesi uyarınca şu haklara sahipsiniz:"],
      items: [
        "Verilerinizin işlenip işlenmediğini öğrenmek ve işlenmişse bilgi talep etmek.",
        "İşlenme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenmek.",
        "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilmek.",
        "Eksik veya yanlış işlenmişse düzeltilmesini istemek.",
        "Kanunda öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini istemek.",
        "Düzeltme ve silme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini istemek.",
        "Yalnızca otomatik sistemlerle analiz edilerek aleyhinize bir sonuç çıkmasına itiraz etmek.",
        "Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etmek.",
      ],
    },
    {
      heading: "Başvuru yolu",
      paragraphs: [
        `Taleplerinizi ${controller.contactEmail} adresine e-postayla iletebilirsiniz. Talebinizi niteliğine göre en kısa sürede ve en geç otuz gün içinde sonuçlandırırız.`,
      ],
    },
  ],
}
