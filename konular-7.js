window.KONULAR = window.KONULAR || [];
window.KONULAR.push({
  no: "7", ad: "Bulutun parası ve proje yönetimi", dosya: "7.1, 7.2, 7.3 ve 7.4",
  giris: "Bulut neden ucuza gelir, bütçesi nasıl yapılır, yatırıma değer mi ve projesi nasıl yönetilir?",
  parcalar: [
{ id: "7.1a", ad: "Bulutun ekonomiye etkileri", html: `
<p>Bulut <mark>kullandığın kadar öde</mark> mantığıyla çalışır. Bulut ekonomisi de bu alışverişin para tarafını inceler.</p>
<p class="ornek">Elektrik santrali kurmazsın, prize takar ve faturanı ödersin. Bulut bunu bilgisayar gücü için yapar.</p>
<h4>Ekonomik etkiler</h4>
<ul>
<li>Büyük miktarda maliyet tasarrufu</li>
<li>Kamu sektöründe verimlilik</li>
<li>Hastane ve sağlıkta hizmet verimliliği</li>
<li>Eğitimde uzaktan öğrenme</li>
<li><b>Enerji tasarrufları</b></li>
<li><b>Karbon salınımlarında azalma</b></li>
<li>Firmalar arasında ağ kurulması</li>
<li><b>Üretkenliği artırma</b></li>
<li>Farklı sektörlere girmede artış</li>
<li>Toplam talep üzerinde olumlu etki</li>
</ul>
<p class="sinav">İki yılda da soruldu, ikisinde de cevap "bireysel kullanım"dı. Çünkü o bir etki değil, bir <b>kullanım biçimi</b>. Enerji ve karbon kulağa çevreci gelir ama listede var.</p>` },
{ id: "7.1b", ad: "Bulutu öne çıkaran 5 özellik", html: `
<ol>
<li>Sanal altyapılar üzerinde çalışması</li>
<li>Esnek ve ölçeklenebilir olması</li>
<li>İsteğe ve kullanıma göre hizmet vermesi</li>
<li>Kalite güvencesi sağlaması</li>
<li>Paylaşılabilir ve yönetilebilir olması</li>
</ol>
<p class="ornek">Ölçeklenebilir olmak lastik gibi olmaktır: iş çoğalınca uzar, azalınca toplanır.</p>
<p>Bulutun temelinde <b>sanallaştırma</b> yatar.</p>` },
{ id: "7.1c", ad: "Faydalar ve riskler", html: `
<h4>Ekonomik faydanın geldiği 3 alan</h4>
<dl>
<dt>Kaynak tarafı</dt><dd>Büyük veri merkezinde sunucu başına maliyet düşer. Toptan almak gibi.</dd>
<dt>Talep tarafı</dt><dd>Herkesin ihtiyacı birleşince sunucular boş durmaz.</dd>
<dt>Çoklu paylaşım</dt><dd>Müşteri arttıkça kişi başı yönetim maliyeti azalır.</dd>
</dl>
<h4>Ekonomik faydalar</h4>
<ul>
<li><b>Maliyet düşürme:</b> kullandığın kadar ödersin, baştan sunucu almadığın için <mark>başlangıç maliyeti düşüktür</mark></li>
<li><b>Esneklik ve ölçeklenebilirlik:</b> iş azalırsa az ödersin</li>
<li><b>En son teknolojiye eşit erişim:</b> küçük firma da büyüğün teknolojisini kullanır</li>
<li><b>Yeni sürüme erişim:</b> güncelleme için ayrıca ödeme yok</li>
<li><b>Personel gereksinimi:</b> uzman bulundurma zorunluluğu kalkar</li>
</ul>
<h4>Ekonomik riskler (3)</h4>
<ul>
<li><mark>İnternete bağımlılık</mark></li>
<li><mark>Öngörülemeyen gizli maliyetler</mark> (hizmetin fiyatı zamanla değişir)</li>
<li><mark>Hizmet sağlayıcıya bağımlılık</mark> (her ay bütçe ayırmak gerekir)</li>
</ul>` },
{ id: "7.1d", ad: "Türkiye'de bulut, rakamlarla", html: `
<h4>En fazla alınan hizmetler (7.1)</h4>
<div class="cubuk"><div><span>E-posta</span><i style="--o:68"></i><b>%68</b></div><div><span>Sunucu barındırma ve sanallaştırma</span><i style="--o:41"></i><b>%41</b></div><div><span>Veri yedekleme</span><i style="--o:39"></i><b>%39</b></div></div>
<h4>En yaygın servisler (8.1'deki başka bir araştırma)</h4>
<div class="cubuk"><div><span>E-posta</span><i style="--o:70"></i><b>%70</b></div><div><span>Veri yedekleme</span><i style="--o:44"></i><b>%44</b></div><div><span>Sunucu barındırma ve sanallaştırma</span><i style="--o:18"></i><b>%18</b></div></div>
<p>İki araştırmada da birinci <b>e-posta</b>. İkinci sıra değişiyor, bu yüzden sorunun kelimelerine dikkat et.</p>
<ul>
<li>İşletmelerin <b>%36</b>'sı bulut kullanıyor.</li>
<li>BT bütçelerinde bulutun payı <b>%23</b>.</li>
<li>İşletmelerin <b>%57</b>'si bulutun maliyeti düşüreceğini düşünüyor.</li>
<li>Kullanma nedenleri: güvenli depolama, operasyonel basitlik, iş sürekliliği.</li>
<li>Çekinme nedenleri: <b>veri güvenliği, öngörülemeyen gizli maliyetler, performans sorunları</b>. Taşıma maliyetleri de endişe kaynağı.</li>
<li>2018 BSA karnesinde Türkiye 24 ülke arasında <b>16.</b> İlk sıra Almanya'nın.</li>
<li>Türkiye BT'de en çok <b>donanıma</b> harcıyor.</li>
</ul>
<p class="sinav">2022'de "en yaygın kullanılan bulut servisi" soruldu ve seçeneklerde e-posta yoktu. 8.1'deki sıralamaya göre cevap <b>veri yedekleme</b>. 2024'te çekinme nedenleri soruldu, listedeki <b>üçü de</b> doğruydu.</p>` },
{ id: "7.2a", ad: "Maliyet, bütçe, gelir tablosu", html: `
<p>Dört tanım birbirine karışır. Anahtar kelimelerini tut:</p>
<dl>
<dt>Maliyet</dt><dd>Mal ya da hizmet elde etmek için katlanılan her şeyin para karşılığı. Diğer adıyla <mark>katlanılan fedakârlık</mark>.</dd>
<dt>Maliyet muhasebesi</dt><dd>Ürünün ya da hizmetin maliyetini saptayan ve izleyen kayıt sistemi. Diğer adları analitik, işletme, endüstri, imalat ya da sınai muhasebe.</dd>
<dt>Maliyet modellemesi</dt><dd>Gerçek maliyeti öngören gelişmiş <mark>istatistiksel model</mark>.</dd>
<dt>Bütçe</dt><dd>İşletmenin <mark>gelecek dönemine yol gösteren eylem planı</mark>. İş planıyla karıştırma: iş planı, onaylanmış bütçe yönetilirken devreye girer.</dd>
<dt>Gelir tablosu</dt><dd>Belli bir dönemin gelirlerini, giderlerini ve sonunda <mark>net kâr ya da zararı</mark> gösterir. Geçmişe bakar.</dd>
</dl>
<p class="ornek">Tatil düşün. "Otele 5000 lira harcayacağım" bütçedir. Döndüğünde yaptığın hesap gelir tablosudur.</p>
<p>Maliyet muhasebesinin dört amacı: ürün maliyetini saptamak, maliyet kontrolüne, planlamaya ve özel yönetim kararlarına yardımcı olmak.</p>` },
{ id: "7.2b", ad: "Bulut bütçesi ve kamu", html: `
<h4>Kamu bilişim sistemlerinde maliyet kalemleri</h4>
<ul>
<li>Donanım satın alma</li><li>Yazılım satın alma ve lisans</li><li>Nitelikli personel</li><li>Elektrik (soğutma, güç)</li><li>Bakım ve onarım</li>
</ul>
<p>Bulut bu kalemlerde tasarruf sağlar. Artan para yeni uygulamalara gider.</p>
<h4>Bilmen gereken rakam ve isimler</h4>
<ul>
<li>KOBİ'lerin en fazla talep ettiği hizmet: <mark>veri yedekleme</mark> (%40,1).</li>
<li>Kamuda ilk örnek projeler: <mark>SOYBİS</mark> (sosyal yardım) ve <mark>UYAP</mark> (yargı).</li>
<li>2012 kamu yatırımlarında birinci <b>eğitim</b> (yaklaşık %46), ikinci diğer kamu hizmetleri (%39), üçüncü ulaştırma ve haberleşme (yaklaşık %6).</li>
<li>Kamu yatırımı 2002'de 577 milyon TL idi, 2012'ye kadar 4 kattan fazla arttı. Yalnız 2008'de düştü.</li>
<li>Dünyada bulut hizmet geliri 2009'da 17,4, 2013'te 44,2.</li>
</ul>
<p>Ders notunda son iki maddenin birimleri "2,5 milyon TL" ve "milyon dolar" yazılmış. Grafikteki 2.484 milyon TL yaklaşık 2,5 <b>milyar</b> TL eder. Dolar rakamları da gerçekte milyardır.</p>` },
{ id: "7.3a", ad: "Maliyet modelleme ve talep tahmini", html: `
<p>Sağlayıcı "yarın kaç müşterim olur?" diye tahmin yapmak zorunda. İki yol var:</p>
<dl>
<dt>Nitel yöntemler (görüşe dayanır)</dt><dd><b>Sezgisel yaklaşım, Delphi, çapraz etki.</b></dd>
<dt>Nicel yöntemler (sayıya dayanır)</dt><dd><b>Zaman serisi analizleri</b> (eğilim analizi, klasik ayrıştırma): <mark>geçmiş veriye bakıp gelecekteki eğilimi tahmin eder</mark>. İkincisi <b>nedensel modeller</b> (regresyon, ekonometrik modeller).</dd>
</dl>
<p class="ornek">Nitel "bilen birine sormak", nicel "eski verilere bakıp hesaplamak". Nicelin içinde "miktar" var, oradan hatırla.</p>
<p><b>Delphi yöntemi:</b> uzman görüşüne dayanan yöntem.</p>
<p><b>Değişken maliyetler:</b> yönetim, ağ altyapısı, atıl geçen zaman, yıpranma (amortisman), kullanma.</p>
<p><b>Dört maliyet modeli başlığı:</b> ekonomik, finansal, operasyon, teknoloji/altyapı.</p>` },
{ id: "7.3b", ad: "Bu yatırıma değer mi?", html: `
<p>Yatırım projeleri <b>teknik, ekonomik ve mali</b> açıdan incelenir. İlk iş toplam yatırım tutarını ve yıllara dağılımını hesaplamaktır.</p>
<dl>
<dt>Öz kaynak</dt><dd>Kendi paran.</dd>
<dt>Yabancı kaynak</dt><dd>Kredi gibi borç para.</dd>
<dt>Fon açığı</dt><dd>Yatırımın <mark>karşılanamayan kısmı</mark>.</dd>
<dt>Fon fazlası</dt><dd>İhtiyaçtan artan kısım.</dd>
</dl>
<div data-sema="fon"></div>
<h4>Finansal değerlendirme yöntemleri</h4>
<div class="tablo"><table><thead><tr><th>Paranın zaman değerini dikkate alan</th><th>Dikkate almayan</th></tr></thead><tbody><tr><td>Net bugünkü değer<br>Kârlılık endeksi<br>İç kârlılık oranı</td><td>Basit kârlılık oranı<br>Geri ödeme süresi</td></tr></tbody></table></div>
<p class="ornek">Paranın zaman değeri: Bugünkü 100 lira, beş yıl sonraki 100 liradan değerlidir. Basit yöntemler bu farkı görmezden gelir.</p>` },
{ id: "7.4a", ad: "Proje nedir?", html: `
<p>Tanım: Amacı olan, <b>belirli zamanda</b> ve <b>bütçe içinde</b> bitmesi gereken, <mark>yegâne (biricik)</mark>, karmaşık ve birbirine bağlı etkinlikler dizisi. Geçici bir çabadır.</p>
<p class="ornek">Her gün yemek yapmak proje değildir. Bir düğün yemeği düzenlemek projedir: tek seferlik, tarihi belli, bütçesi belli.</p>
<h4>Projenin özellikleri</h4>
<ul><li>Etkinlikler dizisidir</li><li>Karmaşıktır</li><li>Etkinlikler birbiriyle ilişkilidir</li><li>Tek bir amacı vardır</li><li>Süresi bellidir</li><li>Bütçesi vardır</li><li>Belirlenen koşullara uyar</li></ul>` },
{ id: "7.4b", ad: "5 süreç ve 10 bilgi alanı", html: `
<h4>Süreç grupları, sırasıyla</h4>
<ol><li>Başlatma (kapsam belirleme)</li><li>Planlama</li><li>Yürütme (uygulama)</li><li>İzleme ve denetleme (kontrol)</li><li>Kapatma</li></ol>
<div data-sema="surec"></div>
<p>Bu beşi birlikte <b>proje yönetimi yaşam döngüsüdür</b>.</p>
<h4>Bilgi alanları</h4>
<ul class="iki"><li>Bütünleştirme</li><li>Kapsam</li><li>Zaman</li><li>Maliyet</li><li>Kalite</li><li>İnsan kaynakları</li><li>İletişim</li><li>Risk</li><li>Tedarik</li><li>Paydaşlar</li></ul>
<p class="ornek">Süreçler "ne zaman?", bilgi alanları "neyi?" sorusunu cevaplar. Tatili planlarken (süreç) hem zamanı hem parayı hem de kimlerin geleceğini (bilgi alanları) düşünürsün.</p>` }
  ]
});
window.KONULAR.push({
  no: "ek", ad: "Diğer bölümlerden çıkanlar", dosya: "1, 2, 3, 4 ve 8. bölümden parçalar",
  giris: "Çıkmış soruların bir kısmı 1, 2, 3, 4 ve 8. bölümden gelmiş. Vize konuları da burada. Burada yalnızca o sorulara yetecek kadarı var.",
  parcalar: [
{ id: "ek.kamu", ad: "Kamuda bulut: faydalar ve sorunlar", html: `
<h4>Faydalar</h4>
<p>Kaynak havuzu, maliyet tasarrufu, ölçeklenebilirlik ve esneklik, çeviklik, talep üzerine self-servis, basitlik, kesintisiz güncelleştirme, ölçülebilir hizmet, küresel erişim, yeşil teknoloji.</p>
<h4>Sorunlar</h4>
<p>Güvenlik ve gizlilik, ekonomik sorunlar, <mark>veri koruma ve uyum</mark>, <mark>birlikte çalışabilirlik ve veri taşınabilirliği</mark>, hizmet seviye anlaşmaları (SLA), kimlik ve erişim yönetimi, denetim, buluta aktarım.</p>
<p class="ornek">Taşınabilirlik neden sorun? Bir sağlayıcıdan diğerine geçmek, telefon değiştirip bütün mesajları taşıyamamak gibidir. Kendi yöntemlerini kullandıkları için eski sağlayıcıya mahkûm kalırsın.</p>
<p class="sinav">"Birlikte çalışabilirlik ve veri taşınabilirliği" kulağa fayda gibi gelir ama ders notunda <b>zorluk</b> olarak geçer. Tuzak burada.</p>` },
{ id: "ek.hukuk", ad: "Bulut sözleşmeleri ve hukuk", html: `
<p>8.2'deki sözleşme başlıkları:</p>
<ul>
<li>Uygulanacak hukuk ve yetkili mahkemenin tespiti</li>
<li>Sözleşmelerin mesafeli sözleşme niteliği</li>
<li>Sözleşme şartlarının değiştirilmesi</li>
<li>Garanti yükümlülüğü</li>
</ul>
<dl>
<dt>Haksız şart</dt><dd>Tüketicinin aleyhine olan, dürüstlük kuralına aykırı sözleşme maddesi. <mark>Sağlayıcının özen eksikliğinden doğan sorumluluğunu sınırlandıran hükümler haksız şarttır</mark> ve geçersizdir.</dd>
<dt>Mesafeli sözleşme</dt><dd>Satıcı ile tüketicinin yüz yüze gelmeden, internetten kurduğu sözleşme.</dd>
<dt>Garanti yükümlülüğü</dt><dd>Hizmetin kullanım amacına uygun olma sorumluluğu.</dd>
<dt>Mahkeme celbi ve e-keşif</dt><dd>Sözleşmenin değil, <b>yargı denetiminin</b> konusu. Mahkeme verini ister.</dd>
</dl>
<p class="ornek">Otoparktaki "Çalınan eşyadan sorumlu değiliz" tabelası gibi. Yazmış olması onu geçerli yapmaz.</p>` },
{ id: "ek.buyukveri", ad: "Türkiye'de bulut ve büyük veri örnekleri", html: `
<p>3.4'teki liste dört maddeden oluşuyor:</p>
<ol><li><mark>Turkcell ve Anadolu Jet</mark></li><li>Avea IntelliMap</li><li><mark>Software AG Türkiye</mark></li><li>Anadolu Bilişim Teknoloji Çözümleri ve Hizmetleri</li></ol>
<p class="ornek">Anadolu Jet hangi şehirler arasında uçacağına karar verirken Turkcell'in büyük verisinden yararlandı: insanlar en çok nereden nereye gidiyor?</p>
<p>Dünyadan örnekler: Amazon, Apple iCloud, Google App Engine, Microsoft Azure, IBM Blue Cloud, Apache Hadoop.</p>` },
{ id: "ek.temel", ad: "Bulutun beş temel unsuru", html: `
<p>1.1'deki NIST tanımına göre bir hizmete bulut diyebilmek için beş unsur gerekir:</p>
<dl>
<dt>İsteğe bağlı, kendi kendine hizmet</dt><dd>İhtiyacın olanı kimseyi aramadan kendin alırsın.</dd>
<dt>Geniş ağ erişimi</dt><dd>Telefondan, tabletten, bilgisayardan, her yerden ulaşırsın.</dd>
<dt>Ortak kaynak havuzu</dt><dd>Sunucular ve depolama, müşteriler arasında paylaşılır.</dd>
<dt>Çabukluk ve esneklik</dt><dd>Kapasite ihtiyaca göre hızla artar ya da azalır.</dd>
<dt>Ölçülebilir hizmet</dt><dd>Kullanımın ölçülür, kullandığın kadar ödersin.</dd>
</dl>
<p class="ornek">Evdeki elektrik gibi. Düğmeye basınca gelir, her prizden alırsın, santrali komşularla paylaşırsın, sayaç ne yazarsa onu ödersin. Santral satın almazsın.</p>
<p class="sinav">2022'de yanlış seçenek <b>araç satın alımıydı</b>. Bulutun fikri satın almak değil, kullandıkça ödemektir.</p>` },
{ id: "ek.avantaj", ad: "Bulutun avantajları ve dezavantajları", html: `
<h4>Avantajlar</h4>
<p>Düşük donanım maliyeti, <mark>zaman avantajı</mark>, düşük yazılım maliyeti, <mark>sınırsız esneklik</mark>, uyumluluk, güvenlik ve güncelleme, yönetilebilirlik, erişim kolaylığı, stratejik yön, <mark>tasarruf</mark>.</p>
<h4>Dezavantajlar</h4>
<p>Güvenlik, sistem güncellemeleri, firma güvenilirliği ve eğitimli personel, planlı ve plansız kesintiler, sabit internet hızı gerekmesi, satıcı kilidi (vendor lock-in), uygulamanın yavaş çalışması, <mark>sınırlı kontrol</mark>, yazılım lisanslama.</p>
<p class="ornek">Kiralık evde çatı akınca ev sahibi uğraşır, bu avantajdır. Ama duvarı istediğin gibi yıkamazsın, bu da sınırlı kontroldür.</p>
<p class="sinav">"Sınırsız esneklik" ile "sınırlı kontrol" yan yana verilip şaşırtıyor. Esneklik avantaj, sınırlı kontrol dezavantajdır. Vizede <b>uyumluluk</b> ve <b>yönetilebilirlik</b> de "dezavantaj olmayan" diye soruldu.</p>
<p>Yazılım lisanslama neden sorun? Eski lisanslar bilgisayar sayısına göre verilir. Bulutta sunucu sayısı esnekçe değiştiği için bu yöntem tutmaz.</p>` },
{ id: "ek.sanal", ad: "Sanal makine yazılımları: açık kaynak mı, ticari mi?", html: `
<p>3.1 bu yazılımları iki gruba ayırır:</p>
<dl>
<dt>Açık kaynak kodlu</dt><dd>VirtualBox, Xen, Bochs, CoLinux, FAUmachine, Hercules emulator, KVM, <b>LilyVM</b>, <b>QEMU</b>, <b>SheepShaver</b>.</dd>
<dt>Ticari</dt><dd><mark>VMware</mark>, Microsoft Virtual PC, VM/CMS, Parallels Workstation, Parallels Desktop for Mac, vThere, SVISTA, Trango, Virtual Iron Software.</dd>
</dl>
<p class="sinav">Hepsini ezberlemek zor. Ticari tarafta <b>VMware, Microsoft ve Parallels</b> adlarını bil, çıkmış soruların çoğuna yeter. Ama <b>Trango</b> ve <b>SVISTA</b> da ticari olarak soruldu, <b>Xen</b> ise açık kaynak olarak.</p>` },
{ id: "ek.ozellik", ad: "Bulutun temel özellikleri", html: `
<p>1.1.3'teki liste dokuz maddedir: <mark>kişiselleştirme</mark>, <mark>paylaşım ve iş birliği</mark>, ayarlanabilir kapasite, <mark>erişim kolaylığı</mark>, <mark>düşük maliyet</mark>, esneklik ve verimlilik, <mark>esnek ödeme</mark>, güvenlik, çevre dostu olması.</p>
<dl>
<dt>Esneklik</dt><dd>Kapasiteyi talebe göre hızla artırıp azaltırsın.</dd>
<dt>Esnek ödeme</dt><dd>Baştan sunucuya yatırım yapmazsın, <b>yalnızca kullandığın kadar</b> ödersin.</dd>
</dl>
<p class="ornek">Muhasebe programı ayın üç haftası boş, son haftası dolu olsun. Kendi sunucunu alsan en yoğun haftaya göre alırsın ve üç hafta boş durur. Bulutta son hafta büyütür, sonra küçültürsün. Bu esnekliktir.</p>
<p class="sinav">"<b>Esnek olmayan</b> ödeme" 2023'te hem vizede hem finalde yanlış seçenek olarak soruldu. Araya giren "olmayan" kelimesini kaçırma. Muhasebe programı sorusu 2023 ve 2024 finallerinde aynen çıktı, cevap <b>esneklik</b>.</p>` },
{ id: "ek.bilesen", ad: "Bulutun üç bileşeni: kim kimdir?", html: `
<dl>
<dt>Tüketici</dt><dd>Hizmeti kullanan kişi ya da kurum.</dd>
<dt>Servis sağlayıcı</dt><dd>Bulut hizmetlerini <mark>işletmelere ve bireylere sunan şirket</mark>. Hizmeti kurar ve ulaştırır.</dd>
<dt>Servis geliştirici</dt><dd>Sağlayıcının temel servislerini alıp yeni uygulama ya da servis yapan.</dd>
</dl>
<p class="ornek">AVM yönetimi sağlayıcı, orada dükkân açan geliştirici, alışverişe gelen tüketicidir.</p>
<p class="sinav">Vizede araya uydurma isimler konuyor: servis yayan, veri madencisi, sistem analisti. Yalnızca bu üçü bileşendir.</p>` },
{ id: "ek.gelisim", ad: "Buluta nasıl gelindi?", html: `
<ol><li><mark>Ana bilgisayar</mark> (1960 ve 1970'ler)</li><li><mark>Kişisel bilgisayar</mark> (1980'ler)</li><li><mark>Bilgisayar ağları</mark> (1990'lar)</li><li><mark>İnternet</mark> (1990'ların sonu)</li><li>Dağıtımlı bilişim (2000'ler)</li><li>Bulut bilişim</li></ol>
<p>Tarih şemasında bilmen gerekenler: <b>1969 ARPANET</b>, internetin temeli. <b>1997</b> "cloud computing" teriminin tanımı. <b>2006</b> Amazon'un EC2 ve S3 hizmetleri. Ders notu ilk gerçek bulut hizmeti olarak <b>Amazon S3</b>'ü verir.</p>
<p class="ornek">Önce tek büyük makine, sonra herkese bir makine, sonra makineleri kabloyla bağlamak, sonra bütün dünyayı bağlamak.</p>
<p class="sinav">Sıralama sorusu 2023 ve 2024 vizesinde çıktı, ama maddelerin numaraları değişti. Rakam dizisini değil sırayı öğren.</p>` },
{ id: "ek.hizmet", ad: "SaaS, PaaS, IaaS: hangi yetki sende?", html: `
<p>2.3'teki şemaya göre senin yönettiğin kısımlar:</p>
<div class="tablo"><table><thead><tr><th>Model</th><th>Sen yönetirsin</th></tr></thead><tbody>
<tr><td>IaaS</td><td>Uygulamalar, veri, çalışma zamanı, ara yazılım, işletim sistemi</td></tr>
<tr><td>PaaS</td><td>Uygulamalar ve veri</td></tr>
<tr><td>SaaS</td><td><mark>Hiçbiri</mark>, tamamını sağlayıcı yönetir</td></tr>
</tbody></table></div>
<p>SaaS'ın avantajı da buradan gelir: satın alma, yükleme, <b>güncelleme</b> ve bakım sağlayıcıdadır. Tarayıcıdan, her cihazdan girersin ve kullandığın kadar ödersin.</p>
<p class="sinav">2024 vizesinde "SaaS'ta hangi yetkiler vardır?" sorusunun cevabı <b>yok</b> idi. 2025 vizesinin 3. sorusu da aynıydı ama bu kez şıklarda "yok" bulunmuyordu ve hiçbir şık bu şemaya tam uymuyor. Doğru cevabından emin olamadığım için o soruyu çözme bölümüne koymadım.</p>` },
{ id: "ek.depolama", ad: "Veriler nerede durur?", html: `
<p>Bulutta veri senin cihazında değil, <mark>internete bağlı uzak sunucularda</mark> durur. İstediğin cihazdan girip ulaşırsın.</p>
<dl>
<dt>Yüksek kullanılabilirlik</dt><dd>Hizmetin hep açık kalması. Bunun için veri <mark>dağınık veri merkezlerinde</mark> tutulur. Biri çökse diğeri çalışır.</dd>
<dt>Veri çoğaltma</dt><dd>Verinin kopyasının başka merkezlerde de durması. Bir yerde elektrik kesilse hizmet dünyanın başka bir yerinden sürer.</dd>
<dt>Bulut depolama örnekleri</dt><dd>Dropbox, Google Drive, iCloud, OneDrive (eski adı SkyDrive), Yandex.Disk.</dd>
</dl>
<p class="ornek">Ödevinin bir kopyasını evde, birini okulda, birini arkadaşında tutmak gibi. Birine bir şey olsa ödevin durur.</p>
<p class="sinav">Bulut depolama listesine <b>QEMU</b> karıştırıldı. O depolama değil, sanal makine yazılımıdır.</p>` },
{ id: "ek.sanallastirma", ad: "Sanallaştırma: hipervizör, proses ve sınıflar", html: `
<p>Sanallaştırma, tek fiziksel bilgisayarı birden çok bilgisayar gibi kullanmaktır. Donanımı sanal makinelere paylaştıran ve onları yöneten yazılım <mark>hipervizördür</mark>.</p>
<dl>
<dt>Sistem sanal makinesi</dt><dd>Kendi işletim sistemi olan tam bir sanal bilgisayar. Örnek: VMware.</dd>
<dt>Proses sanal makinesi</dt><dd>Yalnızca tek bir programı çalıştırır. Örnek: <mark>Java (JVM) ve .NET (CLR)</mark>. Amacı "bir kez yaz, her yerde çalıştır".</dd>
</dl>
<h4>Dört sanallaştırma sınıfı</h4>
<p><mark>Donanım, uygulama, masaüstü, oturum.</mark> Baş harfleri: DUMO.</p>
<h4>Faydası</h4>
<p>Sunucu verimli kullanılır, maliyet düşer ve <b>test ya da geliştirme için gerektiğinde hızla yeni sunucu oluşturulur</b>.</p>
<p class="sinav">2025 vizesinde sınıf olmayan soruldu, cevap <b>işletim sistemi sanallaştırma</b>. Notun başka yerinde adı geçse de dört sınıflık listede yok.</p>` },
{ id: "ek.veri", ad: "Büyük veri: 5V ve veri türleri", html: `
<p>Büyük verinin beş bileşeni: <mark>çeşitlilik, hız, hacim, gerçeklik, değer</mark>. İlk üçü 3V, tamamı 5V diye geçer. Gerçeklik, verinin ne kadar doğru ve güvenilir olduğudur.</p>
<dl>
<dt>Yapısal veri</dt><dd>Satırı sütunu belli, veritabanı tablosu gibi.</dd>
<dt>Yarı yapısal veri</dt><dd>Etiketleri var ama katı düzeni yok: <mark>XML ve JSON</mark>.</dd>
<dt>Yapısal olmayan veri</dt><dd>Serbest metin, e-posta, resim, ses, video. Büyük verinin çoğu böyledir.</dd>
</dl>
<p class="ornek">Doldurulmuş form yapısal, başlıkları olan bir mektup yarı yapısal, çektiğin video yapısal olmayan veridir.</p>
<p class="sinav">5V'ye <b>masraf</b> karıştırıldı. Büyük verinin "düşük ve sabit hızla üretildiği" de yanlış ifade olarak soruldu. XML'in türü iki yılda soruldu, 2024 finali ve 2025 vizesi: <b>yarı yapısal</b>.</p>` },
{ id: "ek.yonetim", ad: "Platform seçimi ve veri yönetiminin aşamaları", html: `
<h4>Platform seçerken (4.1.2)</h4>
<p>Sağlayıcı güvenilir mi, <b>teknolojisi ihtiyacını karşılıyor mu</b>, faturası açık mı, güvenliği ciddiye alıyor mu, <b>hizmet düzeyi sözleşmede yazıyor mu</b>? Yalnızca sunucu sayısına bakılmaz.</p>
<h4>Veri yönetiminin yedi aşaması (4.3.3)</h4>
<p><mark>Güvenlik, şifreleme, sıkıştırma, depolama, yedekleme, hareket, analiz.</mark></p>
<p class="ornek">Eşya taşımak gibi: kilitle, kutula, sıkıştır, depoya koy, yedeğini al, taşı, sonra ne varmış diye bak.</p>
<p class="sinav">2025 vizesinde listeye <b>veri güçlendirme</b> eklendi. Öyle bir aşama yok.</p>` }
  ]
});
