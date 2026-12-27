(function () {
  "use strict";
  const cizim = {
    tik: '<path d="M4 12.5l5.5 5.5L20 6.5"/>',
    carpi: '<path d="M6 6l12 12M18 6L6 18"/>',
    sol: '<path d="M14.5 5l-7 7 7 7"/>',
    sag: '<path d="M9.5 5l7 7-7 7"/>',
    ay: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
    gunes: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/>',
    telefon: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    baz: '<path d="M12 10v11M8 21h8M8.5 12.5a5 5 0 0 1 0-6M15.5 6.5a5 5 0 0 1 0 6M5.5 15a9 9 0 0 1 0-11M18.5 4a9 9 0 0 1 0 11"/><circle cx="12" cy="9.5" r="1"/>',
    bina: '<path d="M5 21V4h10v17M15 9h4v12M3 21h18M8.5 8h3M8.5 12h3M8.5 16h3"/>',
    kure: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    bulut: '<path d="M7 18.5a4.5 4.5 0 0 1-.4-9A6 6 0 0 1 18 10.6a4 4 0 0 1-.6 7.9z"/>',
    kilit: '<rect x="5" y="10.5" width="14" height="10" rx="1.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    acik: '<rect x="5" y="10.5" width="14" height="10" rx="1.5"/><path d="M8 10.5V7.5a4 4 0 0 1 7.7-1.5"/>',
    pc: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8.5 20.5h7M12 16v4.5"/>',
    sunucu: '<rect x="4" y="3.5" width="16" height="7" rx="1.5"/><rect x="4" y="13.5" width="16" height="7" rx="1.5"/><path d="M7.5 7h.01M7.5 17h.01M11 7h5.5M11 17h5.5"/>'
  };
  const ikon = window.ikon = (ad, sinif) => `<svg class="ikon ${sinif || ""}" viewBox="0 0 24 24" aria-hidden="true">${cizim[ad]}</svg>`;

  const secici = (ad, liste) => `<div class="secici" role="group" aria-label="${ad}">${liste.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${x}</button>`).join("")}</div>`;
  function seciciKur(kok, secildi) {
    const d = [...kok.querySelectorAll(".secici button")];
    const sec = i => { d.forEach((b, n) => b.setAttribute("aria-pressed", n === i)); secildi(i); };
    d.forEach((b, i) => b.addEventListener("click", () => sec(i)));
    sec(0);
  }
  const yol = adimlar => `<ol class="yol">${adimlar.map(([i, ad, not]) => `<li>${i ? ikon(i) : ""}<b>${ad}</b><span>${not}</span></li>`).join("")}</ol>`;

  const AKISLAR = [
    { kim: ["Sen", "Hizmet sağlayıcı", "Kimlik sağlayıcı"], adim: [
      [0, 1, "Girmek istiyorum"], [1, 2, "Bu kişiyi sen tanı"], [0, 2, "Ben buyum, işte kanıtım"], [2, 0, "Al, şifreli SAML cevabın"], [0, 1, "Cevabı getirdim, girdim"]] },
    { kim: ["Sen", "Yeni uygulama", "Google"], adim: [
      [0, 1, "Takvimimi kullanabilirsin"], [1, 2, "Takvim için izin istiyorum"], [0, 2, "Parolamı yalnız sana yazdım, izin verdim"], [2, 1, "Al anahtarı, parola yok"]] }
  ];
  const VM = [
    ["Kaçış", "Kötü VM, hipervizörün kontrolünden kurtulur ve bir alt kata, yöneticiye ulaşır."],
    ["Atlama", "Kötü VM, komşusunun açığını kullanıp doğrudan onun içine girer."],
    ["Yan kanal", "Komşuya hiç dokunmaz. Ortak donanımda bıraktığı izlerden bilgi sızdırır."],
    ["Göç", "Kurban VM başka sunucuya taşınırken içeriği ağda açığa çıkar."],
    ["Geri alma", "Makine eski anlık görüntüsüne döndürülür, arada yapılanların izi silinir."]
  ];
  const nokta = (x, y, s) => `<circle cx="${x}" cy="${y}" r="6" class="${s}"/>`;
  const kutuBulut = '<path class="cerceve" d="M26 74a18 18 0 0 1-1-36 24 24 0 0 1 45-8 17 17 0 0 1 22 16 14 14 0 0 1-2 28z"/>';

  const SEMALAR = {
    kimlik: {
      ad: "SAML ve OAuth, kim kime ne der",
      html: secici("Protokol", ["SAML", "OAuth"]) + `<div class="dizi"></div><div class="dizi-alt"><button type="button" class="dugme ikincil kucuk ileri">Sonraki adım</button><p role="status"></p></div>`,
      kur(k) {
        let a, n;
        const dizi = k.querySelector(".dizi"), yazi = k.querySelector("[role=status]");
        const goster = () => {
          dizi.querySelectorAll(".mesaj").forEach((m, i) => m.classList.toggle("simdi", i === n));
          yazi.textContent = `Adım ${n + 1} / ${a.adim.length}`;
          k.querySelector(".ileri").textContent = n + 1 < a.adim.length ? "Sonraki adım" : "Baştan göster";
        };
        seciciKur(k, i => {
          a = AKISLAR[i]; n = 0;
          dizi.innerHTML = `<div class="kisiler">${a.kim.map(x => `<b>${x}</b>`).join("")}</div><ol>${a.adim.map(([x, y, t]) => `<li class="mesaj ${x < y ? "saga" : "sola"}" style="--b:${Math.min(x, y)};--g:${Math.abs(x - y)}"><span class="okunan">${a.kim[x]}, ${a.kim[y]} tarafına: </span><span class="soz">${t}</span></li>`).join("")}</ol>`;
          goster();
        });
        k.querySelector(".ileri").addEventListener("click", () => { n = (n + 1) % a.adim.length; goster(); });
      }
    },
    katmanlar: {
      ad: "Verin en içte, her katman bir engel daha",
      html: `<div class="kat"><p><b>Fiziksel</b> kapı, kamera, biyometri</p><div class="kat"><p><b>Ağ</b> güvenlik duvarı, izleme</p><div class="kat"><p><b>Platform</b> yama, VM izolasyonu</p><div class="kat"><p><b>Uygulama</b> zararlı yazılım taraması</p><div class="kat oz"><p>${ikon("kilit")}<b>Verin</b> şifreli ve yedekli</p></div></div></div></div></div>`
    },
    dos: {
      ad: "Aynı sunucu, iki farklı gün",
      html: secici("Durum", ["Normal gün", "Saldırı anı"]) + `<div class="dos"><div class="dos-sol"><div class="zombiler">${ikon("pc").repeat(15)}</div><p class="dos-kim"></p></div><div class="dos-sag">${ikon("sunucu")}<div class="dolum"><i></i></div><p class="dos-yuk"></p></div></div><p class="sema-not" role="status"></p>`,
      kur(k) {
        seciciKur(k, i => {
          k.querySelector(".dos").classList.toggle("saldiri", i === 1);
          k.querySelector(".dos-kim").textContent = i ? "1 gerçek kullanıcı, 14 zombi" : "Birkaç gerçek kullanıcı";
          k.querySelector(".dos-yuk").textContent = i ? "Kapasite doldu" : "Kapasite rahat";
          k.querySelector(".sema-not").textContent = i ? "Sunucu sahte isteklerle uğraşırken gerçek kullanıcıya sıra gelmez." : "Her istek cevap alır.";
        });
      }
    },
    vm: {
      ad: "Saldırıyı seç, okun nereye gittiğine bak",
      html: secici("Saldırı", VM.map(v => v[0])) + `<svg class="vm" viewBox="0 0 400 232" aria-hidden="true">
        <g class="cerceve"><rect x="2" y="8" width="94" height="84" rx="3"/><rect x="106" y="8" width="94" height="84" rx="3"/><rect x="210" y="8" width="94" height="84" rx="3"/><rect x="2" y="122" width="302" height="40" rx="3"/><rect x="2" y="172" width="302" height="40" rx="3"/><rect x="340" y="8" width="58" height="204" rx="3"/></g>
        <g class="yazi"><text x="49" y="30">Kötü VM</text><text x="153" y="30">Kurban</text><text x="257" y="30">Komşu</text><text x="190" y="147">Hipervizör</text><text x="190" y="197">Donanım</text><text x="369" y="40">Başka</text><text x="369" y="57">sunucu</text></g>
        <g class="oklar">
          <path data-a="0" d="M49 56V136M40 126l9 11 9-11"/>
          <path data-a="1" d="M58 62H136M126 53l11 9-11 9"/>
          <path data-a="2" class="kesik" d="M30 70V192H112V64"/><path data-a="2" d="M103 74l9-11 9 11"/>
          <path data-a="3" d="M153 60V108H360M350 99l11 9-11 9"/>
          <path data-a="4" transform="translate(0 6)" d="M171 50a21 21 0 1 0 3 17M173 38v13h-13"/>
        </g></svg><p class="sema-not" role="status"></p>`,
      kur(k) {
        seciciKur(k, i => {
          k.querySelectorAll("[data-a]").forEach(p => p.classList.toggle("goster", +p.dataset.a === i));
          k.querySelector(".sema-not").textContent = VM[i][1];
        });
      }
    },
    homomorfik: {
      ad: "Buluta 2 ile 3'ü toplatıyorsun",
      html: `<div class="hom"><h5>Klasik şifreleme</h5><ol><li>${ikon("kilit")}<b>Kilitli</b><span>2 ve 3</span></li><li class="tehlike">${ikon("acik")}<b>Açılır</b><span>2 + 3 görünür</span></li><li>${ikon("kilit")}<b>Kilitli</b><span>sonuç 5</span></li></ol><h5>Homomorfik şifreleme</h5><ol><li>${ikon("kilit")}<b>Kilitli</b><span>2 ve 3</span></li><li>${ikon("kilit")}<b>Kilitli toplanır</b><span>bulut sayıları görmez</span></li><li>${ikon("kilit")}<b>Kilitli</b><span>sonuç 5</span></li></ol></div>`
    },
    modeller: {
      ad: "Her daire bir kuruluş, dolu olan sensin",
      html: `<div class="modeller">
        <div><svg viewBox="0 0 120 86" aria-hidden="true">${kutuBulut}${nokta(38, 56, "sen")}${nokta(56, 44, "")}${nokta(74, 56, "")}${nokta(56, 63, "")}</svg><b>Genel</b><span>Herkesle aynı bulut</span></div>
        <div><svg viewBox="0 0 120 86" aria-hidden="true">${kutuBulut}${nokta(58, 54, "sen")}</svg><b>Özel</b><span>Yalnız senin</span></div>
        <div><svg viewBox="0 0 120 86" aria-hidden="true">${kutuBulut}${nokta(40, 55, "sen")}${nokta(58, 55, "es")}${nokta(76, 55, "es")}</svg><b>Topluluk</b><span>Aynı ihtiyacı olanlar</span></div>
        <div><svg viewBox="0 0 120 86" aria-hidden="true"><rect class="cerceve" x="6" y="28" width="42" height="42" rx="3"/><path class="cerceve" d="M48 49h20"/><path class="cerceve" d="M76 66a11 11 0 0 1 0-22 15 15 0 0 1 28-3 12 12 0 0 1 4 25z"/>${nokta(27, 49, "sen")}${nokta(83, 55, "sen")}${nokta(100, 55, "")}</svg><b>Hibrit</b><span>Özel ve genel birlikte</span></div></div>`
    },
    yigin: {
      ad: "Hangi katı kim yönetir?",
      html: (() => {
        const kat = [["Uygulama", 0, 1, 1], ["Çalışma ortamı", 0, 0, 1], ["İşletim sistemi", 0, 0, 1], ["Sunucu ve ağ", 0, 0, 0]];
        return `<table class="yigin"><thead><tr><td></td><th scope="col">SaaS</th><th scope="col">PaaS</th><th scope="col">IaaS</th></tr></thead><tbody>${kat.map(([ad, ...h]) => `<tr><th scope="row">${ad}</th>${h.map(s => `<td class="${s ? "sen" : ""}">${s ? "Sen" : "Sağlayıcı"}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      })()
    },
    mobil: {
      ad: "Telefondan buluta",
      html: yol([["telefon", "Telefon", "istek çıkar"], ["baz", "Baz istasyonu", "isteği alır"], ["bina", "Operatör", "kimliğine bakar"], ["kure", "İnternet", "taşır"], ["bulut", "Bulut", "işler, cevaplar"]])
    },
    fon: {
      ad: "Örnek: 100.000 TL'lik bir yatırım",
      html: `<div class="fon"><label>Öz kaynak <output></output><input type="range" min="0" max="100" step="5" value="40"></label><label>Yabancı kaynak (kredi) <output></output><input type="range" min="0" max="100" step="5" value="35"></label><div class="fon-cubuk" aria-hidden="true"><i class="oz"></i><i class="kredi"></i></div><p class="sema-not" role="status"></p></div>`,
      kur(k) {
        const g = [...k.querySelectorAll("input")], tl = n => (n * 1000).toLocaleString("tr-TR") + " TL";
        const ciz = () => {
          const [o, b] = g.map(x => +x.value), t = o + b, tam = Math.max(100, t);
          k.querySelectorAll("output").forEach((x, i) => x.textContent = tl(+g[i].value));
          k.querySelector(".oz").style.width = o / tam * 100 + "%";
          k.querySelector(".kredi").style.width = b / tam * 100 + "%";
          k.querySelector(".sema-not").innerHTML = t < 100 ? `<b>Fon açığı ${tl(100 - t)}.</b> Karşılanamayan kısım bu.` : t > 100 ? `<b>Fon fazlası ${tl(t - 100)}.</b> İhtiyaçtan artan kısım bu.` : "<b>Tam karşılandı.</b> Ne açık var ne fazla.";
        };
        g.forEach(x => x.addEventListener("input", ciz)); ciz();
      }
    },
    surec: {
      ad: "Aynı beş adım, bir düğün üzerinden",
      html: yol([["", "Başlatma", "evlenmeye karar"], ["", "Planlama", "tarih, salon, bütçe"], ["", "Yürütme", "davetiye, hazırlık"], ["", "İzleme", "bütçe aşıldı mı?"], ["", "Kapatma", "hesaplar kapanır"]])
    }
  };

  window.semalariKur = kok => kok.querySelectorAll("[data-sema]").forEach(y => {
    const s = SEMALAR[y.dataset.sema], f = document.createElement("figure");
    f.className = "sema s-" + y.dataset.sema;
    f.innerHTML = `<figcaption>${s.ad}</figcaption>${s.html}`;
    y.replaceWith(f);
    if (s.kur) s.kur(f);
  });
})();
