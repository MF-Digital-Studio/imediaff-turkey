export const TIKTOK_SHOP_CATEGORY = "TikTok Shop"

const cover = (id: string) => `https://images.unsplash.com/photo-${id}?q=80&w=2070&auto=format&fit=crop`

export const TIKTOK_SHOP_POSTS = [
  {
    slug: "tiktok-shop-nedir-nasil-calisir",
    title: "TikTok Shop Nedir, Nasıl Çalışır?",
    category: TIKTOK_SHOP_CATEGORY,
    date: "Aralık 2026",
    image: "/blog/covers/tiktok-shop-nedir.jpg",
    summary: "Videodan siparişe giden yol: TikTok Shop'un temel parçaları, marka ve creator rolleri ve açılış öncesi yapılacak hazırlıklar.",
    content: `
<p>Bir videoda gördüğün ürünü merak edip uygulamadan çıktığın, arama motorunda aradığın, sonra da vazgeçtiğin oldu mu? TikTok Shop bu kopukluğu ortadan kaldırmak için var. Ürün, videonun veya canlı yayının içinde karşına çıkar; inceleme ve satın alma da aynı uygulamada tamamlanır.</p>
<p>Bu yazıda sistemin nasıl işlediğini, kimin hangi işi üstlendiğini ve Türkiye'deki açılışa nasıl hazırlanabileceğini adım adım anlatıyoruz.</p>

<h2>Üç vitrin, tek mağaza</h2>
<p>TikTok Shop'ta ürünler izleyicinin karşısına üç yoldan çıkar:</p>
<ul>
<li><strong>Alışveriş videoları:</strong> Kısa videoya eklenen ürün bağlantısı, izleyiciyi doğrudan ürün sayfasına götürür.</li>
<li><strong>LIVE Shopping:</strong> Ürün canlı yayında gösterilir, sorular o anda yanıtlanır ve ürün yayın ekranında öne çıkarılır.</li>
<li><strong>Profil vitrini:</strong> Tanıtılan ürünler profilde bir arada durur. Videoyu günler sonra keşfeden biri de ürüne ulaşabilir.</li>
</ul>
<p>Bu üç yol birbirini besler. Kısa video merak uyandırır, canlı yayın soruları yanıtlar, vitrin ise kararını sonradan veren izleyiciyi karşılar. Aynı ürünün üçünde de yer alması, izleyicinin ona birden fazla kez ve farklı açılardan rastlamasını sağlar.</p>

<h2>Bir sipariş baştan sona nasıl ilerler?</h2>
<p>Somut bir örnek üzerinden gidelim. Bir ev düzeni hesabı, dolap içi düzenleyici tanıtıyor:</p>
<ul>
<li><strong>Keşif:</strong> İzleyici akışta dağınık bir çekmecenin otuz saniyede toplandığını görür.</li>
<li><strong>Merak:</strong> Videonun üzerindeki ürün bağlantısına dokunur. Fiyatı, ölçüleri ve değerlendirmeleri aynı ekranda okur.</li>
<li><strong>Sipariş:</strong> Beğenirse uygulamadan çıkmadan satın alır.</li>
<li><strong>Teslimat:</strong> Siparişi marka hazırlar ve gönderir. Kargo, iade ve müşteri soruları markanın sorumluluğundadır.</li>
<li><strong>Komisyon:</strong> Satış uygun koşullarda tamamlandığında, videoyu çeken creator önceden belirlenen oranda komisyon kazanır.</li>
</ul>

<h2>Kim ne yapar?</h2>
<p><strong>Marka</strong> mağazayı açar, ürünleri listeler, stok ve kargoyu yönetir, affiliate komisyonunu belirler. <strong>Creator</strong> ürünü seçer, dener ve kendi diliyle anlatır. Bağlantısından uygun bir satış gerçekleştiğinde komisyon kazanır. <strong>Ajans</strong> ise iki tarafı doğru eşleştirir, brief ve takvimi yönetir, sonuçları takip eder.</p>
<p>Rollerin net olması iki tarafı da rahatlatır. Creator stok tutmaz ve kargo paketlemez, marka da her videoyu kendisi çekmek zorunda kalmaz. Herkes en iyi yaptığı işe odaklanır.</p>

<h2>Marka ve creator nasıl buluşur?</h2>
<p>TikTok Shop'un affiliate tarafında iki temel iş birliği biçimi vardır:</p>
<ul>
<li><strong>Açık iş birliği:</strong> Marka ürünü ve komisyon oranını yayınlar, ilgilenen creator'lar ürünü tanıtmak için başvurur. Çok sayıda farklı içerik denemek için uygundur.</li>
<li><strong>Hedefli iş birliği:</strong> Marka, seçtiği creator'ları davet eder ve onlara özel bir oran sunabilir. Uyumu kanıtlanmış isimlerle daha yakın çalışmak için tercih edilir.</li>
</ul>
<p>Pek çok marka açık iş birliğiyle başlar, iyi sonuç aldığı creator'larla zamanla hedefli iş birliğine geçer.</p>

<h2>Klasik affiliate'ten farkı ne?</h2>
<p>Klasik modelde takipçi bir bağlantıya tıklar, başka bir siteye gider ve alışverişi orada tamamlar. TikTok Shop'ta içerik ile ödeme aynı yerdedir. Bu yüzden ürünün videoda nasıl gösterildiği çok daha belirleyicidir: İzleyici kararını çoğu zaman videoyu izlerken verir. İki modeli yan yana görmek istersen <a href="/blog/tiktok-shop-ve-pazaryeri-affiliate-farki">TikTok Shop ve pazaryeri affiliate'i karşılaştırmamıza</a> göz atabilirsin.</p>

<h2>Hangi ürünler öne çıkar?</h2>
<p>Kullanımı kamerada gösterilebilen ürünler avantajlıdır. Bir kapatıcının ciltteki sonucu, bir mutfak aletinin işi kaç saniyede bitirdiği veya bir çantanın içine neler sığdığı tek bir çekimde anlatılabilir. Göstermesi zor ürünlerde ise önce izleyicinin aklındaki soruyu bulmak gerekir.</p>
<p>Ürün seçimini puanlayarak yapmak istersen <a href="/blog/tiktok-shop-urun-secimi-rehberi">ürün seçimi rehberimizde</a> hazır bir kontrol listesi var.</p>

<h2>Açılıştan önce ne yapabilirsin?</h2>
<ul>
<li>Creator'san içerik alanını netleştir ve ürün gösterdiğin birkaç deneme videosu hazırla.</li>
<li>Profilini gözden geçir. Biyografin ve son dokuz videon, ne anlattığını yeni gelen birine birkaç saniyede göstermeli.</li>
<li>Markaysan ürün görsellerini, açıklamalarını ve stok planını elden geçir.</li>
<li>İlk ay için ayırabileceğin numune sayısını ve komisyon aralığını belirle.</li>
<li>Her iki durumda da ön başvurunu bırak. Ekibimiz hesabını inceleyip sonraki adımlar için seninle iletişime geçsin.</li>
</ul>

<h2>Sık sorulanlar</h2>
<p><strong>Kendi ürünüm olmadan katılabilir miyim?</strong> Evet. Creator olarak markaların ürünlerini tanıtır, uygun satışlardan komisyon kazanırsın.</p>
<p><strong>Çok takipçim yoksa anlamı var mı?</strong> Katılım koşullarını TikTok belirler. Öte yandan TikTok'ta videolar takipçilerin dışına da ulaşabildiği için, küçük ama konusu net hesaplar da ilgili izleyiciyi yakalayabilir.</p>
<p><strong>Hem marka hem creator olabilir miyim?</strong> Kendi ürününü satıyor ve içeriğini kendin çekiyorsan iki rolü birlikte düşünebilirsin. Başvuruda bunu mesaj alanına yazman yeterli.</p>
<p>Programın ayrıntıları ve başvuru seçenekleri <a href="/tiktok-shop">TikTok Shop sayfamızda</a>.</p>
`,
  },
  {
    slug: "tiktok-shop-creator-komisyon-rehberi",
    title: "Creator'lar İçin TikTok Shop: İlk Komisyona Giden Yol",
    category: TIKTOK_SHOP_CATEGORY,
    date: "Aralık 2026",
    image: "/blog/covers/tiktok-shop-creator.jpg",
    summary: "Ürün seçiminden ilk videonun kurgusuna, komisyonun nasıl oluştuğundan güveni koruyan küçük alışkanlıklara kadar pratik bir başlangıç rehberi.",
    content: `
<p>TikTok Shop'ta kazanmak için kendi ürününe, stoğuna veya kargo düzenine ihtiyacın yok. İhtiyacın olan, sana güvenen bir kitle ve ürünü gerçekten anlatabilen bir video. Gerisi seçim ve tutarlılık işi.</p>
<p>Aşağıdaki adımları sırayla uygularsan ilk ürününden ilk komisyonuna giden yolu dağılmadan yürürsün.</p>

<h2>1. Profilini bir vitrin gibi düzenle</h2>
<p>Seni ilk kez gören biri, ürün önerine güvenmeden önce profiline bakar. Biyografinde ne hakkında içerik ürettiğin tek cümlede anlaşılsın. En iyi üç videonu profilinin başına sabitle. Farklı konulara dağılmış bir hesapta, bir ay boyunca tek bir alana odaklanmak hem kitleni hem de sana ulaşacak markaları netleştirir.</p>

<h2>2. Ürünü kitlenden yola çıkarak seç</h2>
<p>Yüksek komisyon tek başına iyi bir seçim sebebi değildir. Kendine şunu sor: Takipçilerim bunu benden duymayı bekler mi? Yemek tarifi paylaşan bir hesapta döküm tava doğal durur, telefon kılıfı durmaz. Uyum ne kadar güçlüyse videonun reklam gibi hissettirme ihtimali o kadar azalır.</p>
<p>Fikir bulmak için yorumlarına bak. "Bu tencere nereden?", "Hangi ışığı kullanıyorsun?" gibi sorular, kitlenin senden duymak istediği ürünlerin hazır listesidir.</p>

<h2>3. Önce dene, sonra anlat</h2>
<p>Marka numune sunuyorsa iste ve ürünü birkaç gün kullan. Neyi sevdiğini, neyin beklediğin gibi olmadığını not et. En inandırıcı cümleler genellikle bu notlardan çıkar.</p>
<p>Deneme sırasında kamerayı açık tut. Paketi ilk açtığın an, ilk kullanım ve bir hafta sonraki hâli, sonradan tekrar çekemeyeceğin görüntülerdir. Bu arşiv tek bir üründen üç dört farklı video çıkarmanı sağlar.</p>

<h2>4. İlk videonu dört parçada kur</h2>
<ul>
<li><strong>Soru:</strong> İzleyicinin aklındaki tek bir soruyla aç. "Bu allık gün sonunda hâlâ duruyor mu?"</li>
<li><strong>Kanıt:</strong> Cevabı söyleme, göster. Sabah ve akşam görüntüsünü yan yana koy.</li>
<li><strong>Dürüst not:</strong> Kime uygun olduğunu, kime olmadığını belirt.</li>
<li><strong>Yönlendirme:</strong> Ürünün videodaki bağlantıda olduğunu kısaca hatırlat.</li>
</ul>
<p>Daha fazla kurgu fikri için <a href="/blog/tiktok-shop-satis-getiren-video-fikirleri">yedi video formatını anlattığımız rehbere</a> bakabilirsin.</p>

<h2>Komisyon nasıl oluşur?</h2>
<p>İzlenme veya beğeni komisyon getirmez. Komisyon, bağlantından gerçekleşen uygun satışlardan doğar. Oranı marka belirler ve ürünü eklemeden önce görebilirsin. İptal ve iadeler kazancı etkileyebilir, bu yüzden beklentiyi doğru kuran bir video uzun vadede daha çok kazandırır.</p>
<p>Basit bir örnekle düşünelim. Rakamlar yalnızca hesabı göstermek için seçildi:</p>
<ul>
<li>Ürün fiyatı 400 TL, komisyon oranı yüzde 10 olsun. Satış başına komisyon 40 TL eder.</li>
<li>Videondan 30 sipariş geldi, 3'ü iade edildi. Geriye 27 uygun satış kalır.</li>
<li>Bu videonun toplam komisyonu 27 x 40 = 1.080 TL olur.</li>
</ul>
<p>Gerçek hesapta indirim, vergi ve programın güncel kuralları da devreye girer. Yine de bu basit tablo, neden yalnızca orana değil fiyata ve iade ihtimaline de bakman gerektiğini gösterir.</p>

<h2>İlk 30 gün için sade bir plan</h2>
<ul>
<li><strong>1. hafta:</strong> Üç ürün seç, numuneleri iste, kullanım görüntülerini toplamaya başla.</li>
<li><strong>2. hafta:</strong> Her ürün için bir video yayınla. Üçünde de farklı bir açılış dene.</li>
<li><strong>3. hafta:</strong> En çok ürün tıklaması alan videoyu bul. Aynı ürünü yeni bir soruyla tekrar anlat.</li>
<li><strong>4. hafta:</strong> Yorumlardan gelen soruları kısa bir canlı yayında yanıtla ve işe yarayan ürünü öne çıkar.</li>
</ul>

<h2>Güveni koruyan üç alışkanlık</h2>
<ul>
<li>İş birliğini açıkça belirt. İzleyici reklamı sonradan fark etmesin. Nasıl yazacağını <a href="/blog/tiktok-shop-reklam-ve-is-birligi-etiketi">iş birliği etiketi rehberimizde</a> anlattık.</li>
<li>Denemediğin bir özelliği denemiş gibi anlatma, kesin sonuç vaat etme.</li>
<li>Videoda gösterdiğin ürünle bağladığın ürünün rengi, boyu ve modeli aynı olsun.</li>
</ul>

<h2>Hangi sayılara bakmalısın?</h2>
<p>İzlenme sayısı moral verir ama tek başına yol göstermez. Şu üçünü birlikte oku:</p>
<ul>
<li><strong>İzlenme süresi:</strong> İnsanlar ilk saniyelerde çıkıyorsa açılışı değiştir.</li>
<li><strong>Ürün tıklaması:</strong> İzleniyor ama tıklanmıyorsa ürünü daha erken ve daha net göster.</li>
<li><strong>Sipariş:</strong> Tıklanıyor ama alınmıyorsa ürünün fiyatı veya sayfası kitlene uymuyor olabilir. Başka bir ürün dene.</li>
</ul>

<h2>Tek videoyla karar verme</h2>
<p>Aynı ürünü iki veya üç farklı açılışla çek, hangisinde ürüne daha çok tıklandığına bak. İşe yarayan açılışı bir sonraki üründe tekrar kullan. Küçük denemeler, tek bir "mükemmel" videodan daha çok şey öğretir.</p>
<p>Hazırsan <a href="/contact?type=tiktok-shop&role=creator">creator ön başvurunu</a> birkaç dakikada tamamlayabilirsin.</p>
`,
  },
  {
    slug: "markalar-icin-tiktok-shop-hazirlik-rehberi",
    title: "Markalar İçin TikTok Shop Hazırlık Rehberi",
    category: TIKTOK_SHOP_CATEGORY,
    date: "Aralık 2026",
    image: "/blog/covers/tiktok-shop-marka.jpg",
    summary: "Ürün seçimi, ürün sayfası, komisyon kurgusu ve creator brief'i: açılış gününe hazır girmek isteyen markalar için kontrol listesi.",
    content: `
<p>Yeni bir satış kanalında öne geçen markalar, genellikle hazırlığını erken bitirenlerdir. Video ilgi çeker, izleyici ürüne dokunur ve aradığı her bilgiyi orada bulursa sipariş verir. İyi haber şu: Bu hazırlığın büyük kısmı açılıştan önce yapılabilir.</p>

<h2>Az ürünle başla</h2>
<p>Tüm kataloğu taşımak yerine üç ila beş ürün seç. Seçerken şu üç soruya bak:</p>
<ul>
<li>Faydası on beş saniyede kamerada gösterilebiliyor mu?</li>
<li>Fiyatı ve kargosu düşünmeden denenebilecek kadar net mi?</li>
<li>Talep bir günde artarsa stok buna dayanır mı?</li>
</ul>
<p>Az ürünle başlamak, hangi içeriğin işe yaradığını görmeyi de kolaylaştırır. Yirmi üründe dağılan yirmi video sana pek bir şey söylemez. Üç ürüne odaklanan yirmi video ise hangi anlatımın sattığını açıkça gösterir.</p>

<h2>Ürün sayfası videonun devamıdır</h2>
<p>İzleyici videodan geldiğinde aynı ürünü, aynı renkte görmeli. İlk görselde ürünün kendisini, sonrakilerde ölçüsünü ve kullanımını göster. Başlığı sade tut; içerik, beden, teslimat süresi ve iade koşullarını eksiksiz yaz. Creator'ın söylediği her şey bu sayfada karşılığını bulmalı.</p>
<p>Yayına almadan önce şu listeyi tamamla:</p>
<ul>
<li>Beyaz zeminde net bir ana görsel ve en az üç kullanım görseli</li>
<li>Ölçü, ağırlık, malzeme veya içerik bilgisi</li>
<li>Kutudan ne çıktığı</li>
<li>Müşteri hizmetlerine en çok gelen beş sorunun cevabı</li>
<li>Teslimat süresi ve iade adımları</li>
</ul>

<h2>Komisyonu kâr marjından geriye doğru hesapla</h2>
<p>Ürün maliyeti, kargo, platform kesintileri ve beklenen iadeyi düştükten sonra kalan pay, verebileceğin komisyonun sınırını gösterir. Örnek bir hesap, rakamlar yalnızca yöntemi göstermek için:</p>
<ul>
<li>Satış fiyatı: 500 TL</li>
<li>Ürün maliyeti ve paketleme: 200 TL</li>
<li>Kargo: 60 TL</li>
<li>Platform kesintisi ve iade payı için ayrılan tutar: 60 TL</li>
<li>Kalan: 180 TL</li>
</ul>
<p>Bu üründe yüzde 15 komisyon 75 TL eder ve markaya 105 TL bırakır. Yüzde 30 komisyonda ise geriye 30 TL kalır. Tabloyu her ürün için ayrı yap, çünkü aynı oran bir üründe rahat, diğerinde zararlı olabilir.</p>

<h2>Açık mı, hedefli iş birliği mi?</h2>
<p>Açık iş birliğinde ürününü ve oranını herkese duyurursun, ilgilenen creator'lar sana gelir. Hedefli iş birliğinde ise belirli creator'ları davet eder, onlara özel oran sunarsın. Dengeli bir başlangıç şöyle olabilir: Bütün creator'lara açık makul bir oran belirle, ilk ayın sonunda iyi sonuç getiren isimlere özel oran ve yeni ürünler öner.</p>

<h2>Creator seçerken takipçi sayısının ötesine bak</h2>
<ul>
<li><strong>Konu uyumu:</strong> Son yirmi videosunda ürününün doğal duracağı kaç video var?</li>
<li><strong>Yorumlar:</strong> İzleyiciler gerçek sorular soruyor mu, creator yanıtlıyor mu?</li>
<li><strong>Anlatım:</strong> Bir ürünü daha önce göstererek anlatmış mı, yoksa yalnızca elinde mi tutmuş?</li>
<li><strong>Düzen:</strong> Haftada kaç kez paylaşıyor? Düzenli üreten bir hesapla planlama yapmak daha kolaydır.</li>
</ul>

<h2>Senaryo değil, çerçeve ver</h2>
<p>İyi bir brief tek sayfaya sığar:</p>
<ul>
<li>Ürünün doğrulanmış iki veya üç özelliği</li>
<li>Videoda mutlaka görünmesi gereken an</li>
<li>Kullanılmaması gereken ifadeler</li>
<li>İş birliğinin nasıl belirtileceği</li>
<li>Yayın tarihi, komisyon ve içeriğin reklamda kullanım koşulları</li>
</ul>
<p>Cümleleri creator'a bırak. Kitlesi onu kendi diliyle konuştuğu için izliyor.</p>

<h2>Numune sürecini baştan planla</h2>
<p>Numune, creator'ın ürünü gerçekten tanımasını sağlar. Kaç adet ayırdığını, kime gönderileceğini ve ne zaman ulaşacağını bir tabloda tut. Pakete kısa bir kullanım notu ekle. Ürünün eline ulaştığı günle videonun yayınlandığı gün arasında en az bir hafta bırakırsan, creator gerçek bir deneyim anlatabilir.</p>

<h2>Açılıştan önce dört haftalık takvim</h2>
<ul>
<li><strong>4 hafta kala:</strong> Ürünleri seç, kâr ve komisyon tablosunu çıkar.</li>
<li><strong>3 hafta kala:</strong> Görselleri ve ürün sayfalarını tamamla.</li>
<li><strong>2 hafta kala:</strong> Creator'larla anlaş, numuneleri gönder.</li>
<li><strong>1 hafta kala:</strong> Stoğu, kargo kapasitesini ve müşteri sorularına yanıt verecek kişiyi netleştir.</li>
</ul>

<h2>İlk ay hangi sayılara bakılır?</h2>
<p>Üç adımı ayrı ayrı izle: izlenme, ürün tıklaması, sipariş. İzlenme var tıklama yoksa ürün videoda geç veya belirsiz görünüyordur. Tıklama var sipariş yoksa ürün sayfasına, fiyata ve kargoya dön. Hangi adımın iyileşeceğini bilmek, bütün kampanyayı değiştirmekten daha hızlı sonuç verir.</p>
<p>Hazırlığı birlikte planlamak istersen <a href="/contact?type=tiktok-shop&role=brand">marka ön başvurunu</a> bırak.</p>
`,
  },
  {
    slug: "live-shopping-yayini-hazirlama-rehberi",
    title: "LIVE Shopping: Canlı Yayında Satış İçin Hazırlık Rehberi",
    category: TIKTOK_SHOP_CATEGORY,
    date: "Aralık 2026",
    image: "/blog/covers/tiktok-shop-live.jpg",
    summary: "Yayın öncesi kontrol listesi, otuz dakikalık örnek akış ve yayından sonra bakman gereken notlar.",
    content: `
<p>Canlı yayın, kısa videonun yapamadığı bir şeyi yapar: Soruyu o anda yanıtlar. "Peki bu ince telli saçta da işe yarıyor mu?" diyen izleyiciye hemen gösterebilirsin. Bu gücü kullanmak için kalabalık bir ekip değil, iyi bir hazırlık gerekir.</p>

<h2>Yayının tek bir konusu olsun</h2>
<p>"Bugün ürün tanıtıyoruz" bir konu değildir. "Beş dakikada okul çantası hazırlıyoruz" veya "Üç fondöteni gün ışığında karşılaştırıyoruz" ise izleyiciye kalmak için bir sebep verir. Konu ne kadar somutsa, yayına katılan kişi neyi beklediğini o kadar iyi bilir.</p>

<h2>Yayından bir hafta önce</h2>
<ul>
<li>Ürünleri kullanmaya başla. Canlı yayında ilk kez açtığın bir üründe soruları yanıtlamak zordur.</li>
<li>Kitlenin çevrim içi olduğu saati hesap istatistiklerinden kontrol et.</li>
<li>Markadan yayına özel bir fiyat veya hediye olup olmadığını yazılı olarak öğren.</li>
</ul>

<h2>Yayından bir gün önce</h2>
<ul>
<li>En fazla üç ürün seç ve sırasını belirle.</li>
<li>Her ürün için gelebilecek üç soruyu ve kısa cevabını yaz.</li>
<li>Ürün bağlantılarını, fiyatları ve stoğu kontrol et.</li>
<li>Işık, ses ve internet için beş dakikalık deneme kaydı al.</li>
<li>Yayın saatini kısa bir videoyla duyur.</li>
</ul>

<h2>Basit ama yeterli bir düzen</h2>
<p>Pahalı ekipman şart değil. Telefonu sabitleyen bir ayak, yüzüne ve ürüne düşen yumuşak bir ışık, sessiz bir oda ve dolu bir batarya çoğu yayın için yeterlidir. Ürünleri elinin altında, çekim alanının hemen dışında sırayla diz. Arka planı sade tut ki göz ürüne gitsin.</p>
<p>Mümkünse yanında bir kişi olsun. Sen anlatırken o yorumları takip eder, kaçan soruları sana iletir ve öne çıkarılan ürünü değiştirir. Tek başınaysan her ürünün sonunda yorumlar için kısa bir mola ver.</p>

<h2>Otuz dakikalık örnek akış</h2>
<ul>
<li><strong>0-3. dakika:</strong> Kendini tanıt, bugün neyi deneyeceğini söyle, iş birliği varsa açıkça belirt.</li>
<li><strong>3-12. dakika:</strong> İlk ürünü baştan sona kullan. Sonucu yakın planda göster.</li>
<li><strong>12-20. dakika:</strong> Soruları yanıtla, istenen denemeyi canlı yap.</li>
<li><strong>20-27. dakika:</strong> İkinci ürüne geç veya ilkiyle karşılaştır.</li>
<li><strong>27-30. dakika:</strong> Ürünleri ve bağlantıları özetle, sonraki yayını duyur.</li>
</ul>

<h2>Bir ürünü dört adımda anlat</h2>
<ul>
<li><strong>Sorun:</strong> "Sabahları blenderı yıkamak beş dakika sürüyor."</li>
<li><strong>Gösterim:</strong> Ürünü gerçek kullanımda, kesmeden göster.</li>
<li><strong>Ayrıntı:</strong> Ölçü, renk, malzeme ve kimin için uygun olduğu.</li>
<li><strong>Yönlendirme:</strong> Ürünün ekranda nerede olduğu ve bağlantının nasıl açılacağı.</li>
</ul>

<h2>Yeni gelenleri unutma</h2>
<p>İzleyicilerin çoğu yayına ortasında katılır. Birkaç dakikada bir, elindeki ürünün ne olduğunu ve neyi denediğini tek cümleyle hatırlat. Başta tekrar gibi gelir ama yeni gelen için yayının başlangıcı o cümledir.</p>

<h2>Zor sorulara hazır cevaplar</h2>
<ul>
<li><strong>"Pahalı değil mi?"</strong> Savunmaya geçme. Kaç kullanım gittiğini ve neyin yerine geçtiğini anlat, kararı izleyiciye bırak.</li>
<li><strong>"Bende işe yarar mı?"</strong> Emin değilsen söyle. "Kuru ciltte denedim, yağlı ciltte denemedim" cümlesi güven kazandırır.</li>
<li><strong>"İade edebiliyor muyum?"</strong> Koşulu ürün sayfasından oku, ezbere yanıt verme.</li>
</ul>

<h2>Yayını güçlendiren üç alışkanlık</h2>
<ul>
<li><strong>Ürünü erken göster:</strong> İlk otuz saniyede elinde olsun. İzleyici neyi izlediğini hemen anlasın.</li>
<li><strong>Yorumları ismiyle yanıtla:</strong> "Elif sormuş" diye başlayan bir cevap, herkesi soru sormaya davet eder.</li>
<li><strong>Kampanyayı açık anlat:</strong> Süre veya stok sınırı gerçekse koşulunu söyle, değilse hiç kullanma.</li>
</ul>

<h2>Yayın bitince</h2>
<p>En çok sorulan soruyu, ürüne en çok dokunulan anı ve izleyicinin ayrıldığı bölümü not et. İlk ikisi sana yeni kısa videoların konusunu verir, üçüncüsü bir sonraki yayının akışını düzeltir.</p>
<p>Yayından en iyi iki üç anı seçip kısa videoya dönüştürmeyi de ihmal etme. Canlıda yanıtladığın bir soru, akışta tek başına da çalışan güçlü bir video olabilir.</p>

<h2>Düzenli olmak, uzun olmaktan önemlidir</h2>
<p>Ayda bir yapılan üç saatlik yayın yerine, her hafta aynı gün ve saatte yapılan otuz dakikalık yayın izleyicide alışkanlık oluşturur. İlk dört yayını deneme olarak gör, her birinde yalnızca bir şeyi değiştir ve sonucu karşılaştır.</p>
<p>LIVE Shopping'in programdaki yerini <a href="/tiktok-shop">TikTok Shop sayfamızda</a> bulabilirsin.</p>
`,
  },
  {
    slug: "tiktok-shop-satis-getiren-video-fikirleri",
    title: "TikTok Shop İçin Satış Getiren 7 Video Formatı",
    category: TIKTOK_SHOP_CATEGORY,
    date: "Aralık 2026",
    image: cover("1669255034447-92a04063c6b8"),
    summary: "Ürünü reklam gibi hissettirmeden anlatan yedi kurgu, örnek açılış cümleleri ve çekimden önce bakılacak kısa bir liste.",
    content: `
<p>"Ne çekeceğimi bilmiyorum" cümlesinin arkasında genellikle fikir eksikliği değil, format eksikliği vardır. Elinde birkaç hazır kurgu olduğunda aynı ürünü farklı açılardan anlatmak kolaylaşır. Aşağıdaki yedi format çoğu ürüne uyarlanabilir.</p>

<h2>1. Sorun ve çözüm</h2>
<p>Önce herkesin tanıdığı küçük bir sıkıntıyı göster, sonra ürünün onu nasıl çözdüğünü. Sorunu anlatma, yaşat: Dolaptan düşen saklama kapları, çantada karışan kablolar, ütüsü bozulan gömlek.</p>
<p><strong>Örnek açılış:</strong> "Bu çekmeceyi her sabah böyle açıyordum."</p>

<h2>2. Önce ve sonra</h2>
<p>Değişimi görünen ürünler için en güçlü kurgu budur. İki görüntüyü aynı ışıkta ve aynı açıdan çek. Filtre veya efekt kullandıysan bunu belirt. Fark küçükse küçük olduğunu söyle, izleyici zaten görür.</p>
<p><strong>Örnek açılış:</strong> "Sol taraf bir hafta önce, sağ taraf bu sabah."</p>

<h2>3. İlk kullanım</h2>
<p>Paketi aç, ürünü kur ve ilk denemeni kesmeden göster. İzleyici kutudan ne çıktığını, kurulumun ne kadar sürdüğünü ve ilk tepkini görmek ister. Takıldığın bir yer olduysa onu da videoda bırak, çünkü alan kişi de aynı yerde takılacak.</p>
<p><strong>Örnek açılış:</strong> "Kargodan yeni çıktı, ilk kez birlikte deniyoruz."</p>

<h2>4. İki ürünü karşılaştırma</h2>
<p>Aynı işi yapan iki ürünü yan yana koy. Kazananı ilan etmek yerine hangisinin kime uygun olduğunu söyle. "Küçük mutfakta bunu, kalabalık ailede diğerini seçerdim" cümlesi, tek bir övgüden daha yardımcıdır.</p>
<p><strong>Örnek açılış:</strong> "İkisi de aynı işi yapıyor, ama aralarında önemli bir fark var."</p>

<h2>5. Günlük rutinin içinde</h2>
<p>Ürünü başrole koyma, gününün içinde kullan. Sabah hazırlığı, spor çantası, akşam yemeği. Bu kurgu, ürünün hayatında gerçekten yeri olduğunu gösterir ve izleyiciyi yormaz.</p>
<p><strong>Örnek açılış:</strong> "Yedide kalkıp sekizde evden çıktığım sabahların düzeni."</p>

<h2>6. Yoruma cevap</h2>
<p>Gelen bir soruyu ekrana al ve videoyla yanıtla. Konu hazırdır, ilgilenen bir izleyici bellidir ve aynı soruyu soran başkaları da vardır. En çok sorulan üç soru, sana üç video verir.</p>
<p><strong>Örnek açılış:</strong> "'Yıkanınca rengi atıyor mu?' diye sormuşsunuz. On kez yıkadım, bakalım."</p>

<h2>7. Bir ay sonra</h2>
<p>Pek çok hesap ürünü ilk gün anlatır, bir ay sonra dönen azdır. Aşınan yeri, hâlâ sevdiğin özelliği ve değişen fikrini anlat. Güven en çok bu videolarla oluşur.</p>
<p><strong>Örnek açılış:</strong> "Bunu bir ay önce önermiştim. Hâlâ kullanıyor muyum?"</p>

<h2>İlk üç saniyeyi ayrı düşün</h2>
<p>Formatı seçtikten sonra yalnızca açılışa odaklan. Üç kural işini kolaylaştırır:</p>
<ul>
<li>Selamlaşmayla değil, görüntüyle başla. Hareket eden bir el, sabit bir yüzden daha çok merak uyandırır.</li>
<li>Ekrana en fazla yedi kelimelik bir yazı koy. Videoyu sessiz izleyenler de konuyu anlasın.</li>
<li>Ürünü ilk üç saniyede göster. Sürprizi sona saklamak, izleyicinin çoğunun onu hiç görmemesi demektir.</li>
</ul>

<h2>Çekimden önce kısa liste</h2>
<ul>
<li>Lensi temizledin mi, ışık ürüne düşüyor mu?</li>
<li>Bağladığın ürünle elindeki ürünün rengi ve modeli aynı mı?</li>
<li>Anlattığın her özelliği kendin denedin mi?</li>
<li>İş birliğini hem sözlü hem yazılı olarak belirttin mi?</li>
<li>Sonda tek bir yönlendirme var mı?</li>
</ul>

<h2>Bir günde altı video</h2>
<p>Her video için ayrı hazırlanmak yorucudur. Bir günü çekime ayır, iki ürün ve üç format seç. Aynı kurulumda altı farklı video çıkar. Kurguyu ertesi güne bırak, yayınları haftaya yay. Böylece hem düzenli kalır hem de hangi formatın kitlende karşılık bulduğunu daha hızlı görürsün.</p>
<p>Hangi üründen başlayacağına karar veremediysen <a href="/blog/tiktok-shop-urun-secimi-rehberi">ürün seçimi rehberimiz</a> yardımcı olur. Hazırsan <a href="/contact?type=tiktok-shop&role=creator">creator ön başvurunu</a> bırakabilirsin.</p>
`,
  },
  {
    slug: "tiktok-shop-urun-secimi-rehberi",
    title: "TikTok Shop'ta Hangi Ürünler Satılır? Ürün Seçimi Rehberi",
    category: TIKTOK_SHOP_CATEGORY,
    date: "Aralık 2026",
    image: cover("1748543668676-ea8241cb3886"),
    summary: "Videoda iyi anlatılan ürünün ortak özellikleri, kategorilere göre içerik fikirleri ve kullanıma hazır bir puanlama tablosu.",
    content: `
<p>Aynı creator, aynı ışık ve aynı kurguyla iki ürün anlatır. Biri siparişe dönüşür, diğeri yalnızca izlenir. Fark çoğu zaman videoda değil, ürünün kendisindedir. Doğru ürünü seçmek, işin yarısını çekime başlamadan bitirir.</p>
<p>Bu rehber hem hangi ürünü tanıtacağını düşünen creator'lar hem de hangi ürünle başlayacağını seçen markalar için hazırlandı.</p>

<h2>Videoda iyi anlatılan ürünün beş özelliği</h2>
<ul>
<li><strong>Gösterilebilir:</strong> Faydası sözle değil, görüntüyle anlaşılır. Leke çıkaran bir sprey buna iyi bir örnektir.</li>
<li><strong>Tek cümlelik:</strong> Ne işe yaradığını bir cümlede söyleyebilirsin.</li>
<li><strong>Tanıdık bir soruna dokunur:</strong> İzleyici "bende de var" der.</li>
<li><strong>Kararı kolaydır:</strong> Fiyatı, bedeni veya uyumluluğu uzun araştırma gerektirmez.</li>
<li><strong>Yeniden anlatılabilir:</strong> Üç farklı video fikri hemen aklına gelir.</li>
</ul>

<h2>Kategorilere göre içerik fikirleri</h2>
<h3>Güzellik ve kişisel bakım</h3>
<p>Doku, renk ve kalıcılık kamerada kolay görünür. Gün ışığında çekilmiş bir renk denemesi, stüdyo görüntüsünden daha inandırıcıdır. Sağlık vaadi içeren ifadelerden uzak dur, yalnızca kendi deneyimini anlat.</p>
<h3>Ev ve mutfak</h3>
<p>Zaman kazandıran veya düzen sağlayan ürünler "önce ve sonra" kurgusuna çok uygundur. Ölçüyü mutlaka göster: Ürünü tezgâhta, dolapta veya bildik bir nesnenin yanında çek.</p>
<h3>Moda ve aksesuar</h3>
<p>Tek kombin yerine aynı parçayı üç farklı şekilde giy. Boyunu ve giydiğin bedeni söyle. Bu iki bilgi hem yorumlardaki soruları azaltır hem de yanlış beden kaynaklı iadeleri önlemeye yardımcı olur.</p>
<h3>Teknoloji aksesuarları</h3>
<p>Hangi cihazlarla uyumlu olduğunu ilk saniyelerde belirt. Kablo, tutucu ve ışık gibi ürünlerde kurulumu baştan sona göstermek en iyi anlatımdır.</p>
<h3>Hobi, spor ve evcil hayvan</h3>
<p>Bu alanlarda kitle konuyu iyi bilir. Genel övgü yerine küçük ayrıntılar değerlidir: kumaşın kayıp kaymadığı, mamanın tane boyu, ipin kaç kez kullanıldığı.</p>

<h2>Hazır puanlama tablosu</h2>
<p>Aday ürünlerini yaz, her soruya 1 ile 5 arasında puan ver:</p>
<ul>
<li>Faydası 15 saniyede gösterilebiliyor mu?</li>
<li>Kitlemin ilgi alanıyla ne kadar uyumlu?</li>
<li>Fiyatı kitlem için rahat denenebilir mi?</li>
<li>Komisyonu, harcayacağım emeğe değer mi?</li>
<li>Ürün sayfası, yorumları ve görselleri güven veriyor mu?</li>
<li>En az üç farklı video fikri çıkarabiliyor muyum?</li>
</ul>
<p>Toplam 30 üzerinden 22 ve üstü alanlarla başla, 15'in altındakileri listeden çıkar. Aradakileri numune gelince yeniden değerlendir. Eşikler bir başlangıç noktasıdır, ilk sonuçlarına göre kendi sınırını belirleyebilirsin.</p>

<h2>Yalnızca orana bakma, satış başına kazanca bak</h2>
<p>Yüzde 20 komisyonlu 100 TL'lik bir ürün satış başına 20 TL getirir. Yüzde 8 komisyonlu 600 TL'lik bir ürün ise 48 TL. Öte yandan 600 TL'lik ürünün kararı daha uzun sürer. En sağlıklısı ikisini karıştırmaktır: Kolay denenen iki ürün ve sepet tutarı yüksek bir ürün, dengeli bir başlangıç listesidir.</p>

<h2>Dikkat isteyen ürünler</h2>
<p>Gıda takviyesi, kozmetik, çocuk ürünleri ve elektrikli aletler gibi alanlarda ek kurallar bulunabilir. TikTok'un yasaklı veya kısıtlı ürün listesi de ülkeye göre değişir. Bu kategorilerden bir ürün seçtiysen önce markadan gerekli belgeleri iste, güncel kuralları kontrol et ve yalnızca ürün sayfasında yazan özellikleri anlat.</p>

<h2>Mevsimi bir adım önden takip et</h2>
<p>Okul ürünlerini okul açılınca değil, ağustos ortasında anlatmaya başla. Hediye önerileri için özel günden üç hafta öncesi iyi bir zamandır. Numunenin ulaşması, denemen ve çekim yapman zaman alacağı için takvimini en az bir ay önden planla.</p>

<h2>Küçük bir deneyle karar ver</h2>
<ul>
<li>Üç ürün seç, her biri için iki farklı açılışla video çek.</li>
<li>İki hafta sonunda ürün tıklaması ve sipariş sayılarını yan yana yaz.</li>
<li>En iyi ürüne üç yeni video ekle, en zayıf olanın yerine yeni bir aday koy.</li>
</ul>
<p>Bu döngüyü her ay tekrarlarsan, birkaç ay içinde kitlenin gerçekten ne aldığını gösteren kendi listen oluşur.</p>
<p>Markanla uyumlu ürünleri birlikte seçmek için <a href="/contact?type=tiktok-shop&role=brand">marka ön başvurusu</a>, tanıtacağın ürünleri konuşmak için <a href="/contact?type=tiktok-shop&role=creator">creator ön başvurusu</a> bırakabilirsin.</p>
`,
  },
  {
    slug: "tiktok-shop-ve-pazaryeri-affiliate-farki",
    title: "TikTok Shop mu, Pazaryeri Affiliate'i mi? Farkları ve Birlikte Kullanımı",
    category: TIKTOK_SHOP_CATEGORY,
    date: "Aralık 2026",
    image: cover("1758524944006-ba8116008496"),
    summary: "Link paylaşımına dayalı pazaryeri programlarıyla TikTok Shop'un farkları, güçlü yanları ve ikisini aynı içerik planında kullanmanın yolu.",
    content: `
<p>Trendyol, Hepsiburada veya N11 bağlantısı paylaşan bir creator'san aklındaki soru büyük ihtimalle şu: TikTok Shop benim için yeni bir seçenek mi, yoksa yaptığım işin yerine mi geçecek? Kısa cevap: İkisi farklı anlarda çalışır ve birlikte kullanılabilir.</p>

<h2>Temel fark: Alışverişin nerede tamamlandığı</h2>
<p><strong>Pazaryeri affiliate'inde</strong> içerik bir yerde, alışveriş başka bir yerdedir. İzleyici hikâyendeki veya profilindeki bağlantıya dokunur, pazaryerinin uygulamasına geçer ve orada alır.</p>
<p><strong>TikTok Shop'ta</strong> ürün videonun üzerindedir. İzleyici ürünü inceler ve siparişini aynı uygulamada verir. Aradaki adım sayısı azaldığı için videonun kendisi satış sayfasının bir parçası hâline gelir.</p>

<h2>Beş başlıkta karşılaştırma</h2>
<ul>
<li><strong>İçerik:</strong> Pazaryeri bağlantısı hikâye, gönderi, blog veya video gibi pek çok yerde paylaşılabilir. TikTok Shop'ta merkez, kısa video ve canlı yayındır.</li>
<li><strong>Ürün çeşidi:</strong> Pazaryerlerinde çok geniş bir katalogdan seçersin. TikTok Shop'ta, mağaza açmış ve affiliate'e açılmış markaların ürünleriyle çalışırsın.</li>
<li><strong>İzleyicinin niyeti:</strong> Pazaryerine giden kişi çoğunlukla ne aradığını bilir. TikTok'ta ise ürünü çoğu zaman aramadan, izlerken keşfeder.</li>
<li><strong>Kazanç:</strong> İki modelde de kazanç uygun satışlardan doğar. Oranlar platforma, kategoriye ve kampanyaya göre değişir.</li>
<li><strong>İçeriğin ömrü:</strong> Hikâye bağlantısı kısa sürede kaybolur. TikTok videosu ve profil vitrini ise günler sonra da izleyici getirebilir.</li>
</ul>

<h2>Hangisi ne zaman daha güçlü?</h2>
<p>Pazaryeri bağlantısı şu durumlarda öne çıkar:</p>
<ul>
<li>Büyük indirim dönemlerinde birçok ürünü bir arada önerirken</li>
<li>Takipçin belirli bir ürünü ismiyle sorduğunda</li>
<li>Instagram hikâyeleri veya blog gibi TikTok dışındaki kanallarında</li>
</ul>
<p>TikTok Shop ise şu durumlarda daha uygundur:</p>
<ul>
<li>Kullanımı gösterilince anlaşılan bir ürün tanıtırken</li>
<li>Canlı yayında soruları yanıtlayarak satış yaparken</li>
<li>Seni takip etmeyen izleyicilere de ulaşmak istediğinde</li>
</ul>

<h2>İkisini aynı planda kullanmak</h2>
<p>Bir haftalık örnek plan şöyle görünebilir:</p>
<ul>
<li><strong>Pazartesi:</strong> TikTok'ta tek ürünlük bir kullanım videosu, ürün bağlantısı TikTok Shop'tan.</li>
<li><strong>Çarşamba:</strong> Instagram hikâyesinde "bu hafta sepetime eklediklerim", bağlantılar pazaryerinden.</li>
<li><strong>Cuma:</strong> Pazartesi videosuna gelen sorularla yirmi dakikalık canlı yayın.</li>
<li><strong>Pazar:</strong> Haftanın en çok sorulan ürününü anlatan kısa bir özet video.</li>
</ul>
<p>Aynı görüntüyü her yere kopyalamak yerine, aynı ürünü her kanalın diline göre anlat. TikTok'ta kullanım, hikâyede liste ve fiyat, canlıda soru ve cevap.</p>

<h2>Karışmaması için üç öneri</h2>
<ul>
<li><strong>Bir içerikte tek yönlendirme kullan.</strong> İzleyici iki farklı bağlantı arasında kalırsa çoğunlukla hiçbirine dokunmaz.</li>
<li><strong>Kazancı ayrı ayrı takip et.</strong> Her ay sonunda platform, ürün, tıklama ve sipariş sayılarını tek tabloda topla.</li>
<li><strong>Program kurallarını ayrı ayrı oku.</strong> Bağlantı kullanımı, kampanya ve ödeme koşulları her programda farklıdır.</li>
</ul>

<h2>Markalar için ne anlama geliyor?</h2>
<p>Pazaryerindeki mağazan TikTok Shop'a engel değildir, tersine hazırlığını hızlandırır. En çok satan ürünlerin, en çok gelen soruların ve iade sebeplerin elinde hazırdır. Bunları TikTok Shop ürün sayfana ve creator brief'ine taşıyabilirsin. Dikkat edilecek nokta stok ve fiyat: İki kanalda da güncel ve tutarlı olmalı.</p>

<h2>Nereden başlamalı?</h2>
<p>Hâlihazırda pazaryeri bağlantısı paylaşıyorsan, son üç ayda en çok sipariş getiren beş ürününe bak. Kamerada iyi görünen ikisi, TikTok Shop'a hazırlık videoların için en doğru başlangıçtır.</p>
<p>Çalıştığımız bütün programları <a href="/affiliate-programs">affiliate programları sayfasında</a>, TikTok Shop ayrıntılarını <a href="/tiktok-shop">TikTok Shop sayfasında</a> bulabilirsin.</p>
`,
  },
  {
    slug: "tiktok-shop-reklam-ve-is-birligi-etiketi",
    title: "TikTok Shop'ta İş Birliği Nasıl Belirtilir? Creator ve Markalar İçin Kurallar",
    category: TIKTOK_SHOP_CATEGORY,
    date: "Aralık 2026",
    image: cover("1513128034602-7814ccaddd4e"),
    summary: "Ticaret Bakanlığı kılavuzuna göre reklam açıklamasının nerede ve nasıl yapılacağı, örnek cümleler ve yayın öncesi kontrol listesi.",
    content: `
<p>Komisyon kazandığın bir ürünü anlatıyorsan izleyicinin bunu bilmesi gerekir. Bu hem yasal bir zorunluluk hem de güveni korumanın en kolay yoludur. İyi yapılmış bir açıklama videonun etkisini azaltmaz, "neden bunu öneriyor?" sorusunu baştan yanıtlar.</p>
<p>Aşağıdaki bilgiler, Reklam Kurulu'nun 2021'de kabul ettiği <a href="https://iabtr.org/wp-content/uploads/2024/06/Sosyal-Medya-Etkileyicileri-Tarafindan-Yapilan-Ticari-Reklam-ve-Haksiz-Ticari-Uygulamalar-Hakkinda-Kilavuz1062021101250.pdf" target="_blank" rel="noopener noreferrer">Sosyal Medya Etkileyicileri Kılavuzu</a>'na dayanır.</p>

<h2>Ne zaman belirtmek gerekir?</h2>
<p>Kılavuza göre reklam verenden maddi kazanç sağladığın, ücretsiz veya indirimli ürün aldığın paylaşımlarda bunu açıkça söylemen zorunludur. Günlük hayattan üç örnek:</p>
<ul>
<li>Bağlantından gelen satışlardan komisyon kazanıyorsan, bu bir maddi kazançtır.</li>
<li>Marka sana ücretsiz numune gönderdiyse, para almamış olsan da belirtmelisin.</li>
<li>Ürünü sana özel bir indirimle aldıysan, bu da bir faydadır.</li>
</ul>

<h2>Video ve canlı yayında nasıl yapılır?</h2>
<p>Kılavuz, video paylaşım mecraları ve canlı yayınlar için açıklamanın hem yazılı hem sözlü yapılmasını ister. Açıklama video boyunca, başlıkta, açıklama kısmında veya reklamın geçtiği bölümün başında yer alabilir. Önemli olan, izleyicinin "daha fazla oku" gibi bir alana dokunmak zorunda kalmamasıdır.</p>
<p>Kılavuzdaki ifadelerden uyarlanmış örnekler:</p>
<ul>
<li>"Bu video [marka] reklamlarını içermektedir."</li>
<li>"Bu video, [marka] ile ücretli iş birliğini içermektedir."</li>
<li>"Bu ürünleri [marka]'dan hediye olarak aldım."</li>
</ul>
<p>Hikâye ve fotoğraf gibi paylaşımlarda ise markanın adıyla birlikte <strong>#Reklam</strong>, <strong>#İşbirliği</strong>, <strong>#Sponsor</strong> veya <strong>#Ortaklık</strong> gibi etiketlerden en az biri kullanılır.</p>

<h2>Görünür olması için dört ölçüt</h2>
<ul>
<li>Yazı arka plandan ayırt edilmeli ve kolayca okunacak büyüklükte olmalı.</li>
<li>İzleyici paylaşımla karşılaştığı ilk anda, başka bir şey yapmadan görebilmeli.</li>
<li>Başka etiketlerin arasında kaybolmamalı.</li>
<li>Uygulamanın butonları veya açıklama metni yazının üzerini kapatmamalı.</li>
</ul>
<p>Pratik bir öneri: Yazıyı ekranın üst üçte birlik bölümüne koy ve yayınlamadan önce videoyu kendi telefonunda önizle.</p>

<h2>Platformun kendi etiketi yeterli mi?</h2>
<p>TikTok'ta ticari içerik için açılabilen bir ayar bulunur ve ürün bağlantısı da ekranda görünür. Bunları kullan, ama açıklamanı yalnızca onlara bırakma. Videonun başında kısa bir cümle kurmak ve ekrana yazmak, hem yazılı hem sözlü koşulu birlikte karşılamanı sağlar.</p>

<h2>Doğal duran üç cümle</h2>
<ul>
<li>"[Marka] ile iş birliği yapıyoruz, iki haftadır kullandığım ürünü anlatacağım."</li>
<li>"Bu ürünü bana [marka] gönderdi, sevdiğim ve sevmediğim yanlarını söyleyeceğim."</li>
<li>"Bağlantıdan alırsanız komisyon kazanıyorum, bu bir [marka] reklamıdır."</li>
</ul>

<h2>Anlatırken nelere dikkat etmeli?</h2>
<p>Kılavuz açıklamanın ötesinde içeriğin kendisi için de kurallar koyar:</p>
<ul>
<li>Henüz denemediğin bir ürünü denemiş gibi anlatma.</li>
<li>Hediye gelen ürünü kendin satın almış gibi gösterme.</li>
<li>Mevzuata aykırı sağlık beyanında bulunma. "İyileştirir", "tedavi eder" gibi ifadelerden kaçın.</li>
<li>Kanıtlanamayan araştırma ve test sonuçlarını kullanma.</li>
<li>Ürün reklamında filtre veya efekt kullandıysan görüntünün filtreli olduğunu belirt.</li>
</ul>

<h2>Markanın da sorumluluğu var</h2>
<p>Kılavuza göre reklam veren, creator'ı kurallar hakkında bilgilendirmek, uymasını istemek ve ihlallere karşı önlem almakla yükümlüdür. "Videoyu creator çekti" demek bu sorumluluğu kaldırmaz. Bu yüzden her brief'te şu üç satır bulunsun:</p>
<ul>
<li>Kullanılacak açıklama cümlesi ve ekranda duracağı yer</li>
<li>Söylenmemesi gereken iddialar</li>
<li>Yayından önce kontrolü kimin yapacağı</li>
</ul>

<h2>Yayınlamadan önce son kontrol</h2>
<ul>
<li>İş birliğini videonun başında söyledim.</li>
<li>Aynı bilgi ekranda okunur biçimde yazıyor.</li>
<li>Markanın adı açıkça geçiyor.</li>
<li>Anlattığım her özelliği denedim veya ürün sayfasında gördüm.</li>
<li>Bağladığım ürün, gösterdiğim ürünle aynı.</li>
</ul>
<p>Bu yazı genel bilgilendirme amaçlıdır, hukuki danışmanlık yerine geçmez. Kurallar güncellenebileceği için yayından önce Ticaret Bakanlığı'nın duyurularını kontrol et.</p>
<p>Süreci bir ekiple yürütmek istersen <a href="/tiktok-shop">TikTok Shop sayfamızdan</a> ön başvurunu bırakabilirsin.</p>
`,
  },
].map((post) => ({
  ...post,
  // Counted from the text at about 200 words a minute, so it stays right when a post is edited.
  readTime: `${Math.max(1, Math.round(post.content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length / 200))} dk okuma`,
}))
