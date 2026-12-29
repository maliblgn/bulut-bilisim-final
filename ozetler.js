window.OZETLER = {
"5": {
  giris: "Verini başkasının bilgisayarına emanet ettin. Önce orada nasıl korunduğunu, sonra ona nasıl saldırıldığını ve saldırının nasıl durdurulduğunu anlatıyoruz.",
  parcalar: [
{ id: "guven", ad: "Kontrolü devretmek ve güvenmek", konular: ["5.1", "5.1.1", "5.1.2"], html: `
<p>Bulut kolay ve ucuzdur, ama karşılığında önemli verini başkalarının da kullandığı ortak bir ortama taşırsın. Bu yüzden sorunların başında <b>veri güvenliği</b> gelir ve en çok, herkese açık olduğu için <b>genel bulutta</b> yaşanır.</p>
<p>İlk iş kural koymaktır. <mark>Veri yönetimi</mark>, kuruluşun prosedür, politika ve standartlarla uygulamalarını denetlemesi ve gözetlemesidir. Üç şey bunu bozar: şirket politikasının olmaması, bütün verinin düşünmeden buluta taşınması ve düzensiz, sınırlı bir yapı. Dört şey iyileştirir: gelişmiş bir altyapı sağlamak, bir veri yönetimi platformu seçmek, CDMI uyumlu ara yüzden yararlanmak ve bir yönetim altyapısı (framework) oluşturmak.</p>
<p>Kontrolün bir kısmı artık sağlayıcıda olduğuna göre ikinci soru güvendir. <b>Güvenilirlik</b> altı başlıkta incelenir:</p>
<ul>
<li><b>İçeriden erişim:</b> tehlike bazen eski ya da şimdiki bir çalışandır.</li>
<li><b>Veri mülkiyeti:</b> verinin senin olduğu sözleşmede açıkça yazmalı.</li>
<li><b>Birleşik hizmetler:</b> hizmetler üst üste durur, alttaki bozulursa üstteki de etkilenir.</li>
<li><b>Görünürlük:</b> sağlayıcının içeride ne yaptığını görebilmelisin.</li>
<li><b>İkincil veri:</b> senin yüklediğin değil, senin hakkında tutulan loglar ve metaveri.</li>
<li><b>Risk yönetimi:</b> risk sıfırlanmaz, <b>kabul edilebilir düzeye indirilir</b>.</li>
</ul>` },
{ id: "mimari", ad: "Aynı binada yaşamak: hypervisor ve izolasyon", konular: ["5.1.3", "5.1.5"], html: `
<p>Bulutta tek bir bilgisayarın içinde birçok müşterinin sanal makinesi (VM) çalışır. Bunu mümkün kılan <mark>hypervisor</mark>, donanım ile işletim sistemi arasında duran yazılım katmanıdır. Bilgisayarı apartman, VM'leri daire, hypervisor'ı da bina yöneticisi gibi düşün.</p>
<p>Müşterilerin aynı bilgisayarı paylaşmasına <b>çok kiracılılık</b>, birbirlerini görememelerine <b>yazılım izolasyonu</b> denir. En kritik tehdit de buradan doğar: bir dairedeki zararlı kod, yönetici üzerinden öteki dairelere geçebilir. Yani hypervisor ele geçirilirse bütün bina gider.</p>
<p>Zayıf noktalar yöneticiyle bitmez. VM'leri bağlayan sanal ağı izlemek fiziksel ağı izlemekten zordur. Hazır VM kalıbına (<b>imaj</b>) zararlı kod konursa ondan üretilen her makine hasta doğar. Senin tarafında, yani <b>istemcide</b> ise güncellenmemiş eklentiler, kaybolan telefonlar, truva atı ve keylogger vardır.</p>` },
{ id: "kimlik", ad: "Sen kimsin, buraya girebilir misin?", konular: ["5.1.4"], html: `
<p><b>Kimlik denetimi</b> kim olduğuna, <b>erişim denetimi</b> girmeye iznin olup olmadığına bakar. Bu işin dört kısaltması var ve sınav onları karıştırmanı bekler:</p>
<div class="tablo"><table><thead><tr><th>Kısaltma</th><th>Ne yapar?</th></tr></thead><tbody>
<tr><td>SAML</td><td>XML üzerine kuruludur. Kimlik bilgisini hizmet sağlayıcı ile kimlik sağlayıcı arasında <b>takas eder</b>, amacı tek oturum açmaktır.</td></tr>
<tr><td>OAuth</td><td>Kaynağını başka bir hizmetle, kullanıcı adını ve <b>parolanı açığa çıkarmadan</b> paylaşır.</td></tr>
<tr><td>XACML</td><td>O da XML tabanlıdır, <b>yetkiye göre erişimi</b> denetler.</td></tr>
<tr><td>IDaaS</td><td>Kimlik yönetiminin hizmet olarak kiralanmasıdır.</td></tr>
</tbody></table></div>
<p>SAML'in akışı kısadır: bir kaynağa girmek istersin, hizmet sağlayıcı seni kimlik sağlayıcıya yollar, kendini tanıtıp şifreli bir cevap alırsın, o cevapla içeri girersin. Kuruluşla sağlayıcının kimlikleri paylaşıp iki tarafa tek oturumla girilmesine de <b>kimlik ittifakı</b> denir.</p>` },
{ id: "veri", ad: "Veriyi korumak, işi ayakta tutmak", konular: ["5.1.6", "5.1.7", "5.1.8", "5.1.9"], html: `
<p>Bütün verinin tek yerde toplanması orayı çekici bir hedef yapar, buna <b>değer yoğunluğu</b> denir. Veriyi yetkisizden uzak tutmanın iki yolu vardır: <b>erişim denetimi</b> ve <b>şifreleme</b>. Veri yolda giderken de şifreli gitmelidir. İşin bitince veri geri getirilemeyecek biçimde yok edilir, bunun adı <b>veri temizlemedir</b> (sanitization).</p>
<p><b>Kullanılabilirlik</b>, kaynaklarına ihtiyacın olduğunda erişebilmendir. Beklenen değer yılda <mark>%99,95</mark>, yani en fazla yaklaşık <mark>4,38 saat</mark> kesintidir. Uzun kesintiler için acil eylem planı gerekir. Kesintinin bir nedeni de hizmet dışı bırakma saldırısıdır.</p>
<p>Saldırı olduğunda <b>olay müdahale</b> başlar. Sağlayıcı önce olayı doğrular, sonra saldırıyı analiz edip engeller, veriyi toplayıp korur, sorunu iyileştirir ve hizmeti yeniden yapılandırır. Bunların hiçbiri log olmadan ve iki tarafın işbirliği olmadan yürümez.</p>
<p>Son olarak verin, <b>durduğu ülkenin yasalarına</b> tabidir. Verinin ülkede kalması gerekip gerekmediği, kullandığın şifrelemenin yasal olup olmadığı ve davanın nerede görüleceği baştan bilinmelidir.</p>` },
{ id: "katman", ad: "Kat kat güvenlik", konular: ["5.1.10"], html: `
<p>Güvenlik tek bir kapı değil, iç içe katmanlardır. Bir önlemi gördüğünde hangi katmana ait olduğunu söyleyebilmen yeterli.</p>
<div class="tablo"><table><thead><tr><th>Katman</th><th>Tipik önlem</th></tr></thead><tbody>
<tr><td>Fiziksel</td><td>Biyometrik giriş, kamera, hareket sensörü</td></tr>
<tr><td>Ağ</td><td>Güvenlik duvarı, DDoS esnekliği, ağın sürekli izlenmesi</td></tr>
<tr><td>Platform bütünlüğü</td><td>Yama yönetimi, VM izolasyonu, zararlı yazılımdan koruma</td></tr>
<tr><td>Veri</td><td>Farklı merkezlerde yedek, şifreleme, imha</td></tr>
<tr><td>Uygulama</td><td>SQL enjeksiyonu ve XSS'e karşı koruma, anti-malware taraması</td></tr>
<tr><td>Veri iletimi</td><td>SSL/TLS ve IPsec</td></tr>
<tr><td>Veri bölümlendirme</td><td>Her müşteriye ayrı sanal konteyner</td></tr>
<tr><td>Kullanıcı erişimi</td><td>Kim yönetecek, kim ne kadar görecek?</td></tr>
</tbody></table></div>` },
{ id: "saldiri", ad: "Saldırılar", konular: ["5.2.1a", "5.2.1b", "5.2.1c", "5.2.1d"], html: `
<p>Saldırıları tek tek ezberlemek yerine neyi hedef aldıklarına göre dörde ayır.</p>
<h4>Hizmeti hedef alanlar</h4>
<p><b>DoS ve DDoS</b>, sunucuyu kaldıramayacağı kadar istekle boğar. İstekleri çoğunlukla <b>botnet</b> denen, uzaktan yönetilen zombi bilgisayarlar yollar. <b>HTTP-DoS</b> yalnızca sayıyla ezer, <b>XML-DoS</b> bozuk ya da iç içe çoğalan XML ile işlemciyi tüketir. Bilinen araçlar <mark>Agobot, Mstream ve Trinoo</mark>. <b>Hizmet hırsızlığı</b> ise sayaçla oynayıp az ödeyerek çok kullanmaktır.</p>
<h4>Veriyi hedef alanlar</h4>
<p><b>Veri temizleme</b> saldırısı, tam silinmemiş veriyi geri getirir. <b>Veri manipülasyonu</b>, sunucuya giden veriyi yolda değiştirir (SQL ve komut enjeksiyonu). <b>Veri sızıntısı</b>, verinin izinsiz kişilerin eline geçmesidir. <b>Kötücül yazılım enjeksiyonunda</b> buluta sahte bir hizmet eklenir ve kullanıcılar ona yönlenir.</p>
<h4>Sanal makineyi hedef alanlar</h4>
<p>Apartmana geri dön. Kiracı yöneticinin odasını ele geçirirse <b>VM kaçışı</b>, yan daireye girerse <b>VM atlama</b>, duvardan dinlerse <b>yan kanal</b>, eşyalar taşınırken çalınırsa <b>güvensiz VM göçü</b> olur.</p>
<div data-sema="vm"></div>
<p>Bunlara ek olarak <b>VM geri alma</b>, eski anlık görüntüye dönüp izleri siler. <b>Kötücül VM oluşturma</b>, içinde truva atı olan bir imajı herkese sunar. Sanal ağda <b>ARP kandırması</b> yapılabilir, <b>paylaşılan hafıza</b> üzerinden bulutun iç yapısı öğrenilebilir.</p>
<h4>İnsanı ve gözü aldatanlar</h4>
<p><b>Kimlik avı</b> seni kandırıp bilgini kendi elinle verdirir. <b>Sesli steganografi</b> zararlı kodu sıradan bir ses dosyasının içine saklar.</p>` },
{ id: "savunma", ad: "Savunmalar", konular: ["5.2.2a", "5.2.2b", "5.2.2c", "5.2.2d", "klasik"], html: `
<p><b>Hesabı korumak.</b> Parolanın yanına ikinci bir kanıt eklenir: telefona gelen kod, parmak izi, yüz tanıma. Bulut Güvenlik Birliği'nin rehberi rol tabanlı erişim, görev ayrımı ve parolanın <b>90 günde</b> bir yenilenmesini ister. Mobil kullanıcı için yer değiştirdikçe değişen <b>dinamik kimlik bilgisi</b>, kimlik avına karşı <b>federe kimlik yönetimi</b> önerilir.</p>
<p><b>DoS'u fark etmek.</b> Üç tespit yöntemi vardır. <b>Eylem belirleme</b> paket başlıklarındaki olağandışı hareketi, <b>değişim noktası belirleme</b> trafiğin aniden değiştiği anı (Cusum), <b>dalga tabanlı sinyal analizi</b> tuhaf frekansları arar. Bunlar saldırı değildir.</p>
<p><b>DoS'u durdurmak.</b> Bilgisayarların zombiye dönüşmesi önlenir, zombileri yöneten işleyiciler kapatılır. Saldırgan <b>honeypot</b> denen sahte ve zayıf bir sisteme saptırılır. Yük <b>load balancing</b> ile dağıtılır, trafik <b>throttling</b> ile kısılır. Sonrasında loglardan kaynak aranır.</p>
<p><b>Sızan veriyi işe yaramaz kılmak.</b> Veri anlamsız parçalara bölünüp dağıtılır, sayısal imzayla korunur ya da şifrelenir. Üç özel şifreleme vardır: <mark>homomorfik</mark> şifreleme şifreyi çözmeden işlem yapar, <b>vekil yeniden şifreleme</b> veriyi başka birinin anahtarına çevirir, <b>özellik tabanlı</b> şifrelemede veriyi yalnızca nitelikleri uyan kişi açar.</p>
<p><b>VM'i ve ağı korumak.</b> İmajın <b>hash</b> değeri saklanır, uymuyorsa biri kurcalamıştır. <b>Mirage</b> imajları yönetip tarar, <b>clustering</b> anormal davranan VM'leri toplu yakalar. <b>OpenStack</b> yan kanala karşı hedefi gizler, <b>TVD</b> sanal ağı sertifika ve VPN ile korur. <b>Snort</b> botneti tespit eder, <b>OpenFlow</b> kötü trafiği düşürür. Steganografiye karşı <b>filigran</b> birlikte kullanılır.</p>
<p>Saldırı ve savunmaların tamamı, 2022 ve 2023 finallerinde <b>30-35 puanlık klasik soru</b> olarak soruldu. 2024'te klasik soru yoktu. Örnek cevabı aşağıdaki bağlantıda.</p>` }
  ],
  son: [
["Denetleme ve gözetleme", "Veri yönetimi"], ["XML ve takas", "SAML"], ["Parolayı açığa çıkarmadan paylaşma", "OAuth"], ["Yetkiye göre erişim, XML", "XACML"],
["Hipervizörün kontrolünden kurtulma", "VM kaçışı"], ["Bir VM'den başka VM'e girme", "VM atlama"], ["Donanımlar arası taşınma", "Güvensiz VM göçü"], ["Anlık görüntüye dönme", "VM geri alma"],
["Silinen verinin geri getirilmesi", "Veri temizleme saldırısı"], ["Şifreyi çözmeden işlem", "Homomorfik şifreleme"], ["Agobot, Mstream, Trinoo", "DoS saldırı araçları"], ["Snort, Mirage, OpenFlow, OpenStack", "Savunma araçları"], ["Yılda 4,38 saat kesinti", "%99,95 erişilebilirlik"], ["Geçici kesintiler", "Güvenlik katmanı değil"], ["Çok sayıda istemci bilgisayar", "DoS saldırısı"], ["İşleyicileri etkisizleştirmek", "DoS'u durdurma, belirleme değil"], ["Çok kiracılı ortamda veri izolasyonu", "Şifreleme ve erişim denetimi"], ["Botnet'in amacı", "Sistemin anormal çalışması"], ["Kimlik avına karşı önlem", "İki faktörlü kimlik doğrulama"], ["Kimlik doğrulama mı, yetkilendirme mi önce?", "Önce kimlik doğrulama"]
  ]
},
"6": {
  giris: "Bulutu günlük hayatta hangi uygulamalarla kullanıyoruz, kurallarını kim koyuyor ve telefonla birleşince ne değişiyor?",
  parcalar: [
{ id: "uygulama", ad: "Bulut uygulamaları", konular: ["6.1a", "6.1b", "6.1c"], html: `
<p>Uygulamaları üç gruba ayırırsan karışmaz: dosyanı saklayanlar, üzerine yazılım kurulan platformlar ve iş uygulamaları.</p>
<p><b>Dosya saklayanlar</b> aynı işi yapar, onları ücretsiz alanları ayırır: <mark>Dropbox 2, iCloud 5, Yandex.Disk 10, Google Drive 15 GB</mark>. Snowden'ın eleştirdiği Dropbox'tır, yerine SpiderOak'ı önermiştir.</p>
<p><b>Platformlar</b> son kullanıcıya değil, yazılımcıya seslenir. <b>Microsoft Azure</b> üç bileşenden oluşur: compute (hesaplama), storage (depolama) ve fabric (inşa). Barındırma ortamını <b>Fabric Controller</b> yönetir. <b>Amazon Web Services</b> 2002'de çıktı, en bilinen iki hizmeti hesaplama için <b>EC2</b>, depolama için <b>S3</b>'tür. <b>IBM Cloud</b> Watson ve Nesnelerin İnterneti ile, <b>Oracle Cloud</b> veri yönetimi ve iş analitiğiyle anılır. VMware ve VirtualBox bu listeye girmez, onlar sanallaştırma yazılımıdır.</p>
<p><b>İş uygulamalarında</b> birer ipucu yeter. Evernote not alır, yazışma özelliği workchat'tir. Zoho tek çatı altında 29 uygulama sunar. NetSuite işletme yönetimidir, eski adı Oracle Small Business Suite'tir. <b>Salesforce</b> müşteri ilişkileri (CRM) uygulamasıdır, "bulut bilişimin büyükbabası" diye anılır. Chatter onun sosyal ağı, AppExchange öteki uygulamalara açılan kapısıdır. Office 365 ise Office'in buluttaki halidir.</p>` },
{ id: "standart", ad: "Kuralları kim koyuyor?", konular: ["6.2a"], html: `
<p>Standartlara ihtiyaç duyulmasının nedeni, sağlayıcı ile kullanıcı arasında <b>güvenin henüz tam oturmamış olmasıdır</b>. Prizler standart olduğu için her fiş uyar, bulutta istenen de budur.</p>
<p>Beş organizasyonu ezberle: <mark>Bulut Güvenlik Birliği, NIST, Açık Bulut Konsorsiyumu (OCC), SNIA ve ISO</mark>. İki sınavda da bu listede olmayan soruldu, yanlış seçenek uydurma bir "Yüksek Kurul"du.</p>
<p>Türkiye'de bu iş <b>Türk Standartları Enstitüsü'nündür</b>. TSE 1960'ta, 132 sayılı kanunla kuruldu, hem ISO'nun hem IEC'nin üyesidir. Bulut güvenlik standardını 2013'te kurduğu Siber Güvenlik Özel Komitesi hazırlar.</p>` },
{ id: "model", ad: "Bulut kimin, ne kadarını sen yönetirsin?", konular: ["6.2b", "6.2c"], html: `
<p><b>Yayımlama modeli</b> bulutun kime ait olduğunu söyler. <b>Genel bulut</b> herkese açıktır ve sen veri merkezi kurmazsın. <b>Özel bulut</b> tek kuruluş içindir, kontrol tamamen ondadır. <b>Topluluk bulutunu</b> aynı gizlilik gereksinimine sahip birden çok kuruluş ortak kullanır. <b>Hibrit</b>, genel ile özelin birlikte kullanılmasıdır. Sırasıyla otobüs, kendi araban, velilerin ortak servisi ve bazen araba bazen otobüs.</p>
<p>Modelin adı güvenlik garantisi vermez. Seviyeyi poliçe, kontroller ve yönetim belirler.</p>
<p><b>Hizmet modeli</b> ise işin ne kadarının sana kaldığını söyler. <b>SaaS</b> hazır uygulamadır, güvenliği büyük oranda sağlayıcıdadır. <b>PaaS</b> uygulama geliştireceğin hazır ortamdır, sorumluluk paylaşılır. <b>IaaS</b> yalnızca sunucu, ağ ve depolama verir, gerisi sana aittir.</p>
<div data-sema="yigin"></div>
<p>Azure örneklerinde <b>sanal makine</b> IaaS'tır. App Service, SQL veritabanı ve Cosmos DB ise PaaS'tır.</p>` },
{ id: "sozlesme", ad: "Sözleşme, yasa ve delil", konular: ["6.2d", "6.2e", "6.2f"], html: `
<p>Sağlayıcıyla aranızdaki kurallar hizmet seviyesi sözleşmesine (<b>HSS / SLA</b>), gizlilik poliçesine ve kullanım kurallarına yazılır. <b>Tartışmaya kapalı</b> sözleşmeyi sağlayıcı tek başına yazar, sana doğrudan haber vermeden de güncelleyebilir. Ucuzdur. <b>Tartışılabilir</b> sözleşmeyi birlikte yazarsınız. Pahalıdır ama kritik veri için tercih edilir.</p>
<p>Genel bulut da buna göre üç çeşittir: parasını reklamın ödediği, reklamsız ama sözleşmesini sağlayıcının yazdığı ve reklamsız olup sözleşmesi birlikte yazılan.</p>
<p><b>Uyumluluk</b>, kuruluşun yasalara ve standartlara karşı sorumluluğudur. En zor yanı verinin yeridir: sağlayıcı bunu genelde söylemez, veri sınır geçince iki ülkenin yasaları birbirine karışır. Dava gereği elektronik olarak saklanan bilginin (<b>ESI</b>) bulunup analiz edilmesine <mark>elektronik keşif</mark> denir. E-postalar ve metaveri de buna dahildir.</p>
<p>6.2'nin kalan başlıkları (veri yönetimi, güvenilirlik, mimari, kimlik, izolasyon, veri koruması, kullanılabilirlik, olay müdahale) 5. bölümle neredeyse aynıdır. <a href="#/ozet/5">5. bölümün özeti</a> onları da karşılar.</p>` },
{ id: "mobil", ad: "Mobil bulut", konular: ["6.3a", "6.3b", "6.3c", "6.3d", "6.3e"], html: `
<p><mark>Mobil bulut</mark>, bulut servislerinin mobil cihazlarda çalışmasıdır. Formülü bulut teknolojisi, mobil bilgisayar ve kablosuz ağdır. İsteğin telefonundan çıkar, <b>baz istasyonuna</b>, oradan operatörün merkezi işlemcilerine gider. Operatör kimliğini ve yetkini doğrular. İstek internet üzerinden buluta ulaşır ve <b>bulut denetleyicileri</b> onu işler. <b>Aneka</b>, geliştiricilerin bulut uygulaması kurmasını sağlayan hizmet odaklı bir mimaridir.</p>
<p>Yedi avantajı esneklik ve hız, kaynak paylaşımı, bütünleşik veriler, ekonomi, güvenlik, uyum ve <b>pil ömrüdür</b>. Pil uzun dayanır, çünkü ağır işi bulut yapar. Dezavantajı yalnızca üçtür: <mark>veri güvenliği, performans ve bağlantı</mark>. Güvenliğin iki tarafta da geçtiğine dikkat et. Sağlayıcının virüs taraması avantaj, kullanıcının yanlışlıkla hassas bilgi vermesi dezavantajdır.</p>
<p>Mobil buluta geçerken dört noktaya bakılır: <b>yönetim, altyapı, bütünleştirme ve güvenlik</b>.</p>
<p>Örnek uygulamalar Dropbox, müzik saklayan Amazon Cloud Player, kâğıdı fotoğraftan PDF yapan Google Drive, notta 50 GB ücretsiz görünen Mega ve ücretsiz alanı 2016'da 15 GB'dan 5 GB'a düşen OneDrive'dır.</p>
<p>İkisinin farkı kime ve neye baktığındadır. Bulut bilişim daha çok <b>işletmelere</b> yöneliktir, sanal barındırma ve kaynak paylaşımına odaklanır. Mobil taraf daha çok <b>tüketiciye</b> yöneliktir, yeni donanım, arayüz ve akıllı bağlantı geliştirir.</p>` }
  ],
  son: [
["2, 5, 10, 15 GB", "Dropbox, iCloud, Yandex.Disk, Google Drive"], ["Compute, storage, fabric", "Microsoft Azure"], ["EC2 ve S3", "Amazon Web Services"], ["CRM, Chatter, AppExchange", "Salesforce"], ["VMware, VirtualBox", "Bulut platformu değil, sanallaştırma yazılımı"],
["Türkiye'de görevli kurum", "TSE (1960, 132 sayılı kanun)"], ["Artık veri merkezine ihtiyaç yok", "Genel bulut"], ["Aynı gizlilik gereksinimi, birden çok kuruluş", "Topluluk bulutu"], ["İçinde sanal makine geçen Azure hizmeti", "IaaS, PaaS değil"], ["Cosmos DB, BigQuery", "PaaS"], ["Microsoft 365", "SaaS"], ["Aynı kuruluşun departmanları", "Özel bulut"], ["Haber vermeden güncellenen sözleşme", "Tartışmaya kapalı sözleşme"],
["Dava için elektronik bilgi (ESI)", "Elektronik keşif"], ["Mobil bulutun 3 dezavantajı", "Veri güvenliği, performans, bağlantı"], ["Mobil bulutta bütünleşik veriler", "Farklı kaynaklardan gelen verinin bir araya gelmesi"], ["Mobil bulutta dikkat edilecek 4 nokta", "Yönetim, altyapı, bütünleştirme, güvenlik"]
  ]
},
"7": {
  giris: "Bulut neden ucuza gelir, bütçesi nasıl kurulur, yatırıma değip değmediği nasıl anlaşılır ve bu iş proje olarak nasıl yürütülür?",
  parcalar: [
{ id: "ekonomi", ad: "Bulut neden ucuza gelir?", konular: ["7.1a", "7.1b", "7.1c"], html: `
<p>Bulutun mantığı elektrik faturası gibidir: santral kurmazsın, <mark>kullandığın kadar ödersin</mark>. Ucuzluk üç yerden gelir. Büyük veri merkezinde sunucu başına maliyet düşer (<b>kaynak tarafı</b>), herkesin ihtiyacı birleşince sunucular boş durmaz (<b>talep tarafı</b>), müşteri arttıkça kişi başı yönetim masrafı azalır (<b>çoklu paylaşım</b>).</p>
<p>Bulutu öne çıkaran beş özellik vardır: sanal altyapıda çalışması, esnek ve ölçeklenebilir olması, isteğe göre hizmet vermesi, kalite güvencesi sağlaması, paylaşılabilir ve yönetilebilir olması. Hepsinin temelinde <b>sanallaştırma</b> yatar.</p>
<p>Ülke ekonomisine etkisi geniştir: maliyet tasarrufu, kamuda ve sağlıkta verimlilik, uzaktan öğrenme, <b>enerji tasarrufu, karbon salınımında azalma</b>, firmalar arası ağ, üretkenlik, yeni sektörlere giriş ve toplam talepte artış. İki sınavda da listede olmayan soruldu ve cevap <b>bireysel kullanım</b> oldu. O bir etki değil, kullanım biçimidir.</p>
<p>Firma için faydası maliyetin düşmesi, esneklik, en son teknolojiye eşit erişim, yeni sürümlerin ek ücretsiz gelmesi ve uzman personel zorunluluğunun kalkmasıdır. Üç riski ise <mark>internete bağımlılık, öngörülemeyen gizli maliyetler ve sağlayıcıya bağımlılıktır</mark>.</p>` },
{ id: "turkiye", ad: "Türkiye'de durum", konular: ["7.1d"], html: `
<p>İki ayrı araştırma var, ikisinde de birinci <b>e-posta</b>. Değişen ikinci sıradır, o yüzden sorunun kelimesine bak.</p>
<div class="tablo"><table><thead><tr><th>Araştırma</th><th>1.</th><th>2.</th><th>3.</th></tr></thead><tbody>
<tr><td>En fazla alınan hizmet (7.1)</td><td>E-posta, %68</td><td>Sunucu barındırma, %41</td><td>Yedekleme, %39</td></tr>
<tr><td>En yaygın servis (8.1)</td><td>E-posta, %70</td><td>Yedekleme, %44</td><td>Sunucu barındırma, %18</td></tr>
</tbody></table></div>
<p>İşletmelerin <b>%36</b>'sı bulut kullanıyor, BT bütçesinde bulutun payı <b>%23</b>, maliyeti düşüreceğine inananlar <b>%57</b>. Kullananlar güvenli depolama, operasyonel basitlik ve iş sürekliliği için geçiyor. Çekinenleri <b>veri güvenliği, gizli maliyetler ve performans</b> durduruyor. Türkiye BT'de en çok donanıma harcıyor, 2018 BSA karnesinde 24 ülke arasında 16. sırada.</p>` },
{ id: "butce", ad: "Maliyet, bütçe ve kamu", konular: ["7.2a", "7.2b"], html: `
<p>Bu kavramları zamana göre ayır. <b>Maliyet</b>, bir mal ya da hizmet için <b>katlanılan fedakârlığın</b> parayla karşılığıdır. <b>Maliyet muhasebesi</b> onu saptayan ve izleyen kayıt sistemidir. <b>Maliyet modellemesi</b> gerçek maliyeti öngören istatistiksel modeldir. <mark>Bütçe</mark> geleceğe bakar, işletmenin gelecek dönemine yol gösteren eylem planıdır. <mark>Gelir tablosu</mark> geçmişe bakar, dönemin gelir ve giderlerini, sonunda da net kârı ya da zararı gösterir.</p>
<p>Kamu bilişiminde para beş kaleme gider: donanım, yazılım ve lisans, nitelikli personel, elektrik, bakım ve onarım. Bulut hepsinde tasarruf sağlar. Kamudaki ilk örnekler sosyal yardım için <b>SOYBİS</b>, yargı için <b>UYAP</b>'tır.</p>
<p>KOBİ'lerin en çok istediği hizmet <b>veri yedeklemedir</b> (%40,1). 2012 kamu yatırımlarında birinci sırayı yaklaşık %46 ile <b>eğitim</b> alır. Kamunun bilişim yatırımı 2002'den 2012'ye dört kattan fazla arttı, yalnızca 2008'de düştü.</p>` },
{ id: "yatirim", ad: "Tahmin yapmak ve yatırıma karar vermek", konular: ["7.3a", "7.3b"], html: `
<p>Sağlayıcı, yarın kaç müşterisi olacağını tahmin etmek zorundadır. <b>Nitel</b> yöntemler görüşe dayanır: sezgisel yaklaşım, <b>Delphi</b> (uzman görüşü) ve çapraz etki. <b>Nicel</b> yöntemler sayıya dayanır: zaman serisi analizleri (eğilim analizi, klasik ayrıştırma) ve nedensel modeller (regresyon, ekonometrik modeller). Nicelde "miktar" vardır, oradan hatırla.</p>
<p>Maliyet modelinin dört başlığı ekonomik, finansal, operasyon ve teknoloji/altyapıdır. Yönetim, ağ altyapısı, atıl geçen zaman, yıpranma ve kullanma <b>değişken maliyetlerdir</b>.</p>
<p>Yatırım projesi <b>teknik, ekonomik ve mali</b> açıdan incelenir. Para iki yerden gelir: kendi paran <b>öz kaynak</b>, borç <b>yabancı kaynaktır</b>. İkisi yetmezse karşılanamayan kısma <mark>fon açığı</mark>, artan kısma fon fazlası denir.</p>
<p>Yatırıma değip değmediğini ölçen yöntemler ikiye ayrılır. Bugünkü 100 liranın yarınki 100 liradan değerli olduğunu, yani <b>paranın zaman değerini</b> hesaba katanlar <b>net bugünkü değer, kârlılık endeksi ve iç kârlılık oranıdır</b>. Katmayanlar <b>basit kârlılık oranı ve geri ödeme süresidir</b>.</p>` },
{ id: "proje", ad: "Proje yönetimi", konular: ["7.4a", "7.4b"], html: `
<p><mark>Proje</mark>, tek bir amacı olan, belirli zamanda ve bütçe içinde bitmesi gereken, karmaşık ve birbirine bağlı etkinlikler dizisidir. Geçicidir ve <b>biriciktir</b>. Her gün yemek yapmak proje değildir, bir düğün yemeği düzenlemek projedir.</p>
<p>Her proje beş süreçten geçer ve bunların tamamına <b>proje yönetimi yaşam döngüsü</b> denir:</p>
<div data-sema="surec"></div>
<p>Süreçler "ne zaman?" sorusunu, on <b>bilgi alanı</b> ise "neyi yönetiyorum?" sorusunu cevaplar: bütünleştirme, kapsam, zaman, maliyet, kalite, insan kaynakları, iletişim, risk, tedarik ve paydaşlar.</p>` }
  ],
  son: [
["Ekonomik etki olmayan seçenek", "Bireysel kullanım"], ["Bulutun 3 ekonomik riski", "İnternete bağımlılık, gizli maliyet, sağlayıcıya bağımlılık"], ["En yaygın servis, seçeneklerde e-posta yok", "Veri yedekleme (8.1)"], ["KOBİ'lerin en çok istediği", "Veri yedekleme"],
["Geleceğe yol gösteren eylem planı", "Bütçe"], ["Net kâr ya da zararı gösteren", "Gelir tablosu"], ["Katlanılan fedakârlık", "Maliyet"], ["Öngören istatistiksel model", "Maliyet modellemesi"], ["Uzman görüşü", "Delphi, nitel yöntem"], ["Regresyon, eğilim analizi", "Nicel yöntem"], ["Zaman serisi analizi", "Geçmiş veriden geleceği tahmin"], ["Buluttan çekinme nedenleri", "Veri güvenliği, gizli maliyet, performans"],
["Yatırımın karşılanamayan kısmı", "Fon açığı"], ["Paranın zaman değerini katmayan", "Basit kârlılık oranı, geri ödeme süresi"], ["Sosyal yardım ve yargı projesi", "SOYBİS ve UYAP"], ["5 süreç, sırasıyla", "Başlatma, planlama, yürütme, izleme ve denetleme, kapatma"]
  ]
},
"ek": {
  giris: "1, 2, 3, 4 ve 8. bölümden yalnızca çıkmış soruların dokunduğu yerler.",
  parcalar: [
{ id: "kamu", ad: "Kamuda bulut", konular: ["ek.kamu"], html: `
<p>Faydaları tanıdıktır: kaynak havuzu, maliyet tasarrufu, ölçeklenebilirlik, çeviklik, self-servis, kesintisiz güncelleme, ölçülebilir hizmet, küresel erişim ve yeşil teknoloji.</p>
<p>Sorunları güvenlik ve gizlilik, ekonomik sorunlar, veri koruma ve uyum, SLA, kimlik yönetimi, denetim ve buluta aktarımdır. Listenin tuzağı <mark>birlikte çalışabilirlik ve veri taşınabilirliğidir</mark>. Adı fayda gibi durur ama notta <b>sorun</b> olarak geçer, çünkü sağlayıcılar kendi yöntemlerini kullanır ve birinden ötekine taşınmak zorlaşır.</p>` },
{ id: "hukuk", ad: "Sözleşme hukuku", konular: ["ek.hukuk"], html: `
<p>Sözleşme tarafında dört başlık vardır: uygulanacak hukuk ve yetkili mahkeme, sözleşmenin <b>mesafeli</b> (yüz yüze gelmeden kurulan) olması, şartların değiştirilmesi ve garanti yükümlülüğü. <b>Mahkeme celbi ve e-keşif</b> bunlardan değildir, yargı denetiminin konusudur.</p>
<p>Tüketicinin aleyhine ve dürüstlük kuralına aykırı maddeye <mark>haksız şart</mark> denir. Sağlayıcının özen eksikliğinden doğan sorumluluğunu sınırlayan madde de haksız şarttır ve geçersizdir.</p>` },
{ id: "buyukveri", ad: "Türkiye'den örnekler", konular: ["ek.buyukveri"], html: `
<p>Türkiye listesi dört maddedir: <mark>Turkcell ve Anadolu Jet</mark>, Avea IntelliMap, <mark>Software AG Türkiye</mark> ve Anadolu Bilişim. Anadolu Jet, uçacağı şehirleri seçerken Turkcell'in büyük verisinden yararlandı. Dünyadan örnekler ise Amazon, iCloud, Google App Engine, Azure, IBM Blue Cloud ve Hadoop'tur.</p>` },
{ id: "temel", ad: "Bulutun temeli", konular: ["ek.temel", "ek.ozellik", "ek.avantaj", "ek.bilesen", "ek.gelisim"], html: `
<p>NIST'e göre bulutun beş temel unsuru vardır: isteğe bağlı kendi kendine hizmet, geniş ağ erişimi, ortak kaynak havuzu, çabukluk ve esneklik, ölçülebilir hizmet. <b>Araç satın almak</b> bunlardan değildir, çünkü bulutta kullandığın kadar ödersin.</p>
<p>Avantajların başında tasarruf, zaman, sınırsız esneklik ve erişim kolaylığı gelir. Karşılığında güvenlik kaygısı, kesintiler, satıcı kilidi ve <mark>sınırlı kontrol</mark> vardır: altyapıyı sağlayıcı yönetir, sen yalnızca kendi uygulamana ve verine karışırsın.</p>
<p>Üç bileşeni vardır: hizmeti kullanan <b>tüketici</b>, sunan <b>servis sağlayıcı</b> ve onun üstüne yeni uygulama yapan <b>servis geliştirici</b>. Gelişim sırası <mark>ana bilgisayar, kişisel bilgisayar, ağlar, internet</mark> ve ardından buluttur. İnternetin temeli ARPANET'tir, ilk gerçek bulut hizmeti Amazon S3'tür.</p>` },
{ id: "yetki", ad: "Yetki ve depolama", konular: ["ek.hizmet", "ek.depolama"], html: `
<p>IaaS'ta işletim sisteminden yukarısını, PaaS'ta yalnızca uygulama ve veriyi sen yönetirsin. <mark>SaaS'ta hiçbir yetkin yoktur</mark>, güncellemeyi de sağlayıcı yapar. Veriler internete bağlı uzak sunucularda durur. Hizmetin hep açık kalması için dağınık veri merkezlerinde tutulur.</p>` },
{ id: "sanal", ad: "Sanallaştırma", konular: ["ek.sanallastirma", "ek.sanal"], html: `
<p>Donanımı sanal makinelere <b>hipervizör</b> paylaştırır. Tek programı çalıştıran <b>proses</b> sanal makinesine örnek JVM ve .NET'tir, hedefi "bir kez yaz, her yerde çalıştır"dır. Dört sınıf vardır: <mark>donanım, uygulama, masaüstü, oturum</mark>.</p>
<p>Ticari olanların başında <mark>VMware</mark>, Microsoft Virtual PC ve Parallels gelir. VirtualBox, Xen, KVM, QEMU, LilyVM ve SheepShaver ise açık kaynak kodludur.</p>` },
{ id: "veri", ad: "Büyük veri ve veri yönetimi", konular: ["ek.veri", "ek.yonetim"], html: `
<p>Büyük verinin 5V'si çeşitlilik, hız, hacim, gerçeklik ve değerdir. Veri yapısal, yarı yapısal (<mark>XML, JSON</mark>) ya da yapısal olmayan türdedir. Veri yönetiminin aşamaları güvenlik, şifreleme, sıkıştırma, depolama, yedekleme, hareket ve analizdir. Platform seçerken teknolojinin ihtiyaca uymasına ve hizmet düzeyinin açık yazılmasına bakılır.</p>` }
  ],
  son: [
["Birlikte çalışabilirlik, veri taşınabilirliği", "Fayda değil, sorun"], ["Özen sorumluluğunu sınırlayan madde", "Haksız şart, geçersiz"], ["Mahkeme celbi ve e-keşif", "Yargı denetimi"], ["Anadolu Jet", "Turkcell'in büyük verisi"], ["Araç satın alımı", "Temel unsur değil"], ["Sınırlı kontrol", "Dezavantaj"], ["LilyVM, QEMU, SheepShaver", "Açık kaynak, ticari değil"], ["SaaS'ta kullanıcının yetkisi", "Yok"], ["Bir kez yaz, her yerde çalıştır", "Proses sanallaştırma"], ["XML, JSON", "Yarı yapısal veri"], ["Kullanım bir hafta çok, sonra az", "Esneklik"]
  ]
}
};
