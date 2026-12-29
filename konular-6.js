window.KONULAR = window.KONULAR || [];
window.KONULAR.push({
  no: "6", ad: "Uygulamalar, standartlar ve mobil bulut", dosya: "6.1, 6.2 ve 6.3",
  giris: "Üç parça: hangi bulut uygulamaları var, kurallarını kim koyuyor ve telefonla bulut birleşince ne oluyor?",
  parcalar: [
{ id: "6.1a", ad: "Dosya saklayan uygulamalar", html: `
<p>Hepsinin işi aynı: dosyanı internete koy, her cihazdan ulaş. Ayırt etmek için ücretsiz alanlarına ve bir özelliğine bak.</p>
<div class="tablo"><table><thead><tr><th>Uygulama</th><th>Ücretsiz</th><th>Aklında kalsın</th></tr></thead><tbody>
<tr><td>Dropbox</td><td>2 GB</td><td>Şifre bilgilerini sunucusunda tuttuğu için Snowden eleştirdi, SpiderOak'ı önerdi.</td></tr>
<tr><td>iCloud</td><td>5 GB</td><td>Apple kullanıcıları için. Belirli gizli bilgilerde uçtan uca şifreleme.</td></tr>
<tr><td>Yandex.Disk</td><td>10 GB</td><td>Nisan 2012'de çıktı. yadi.sk bağlantısıyla paylaşım.</td></tr>
<tr><td>Google Drive</td><td>15 GB</td><td>Alan Drive, Gmail ve Fotoğraflar arasında ortak.</td></tr>
</tbody></table></div>
<p class="sinav">Alanlar küçükten büyüğe: 2, 5, 10, 15. Sıra Dropbox, iCloud, Yandex, Google.</p>` },
{ id: "6.1b", ad: "Büyük bulut platformları", html: `
<p>Bunlar dosya saklama uygulaması değil. Yazılımcıların üzerine uygulama kurduğu dev altyapılar.</p>
<dl>
<dt>Microsoft Azure</dt><dd>Üç çekirdek bileşeni var: <mark>compute (hesaplama), storage (depolama), fabric (inşa)</mark>. Barındırma ortamının adı <b>Fabric Controller</b>: yaşam döngüsü, kaynak yönetimi, yük dengeleme.</dd>
<dt>Amazon Web Services (AWS)</dt><dd>2002'de çıktı. En bilinen iki hizmeti <mark>EC2</mark> (hesaplama) ve <mark>S3</mark> (depolama). Son kullanıcıya değil, geliştiriciye hitap eder.</dd>
<dt>IBM Cloud</dt><dd>Watson ve Nesnelerin İnterneti hizmetleri. Beş bulut sağlama modeli sunar.</dd>
<dt>Oracle Cloud</dt><dd>Halka açık bulut. Veri yönetimi, uygulama geliştirme, entegrasyon, iş analitiği, güvenlik.</dd>
</dl>
<p class="ornek">Dropbox kiralık bir dolap, Azure ve AWS ise üstüne istediğin dükkânı kurabileceğin bir arsa.</p>
<p class="sinav">VMware ve VirtualBox bu listede yok. Onlar <b>sanallaştırma yazılımı</b> ve 3. bölümün konusu. 2022'de VMware tam bu yüzden doğru cevaptı.</p>` },
{ id: "6.1c", ad: "İş ve üretkenlik uygulamaları", html: `
<dl>
<dt>Evernote</dt><dd>Not alma, ses kaydı, web'den içerik saklama. İçindeki yazışma özelliği: workchat.</dd>
<dt>Zoho</dt><dd>Tek çatı altında <b>29 ayrı</b> web uygulaması: kelime işlemci, tablo, CRM, proje yönetimi.</dd>
<dt>NetSuite</dt><dd>İşletme yönetimi (ERP, CRM, e-ticaret). Eski adı <b>Oracle Small Business Suite</b>.</dd>
<dt>Salesforce</dt><dd><b>CRM</b> uygulaması, "bulut bilişimin büyükbabası". <b>Chatter</b> sosyal ağ, <b>AppExchange</b> diğer uygulamalarla bağlantı. 2007'de bir çalışanı kimlik avına düştü.</dd>
<dt>Office 365</dt><dd>MS Office'in buluttaki hali.</dd>
</dl>
<p class="ornek">CRM, müşteri ilişkileri yönetimi demek: hangi müşteri kim, ne aldı, en son ne konuşuldu, hepsinin durduğu defter.</p>` },
{ id: "6.2a", ad: "Standartlar ve kurumlar", html: `
<p>Standart neden lazım? Çünkü asıl sorun, <mark>sağlayıcı ile kullanıcı arasında güvenin henüz tam oturmamış olması</mark>. Herkes aynı kurala uyarsa güvenmek kolaylaşır.</p>
<p class="ornek">Prizler standart olduğu için her fiş uyar. Standart olmasa her odaya ayrı fiş gerekirdi.</p>
<h4>Bulut standartları organizasyonları (5 tane)</h4>
<ol>
<li>Bulut Güvenlik Birliği</li>
<li>Ulusal Standartlar ve Teknoloji Enstitüsü (<b>NIST</b>)</li>
<li>Açık Bulut Konsorsiyumu (<b>OCC</b>)</li>
<li>Depolama Ağı Endüstrisi Birliği (<b>SNIA</b>)</li>
<li>Uluslararası Standardizasyon Örgütü (<b>ISO</b>)</li>
</ol>
<h4>Türkiye'de: TSE</h4>
<ul>
<li>Türkiye'de bulut güvenlik standartları için görevlendirilen kurum <mark>Türk Standartları Enstitüsü</mark>.</li>
<li>Görevi <b>132 sayılı kanunla</b> aldı, <b>1960</b>'ta kuruldu.</li>
<li>Hem <b>ISO</b>'nun hem <b>IEC</b>'nin üyesi.</li>
<li>Standardı hazırlayan ekip: TSE içindeki <b>Siber Güvenlik Özel Komitesi</b> (2013).</li>
</ul>
<p class="sinav">Her iki yılda da "hangisi organizasyonlardan değildir" soruldu. Sahte seçenek bir "Yüksek Kurul"du. Beşliyi ezberle, listede olmayanı işaretle.</p>` },
{ id: "6.2b", ad: "Yayımlama modelleri: bulut kimin?", html: `
<dl>
<dt>Genel bulut</dt><dd>Herkese açık. Kaynaklar sağlayıcıda durur, <b>sen veri merkezi kurmazsın</b>. Verin diğer müşterilerden gizlidir ama <mark>hizmet ve donanım müşteriler arasında ortak kullanılır</mark>. Fiyat ölçülüdür: kullandığın kadar ödersin. Diğer adı kamuya açık bulut.</dd>
<dt>Özel bulut</dt><dd>Tek kuruluş için, <b>aynı kuruluşun farklı departmanları</b> paylaşır. Tam kontrol sende. Kendi veri merkezinde de dışarıda da barındırılabilir.</dd>
<dt>Topluluk bulutu</dt><dd><mark>Aynı gizlilik gereksinimlerine sahip birden çok kuruluş</mark> ortak işletir. Genel ile özelin arasında, yapısı özele benzer.</dd>
<dt>Hibrit bulut</dt><dd>Genel ve özelin birlikte kullanılması. Kritik iş özel bulutta kalır, ani talep artışı genel buluttan karşılanır. Daha karmaşık.</dd>
</dl>
<p class="ornek">Genel bulut otobüs, özel bulut kendi araban, topluluk bulutu aynı okula giden velilerin ortak servisi, hibrit ise bazen araba bazen otobüs.</p>
<div data-sema="modeller"></div>
<p>Modelin kendisi bir güvenlik seviyesi garanti etmez. Seviyeyi poliçe, kontroller ve yönetim belirler.</p>
<p class="sinav">"Artık veri merkezine ihtiyaç duymuyor" diyorsa cevap <b>genel bulut</b>. Özel ve hibrit bulutta bir veri merkezi hâlâ gerekebilir. "Veriler gizli ama donanım ortak" diyorsa cevap yine <b>genel bulut</b>. "Aynı kuruluşun departmanları" diyorsa <b>özel bulut</b> (2024 finali). Vizelerde uydurma model eklenip soruldu: <b>şirket bulut</b> ve <b>fiziksel bulut</b> diye bir model yok.</p>` },
{ id: "6.2c", ad: "Hizmet modelleri: SaaS, PaaS, IaaS", html: `
<div class="tablo"><table><thead><tr><th>Model</th><th>Ne alırsın?</th><th>Güvenlik kimde?</th></tr></thead><tbody>
<tr><td>SaaS (yazılım)</td><td>Hazır uygulama. Gmail gibi, aç ve kullan.</td><td>Büyük oranda sağlayıcıda</td></tr>
<tr><td>PaaS (platform)</td><td>Uygulama geliştirip yayınlayacağın hazır ortam.</td><td>Bir bölümü sağlayıcıda, bir bölümü müşteride</td></tr>
<tr><td>IaaS (altyapı)</td><td>İşlemci, depolama, ağ. İşletim sistemini ve uygulamaları sen kurarsın.</td><td>Temel ekipman dışında müşteride</td></tr>
</tbody></table></div>
<div data-sema="yigin"></div>
<p class="ornek">SaaS lokantada yemek, PaaS malzemesi ve ocağı hazır kiralık mutfak, IaaS ise boş dükkân. Aşağı indikçe özgürlüğün de işin de artar.</p>
<h4>Azure, Microsoft ve Google'dan örnekler</h4>
<ul>
<li><b>Azure sanal makineleri</b>: IaaS. İşletim sistemini sen yönetirsin.</li>
<li><b>Azure Uygulama Hizmeti (App Service)</b>, <b>Azure SQL veritabanı</b>, <b>Azure Cosmos DB</b>, <b>Google BigQuery</b>: PaaS. Sunucuyla uğraşmazsın.</li>
<li><b>Microsoft 365</b>: SaaS. Hazır uygulama, açıp kullanırsın.</li>
</ul>
<p class="sinav">"Yalnızca PaaS" isteniyorsa içinde <b>sanal makine</b> geçen her seçeneği ele. 2023 finalinde Cosmos DB, 2024 finalinde BigQuery soruldu, ikisinde de cevap <b>PaaS</b>. Bu örnekler ders notunda yok, genel bilgi olarak sorulmuş. "Uygulamamı hemen yayınlayıp çalıştırayım" diyorsa da cevap PaaS.</p>` },
{ id: "6.2d", ad: "Hizmet sözleşmeleri", html: `
<p>Bütün kurallar birkaç belgeye yazılır: <b>hizmet seviyesi sözleşmesi (HSS / SLA)</b>, gizlilik poliçesi, kabul edilebilir kullanım poliçesi, kullanım kuralları.</p>
<dl>
<dt>Tartışmaya kapalı sözleşme</dt><dd>Sağlayıcı yazar, sen "kabul ediyorum" dersin. <mark>Sana doğrudan haber vermeden</mark> yeni sürümü internette yayımlayıp güncelleyebilir. Ucuzdur.</dd>
<dt>Tartışılabilir sözleşme</dt><dd>Masaya oturup birlikte yazarsınız. Kritik veri için tercih edilir. Daha pahalıdır.</dd>
</dl>
<h4>Genel bulutun üç çeşidi</h4>
<ol>
<li>Bedelini reklam karşılar, sana masrafı olmaz (arama, e-posta).</li>
<li>Reklam yok, sözleşmeyi sağlayıcı yazar, maliyeti düşük.</li>
<li>Reklam yok, sözleşmeyi birlikte yazarsınız, maliyet ihtiyaca göre değişir.</li>
</ol>` },
{ id: "6.2e", ad: "Uyumluluk ve elektronik keşif", html: `
<p><b>Uyumluluk:</b> Kuruluşun yasalara, düzenlemelere ve standartlara karşı sorumluluğu.</p>
<dl>
<dt>Yasa ve düzenlemeler</dt><dd>Nota göre Türkiye'de doğrudan bulutla ilgili yürürlükte bir mevzuat yok, dolaylı hükümler var.</dd>
<dt>Veri konumu</dt><dd>Sağlayıcılar veriyi farklı yerlerde tutar ve genelde yerini söylemez. Veri sınır geçince iki ülkenin yasaları birbirine karışır.</dd>
<dt>Elektronik keşif (e-keşif)</dt><dd>Dava ya da yasal tedbir gereği <mark>elektronik olarak saklanan bilginin (ESI)</mark> tanımlanması, işlenmesi ve analizi. E-postalar, ekler ve metaveri buna dahil.</dd>
</dl>
<p class="ornek">Polisin evde delil araması gibi, ama e-postalarda ve dosya kayıtlarında.</p>
<p>Not yazıldığında Kişisel Verilerin Korunması Kanunu tasarıydı. 2016'da 6698 sayılı kanun olarak yürürlüğe girdi. Sınavda nottaki bilgi esas alınabilir.</p>` },
{ id: "6.2f", ad: "5. bölümle aynı olan başlıklar", html: `
<p>6.2'nin 5 ile 13 arasındaki alt başlıklarının çoğu 5.1'dekilerin neredeyse aynısı. İkinci kez çalışma, oradan tekrar et:</p>
<ul class="gonder">
<li><a href="#/konu/5/5.1.1">Veri yönetimi</a></li><li><a href="#/konu/5/5.1.2">Güvenilirlik</a></li><li><a href="#/konu/5/5.1.3">Mimari</a></li><li><a href="#/konu/5/5.1.4">Kimlik ve erişim</a></li><li><a href="#/konu/5/5.1.5">Yazılım izolasyonu</a></li><li><a href="#/konu/5/5.1.6">Veri koruması</a></li><li><a href="#/konu/5/5.1.7">Kullanılabilirlik</a></li><li><a href="#/konu/5/5.1.8">Olay müdahale</a></li>
</ul>` },
{ id: "6.3a", ad: "Mobil bulut nedir, nasıl çalışır?", html: `
<p>Tanım: <mark>Bulut servislerinin ve uygulamalarının mobil cihazlar üzerinde çalışması.</mark> Üç şeyin birleşimi: <b>bulut teknolojisi + mobil bilgisayar + kablosuz ağ</b>.</p>
<h4>İsteğin yolculuğu</h4>
<div data-sema="mobil"></div>
<ol>
<li>Telefonun <b>baz istasyonuna</b> (ya da erişim noktası, uydu) bağlanır.</li>
<li>İsteğin ve kimlik, konum gibi bilgilerin operatörün merkezi işlemcilerine gider.</li>
<li>Operatör kimlik doğrulama, yetkilendirme ve muhasebe yapar.</li>
<li>İstek internet üzerinden buluta ulaşır.</li>
<li><b>Bulut denetleyicileri</b> isteği işler ve hizmeti verir.</li>
</ol>
<p><b>Aneka:</b> Geliştiricilerin bulut uygulaması kurmasını sağlayan, hizmet odaklı bir mimari.</p>` },
{ id: "6.3b", ad: "Mobil bulutun avantajları ve dezavantajları", html: `
<h4>Avantajlar (7)</h4>
<dl>
<dt>Esneklik ve hız</dt><dd>Uygulama kurmadan tarayıcıdan bile açılır.</dd>
<dt>Kaynak paylaşımı</dt><dd>Telefonun gücüyle sınırlı kalmazsın.</dd>
<dt>Bütünleşik veriler</dt><dd><mark>Farklı kaynaklardan gelen veriler bir araya getirilir</mark>. Verine her yerden ulaşırsın, telefon bozulsa da kaybolmaz.</dd>
<dt>Ekonomi</dt><dd>Donanım ve bakım masrafı yok, kullandığın kadar ödersin.</dd>
<dt>Güvenlik</dt><dd>Virüs taraması ve kimlik doğrulama sağlayıcıdan gelir.</dd>
<dt>Uyum</dt><dd>Değişen teknolojiye kolay ayak uydurur.</dd>
<dt>Pil ömrü</dt><dd><mark>Ağır işi bulut yaptığı için</mark> telefonun pili daha az harcanır.</dd>
</dl>
<p>Not ayrıca şunları sayar: <b>dinamik sağlama, ölçeklenebilirlik, farklı servis sağlayıcılarla kolay bütünleşme</b>. Veri cihazda değil <b>bulutta</b> tutulur.</p>
<h4>Dezavantajlar (3)</h4>
<dl>
<dt>Veri güvenliği</dt><dd>Kullanıcı yanlışlıkla hassas bilgi verebilir.</dd>
<dt>Performans</dt><dd>Sunucu uzakta olduğu için uygulama yavaşlayabilir.</dd>
<dt>Bağlantı</dt><dd>İnternet yoksa uygulama da yok.</dd>
</dl>
<p class="sinav">Üç dezavantajı ezberle: <b>veri güvenliği, performans, bağlantı</b>. Kalan her şey avantajdır. 2023 finalinde avantaj olmayan, 2024 finalinde dezavantaj olan soruldu, ikisinde de cevap <b>bağlantıydı</b>. 2024'te "verilerin cihazda tutulması" da mobil bulutun özelliği olmayan şıktı.</p>` },
{ id: "6.3c", ad: "Mobil bulutta dikkat edilecek 4 nokta", html: `
<dl>
<dt>Yönetim</dt><dd>BT ekibinin her kaynağı olmayabilir, sağlayıcı yardımcı olur.</dd>
<dt>Altyapı</dt><dd>Zorlu uygulamalar cihazı yorar, esnek bulut altyapısı yükü alır.</dd>
<dt>Bütünleştirme</dt><dd>Mobil sistemler diğer iş süreçleriyle birleştirilmeli.</dd>
<dt>Güvenlik</dt><dd>Kullanıcı, cihaz ve bağlantılı sistemler, her düzeyde gizli veri korunmalı.</dd>
</dl>
<p class="sinav">2023'te altyapı, bütünleştirme ve güvenlik verilip "hangileri" diye soruldu. Hepsi doğruydu. Dördüncüsü olan yönetimi de unutma.</p>` },
{ id: "6.3d", ad: "Örnek mobil bulut uygulamaları", html: `
<dl>
<dt>Dropbox</dt><dd>2 GB ücretsiz. Mobilde kamera yüklemeleri için ek 500 MB.</dd>
<dt>Amazon Cloud Player</dt><dd>MP3 saklar ve çalar.</dd>
<dt>Google Drive</dt><dd>15 GB ücretsiz. "Tara" özelliği kâğıdın fotoğrafını PDF yapar.</dd>
<dt>Mega</dt><dd>Notta 50 GB ücretsiz yazıyor. Ayrıntısında bunun 15 GB temel, 35 GB deneme kotası olduğu belirtiliyor.</dd>
<dt>Microsoft OneDrive</dt><dd>Windows 10 ile hazır gelir. Ücretsiz alan 31 Ocak 2016'da 15 GB'dan <b>5 GB</b>'a düştü.</dd>
</dl>` },
{ id: "6.3e", ad: "Bulut ile mobil bulutun farkı", html: `
<div class="tablo"><table><thead><tr><th>Bulut bilişim</th><th>Mobil bulut / mobil bilgi işlem</th></tr></thead><tbody>
<tr><td>Daha çok <b>işletmelerin</b> tercihi</td><td>Daha çok <b>tüketiciye</b> yönelik</td></tr>
<tr><td>Yeni teknoloji ve hizmet tasarlar</td><td>Yeni donanım ve arayüz geliştirir</td></tr>
<tr><td>Sanal barındırma ve kaynak paylaşımına odaklanır</td><td>Akıllı bağlantıya odaklanır</td></tr>
<tr><td>Yerel ağlar ile depolama ve yedekleme arasında köprüdür</td><td>Hizmeti mobil operatörler üzerinden ulaştırır</td></tr>
</tbody></table></div>
<p>Ortak noktaları: ikisi de veri iletmek için kablosuz sistemleri kullanabilir.</p>` }
  ]
});
