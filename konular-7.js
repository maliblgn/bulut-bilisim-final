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
<li><b>Maliyet düşürme:</b> kullandığın kadar ödersin</li>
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
<p class="sinav">2022'de "en yaygın kullanılan bulut servisi" soruldu ve seçeneklerde e-posta yoktu. 8.1'deki sıralamaya göre cevap <b>veri yedekleme</b>.</p>` },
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
<dt>Nicel yöntemler (sayıya dayanır)</dt><dd><b>Zaman serisi analizleri</b> (eğilim analizi, klasik ayrıştırma) ve <b>nedensel modeller</b> (regresyon, ekonometrik modeller).</dd>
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
  no: "ek", ad: "Diğer bölümlerden çıkanlar", dosya: "3.4, 8.1 ve 8.2",
  giris: "Çıkmış soruların bir kısmı 3. ve 8. bölümden gelmiş. Burada yalnızca o sorulara yetecek kadarı var.",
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
<p>Dünyadan örnekler: Amazon, Apple iCloud, Google App Engine, Microsoft Azure, IBM Blue Cloud, Apache Hadoop.</p>` }
  ]
});
