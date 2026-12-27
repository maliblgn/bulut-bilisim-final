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
    { id: "cikmis", ad: "Çıkmış sorular", sorular: window.CIKMIS },
    ...["5", "6", "7"].map(n => ({ id: n, ad: n + ". bölüm soruları", sorular: window.TUREMIS[n].map((q, i) => yerlestir(q, i, n)) }))
  ];
  const TOPLAM = SETLER.reduce((t, s) => t + s.sorular.length, 0);

  let cevaplar = {};
  try { cevaplar = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { cevaplar = {}; }
  function kaydet() {
    try { localStorage.setItem(KAYIT, JSON.stringify(cevaplar)); } catch (e) { /* private mode: progress lasts for this visit */ }
  }

  const ana = document.getElementById("icerik");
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
    for (const s of SETLER) for (let i = 0; i < s.sorular.length; i++) if (!durum(s, i)) return `#/coz/${s.id}/${i + 1}`;
    return null;
  }

  function menu(etkin) {
    const m = [
      ...["5", "6", "7"].map(n => [`#/konu/${n}`, `${n}. bölüm`, "konu" + n]),
      ["#/konu/ek", "Diğer", "konuek"],
      ["#/coz/cikmis/1", "Soru çöz", "coz"]
    ];
    $("#menu").innerHTML = m.map(([h, ad, k]) => `<a href="${h}"${k === etkin ? ' aria-current="page"' : ""}>${ad}</a>`).join("");
  }

  function anaSayfa() {
    menu("");
    document.title = "Bulut Bilişim final çalışması";
    const top = SETLER.map(ozet).reduce((a, b) => ({ d: a.d + b.d, x: a.x + b.x }), { d: 0, x: 0 });
    const cozulen = top.d + top.x;
    const git = siradaki();
    ana.innerHTML = `<div class="ana">
      <section class="acilis">
        <h1>Formu doldur, finale hazır ol</h1>
        <div>
          <p>Aşağıda ${TOPLAM} soru var: 22'si geçmiş finallerden, 60'ı onlara benzetilerek hazırlandı. Her sorunun konu anlatımı aynı ekranda durur.</p>
          ${git ? `<a class="dugme" href="${git}">${cozulen ? "Kaldığın yerden devam et" : "İlk sorudan başla"}</a>` : `<p><b>Formun tamamı dolu.</b> Yanlışlarını sütunların altından tekrar çözebilirsin.</p>`}
        </div>
      </section>
      <section class="optik" aria-label="Cevap formu">${SETLER.map(sutun).join("")}</section>
      <div class="alt-bilgi">
        <p>${cozulen ? `${TOPLAM} sorudan ${cozulen} tanesi çözüldü: ${top.d} doğru, ${top.x} yanlış.` : "Cevapların bu tarayıcıda saklanır."}</p>
        ${cozulen ? `<button class="metin-dugme" id="sil" type="button">Bütün cevapları sil</button>` : ""}
      </div>
    </div>`;
    ana.querySelectorAll("[data-yanlis]").forEach(b => b.addEventListener("click", () => {
      const set = SETLER.find(s => s.id === b.dataset.yanlis);
      let ilk = -1;
      set.sorular.forEach((_, i) => { if (durum(set, i) === "x") { delete cevaplar[anahtar(set, i)]; if (ilk < 0) ilk = i; } });
      kaydet();
      location.hash = `#/coz/${set.id}/${ilk + 1}`;
    }));
    const sil = $("#sil");
    if (sil) sil.addEventListener("click", () => {
      if (!sil.dataset.emin) { sil.dataset.emin = "1"; sil.textContent = "Emin misin? Silmek için tekrar bas"; return; }
      cevaplar = {}; kaydet(); anaSayfa(); ana.focus();
    });
  }
  function sutun(set) {
    const o = ozet(set);
    const satirlar = set.sorular.map((q, i) => {
      const s = durum(set, i), c = cevaplar[anahtar(set, i)];
      const ad = `Soru ${i + 1}, ${s === "d" ? "doğru" : s === "x" ? "yanlış" : "boş"}`;
      return `<li><a class="satir" href="#/coz/${set.id}/${i + 1}" aria-label="${ad}"><span class="n">${i + 1}</span>${q.o.map((_, k) => `<span class="y${c === k ? " dolu" : ""}">${HARF[k]}</span>`).join("")}${s ? `<span class="im ${s}">${s === "d" ? "✓" : "✗"}</span>` : ""}</a></li>`;
    }).join("");
    return `<div class="sutun"><h2>${set.ad}</h2><p class="sayac">${o.d + o.x} / ${set.sorular.length} çözüldü</p><ol>${satirlar}</ol>${o.x ? `<button class="metin-dugme" type="button" data-yanlis="${set.id}">${o.x} yanlışı tekrar çöz</button>` : ""}</div>`;
  }

  function soruBaglantilari(id) {
    const b = [];
    SETLER.forEach(set => {
      const i = set.sorular.findIndex(q => q.konu === id);
      const n = set.sorular.filter(q => q.konu === id).length;
      if (n) b.push(`<a href="#/coz/${set.id}/${i + 1}">${set.id === "cikmis" ? "Bu konudan çıkmış" : "Bu konudan türetilmiş"} ${n} soru</a>`);
    });
    return b.length ? `<div class="parca-son">${b.join("")}</div>` : "";
  }
  let izleyici;
  function konuSayfasi(no, parcaId) {
    const b = KONULAR.find(k => k.no === no) || KONULAR[0];
    menu("konu" + b.no);
    document.title = `${b.ad} | Bulut Bilişim`;
    const numara = id => /^\d+(\.\d+)+$/.test(id) ? id + ". " : "";
    const genis = matchMedia("(min-width: 1001px)").matches;
    ana.innerHTML = `<div class="ders">
      <details class="icindekiler"${genis ? " open" : ""}><summary>Bu bölümdeki konular</summary><nav aria-label="Bölüm içindekiler"><ol>${b.parcalar.map(p => `<li><a href="#/konu/${b.no}/${p.id}" data-id="${p.id}">${numara(p.id)}${p.ad}</a></li>`).join("")}</ol></nav></details>
      <article class="ders-govde"><header><h1>${b.no === "ek" ? "" : b.no + ". bölüm: "}${b.ad}</h1><p>${b.giris}</p></header>
      ${b.parcalar.map(p => `<section class="parca" data-parca="${p.id}"><div class="anlatim"><h2>${numara(p.id)}${p.ad}</h2>${p.html}</div>${soruBaglantilari(p.id)}</section>`).join("")}
      <div class="sayfa-son"><a class="dugme" href="#/coz/${b.no === "ek" ? "cikmis" : b.no}/1">${b.no === "ek" ? "Çıkmış soruları çöz" : b.no + ". bölüm sorularını çöz"}</a></div></article></div>`;
    izleyici = new IntersectionObserver(g => g.forEach(e => {
      if (!e.isIntersecting) return;
      ana.querySelectorAll(".icindekiler a").forEach(a => a.classList.toggle("burada", a.dataset.id === e.target.dataset.parca));
    }), { rootMargin: "-20% 0px -70% 0px" });
    ana.querySelectorAll(".parca").forEach(p => izleyici.observe(p));
    const hedef = parcaId && ana.querySelector(`[data-parca="${CSS.escape(parcaId)}"]`);
    if (hedef) hedef.scrollIntoView(); else scrollTo(0, 0);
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
      <div class="coz-ust"><h1 class="gizli">${set.ad}, soru ${i + 1}</h1><nav class="setler" aria-label="Soru setleri">${SETLER.map(s => `<a href="#/coz/${s.id}/1"${s === set ? ' aria-current="true"' : ""}>${s.id === "cikmis" ? "Çıkmış" : s.id + ". bölüm"}</a>`).join("")}</nav><ol class="serit" aria-label="Sorular"></ol></div>
      <div class="masa">
        <section class="soru" aria-label="Soru">
          <p class="soru-kaynak">Soru ${i + 1} / ${set.sorular.length}. ${q.kaynak ? `Çıktığı sınav: ${q.kaynak}` : `Örnek alınan çıkmış soru: ${q.koken}`}</p>
          <h2>${q.s}</h2>
          <div class="secenekler">${q.o.map((t, n) => `<button class="secenek" type="button" data-n="${n}"><span class="y">${HARF[n]}</span><span class="t">${t}</span><span class="h"></span></button>`).join("")}</div>
          <div class="sonuc" role="status"></div>
          <div class="gezin"></div>
          <p class="ipucu">Klavyeyle: A-E ile cevapla, ok tuşlarıyla sorular arasında geç.</p>
        </section>
        <details class="konu-yani" ${genis ? "open" : ""}><summary>Bu sorunun konusunu oku</summary><div class="anlatim"><h2>${k.parca.ad}</h2>${k.parca.html}<p><a href="#/konu/${k.bolum.no}/${k.parca.id}">Bölümün tamamında aç</a></p></div></details>
      </div></div>`;
    ana.querySelectorAll(".secenek").forEach(b => b.addEventListener("click", () => cevapla(+b.dataset.n)));
    cozGuncelle();
    scrollTo(0, 0);
  }
  function cevapla(n) {
    const { set, i } = acik;
    if (durum(set, i) || n >= set.sorular[i].o.length) return;
    cevaplar[anahtar(set, i)] = n;
    kaydet();
    cozGuncelle();
  }
  function cozGuncelle() {
    const { set, i } = acik, q = set.sorular[i], s = durum(set, i), c = cevaplar[anahtar(set, i)];
    $(".serit").innerHTML = set.sorular.map((_, n) => {
      const x = durum(set, n);
      return `<li><a class="${x}" href="#/coz/${set.id}/${n + 1}" aria-label="Soru ${n + 1}${x === "d" ? ", doğru" : x === "x" ? ", yanlış" : ""}"${n === i ? ' aria-current="step"' : ""}>${n + 1}</a></li>`;
    }).join("");
    ana.querySelectorAll(".secenek").forEach((b, n) => {
      const dogru = s && n === q.d, yanlis = s === "x" && n === c;
      b.className = "secenek" + (n === c ? " secili" : "") + (dogru ? " d" : "") + (yanlis ? " x" : "");
      s ? b.setAttribute("aria-disabled", "true") : b.removeAttribute("aria-disabled");
      $(".h", b).textContent = dogru ? "✓ Doğru cevap" : yanlis ? "✗ Senin cevabın" : "";
    });
    const r = $(".sonuc");
    r.className = "sonuc " + s;
    r.innerHTML = s ? `<h3>${s === "d" ? "Doğru" : `Yanlış, doğrusu ${HARF[q.d]}`}</h3><p>${q.a}</p>${q.not ? `<p><b>Dikkat:</b> ${q.not}</p>` : ""}` : "";
    const sonraki = i + 1 < set.sorular.length;
    const g = $(".gezin");
    g.innerHTML = `${i ? `<a class="dugme ikincil" href="#/coz/${set.id}/${i}">Önceki</a>` : ""}<a class="dugme${s ? "" : " ikincil"}" href="${sonraki ? `#/coz/${set.id}/${i + 2}` : "#/"}">${sonraki ? "Sonraki soru" : "Forma dön"}</a>${s ? `<button class="metin-dugme tekrar" type="button">Bu soruyu tekrar çöz</button>` : ""}`;
    const t = $(".tekrar", g);
    if (t) t.addEventListener("click", () => { delete cevaplar[anahtar(set, i)]; kaydet(); cozGuncelle(); $(".secenek").focus(); });
  }
  document.addEventListener("keydown", e => {
    if (!acik || e.ctrlKey || e.metaKey || e.altKey) return;
    const n = HARF.indexOf(e.key.toUpperCase());
    if (e.key.length === 1 && n >= 0) return cevapla(n);
    const yeni = acik.i + (e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0);
    if (yeni !== acik.i && yeni >= 0 && yeni < acik.set.sorular.length) location.hash = `#/coz/${acik.set.id}/${yeni + 1}`;
  });

  function yonlendir(ilk) {
    acik = null;
    if (izleyici) { izleyici.disconnect(); izleyici = null; }
    const [, sayfa, a, b] = decodeURIComponent(location.hash).split("/");
    if (sayfa === "konu") konuSayfasi(a, b);
    else if (sayfa === "coz") cozSayfasi(a, b);
    else { anaSayfa(); scrollTo(0, 0); }
    if (ilk !== true) ana.focus({ preventScroll: true });
  }
  addEventListener("hashchange", yonlendir);
  yonlendir(true);
})();
