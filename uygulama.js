(function () {
  "use strict";
  const HARF = "ABCDE";
  const KAYIT = "bulut-final-v1";
  const KONULAR = window.KONULAR;
  // Spreads the correct answers across A-E without a visible run or bias.
  const YERLER = {
    5: [1, 3, 0, 4, 2, 0, 2, 4, 1, 3, 2, 0, 3, 1, 4, 3, 1, 4, 0, 2],
    6: [3, 0, 2, 1, 4, 4, 0, 3, 1, 2, 0, 4, 2, 3, 1, 0, 4, 1, 2, 3],
    7: [2, 4, 1, 0, 3, 1, 4, 0, 2, 3, 4, 1, 0, 2, 3, 0, 3, 4, 1, 2]
  };

  function yerlestir(soru, i, bolum) {
    if (soru.d !== undefined) return soru;
    const [dogru, ...diger] = soru.o;
    const d = YERLER[bolum][i] % soru.o.length;
    const o = diger.slice();
    o.splice(d, 0, dogru);
    return { ...soru, o, d };
  }
  const SETLER = [
    { id: "cikmis", ad: "Finalde çıkanlar", kisa: "Final", gec: "Finalde çıkanlara geç", sinav: "final", sorular: window.CIKMIS },
    { id: "vize", ad: "Vizede çıkanlar", kisa: "Vize", gec: "Vizede çıkanlara geç", sinav: "vize", sorular: window.VIZE },
    ...["5", "6", "7"].map(n => ({ id: n, ad: n + ". bölüm soruları", kisa: n + ". bölüm", gec: n + ". bölüm sorularına geç", sorular: window.TUREMIS[n].map((q, i) => yerlestir(q, i, n)) }))
  ];
  // The site prepares for the final, so the guided order leaves midterm questions to the end.
  const SIRA = [...SETLER.filter(s => s.id !== "vize"), SETLER.find(s => s.id === "vize")];
  const sinavli = (metin, sinav) => metin.replace(/(\d{4}) \//g, `$1 ${sinav} /`);
  // Every paper a question was printed on, newest first.
  const sinavlar = (q, set) => [
    ...q.kaynak.split(" ve ").map(k => sinavli(k, set.sinav)),
    ...(q.diger ? q.diger.split(" ve ") : [])
  ].sort((a, b) => parseInt(b, 10) - parseInt(a, 10));
  function kaynakYaz(q, set) {
    if (!q.kaynak) return `Örnek alınan çıkmış soru: ${sinavli(q.koken, "final")}`;
    const s = sinavlar(q, set), yil = new Set(s.map(k => parseInt(k, 10))).size;
    if (s.length < 2) return `Çıktığı sınav: ${s[0]}`;
    return `<b class="tekrar-cikan">${yil > 1 ? yil + " farklı yılda soruldu" : "Aynı yıl hem vizede hem finalde soruldu"}</b> ${s.join(", ")}`;
  }
  const TOPLAM = SETLER.reduce((t, s) => t + s.sorular.length, 0);

  let cevaplar = {};
  try { cevaplar = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { cevaplar = {}; }
  function kaydet() {
    try { localStorage.setItem(KAYIT, JSON.stringify(cevaplar)); } catch (e) { /* private mode: progress lasts for this visit */ }
  }

  const ana = document.getElementById("icerik");
  const ikon = window.ikon, semalariKur = window.semalariKur;
  const $ = (s, k) => (k || document).querySelector(s);
  const anahtar = (set, i) => set.id + ":" + i;
  const durum = (set, i) => {
    const c = cevaplar[anahtar(set, i)];
    return c === undefined ? "" : c === set.sorular[i].d ? "d" : "x";
  };
  function konuBul(id) {
    for (const b of KONULAR) for (const p of b.parcalar) if (p.id === id) return { bolum: b, parca: p };
  }
  function ozet(set) {
    const o = { d: 0, x: 0 };
    set.sorular.forEach((_, i) => { const s = durum(set, i); if (s) o[s]++; });
    return o;
  }
  function siradaki() {
    for (const set of SIRA) for (let i = 0; i < set.sorular.length; i++) if (!durum(set, i)) return { set, i };
    return null;
  }

  // One zigzag pencil stroke; .yeni draws it, otherwise it is shown already filled.
  const KALEM = '<svg class="kalem" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M2 9L15 2 3 14 21 4 4 19 22 9 8 22 23 14 14 23"/></svg>';
  const yuvarlak = (n, secili, sira) => secili
    ? `<span class="y dolu${sira === undefined ? "" : " yeni"}"${sira ? ` style="--s:${sira}"` : ""}>${KALEM}</span>`
    : `<span class="y">${HARF[n]}</span>`;
  const isaret = s => s ? `<span class="im ${s}">${ikon(s === "d" ? "tik" : "carpi")}</span>` : "";
  function satir(set, i, secenek) {
    const { canli, sirada } = secenek || {};
    const s = durum(set, i), c = cevaplar[anahtar(set, i)];
    const ad = `Soru ${i + 1}, ${s === "d" ? "doğru" : s === "x" ? "yanlış" : "boş"}`;
    return `<li><a class="satir" href="#/coz/${set.id}/${i + 1}" aria-label="${ad}"><span class="n">${i + 1}</span>${set.sorular[i].o.map((_, k) => yuvarlak(k, c === k, canli ? i : undefined)).join("")}${isaret(s)}${sirada ? '<span class="sira">Sıradaki</span>' : ""}</a></li>`;
  }
  function yanlislariSil(set) {
    let ilk = -1;
    set.sorular.forEach((_, i) => { if (durum(set, i) === "x") { delete cevaplar[anahtar(set, i)]; if (ilk < 0) ilk = i; } });
    kaydet();
    location.hash = `#/coz/${set.id}/${ilk + 1}`;
  }
  const yanlisDugmeleri = () => ana.querySelectorAll("[data-yanlis]").forEach(b =>
    b.addEventListener("click", () => yanlislariSil(SETLER.find(s => s.id === b.dataset.yanlis))));

  const sifirlaDugmesi = set => `<button class="metin-dugme" type="button" data-sifirla="${set.id}">${set.kisa} cevaplarını sıfırla</button>`;
  ana.addEventListener("click", e => {
    const b = e.target.closest("[data-sifirla]");
    if (!b) return;
    if (!b.dataset.emin) { b.dataset.emin = "1"; b.textContent = "Emin misin? Sıfırlamak için tekrar bas"; return; }
    const id = b.dataset.sifirla, evde = !!b.closest(".sutun");
    Object.keys(cevaplar).forEach(k => { if (k.startsWith(id + ":")) delete cevaplar[k]; });
    kaydet();
    if (!evde && location.hash !== `#/coz/${id}/1`) { location.hash = `#/coz/${id}/1`; return; }
    if (evde) anaSayfa(); else cozSayfasi(id, 1);
    ana.focus({ preventScroll: true });
  });

  function menu(etkin) {
    const m = [
      ...["5", "6", "7"].map(n => [`#/konu/${n}`, `${n}. bölüm`, "konu" + n]),
      ["#/konu/ek", 'Ek<span class="uzun">&nbsp;konular</span>', "konuek"],
      ["#/ozet/5", "Özet", "ozet"],
      ["#/coz/cikmis/1", "Soru çöz", "coz"]
    ];
    $("#menu").innerHTML = m.map(([h, ad, k]) => `<a href="${h}"${k === etkin ? ' aria-current="page"' : ""}>${ad}</a>`).join("");
    const m0 = $("#menu"), a0 = $("[aria-current]", m0);
    if (a0) m0.scrollLeft = a0.offsetLeft - m0.offsetLeft - (m0.clientWidth - a0.offsetWidth) / 2;
  }

  let formSet = null;
  function anaSayfa() {
    menu("");
    document.title = "Bulut Bilişim final çalışması";
    const top = SETLER.map(ozet).reduce((a, b) => ({ d: a.d + b.d, x: a.x + b.x }), { d: 0, x: 0 });
    const cozulen = top.d + top.x;
    const git = siradaki();
    const kesit = git ? git.set : SETLER[0];
    const bas = Math.max(0, Math.min((git ? git.i : 0) - 2, kesit.sorular.length - 6));
    formSet = formSet || kesit.id;
    ana.innerHTML = `
      <section class="bant acilis"><div class="ic">
        <div class="acilis-soz">
          <h1>Formu doldur, finale hazır ol</h1>
          <p>${TOPLAM} soru: 53'ü finallerde, 43'ü vizelerde çıktı, 60'ı çıkmış sorulara benzetilerek hazırlandı. Her sorunun konu anlatımı aynı ekranda durur.</p>
          ${git ? `<a class="dugme" href="#/coz/${git.set.id}/${git.i + 1}">${cozulen ? "Kaldığın yerden devam et" : "Finalde çıkanlardan başla"}${ikon("sag")}</a>`
                : `<p><b>Formun tamamı dolu.</b> Yanlışlarını aşağıdaki formdan tekrar çözebilirsin.</p>`}
        </div>
        <div class="kesit"><h2>${kesit.ad}</h2><ol>${kesit.sorular.slice(bas, bas + 6).map((_, n) => satir(kesit, bas + n, { canli: true, sirada: git && bas + n === git.i })).join("")}</ol></div>
      </div></section>
      <section class="ic yollar"><h2>Önce oku, sonra çöz</h2><ul>${KONULAR.filter(k => k.no !== "ek").map(k => {
        const set = SETLER.find(s => s.id === k.no), o = ozet(set), n = o.d + o.x;
        return `<li class="bolum-yolu"><span class="no" aria-hidden="true">${k.no}</span><div><h3><span class="okunan">${k.no}. bölüm: </span>${k.ad}</h3><p>${k.giris}</p><p class="olcu">${k.parcalar.length} konu, ${set.sorular.length} soru${n ? `. ${n} tanesini çözdün, ${o.d} doğru.` : ""}</p></div><div class="git"><a class="dugme ikincil" href="#/konu/${k.no}">Oku<span class="okunan">, ${k.no}. bölüm</span></a><a class="dugme" href="#/coz/${k.no}/1">Çöz<span class="okunan">, ${k.no}. bölüm</span></a></div></li>`;
      }).join("")}</ul><p class="klasik-yol"><b>2022 ve 2023 finallerinde aynı klasik soru çıktı, 30-35 puan.</b> 2024'te klasik soru yoktu. <a href="#/konu/5/klasik">Soruyu ve örnek cevabı oku</a></p></section>
      <section class="ic tam">
        <div class="tam-ust"><h2>Cevap formun</h2><p>${cozulen ? `${TOPLAM} sorudan ${cozulen} tanesi çözüldü: ${top.d} doğru, ${top.x} yanlış.` : "Çözdükçe dolar. Cevapların bu tarayıcıda saklanır."}</p></div>
        <div class="secici form-sec" role="group" aria-label="Formda gösterilen set">${SETLER.map(s => `<button type="button" data-set="${s.id}" aria-pressed="${s.id === formSet}">${s.kisa}</button>`).join("")}</div>
        <div class="optik">${SETLER.map(sutun).join("")}</div>
        ${cozulen ? `<div class="alt-bilgi"><p>Cevapların bu tarayıcıda saklanır.</p><button class="metin-dugme" id="sil" type="button">Bütün cevapları sil</button></div>` : ""}
      </section>`;
    yanlisDugmeleri();
    ana.querySelectorAll("[data-set]").forEach(b => b.addEventListener("click", () => {
      formSet = b.dataset.set;
      ana.querySelectorAll("[data-set]").forEach(x => x.setAttribute("aria-pressed", x === b));
      ana.querySelectorAll(".sutun").forEach(x => x.classList.toggle("etkin", x.dataset.sutun === formSet));
    }));
    const sil = $("#sil");
    if (sil) sil.addEventListener("click", () => {
      if (!sil.dataset.emin) { sil.dataset.emin = "1"; sil.textContent = "Emin misin? Silmek için tekrar bas"; return; }
      cevaplar = {}; kaydet(); anaSayfa(); ana.focus();
    });
  }
  function sutun(set) {
    const o = ozet(set);
    return `<div class="sutun${set.id === formSet ? " etkin" : ""}" data-sutun="${set.id}"><h3>${set.ad}</h3><p class="sayac">${o.d + o.x} / ${set.sorular.length} çözüldü</p><ol>${set.sorular.map((_, i) => satir(set, i)).join("")}</ol>${o.x ? `<button class="metin-dugme" type="button" data-yanlis="${set.id}">${o.x} yanlışı tekrar çöz</button>` : ""}${o.d + o.x ? sifirlaDugmesi(set) : ""}</div>`;
  }

  function sonucSayfasi(setId) {
    const set = SETLER.find(s => s.id === setId) || SETLER[0];
    const o = ozet(set), adet = set.sorular.length, bos = adet - o.d - o.x;
    const ilkBos = set.sorular.findIndex((_, i) => !durum(set, i));
    const sonraki = SIRA[SIRA.indexOf(set) + 1];
    const eksik = new Map();
    set.sorular.forEach((q, i) => { if (durum(set, i) === "x") eksik.set(q.konu, (eksik.get(q.konu) || 0) + 1); });
    menu("coz");
    document.title = `${set.ad}, sonuç | Bulut Bilişim`;
    const yorum = bos ? `${bos} soru boş duruyor.` : o.x ? "Yanlış yaptığın konular aşağıda. Oku, sonra yalnızca onları tekrar çöz." : "Hiç yanlışın yok, bu set tamam.";
    ana.innerHTML = `
      <section class="bant bitis"><div class="ic">
        <div><h1>${adet} soruda ${o.d}&nbsp;doğru${o.x ? `, ${o.x}&nbsp;yanlış` : ""}</h1><p>${set.ad}. ${yorum}</p>
          <div class="git">${bos ? `<a class="dugme" href="#/coz/${set.id}/${ilkBos + 1}">Boş soruya git</a>` : ""}${o.x ? `<button type="button" class="dugme${bos ? " ikincil" : ""}" data-yanlis="${set.id}">${o.x} yanlışı tekrar çöz</button>` : ""}${sonraki ? `<a class="dugme${bos || o.x ? " ikincil" : ""}" href="#/coz/${sonraki.id}/1">${sonraki.gec}</a>` : `<a class="dugme${bos || o.x ? " ikincil" : ""}" href="#/">Forma dön</a>`}</div>${o.d + o.x ? `<p class="sifirla">${sifirlaDugmesi(set)}</p>` : ""}</div>
        <ol class="sonuc-form">${set.sorular.map((_, i) => satir(set, i, { canli: true })).join("")}</ol>
      </div></section>
      ${eksik.size ? `<section class="ic eksik"><h2>Tekrar bakman gereken konular</h2><ul>${[...eksik].sort((a, b) => b[1] - a[1]).map(([id, y]) => { const k = konuBul(id); return `<li><a href="#/konu/${k.bolum.no}/${id}"><b>${k.parca.ad}</b><span>${y} yanlış</span></a></li>`; }).join("")}</ul></section>` : ""}`;
    yanlisDugmeleri();
    scrollTo(0, 0);
  }

  function soruBaglantilari(id) {
    const b = [];
    SETLER.forEach(set => {
      const i = set.sorular.findIndex(q => q.konu === id);
      const n = set.sorular.filter(q => q.konu === id).length;
      if (n) b.push(`<a href="#/coz/${set.id}/${i + 1}">Bu konudan ${set.sinav ? set.sinav + "de çıkmış" : "türetilmiş"} ${n} soru</a>`);
    });
    return b.length ? `<div class="parca-son">${b.join("")}</div>` : "";
  }
  let izleyici;
  function konuSayfasi(no, parcaId) {
    const b = KONULAR.find(k => k.no === no) || KONULAR[0];
    menu("konu" + b.no);
    document.title = `${b.ad} | Bulut Bilişim`;
    const numara = id => /^\d+(\.\d+)+$/.test(id) ? id + ". " : "";
    const genis = matchMedia("(min-width: 1101px)").matches;
    ana.innerHTML = `<div class="ders">
      <details class="icindekiler"${genis ? " open" : ""}><summary>Bu bölümdeki konular</summary><nav aria-label="Bölüm içindekiler"><ol>${b.parcalar.map(p => `<li><a href="#/konu/${b.no}/${p.id}" data-id="${p.id}">${numara(p.id)}${p.ad}</a></li>`).join("")}</ol></nav></details>
      <article class="ders-govde"><header><h1>${b.no === "ek" ? "" : b.no + ". bölüm: "}${b.ad}</h1><p>${b.giris}</p></header>
      ${b.parcalar.map(p => `<section class="parca" data-parca="${p.id}"><div class="anlatim"><h2>${numara(p.id)}${p.ad}</h2>${p.html}</div>${soruBaglantilari(p.id)}</section>`).join("")}
      <div class="sayfa-son"><a class="dugme" href="#/coz/${b.no === "ek" ? "cikmis" : b.no}/1">${b.no === "ek" ? "Finalde çıkanları çöz" : b.no + ". bölüm sorularını çöz"}</a>${b.no === "ek" ? '<a class="dugme" href="#/coz/vize/1">Vizede çıkanları çöz</a>' : ""}${[-1, 1].map(y => { const k = KONULAR[KONULAR.indexOf(b) + y]; return k ? `<a class="dugme ikincil" href="#/konu/${k.no}">${y < 0 ? ikon("sol") : ""}${k.no === "ek" ? "Ek konular" : k.no + ". bölümü oku"}${y > 0 ? ikon("sag") : ""}</a>` : ""; }).join("")}</div></article></div>`;
    semalariKur(ana);
    parcalariIzle(parcaId);
  }
  function parcalariIzle(parcaId) {
    izleyici = new IntersectionObserver(g => g.forEach(e => {
      if (!e.isIntersecting) return;
      ana.querySelectorAll(".icindekiler a").forEach(a => a.classList.toggle("burada", a.dataset.id === e.target.dataset.parca));
    }), { rootMargin: "-20% 0px -70% 0px" });
    ana.querySelectorAll(".parca").forEach(p => izleyici.observe(p));
    const hedef = parcaId && ana.querySelector(`[data-parca="${CSS.escape(parcaId)}"]`);
    if (hedef) hedef.scrollIntoView(); else scrollTo(0, 0);
  }

  function ozetSayfasi(no, parcaId) {
    const b = KONULAR.find(k => k.no === no) || KONULAR[0];
    const oz = window.OZETLER[b.no];
    const kisa = k => k.no === "ek" ? "Ek" : k.no + ". bölüm";
    const parcalar = [...oz.parcalar, {
      id: "son", ad: "Sınavdan önce son bakış", konular: [],
      html: `<div class="tablo son-bakis"><table><thead><tr><th>Soruda bunu görürsen</th><th>Aklına bu gelsin</th></tr></thead><tbody>${oz.son.map(([ipucu, cevap]) => `<tr><td>${ipucu}</td><td>${cevap}</td></tr>`).join("")}</tbody></table></div>`
    }];
    const kelime = parcalar.map(p => p.html).join(" ").replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
    const genis = matchMedia("(min-width: 1101px)").matches;
    menu("ozet");
    document.title = `${b.no === "ek" ? "Özet" : b.no + ". bölüm özeti"}, ${b.ad} | Bulut Bilişim`;
    ana.innerHTML = `<div class="ders ozet">
      <details class="icindekiler"${genis ? " open" : ""}><summary>Bu özetin başlıkları</summary><nav aria-label="Özet içindekiler"><ol>${parcalar.map(p => `<li><a href="#/ozet/${b.no}/${p.id}" data-id="${p.id}">${p.ad}</a></li>`).join("")}</ol></nav></details>
      <article class="ders-govde"><header><nav class="setler" aria-label="Özeti okunacak bölüm">${KONULAR.map(k => `<a href="#/ozet/${k.no}"${k === b ? ' aria-current="page"' : ""}>${kisa(k)}</a>`).join("")}</nav>
        <h1>${b.no === "ek" ? "Özet: " : b.no + ". bölüm özeti: "}${b.ad}</h1><p>${oz.giris}</p><p class="olcu">Okuması yaklaşık ${Math.max(1, Math.round(kelime / 180))} dakika.</p></header>
      ${parcalar.map(p => `<section class="parca" data-parca="${p.id}"><div class="anlatim"><h2>${p.ad}</h2>${p.html}</div>${p.konular.length ? `<div class="ayrinti"><b>Ayrıntılı anlatım</b>${p.konular.map(id => { const k = konuBul(id); return `<a href="#/konu/${k.bolum.no}/${id}">${k.parca.ad}</a>`; }).join("")}</div>` : ""}</section>`).join("")}
      <div class="sayfa-son"><a class="dugme" href="#/coz/${b.no === "ek" ? "cikmis" : b.no}/1">${b.no === "ek" ? "Finalde çıkanları çöz" : b.no + ". bölüm sorularını çöz"}</a><a class="dugme ikincil" href="#/konu/${b.no}">Ayrıntılı anlatımı oku</a></div></article></div>`;
    semalariKur(ana);
    parcalariIzle(parcaId);
  }

  let acik = null;
  function cozSayfasi(setId, no) {
    const set = SETLER.find(s => s.id === setId) || SETLER[0];
    const i = Math.min(Math.max((parseInt(no, 10) || 1) - 1, 0), set.sorular.length - 1);
    const q = set.sorular[i];
    const k = konuBul(q.konu);
    acik = { set, i };
    menu("coz");
    document.title = `${set.ad}, soru ${i + 1} | Bulut Bilişim`;
    const genis = matchMedia("(min-width: 861px)").matches;
    ana.innerHTML = `<div class="coz">
      <div class="coz-ust"><h1 class="okunan">${set.ad}, soru ${i + 1}</h1><nav class="setler" aria-label="Soru setleri">${SETLER.map(s => `<a href="#/coz/${s.id}/1"${s === set ? ' aria-current="true"' : ""}>${s.kisa}</a>`).join("")}</nav><ol class="serit" aria-label="Sorular"></ol></div>
      <div class="masa">
        <section class="soru" aria-label="Soru">
          <p class="soru-kaynak">Soru ${i + 1} / ${set.sorular.length}. ${kaynakYaz(q, set)}</p>
          <h2>${q.s}</h2>
          <div class="secenekler">${q.o.map((t, n) => `<button class="secenek" type="button" data-n="${n}">${yuvarlak(n)}<span class="t">${t}</span><span class="h"></span></button>`).join("")}</div>
          <div class="sonuc" role="status"></div>
          <div class="gezin"></div>
          <p class="ipucu">Klavyeyle: A ile E arasındaki harflerle cevapla, ok tuşlarıyla sorular arasında geç.</p>
          <div class="sifirla"></div>
        </section>
        <details class="konu-yani" ${genis ? "open" : ""}><summary>Bu sorunun konusunu oku</summary><div class="anlatim"><h2>${k.parca.ad}</h2>${k.parca.html}<p><a href="#/konu/${k.bolum.no}/${k.parca.id}">Bölümün tamamında aç</a></p></div></details>
      </div></div>`;
    ana.querySelectorAll(".secenek").forEach(b => b.addEventListener("click", () => cevapla(+b.dataset.n)));
    semalariKur(ana);
    cozGuncelle();
    scrollTo(0, 0);
  }
  function cevapla(n) {
    const { set, i } = acik;
    if (durum(set, i) || n >= set.sorular[i].o.length) return;
    cevaplar[anahtar(set, i)] = n;
    kaydet();
    cozGuncelle(true);
    $(".sonuc").scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  function cozGuncelle(yeni) {
    const { set, i } = acik, q = set.sorular[i], s = durum(set, i), c = cevaplar[anahtar(set, i)];
    $(".serit").innerHTML = set.sorular.map((_, n) => {
      const x = durum(set, n);
      return `<li><a class="${x}" href="#/coz/${set.id}/${n + 1}" aria-label="Soru ${n + 1}${x === "d" ? ", doğru" : x === "x" ? ", yanlış" : ""}"${n === i ? ' aria-current="step"' : ""}>${n + 1}</a></li>`;
    }).join("");
    const su = $(".serit [aria-current]"), serit = $(".serit");
    serit.scrollLeft = su.offsetLeft - serit.offsetLeft - serit.clientWidth / 2 + 20;
    ana.querySelectorAll(".secenek").forEach((b, n) => {
      const dogru = s && n === q.d, yanlis = s === "x" && n === c;
      b.className = "secenek" + (n === c ? " secili" : "") + (dogru ? " d" : "") + (yanlis ? " x" : "");
      s ? b.setAttribute("aria-disabled", "true") : b.removeAttribute("aria-disabled");
      $(".y", b).outerHTML = yuvarlak(n, n === c, yeni === true ? 0 : undefined);
      $(".h", b).innerHTML = dogru ? ikon("tik") + (n === c ? "Doğru bildin" : "Doğru cevap") : yanlis ? ikon("carpi") + "Senin cevabın" : "";
    });
    const r = $(".sonuc");
    r.className = "sonuc " + s;
    r.innerHTML = s ? `<h3>${s === "d" ? "Doğru" : `Yanlış, doğrusu ${HARF[q.d]}`}</h3><p>${q.a}</p>${q.not ? `<p><b>Dikkat:</b> ${q.not}</p>` : ""}<button class="metin-dugme tekrar" type="button">Bu soruyu tekrar çöz</button>` : "";
    const son = i + 1 === set.sorular.length;
    const g = $(".gezin");
    g.innerHTML = `${i ? `<a class="dugme ikincil" href="#/coz/${set.id}/${i}">${ikon("sol")}Önceki</a>` : ""}<span class="yer" aria-hidden="true">${i + 1} / ${set.sorular.length}</span><a class="dugme ileri${s ? "" : " ikincil"}" href="${son ? `#/sonuc/${set.id}` : `#/coz/${set.id}/${i + 2}`}">${son ? "Sonucu gör" : "Sonraki"}${ikon("sag")}</a>`;
    const kutu = $(".sifirla"), dolu = set.sorular.some((_, n) => durum(set, n));
    kutu.innerHTML = dolu ? sifirlaDugmesi(set) : "";
    const t = $(".tekrar", r);
    if (t) t.addEventListener("click", () => { delete cevaplar[anahtar(set, i)]; kaydet(); cozGuncelle(); $(".secenek").focus(); });
  }
  document.addEventListener("keydown", e => {
    if (!acik || e.ctrlKey || e.metaKey || e.altKey) return;
    const n = HARF.indexOf(e.key.toUpperCase());
    if (e.key.length === 1 && n >= 0) return cevapla(n);
    if (e.target.closest("input, .konu-yani button")) return;
    const yeni = acik.i + (e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0);
    if (yeni !== acik.i && yeni >= 0 && yeni < acik.set.sorular.length) location.hash = `#/coz/${acik.set.id}/${yeni + 1}`;
  });

  function yonlendir(ilk) {
    acik = null;
    if (izleyici) { izleyici.disconnect(); izleyici = null; }
    const [, sayfa, a, b] = decodeURIComponent(location.hash).split("/");
    if (sayfa === "konu") konuSayfasi(a, b);
    else if (sayfa === "ozet") ozetSayfasi(a, b);
    else if (sayfa === "coz") cozSayfasi(a, b);
    else if (sayfa === "sonuc") sonucSayfasi(a);
    else { anaSayfa(); scrollTo(0, 0); }
    if (ilk !== true) ana.focus({ preventScroll: true });
  }
  const TEMA = "bulut-final-tema", kok = document.documentElement, temaDugmesi = document.getElementById("tema");
  function temaCiz() {
    const koyu = kok.dataset.tema === "koyu";
    temaDugmesi.innerHTML = ikon(koyu ? "gunes" : "ay");
    temaDugmesi.setAttribute("aria-label", koyu ? "Açık renklere geç" : "Koyu renklere geç");
    temaDugmesi.title = temaDugmesi.getAttribute("aria-label");
    $("meta[name=theme-color]").content = koyu ? "#211e27" : "#b81f62";
  }
  temaDugmesi.addEventListener("click", () => {
    kok.dataset.tema = kok.dataset.tema === "koyu" ? "acik" : "koyu";
    try { localStorage.setItem(TEMA, kok.dataset.tema); } catch (e) { /* applies to this visit only */ }
    temaCiz();
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", e => {
    let secim = null;
    try { secim = localStorage.getItem(TEMA); } catch (x) { /* no stored choice */ }
    if (!secim) { kok.dataset.tema = e.matches ? "koyu" : "acik"; temaCiz(); }
  });
  temaCiz();

  addEventListener("hashchange", yonlendir);
  yonlendir(true);
})();
