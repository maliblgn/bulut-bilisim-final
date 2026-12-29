window.KONULAR = window.KONULAR || [];
window.KONULAR.push({
  no: "5", ad: "Bulutta güvenlik", dosya: "5.1 ve 5.2",
  giris: "Verini başkasının bilgisayarına koyuyorsun. Bu bölüm iki soruyu cevaplıyor: Orada nasıl güvende kalır ve ona kimler, nasıl saldırır?",
  parcalar: [
{ id: "5.1", ad: "Güvenlik neden bu kadar önemli?", html: `
<p>Bulutun iki büyük güzelliği var: <b>kullanması kolay</b> ve <b>ucuz</b>. Bedeli de şu: önemli verilerini, başkalarının da kullandığı ortak bir ortama taşıyorsun.</p>
<p class="ornek">Paranı evdeki kasada tutmak yerine bankaya koymak gibi. Daha rahat, ama artık bankanın güvenliğine güvenmek zorundasın.</p>
<ul>
<li>Güvenlik sorunları her bulut türünde var, ama en çok <mark>genel bulutta</mark> yaşanır. Çünkü orası herkese açık.</li>
<li>Sorunların başında <mark>veri güvenliği</mark> gelir.</li>
</ul>` },
{ id: "5.1.1", ad: "Veri yönetimi", html: `
<p>Tanımı ezberle, sınavda aynen soruldu: <mark>Kuruluşun prosedür, politika ve standartlarla uygulamaları tasarım, uygulama, test ve kullanım açısından denetlemesi ve gözetlemesidir.</mark></p>
<p>Sadeleştirelim: Kuralları koyarsın, sonra herkes o kurallara uyuyor mu diye bakarsın. <b>Denetleme ve gözetleme</b> görürsen cevap veri yönetimidir.</p>
<h4>Kaçınılması gereken 3 hata</h4>
<dl>
<dt>Bir şirket politikası olmaması</dt><dd>Ortak kural yok, herkes kafasına göre davranıyor.</dd>
<dt>Tüm verileri buluta taşıma</dt><dd>Her şeyi düşünmeden buluta atmak. Bazı veriler şirketin kendi sunucusunda kalmalı.</dd>
<dt>Sınırlı yapı</dt><dd>Veriler düzensiz. Dosya adlarında ve sınıflandırmada düzen olmadığı için aradığını bulamıyorsun.</dd>
</dl>
<h4>Veri yönetimini iyileştiren 4 yöntem</h4>
<ol>
<li>Gelişmiş bir altyapı sağlamak</li>
<li>Bulut veri yönetimi platformu seçmek (tek platform, tutarlılık ve düşük maliyet)</li>
<li>Bulut veri yönetimi ara yüzünden yararlanmak (<b>CDMI</b> uyumlu sistemler)</li>
<li>Bulut yönetimi için bir altyapı (framework) oluşturmak</li>
</ol>
<p class="sinav">Bu iki liste birbirine karıştırılarak soruluyor. İpucu: hatalar kulağa kötü gelir (olmaması, sınırlı, tümünü). Yöntemler olumlu fiillerdir (sağlamak, seçmek, yararlanmak, oluşturmak).</p>` },
{ id: "5.1.2", ad: "Güvenilirlik", html: `
<p>Buluta geçince kontrolün bir kısmını sağlayıcıya bırakırsın. Güvenilirlik, "ona ne kadar ve hangi konularda güveniyorum?" sorusudur. Altı başlığı var:</p>
<dl>
<dt>İçeriden erişim</dt><dd>Tehlike içeriden gelir: eski ya da şimdiki çalışanlar, bağlı kuruluşlar. Amaç sahtekârlık, sabotaj ya da bilgi çalmak olabilir. Bazen de sadece dikkatsizliktir.</dd>
<dt>Veri mülkiyeti</dt><dd>Veri kimin? Senin. Bunun sözleşmede açıkça yazması gerekir.</dd>
<dt>Birleşik hizmetler</dt><dd>Hizmetler üst üste durur. SaaS, PaaS'ın ya da IaaS'ın üstünde çalışabilir. Alttaki bozulursa üstteki de etkilenir, suçlu bulmak zorlaşır.</dd>
<dt>Görünürlük</dt><dd>Sağlayıcının içeride ne yaptığını görebilmek. Bunun için şeffaflık şart.</dd>
<dt>İkincil veri</dt><dd>Senin yüklediğin değil, <b>senin hakkında</b> tutulan veri: loglar, denetim kayıtları, metaveri, kaynak tüketim raporları.</dd>
<dt>Risk yönetimi</dt><dd>Riskleri bul, değerlendir ve <mark>kabul edilebilir bir düzeye indir</mark>. Dikkat: sıfırlamak değil, indirmek.</dd>
</dl>
<p class="ornek">İkincil veri, kargo şirketinin paketinin içindekini değil "kim, ne zaman, nereye gönderdi" bilgisini tutması gibidir.</p>` },
{ id: "5.1.3", ad: "Mimari", html: `
<p>Bulutun iki ucu vardır: <b>sunucu</b> (sağlayıcının tarafı) ve <b>istemci</b> (senin tarafın, çoğunlukla web tarayıcın). İkisi de korunmalı.</p>
<p><b>Hypervisor</b> (Türkçe yazılışıyla hipervizör) kelimesini burada öğren, bölümün geri kalanında hep karşına çıkacak: <mark>işletim sistemi ile donanım arasında duran ek yazılım katmanı</mark>. Tek bilgisayarda birden çok sanal makine (VM) çalıştırır.</p>
<p class="ornek">Bilgisayar bir apartman, sanal makineler daireler, hypervisor da bina yöneticisi. Kim hangi dairede, kapılar kilitli mi, hepsine o bakar.</p>
<dl>
<dt>Saldırı tarafı</dt><dd>Hypervisor'ın başlatma, durdurma, taşıma gibi becerileri saldırgana yeni kapılar da açar.</dd>
<dt>Sanal ağ koruması</dt><dd>VM'ler birbirine yazılımla kurulan sanal ağla bağlanır. Bu ağı izleyen araçlar, fiziksel ağı izleyenler kadar güçlü değildir.</dd>
<dt>Sanal makine imajları</dt><dd>İmaj, VM'in hazır kalıbıdır. Kalıbın içine zararlı kod konursa ondan üretilen her makine hasta doğar.</dd>
<dt>İstemci tarafı savunma</dt><dd>Güncellenmeyen tarayıcı eklentileri, kaybolan telefonlar, truva atı ve keylogger buranın dertleridir.</dd>
</dl>` },
{ id: "5.1.4", ad: "Kimlik ve erişim yönetimi", html: `
<p>İki ayrı soru var. <b>Kimlik denetimi:</b> "Sen kimsin?" <b>Erişim denetimi:</b> "Peki buraya girmeye iznin var mı?"</p>
<h4>Karıştırılan dört kısaltma</h4>
<dl>
<dt>SAML</dt><dd><mark>XML standartları üzerine kurulu.</mark> Yetkilendirme ve kimlik doğrulama özniteliklerini hizmet sağlayıcı ile kimlik sağlayıcı arasında <b>takas eder</b>. Hedefi internette <b>tek oturum açmak</b>.</dd>
<dt>OAuth</dt><dd>Kaynaklarını bir hizmetten diğerine, <mark>kullanıcı adını ve parolanı açığa çıkarmadan</mark> paylaşmanı sağlar. Hedefi API'ye güvenli, yetkili erişim.</dd>
<dt>XACML</dt><dd>SAML tek başına yetmez. XACML de XML tabanlıdır ve <b>yetkiye göre erişimi</b> denetler.</dd>
<dt>IDaaS</dt><dd>Kimlik yönetiminin kendisini hizmet olarak kiralamak.</dd>
</dl>
<p class="ornek">Bir siteye "Google ile giriş yap" deyip takvimine izin verdiğinde site Google parolanı görmez. OAuth'un yaptığı iş budur. SAML ise okulun kimliğiyle bütün okul sistemlerine bir kez girip dolaşmandır.</p>
<div data-sema="kimlik"></div>
<h4>SAML adım adım</h4>
<ol>
<li>Bir kaynağa girmek istersin.</li>
<li>Hizmet sağlayıcı seni kimlik sağlayıcıya yollar.</li>
<li>Kendini tanıtırsın, şifrelenmiş SAML cevabını alırsın.</li>
<li>Bu cevabı hizmet sağlayıcıya verirsin ve girersin.</li>
</ol>
<p><b>Kimlik ittifakı:</b> Kuruluş ile sağlayıcının dijital kimlikleri paylaşması, böylece tek oturumla iki tarafa da girilmesi.</p>
<p class="sinav">Soruda "XML" ve "takas" varsa SAML. "Parolayı açığa çıkarmadan paylaşma" varsa OAuth. "Yetkiye göre erişim" varsa XACML. 2024 finalinde sıra soruldu: <b>önce kimlik doğrulama, sonra yetkilendirme</b>. Kim olduğun bilinmeden iznin belirlenemez.</p>` },
{ id: "5.1.5", ad: "Yazılım izolasyonu", html: `
<p>Bulutta aynı bilgisayarı birçok müşteri paylaşır. Buna <b>çok kiracılılık</b> (multi-tenancy) denir. İzolasyon, kiracıların birbirini görmemesidir.</p>
<p class="ornek">Aynı apartmanda oturuyorsunuz ama kimse kimsenin dairesine giremiyor.</p>
<ul>
<li>En kritik tehdit: bir VM'deki zararlı kodun <mark>hypervisor üzerinden</mark> diğer VM'lere bulaşması.</li>
<li>Hypervisor normal işletim sisteminden daha basit ve güvenli sanılır. Pratikte tam tersi de olabilir.</li>
<li>Saldırı iki adımdır: önce altyapı hakkında bilgi topla, sonra hypervisor'ın yetki mekanizmasını aş ya da durdur.</li>
</ul>` },
{ id: "5.1.6", ad: "Veri koruması", html: `
<dl>
<dt>Değer yoğunluğu</dt><dd>Bütün veri tek yerde durunca orası saldırganın bir numaralı hedefi olur. Bütün altınları tek kasaya koymak gibi.</dd>
<dt>Veri izolasyonu</dt><dd>Veriyi yetkisizlerden uzak tutmak. İki yolu var: <b>erişim denetimi</b> (kimliğe bakar) ve <b>şifreleme</b> (veri çalınsa da okunmaz).</dd>
<dt>Veri temizleme (sanitization)</dt><dd>Veriyi geri getirilemeyecek biçimde yok etmek: üstüne yazmak, manyetik ortamı yok etmek, silmek ya da imha etmek.</dd>
<dt>Verinin kullanılması</dt><dd>Asgari kurallar: erişim kontrolü, kullanıcı doğrulaması, erişim kaydı (log), fiziksel güvenlik.</dd>
<dt>Verinin aktarımı</dt><dd>Yolda giderken kriptolu (şifreli) iletişim kullan.</dd>
</dl>
<p class="sinav">"Veri temizleme" iki yerde geçer. Burada bir <b>korunma işlemi</b>dir. 5.2'de ise eksik silinen verinin geri getirilmesine dayanan bir <b>saldırı</b>dır. 2022 ve 2023 finallerinde saldırı olarak soruldu. 2023'te ayrıca değer yoğunluğu, veri izolasyonu ve veri temizlemenin <b>üçünde de</b> sorun çıkabileceği soruldu.</p>
<p class="sinav">2024 finalinin 7. sorusu: "Çok kiracılı bir ortamda veri izolasyonu hangi yöntemle sağlanır?" Cevap <b>şifreleme ve erişim denetimi</b>. Kâğıdın fotoğrafında yalnızca bu şık görünüyor, diğerleri kesik. Bu yüzden soru çözme bölümünde yok.</p>` },
{ id: "5.1.7", ad: "Kullanılabilirlik", html: `
<p>Tanım: <mark>Bir kuruluşun kaynaklarına ne ölçüde erişebildiği ve onları kullanabildiği.</mark> Kısacası: "İhtiyacım olduğunda sistem açık mı?"</p>
<dl>
<dt>Geçici kesinti</dt><dd>Beklenen değer yıllık <b>%99,95 erişilebilirlik</b>, yani yılda yaklaşık <b>4,38 saat</b> arıza. İkinci bir sağlayıcı yedek olarak tutulabilir.</dd>
<dt>Uzun süreli ve kalıcı kesinti</dt><dd>Acil eylem planında yeri olmalı. Bulut uzun süre yokken de kritik işler yürümeli.</dd>
<dt>Hizmet dışı bırakma</dt><dd>Sistemi sahte isteklerle boğup gerçek isteklere cevap veremez hale getirmek.</dd>
</dl>
<p class="ornek">Bir yılda 8760 saat var. Bunun on binde beşi 4,38 saat eder. Sayı buradan geliyor.</p>` },
{ id: "5.1.8", ad: "Olay müdahale", html: `
<p>Saldırı oldu. Şimdi ne yapacağız? Olay müdahale, <mark>saldırının sonuçlarıyla başa çıkmak için planlanmış yöntemlerdir</mark>.</p>
<h4>Sağlayıcının görevleri, sırasıyla</h4>
<ol>
<li>Olayı doğrula</li><li>Saldırıyı analiz et ve engelle</li><li>Veriyi topla ve koru</li><li>Sorunu iyileştir</li><li>Hizmeti yeniden yapılandır</li>
</ol>
<ul>
<li>Her katman kayıt (log) tutmalı. Kayıt yoksa ne olduğunu anlayamazsın.</li>
<li>Sağlayıcı ile müşterinin <b>işbirliği</b> ve sağlayıcının <b>şeffaflığı</b> şart.</li>
<li>Amaç zararı sınırlamak, geri dönüşün maliyetini ve süresini en aza indirmek.</li>
</ul>` },
{ id: "5.1.9", ad: "Yasal uyumluluk", html: `
<p>Verinin nerede, nasıl ve hangi şifreyle saklandığı yasalara uymalı. Sorman gerekenler:</p>
<ul>
<li>Veri ülke içinde mi kalmalı? Örneğin bankaların müşteri bilgilerini yurt dışında saklaması yasak.</li>
<li>Kullandığın şifreleme algoritması o ülkede yasal mı?</li>
<li>Verinin fiziksel olarak durduğu ülke, verine el koyabilir mi?</li>
<li>Sağlayıcıyla davalık olursan mahkeme nerede?</li>
</ul>
<p class="ornek">Arabanla başka ülkeye girince o ülkenin trafik kurallarına uyarsın. Verin de durduğu ülkenin yasalarına tabidir.</p>` },
{ id: "5.1.10", ad: "Güvenlik katmanları", html: `
<p>Güvenlik soğan gibidir, kat kat. Hangi önlemin hangi katta olduğunu bilmen yeterli.</p>
<div data-sema="katmanlar"></div>
<dl>
<dt>Fiziksel güvenlik</dt><dd>Binayı korur: 7/24 güvenli erişim, hareket sensörü, <b>biyometrik giriş</b>, video kamera.</dd>
<dt>Ağ güvenliği</dt><dd>Trafiği korur: DDoS esnekliği, güvenlik duvarı ve paket filtreleri, ağ izolasyonu, otomatik yapılandırma, <b>ağı sürekli gözleme ve izleme</b>, olay tespiti.</dd>
<dt>Platform bütünlüğü</dt><dd>Sistemi sağlam tutar: <b>yama yönetimi</b>, azaltılmış ayak izi, VM'lerin birbirinden ve ana kullanıcıdan izolasyonu, zararlı yazılımdan koruma.</dd>
<dt>Veri koruması</dt><dd>Veriyi korur: farklı veri merkezlerinde yedek, şifreleme, gerektiğinde imha.</dd>
<dt>Uygulama güvenliği</dt><dd>SQL enjeksiyonu, çapraz kod çalıştırma (XSS) ve çapraz istek sahteciliğine karşı korur. Örnek önlem: anti-malware taraması.</dd>
<dt>Güvenli veri iletimi</dt><dd>Yolda korur: <b>SSL/TLS</b> ve <b>IPsec</b>.</dd>
<dt>Veri bölümlendirme</dt><dd>Her müşteriye ayrı sanal konteyner.</dd>
<dt>Kullanıcı erişim kontrolü</dt><dd>Veriyi kim yönetecek, kim ne kadarını görecek?</dd>
</dl>
<p class="sinav"><b>Geçici kesintiler</b> bir güvenlik katmanı değildir, kullanılabilirlik konusudur. 2022 ve 2023'te "katman olmayan" seçenek olarak soruldu. Ağ güvenliği listesindeki maddeler de ayrıca soruldu.</p>` },
{ id: "5.2.1a", ad: "Saldırılar: hizmeti çökertenler ve bedava kullananlar", html: `
<dl>
<dt>Hizmet hırsızlığı</dt><dd>İşlemci zamanı gibi sayaçları sıfırlayıp <b>az ödeyip çok kullanmak</b>. Taksimetreyle oynamak gibi.</dd>
<dt>Hizmet aksatma (DoS / DDoS)</dt><dd>Sunucuya kapasitesinin çok üstünde istek yollayıp onu cevap veremez hale getirmek. İstekleri çoğunlukla virüs bulaşmış <b>zombi bilgisayarlar</b> gönderir.</dd>
<dt>HTTP-DoS</dt><dd>İlkel tür. Özel paket yok, sadece çok sayıda istek.</dd>
<dt>XML-DoS</dt><dd>İç içe çoğalan ya da bozuk XML gönderilir. Sunucunun özellikle <b>CPU'su</b> tükenir.</dd>
<dt>Botnet</dt><dd>Uzaktan yönetilen zombi bilgisayarlar ordusu. Kaynaklara yetkisiz erişir, <mark>bulut sisteminin anormal çalışmasını sağlar</mark>, hassas bilgileri çalar.</dd>
</dl>
<p class="ornek">Bir pizzacıyı aynı anda bin kişi arayıp sahte sipariş verirse gerçek müşteri hattı düşüremez. DoS budur.</p>
<div data-sema="dos"></div>
<p>Ders notunda adı geçen DoS araçları: <mark>Agobot, Mstream, Trinoo</mark>.</p>
<p>HTTP ve XML tabanlı DDoS bulutta daha yıkıcıdır, çünkü bulut bu ikisine çok bağımlıdır ama onları koruyan güçlü bir mekanizma yoktur.</p>` },
{ id: "5.2.1b", ad: "Saldırılar: veriyi hedef alanlar", html: `
<dl>
<dt>Veri temizleme</dt><dd>Sen dosyayı sildin sanırsın ama sistem onu <mark>tamamen yok etmemiştir</mark>. Saldırgan silinen veriyi geri kazanır.</dd>
<dt>Müşteri veri manipülasyonu</dt><dd>Uygulamadan sunucuya giden veriyi yolda değiştirmek. Yolları: SQL enjeksiyonu, komut enjeksiyonu, siteler arası betik çalıştırma.</dd>
<dt>Veri sızıntısı</dt><dd>Verinin, sahibinin izin vermediği kişilerin eline geçmesi. Kişisel cihazlar ve güvensiz ağlar riski artırır.</dd>
<dt>Kötücül yazılım enjekte etme</dt><dd>Saldırgan sahte bir hizmet ya da VM ekler ve bulutu bunun gerçek olduğuna inandırır. Kullanıcılar sahteye yönlenir.</dd>
</dl>
<p class="ornek">Çöpe attığın banka ekstresini yırtmadıysan, çöpü karıştıran biri onu okuyabilir. Veri temizleme saldırısı budur.</p>
<p class="sinav">2022'de seçeneklerde bir saldırı, iki tespit yöntemi ve bir şifreleme türü vardı. Saldırıları savunmalardan ayırabilmen isteniyor.</p>` },
{ id: "5.2.1c", ad: "Saldırılar: sanal makineye yapılanlar", html: `
<p>İsimleri benziyor, o yüzden apartman üzerinden gidelim. Daire = VM, yönetici = hypervisor (VMM).</p>
<div data-sema="vm"></div>
<dl>
<dt>VM kaçışı</dt><dd>Kötü niyetli kullanıcı ya da VM, <mark>hipervizörün (VMM) kontrolünden kurtulur</mark>. Kiracı yöneticinin odasını ele geçirdi.</dd>
<dt>VM atlama</dt><dd>Bir VM, <b>başka bir VM'in açığını</b> kullanıp ona girer. Kiracı yan daireye girdi.</dd>
<dt>Çapraz-VM yan kanal</dt><dd>Aynı donanımdaki komşu VM'i <b>dolaylı izlerle</b> gözetleyip bilgi sızdırmak. Duvardan dinlemek.</dd>
<dt>Kötücül VM oluşturma</dt><dd>İçinde truva atı olan bir VM imajını herkese sunmak.</dd>
<dt>Güvensiz VM göçü</dt><dd>VM bir donanımdan diğerine <b>taşınırken</b> içeriği ağda açığa çıkar. Taşınma sırasında eşyanın çalınması.</dd>
<dt>VM geri alma</dt><dd>Eski <b>anlık görüntüye</b> (snapshot) dönüp geçmişi silmek. Saldırgan izini böyle kaybettirir.</dd>
<dt>Sanal ağların kandırılması</dt><dd>Sanal ağı dinlemek ve <b>ARP kandırması</b> yapmak.</dd>
<dt>Hedeflenmiş paylaşılan hafıza</dt><dd>Ortak bellekten bulutun iç yapısı hakkında bilgi almak.</dd>
</dl>
<p class="sinav">Anahtar kelimeyi yakala. "Kontrolünden kurtulma" kaçış, "diğer VM'e erişim" atlama, "farklı donanımlar arasında" göç, "anlık görüntü" geri alma.</p>` },
{ id: "5.2.1d", ad: "Saldırılar: kandıran ve gizlenenler", html: `
<dl>
<dt>Kimlik avı (phishing)</dt><dd>Seni kandırıp bilgilerini kendi elinle verdirmek. Bankaları ve ödeme sistemlerini de vurur.</dd>
<dt>Sesli steganografi</dt><dd>Zararlı kodu normal görünen bir <b>ses dosyasının içine saklamak</b>. Güvenlik önlemleri şarkı sanıp geçirir.</dd>
</dl>
<p class="ornek">Şifrelemede mektup okunmaz ama mektup olduğu bellidir. Steganografide ortada mektup olduğu bile belli değildir.</p>` },
{ id: "5.2.2a", ad: "Savunma: hesabı ve kimliği korumak", html: `
<dl>
<dt>Çok faktörlü kimlik doğrulama</dt><dd>Parolanın yanında ikinci bir kanıt: telefona gelen tek seferlik kod, parmak izi, yüz tanıma.</dd>
<dt>Kimlik ve erişim yönetimi rehberliği</dt><dd><b>Bulut Güvenlik Birliği</b> yayımladı. Merkezi dizin, rol tabanlı erişim, görev ayrımı gibi önlemler içerir. Parola <b>90 günde</b> bir yenilenmeli.</dd>
<dt>Dinamik kimlik bilgileri</dt><dd>Kullanıcı yer değiştirdikçe değişen kimlik bilgisi. Mobil bulut için.</dd>
<dt>Tek kullanımlık şifre ve belirteç</dt><dd>Telefona gelen PIN olmadan hesap açılmaz.</dd>
<dt>Federe kimlik yönetimi</dt><dd>Kimlik avına karşı, iş birliği yapılan açık sistemlerde etkili çözüm.</dd>
</dl>
<p class="sinav">2024 finalinde kimlik avına karşı en etkili önlem soruldu. Şıklarda federe kimlik yoktu, cevap <b>iki faktörlü kimlik doğrulama</b>.</p>` },
{ id: "5.2.2b", ad: "Savunma: DoS saldırısını fark etmek ve durdurmak", html: `
<h4>Fark etmek için 3 yöntem</h4>
<dl>
<dt>Eylem belirleme (Activity Profiling)</dt><dd>Sınavda "etkinlik profili oluşturma" diye geçti. Ağ paketlerinin <b>başlık</b> bilgisine bakar, normalden fazla hareket var mı diye izler.</dd>
<dt>Değişim noktası belirleme (Changepoint Detection)</dt><dd>Trafik istatistiğinin aniden değiştiği anı bulur. <b>Cusum</b> algoritmasını kullanır.</dd>
<dt>Dalga tabanlı sinyal analizi (Wavelet)</dt><dd>Trafiği sinyal gibi inceler, tuhaf frekansları arar.</dd>
</dl>
<h4>Durdurmak için</h4>
<dl>
<dt>Yardımcı kurbanları korumak</dt><dd>Bilgisayarlar zombiye dönüşmesin: antivirüs, güncelleme, gereksiz servisleri kapatma.</dd>
<dt>İşleyicileri etkisizleştirmek</dt><dd>Zombileri yöneten az sayıdaki bilgisayarı bulup kapatmak.</dd>
<dt>Saptırmak (deflect)</dt><dd><b>Honeypot</b>, yani bal küpü: bilerek zayıf bırakılmış sahte sistem. Saldırgan ona gider, sen de yöntemini öğrenirsin.</dd>
<dt>Azaltmak (mitigate)</dt><dd><b>Load balancing</b> yükü dağıtır, <b>throttling</b> gelen trafiği kısar.</dd>
<dt>Saldırı sonrası adli bilişim</dt><dd>Loglara bakıp kaynağı bulmak.</dd>
</dl>
<p class="sinav">Değişim noktası belirleme ve dalga tabanlı sinyal analizi, 2022'de saldırı sorusunun yanlış seçenekleriydi. Bunlar saldırı değil, <b>tespit yöntemidir</b>. 2022 ve 2023'te "belirleme yöntemi olmayan" da soruldu: <b>işleyicileri etkisizleştirmek</b>, çünkü o durdurma yöntemidir.</p>` },
{ id: "5.2.2c", ad: "Savunma: şifreleme ve veri sızıntısı", html: `
<p>Veri sızıntısına karşı temel fikir: Saldırgan eline bir parça geçirse bile ondan bir şey anlamasın.</p>
<dl>
<dt>Bölümleme ve dağıtma</dt><dd>Veriyi tek başına anlamsız parçalara böl, farklı yerlere dağıt.</dd>
<dt>Sayısal imza</dt><dd>RSA, Diffie-Hellman ve AES gibi güçlü algoritmalarla veriyi yolda korur.</dd>
<dt>Homomorfik şifreleme</dt><dd><mark>Şifreyi hiç çözmeden</mark> şifreli veri üzerinde işlem yapmak. Sonuç, düz veriyle yapılmış gibi doğru çıkar.</dd>
<dt>Vekil yeniden şifreleme</dt><dd>Senin için şifrelenmiş veriyi, <b>başka birinin</b> kendi anahtarıyla açabileceği biçime çevirmek.</dd>
<dt>Özellik tabanlı şifreleme</dt><dd>Veriyi yalnızca <b>nitelikleri uyan</b> kişi açar. Örneğin "doktor" ve "kardiyoloji" niteliği olanlar.</dd>
</dl>
<p class="ornek">Homomorfik şifreleme: Kuyumcuya kilitli cam kutuda altın verirsin. Eldivenli deliklerden altını işler ama kutuyu açıp alamaz.</p>
<div data-sema="homomorfik"></div>` },
{ id: "5.2.2d", ad: "Savunma: sanal makine, ağ, botnet", html: `
<dl>
<dt>Kötücül kod enjeksiyonuna karşı</dt><dd>İmajın <b>hash değerini</b> sakla. Yeni örneğin hash'i uymuyorsa biri kurcalamıştır. FAT tablosuyla önceki örnekler de kontrol edilir.</dd>
<dt>Yan kanal saldırısına karşı</dt><dd><b>OpenStack</b> ile hedefi gizlemek, donanım ya da hipervizör tabanlı izolasyon.</dd>
<dt>Sanal ağ kandırmaya karşı</dt><dd>Üç katmanlı çerçeve: yönlendirme katmanı, güvenlik duvarı, paylaşımlı ağlar. Ayrıca <b>TVD</b> (Güvenilir Sanal Alanlar): sertifika ve VPN.</dd>
<dt>Kötücül VM'e karşı: Mirage</dt><dd>VM <b>görüntü (imaj) yönetim sistemi</b>. Filtreler, kaynak tarama, depo bakımı.</dd>
<dt>Kötücül VM'e karşı: Clustering</dt><dd>Benzer davranan VM'leri kümeler, anormal davrananları topluca yakalar.</dd>
<dt>Botnet'e karşı</dt><dd><b>Snort</b> trafiği inceler ve botneti tespit eder, <b>OpenFlow</b> kuralı kötü trafiği düşürür. Honeypot da kullanılır.</dd>
<dt>Steganografiye karşı</dt><dd>Steganografi ile <b>filigranı</b> birlikte kullanmak. Görüntü RSA ile şifrelenir.</dd>
</dl>
<p class="sinav">Agobot, Mstream ve Trinoo saldırganın aracı. Snort, Mirage, OpenFlow ve OpenStack savunmanın aracı.</p>` },
{ id: "klasik", ad: "2022 ve 2023 finalinde çıkan klasik soru ve örnek cevap", html: `
<p>2022 ve 2023 finallerinin 26. sorusu <b>aynıydı</b>. 2022'de 35, 2023'te 30 puandı: "Bulut sistemlerine yönelik saldırı ve savunma yöntemlerinin tamamı hakkında bilgi veriniz." İki yılda da ödev yapanlar bu soruyu cevaplamak yerine ödevinin adını yazdı. 2024 finalinde klasik soru yoktu: 80 puanlık 20 test sorusu ve 20 puanlık proje ödevi vardı.</p>
<p class="sinav">Soru iki şey istiyor: saldırılar <b>ve</b> savunmalar. İkisini ayrı başlıklarda yaz. 2022 kâğıdının fotoğrafındaki cevapta özellik tabanlı şifreleme ve dalga tabanlı sinyal analizi saldırıların arasına yazılmış, oysa ikisi de savunma tarafındadır.</p>
<h4>Örnek cevap: saldırılar</h4>
<p>Bulut; kaynakları paylaştırdığı, çok kiracılı olduğu ve internetten erişildiği için saldırıya açıktır. Saldırılar dört grupta toplanabilir.</p>
<ol>
<li><b>Hizmeti hedef alanlar.</b> DoS ve DDoS, çok sayıda bilgisayardan istek göndererek sunucuyu cevap veremez hale getirir. HTTP-DoS ve XML-DoS türleri vardır. İstekleri çoğunlukla botnet denen zombi bilgisayarlar gönderir. Hizmet hırsızlığında saldırgan az ödeyip çok kullanır.</li>
<li><b>Veriyi hedef alanlar.</b> Veri temizlemede tam silinmemiş veri geri kazanılır. Veri manipülasyonunda sunucuya giden veri değiştirilir. Veri sızıntısında veri izinsiz kişilerin eline geçer. Kötücül yazılım enjeksiyonunda buluta sahte bir hizmet ya da sanal makine eklenir.</li>
<li><b>Sanal makineyi hedef alanlar.</b> VM kaçışında hipervizörün kontrolünden çıkılır, VM atlamada başka bir VM'e girilir, yan kanalda komşu VM'den bilgi sızdırılır. Güvensiz VM göçü, VM geri alma, kötücül VM oluşturma, sanal ağların kandırılması ve hedeflenmiş paylaşılan hafıza da bu gruptadır.</li>
<li><b>Aldatmaya dayananlar.</b> Kimlik avı kullanıcının bilgilerini kandırarak alır. Sesli steganografi zararlı kodu ses dosyasına gizler.</li>
</ol>
<h4>Örnek cevap: savunmalar</h4>
<div class="tablo"><table><thead><tr><th>Neye karşı?</th><th>Nasıl korunulur?</th></tr></thead><tbody>
<tr><td>Hesap ve hizmet hırsızlığı</td><td>Çok faktörlü kimlik doğrulama, kimlik ve erişim yönetimi, dinamik kimlik bilgileri, tek kullanımlık şifre</td></tr>
<tr><td>DoS ve DDoS</td><td><b>Belirleme:</b> eylem belirleme, değişim noktası, dalga tabanlı sinyal analizi. <b>Durdurma:</b> işleyicileri etkisizleştirme, honeypot ile saptırma, yük dengeleme ve daraltma</td></tr>
<tr><td>Veri manipülasyonu</td><td>Web uygulama tarayıcıları, şifrelemeye dayalı erişim kontrolü</td></tr>
<tr><td>Veri sızıntısı</td><td>Veriyi bölüp dağıtma, sayısal imza, homomorfik şifreleme, vekil yeniden şifreleme, özellik tabanlı şifreleme</td></tr>
<tr><td>Kötücül kod enjeksiyonu</td><td>İmajın hash değerini karşılaştırma, FAT tablosu</td></tr>
<tr><td>Yan kanal</td><td>OpenStack ile hedefi gizleme, donanım ve hipervizör tabanlı izolasyon</td></tr>
<tr><td>Sanal ağ kandırma</td><td>Yönlendirme, güvenlik duvarı ve paylaşımlı ağ katmanları, güvenilir sanal alanlar (TVD)</td></tr>
<tr><td>Kimlik avı</td><td>Federe kimlik yönetimi, iki faktörlü doğrulama</td></tr>
<tr><td>Kötücül VM oluşturma</td><td>Mirage, clustering</td></tr>
<tr><td>Botnet</td><td>Snort, OpenFlow, honeypot</td></tr>
<tr><td>Steganografi</td><td>Filigranla birlikte kullanma</td></tr>
</tbody></table></div>
<p class="ornek">Ezberlemek için dört hedefi aklında tut: <b>hizmet, veri, sanal makine, insan</b>. Kâğıda önce bu dördünü yaz, altlarını doldur, sonra her birinin savunmasına geç.</p>
<p>Bu cevap 5.2'deki başlıklardan hazırlandı, hocanın verdiği resmi bir cevap değildir.</p>` }
  ]
});
