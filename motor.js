/* Telif Hakkı (c) 2026 Murtz (Murtaza Can Bilgin). Tüm hakları saklıdır. */
/*
  ================================================================
  Bismillahirrahmanirrahim — Her işin başı Allah'ın adıyladır.
  Elhamdülillahi Rabbil Alemin — Sonsuz hamd ve şükür Allah'a mahsustur.

  Murtz (murtz.com.tr) — 3D Canlı Oyuncu Lale & 6 Sinematik Sahne Motoru
  "Gayret bizden, tevfik ve bereket Allah'tan."
  La havle ve la kuvvete illa billah • Hasbunallahu ve ni'mel vekil.
  Sıfır harici kütüphane • 0 Gecikme • %100 Türkçe Mimari
  ================================================================
*/

(() => {
  "use strict";

  // Sübhanallah — Tüm sistem tek bir temiz döngüde ve tam emniyetle başlar
  try {
    // ==================== ŞÜKÜR VE TEVEKKÜL SÖZLERİ ====================
    const sukurSozleri = [
      "Bismillahirrahmanirrahim • Hamd ve şükür Allah'a mahsustur",
      "Gayret bizden, tevfik ve bereket Allah'tan",
      "Elhamdülillah • Şükür nimetin bereketidir",
      "Hasbunallahu ve ni'mel vekil • Tevekkül ile",
      "La havle ve la kuvvete illa billah"
    ];

    const uyanisDua = document.getElementById("uyanis-dua");
    if (uyanisDua) {
      uyanisDua.textContent = sukurSozleri[Math.floor(Math.random() * sukurSozleri.length)];
    }

    // Açılış perdesini her halükarda güvenle kaldır (Elhamdülillah)
    const uyanisEkrani = document.getElementById("uyanis-ekrani");
    const perdeKapat = () => {
      if (uyanisEkrani) uyanisEkrani.classList.add("kapandi");
    };
    window.setTimeout(perdeKapat, 950);
    let sekmeAktif = !document.hidden;

    // ==================== TEMEL AYARLAR VE SAHNE BİLGİLERİ ====================
    const ayarlar = {
      mod: 1,
      hiz: 1.0,
      yogunluk: 90,
      bpm: 72,
      parlama: 1.0,
      laleOlcek: 1.0,
      sesAcik: false,
      sesMod: "uzay",
      telKafes: false,
      vitrin: false,
      fareX: window.innerWidth * 0.5,
      fareY: window.innerHeight * 0.5
    };

    const sahneBilgisi = {
      1: { ad: "01 MİKROÇİP", rol: "İŞLEMCİ MİMARI" },
      2: { ad: "02 MANYETİK ALAN", rol: "MANYETİK DİPOL" },
      3: { ad: "03 KUANTUM ATOM", rol: "KUANTUM ÇEKİRDEĞİ" },
      4: { ad: "04 MANTIK MATRİSİ", rol: "SAAT SİNYALİ" },
      5: { ad: "05 SPEKTRUM YÜZEYİ", rol: "DALGA SÜVARİ" },
      6: { ad: "06 FAZ RADARI", rol: "MERKEZ ANTEN" }
    };

    // Ar-Ge Kasası yetki anahtarı (istediğin zaman değiştirebilirsin)
    const kasaAnahtari = "Bismillah";

    // Koda gömülü orijinal Murtz lale vektörü (Maşallah — tam merkez: 880, 968)
    const laleYolu = new Path2D(
      "m 852.48254,1152.1591 c -42.9887,-4.0302 -83.0506,-37.3484 -98.9544,-82.2969 -8.4396,-23.8527 -9.2961,-32.2815 -9.5004,-93.49996 -0.142,-42.55 -0.4711,-53.66 -1.8936,-63.9292 -4.2352,-30.5742 -11.7894,-56.298 -23.2877,-79.3008 -2.4002,-4.8015 -4.3639,-9.032 -4.3639,-9.4011 0,-1.1987 19.2129,0.4797 30.5,2.6644 52.8053,10.2207 105.5156,47.2605 139.211,97.8243 9.1515,13.7328 22.3896,39.5522 27.5036,53.6424 16.3365,45.01096 20.2117,89.41126 10.7791,123.49996 -4.8691,17.5965 -16.5908,35.0411 -28.8173,42.8868 -10.2162,6.5557 -25.1081,9.4165 -41.1764,7.9101 z m 58.7916,-5.5469 c 33.0707,-32.5467 38.9256,-94.5779 15.5973,-165.24996 -6.588,-19.9583 -18.7781,-45.2009 -30.3533,-62.8542 l -8.1006,-12.3541 4.7497,-5.6459 c 7.1927,-8.5498 22.7366,-23.5462 32.8153,-31.6595 32.6419,-26.2764 72.7517,-42.8386 109.33906,-45.1484 l 10.3391,-0.6528 -4.4609,8.9075 c -10.9292,21.823 -18.8276,46.8669 -22.8966,72.5988 -1.8866,11.9311 -2.1804,19.4673 -2.8385,72.8086 -0.6712,54.39926 -0.909,60.32316 -2.7744,69.10246 -10.4142,49.0141 -39.93736,85.1578 -81.85816,100.2145 -5.9737,2.1455 -21.2151,5.683 -24.4856,5.683 -0.5032,0 1.7142,-2.5875 4.9276,-5.75 z M 871.98254,887.16324 c -8.9032,-10.2547 -25.6664,-25.4308 -37.336,-33.801 -6.1169,-4.3875 -8.9027,-6.9875 -8.5717,-8 0.8851,-2.7067 9.5947,-16.6819 14.7458,-23.6608 5.9009,-7.9946 28.1403,-30.4115 34.748,-35.0254 l 4.5631,-3.1862 8.4254,7.1623 c 10.7743,9.159 20.3486,19.0311 28.6148,29.5049 6.4553,8.1791 16.3085,23.7274 16.3099,25.7369 4e-4,0.5675 -4.8368,4.5897 -10.7493,8.9383 -6.3108,4.6415 -17.5129,14.6425 -27.1269,24.2183 -9.0072,8.9714 -16.4322,16.281 -16.5,16.2435 -0.068,-0.037 -3.2731,-3.6963 -7.1231,-8.1308 z"
    );

    // ==================== DOM BAĞLANTILARI ====================
    const tuval = document.getElementById("biyosfer-tuval");
    if (!tuval) return;
    const ciz = tuval.getContext("2d");

    const osiTuval = document.getElementById("osiloskop-tuval");
    const osiCiz = osiTuval ? osiTuval.getContext("2d") : null;

    const bildirimKutu = document.getElementById("bildirim-kutu");
    const telMod = document.getElementById("tel-mod");
    const telRol = document.getElementById("tel-rol");
    const telEylem = document.getElementById("tel-eylem");
    const telFps = document.getElementById("tel-fps");
    const telBpm = document.getElementById("tel-bpm");
    const telKoord = document.getElementById("tel-koord");
    const telSaat = document.getElementById("tel-saat");

    const kontrolPaneli = document.getElementById("kontrol-paneli");
    const komutPenceresi = document.getElementById("komut-penceresi");
    const komutGiris = document.getElementById("komut-giris");
    const komutSonuc = document.getElementById("komut-sonuc");
    const sesDugme = document.getElementById("dugme-ses");

    const sifrePenceresi = document.getElementById("sifre-penceresi");
    const sifreGiris = document.getElementById("sifre-giris");
    const sifreHata = document.getElementById("sifre-hata");
    const sifreBaslik = document.getElementById("sifre-baslik");
    let aktifKasaHedefi = null;

    const tanilamaPenceresi = document.getElementById("tanilama-penceresi");
    const tanilamaCikti = document.getElementById("tanilama-cikti");

    // Canlı ekolayzır çubukları
    const ekoKapsayici = document.getElementById("ekolayzir-cubuklar");
    const ekoCubuklar = [];
    if (ekoKapsayici) {
      for (let i = 0; i < 24; i++) {
        const cubuk = document.createElement("span");
        cubuk.className = "eko-cubuk";
        ekoKapsayici.appendChild(cubuk);
        ekoCubuklar.push(cubuk);
      }
    }

    // ==================== EKRAN ÖLÇÜLENDİRME ====================
    let genislik = window.innerWidth;
    let yukseklik = window.innerHeight;
    let osiGenislik = 400;
    const osiYukseklik = 90;

    function boyutlandir() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      genislik = window.innerWidth;
      yukseklik = window.innerHeight;
      tuval.width = Math.floor(genislik * dpr);
      tuval.height = Math.floor(yukseklik * dpr);
      ciz.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (osiTuval && osiCiz) {
        const rect = osiTuval.getBoundingClientRect();
        osiGenislik = Math.max(260, Math.floor(rect.width || 400));
        osiTuval.width = Math.floor(osiGenislik * dpr);
        osiTuval.height = Math.floor(osiYukseklik * dpr);
        osiCiz.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }
    window.addEventListener("resize", boyutlandir);
    boyutlandir();

    // ==================== BİLDİRİM & KOPYALAMA ====================
    let bildirimZaman = null;
    function bildirimGoster(metin) {
      if (!bildirimKutu) return;
      bildirimKutu.textContent = metin;
      bildirimKutu.classList.remove("gizli");
      window.clearTimeout(bildirimZaman);
      bildirimZaman = window.setTimeout(() => {
        bildirimKutu.classList.add("gizli");
      }, 2200);
    }

    function panoyaKopyala(metin) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(metin)
          .then(() => bildirimGoster(`Kopyalandı: ${metin}`))
          .catch(() => yedekKopyala(metin));
      } else {
        yedekKopyala(metin);
      }
    }

    function yedekKopyala(metin) {
      const alan = document.createElement("textarea");
      alan.value = metin;
      alan.style.position = "fixed";
      alan.style.opacity = "0";
      document.body.appendChild(alan);
      alan.select();
      try {
        document.execCommand("copy");
        bildirimGoster(`Kopyalandı: ${metin}`);
      } catch (err) {
        bildirimGoster(`Adres: ${metin}`);
      }
      document.body.removeChild(alan);
    }

    // ==================== AKUSTİK SES MOTORU (0 HARİCİ DOSYA) ====================
    let sesBaglam = null;
    let anaOsilator = null;
    let altOsilator = null;
    let filtre = null;
    let anaKazanc = null;

    function sesGuncelle() {
      if (!sesBaglam || !anaOsilator || !altOsilator || !anaKazanc || !filtre) return;
      const t = sesBaglam.currentTime;
      const taban = ayarlar.sesMod === "reaktor" ? 94 : ayarlar.sesMod === "nabiz" ? 68 : 54;
      const yukseklikEtkisi = (1 - lale.y / Math.max(1, yukseklik)) * 32;
      const hizEtkisi = Math.min(28, Math.hypot(lale.vx, lale.vy) * 0.04);

      anaOsilator.frequency.setTargetAtTime(taban + yukseklikEtkisi, t, 0.14);
      altOsilator.frequency.setTargetAtTime((taban * 1.5) + hizEtkisi, t, 0.16);
      filtre.frequency.setTargetAtTime(280 + hizEtkisi * 16 + lale.yukseklik * 2, t, 0.12);
      anaKazanc.gain.setTargetAtTime(ayarlar.sesAcik ? 0.055 : 0, t, 0.16);
    }

    function ziplamaSesiCal() {
      if (!ayarlar.sesAcik || !sesBaglam) return;
      try {
        const t = sesBaglam.currentTime;
        const o = sesBaglam.createOscillator();
        const k = sesBaglam.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(140, t);
        o.frequency.exponentialRampToValueAtTime(340, t + 0.16);
        k.gain.setValueAtTime(0.06, t);
        k.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        o.connect(k);
        k.connect(sesBaglam.destination);
        o.start(t);
        o.stop(t + 0.24);
      } catch (err) {
        // Ses donanımı meşgulse sessiz geç
      }
    }

    function inisSesiCal() {
      if (!ayarlar.sesAcik || !sesBaglam) return;
      try {
        const t = sesBaglam.currentTime;
        const o = sesBaglam.createOscillator();
        const k = sesBaglam.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(110, t);
        o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
        k.gain.setValueAtTime(0.075, t);
        k.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        o.connect(k);
        k.connect(sesBaglam.destination);
        o.start(t);
        o.stop(t + 0.22);
      } catch (err) {
        // Sessiz geç
      }
    }

    function sesDegistir(zorlaAc = null) {
      ayarlar.sesAcik = zorlaAc !== null ? zorlaAc : !ayarlar.sesAcik;
      try {
        if (!sesBaglam && ayarlar.sesAcik) {
          const SesCtx = window.AudioContext || window.webkitAudioContext;
          if (SesCtx) {
            sesBaglam = new SesCtx();
            anaOsilator = sesBaglam.createOscillator();
            altOsilator = sesBaglam.createOscillator();
            filtre = sesBaglam.createBiquadFilter();
            anaKazanc = sesBaglam.createGain();

            anaOsilator.type = "sine";
            altOsilator.type = "triangle";
            filtre.type = "lowpass";
            filtre.frequency.value = 320;
            anaKazanc.gain.value = 0;

            anaOsilator.connect(filtre);
            altOsilator.connect(filtre);
            filtre.connect(anaKazanc);
            anaKazanc.connect(sesBaglam.destination);

            anaOsilator.start();
            altOsilator.start();
          }
        }
        if (sesBaglam && sesBaglam.state === "suspended" && ayarlar.sesAcik) {
          sesBaglam.resume();
        }
      } catch (err) {
        // Tarayıcı izin vermediyse sessiz kal
      }

      if (sesDugme) sesDugme.textContent = ayarlar.sesAcik ? "Ses: Açık" : "Ses: Kapalı";
      if (ekoKapsayici) ekoKapsayici.classList.toggle("gizli", !ayarlar.sesAcik);
      sesGuncelle();
      bildirimGoster(ayarlar.sesAcik ? "Akustik motor aktif • Şükürler olsun" : "Akustik motor susturuldu");
    }

    // ==================== 3D PARÇACIK & EFEKT HAVUZLARI ====================
    const yildizlar = [];
    function yildizlariHazirla() {
      yildizlar.length = 0;
      for (let i = 0; i < 160; i++) {
        yildizlar.push({
          x: Math.random(),
          y: Math.random(),
          z: 0.2 + Math.random() * 0.9,
          hiz: 0.008 + Math.random() * 0.025,
          boyut: 0.7 + Math.random() * 1.5
        });
      }
    }
    yildizlariHazirla();

    const sokDalgalari = [];
    const kivilcimlar = [];
    const laleIzleri = [];
    const sicramaDalgalari = []; // Mod 5 dalga yüzeyi sıçramaları için

    function sokDalgasiEkle(x, y, guc = 1, hiz = 320) {
      sokDalgalari.push({ x, y, r: 6, opaklik: 0.75 * guc, hiz });
    }

    function kivilcimPatlat(x, y, adet = 12, guc = 1) {
      const sinir = Math.min(28, adet);
      for (let i = 0; i < sinir; i++) {
        const a = Math.random() * Math.PI * 2;
        const h = (70 + Math.random() * 190) * guc;
        kivilcimlar.push({
          x,
          y,
          vx: Math.cos(a) * h,
          vy: Math.sin(a) * h - 30 * guc,
          omur: 0.35 + Math.random() * 0.55,
          maxOmur: 0.9,
          boyut: 1.2 + Math.random() * 2.2
        });
      }
      if (kivilcimlar.length > 140) kivilcimlar.splice(0, kivilcimlar.length - 140);
    }

    // ==================== 3D OYUNCU: MURTZ LALESİ (HAMD İLE CANLI) ====================
    const lale = {
      x: genislik * 0.58,
      y: yukseklik * 0.54,
      hedefX: genislik * 0.62,
      hedefY: yukseklik * 0.52,
      vx: 0,
      vy: 0,
      yukseklik: 0,       // Zemin üstü zıplama yüksekliği
      vyukseklik: 0,      // Dikey zıplama hızı
      donmeY: 0.2,        // 3D sağ-sol (yaw) dönüş açısı
      donmeX: 0.08,       // 3D öne-arkaya (pitch) eğim
      donmeZ: 0,          // Sağa-sola yatma (roll)
      spinHizi: 0.55,
      taklaKalan: 0,      // Zıplarken yapılan 360° spin
      ezilmeX: 1,
      ezilmeY: 1,
      eylem: "yuruyor",   // yuruyor | kosuyor | zipliyor | donuyor
      kararZaman: 2.2,
      sonIzZaman: 0,
      adimFaz: 0,
      enerjiPatlamasi: 0, // Çip / kuantum / radar etkileşim ışığı
      elleKontrolZaman: 0
    };

    const eylemMetni = {
      yuruyor: "YÜRÜYOR",
      kosuyor: "KOŞUYOR",
      zipliyor: "ZIPLIYOR",
      donuyor: "DÖNÜYOR"
    };

    function laleZiplat(guc = 1.0, takla = true) {
      if (lale.yukseklik < 6) {
        lale.vyukseklik = 330 * guc;
        lale.ezilmeX = 0.8;
        lale.ezilmeY = 1.24;
        if (takla) lale.taklaKalan = Math.PI * 2;
        lale.eylem = "zipliyor";
        lale.enerjiPatlamasi = 1;
        ziplamaSesiCal();
        kivilcimPatlat(lale.x, lale.y + 34, 10, 0.7);
      }
    }

    function laleHedefVer(hx, hy, kos = true, zipla = false) {
      const payX = Math.max(70, genislik * 0.1);
      const payY = Math.max(100, yukseklik * 0.18);
      lale.hedefX = Math.max(payX, Math.min(genislik - payX, hx));
      lale.hedefY = Math.max(payY, Math.min(yukseklik - Math.max(95, yukseklik * 0.18), hy));
      if (kos && lale.yukseklik < 4) lale.eylem = "kosuyor";
      if (zipla) laleZiplat(1.05, true);
    }

    // Klavye yön tuşları (kullanıcı isterse laleyi bizzat yürütsün!)
    const basiliTuslar = new Set();

    function laleGuncelle(dt, zaman) {
      // Kullanıcı ok/WASD tuşlarına basıyorsa doğrudan yön ver
      let tusX = 0;
      let tusY = 0;
      if (basiliTuslar.has("arrowleft") || basiliTuslar.has("a")) tusX -= 1;
      if (basiliTuslar.has("arrowright") || basiliTuslar.has("d")) tusX += 1;
      if (basiliTuslar.has("arrowup") || basiliTuslar.has("w")) tusY -= 1;
      if (basiliTuslar.has("arrowdown") || basiliTuslar.has("s")) tusY += 1;

      if (tusX !== 0 || tusY !== 0) {
        const boy = Math.hypot(tusX, tusY);
        const hiz = 310 * ayarlar.hiz;
        lale.vx += ((tusX / boy) * hiz - lale.vx) * Math.min(1, dt * 8);
        lale.vy += ((tusY / boy) * hiz - lale.vy) * Math.min(1, dt * 8);
        lale.hedefX = lale.x + lale.vx * 0.25;
        lale.hedefY = lale.y + lale.vy * 0.25;
        lale.elleKontrolZaman = 2.0;
        if (lale.yukseklik < 4) lale.eylem = "kosuyor";
      } else {
        lale.elleKontrolZaman = Math.max(0, lale.elleKontrolZaman - dt);
        lale.kararZaman -= dt * ayarlar.hiz;

        // Kendi kendine sinematik kararlar verir (yürür, koşar, zıplar, döner!)
        if (lale.kararZaman <= 0 && lale.elleKontrolZaman <= 0) {
          const r = Math.random();
          const yeniX = genislik * (0.14 + Math.random() * 0.72);
          const yeniY = yukseklik * (0.24 + Math.random() * 0.54);

          if (r < 0.34) {
            lale.eylem = "yuruyor";
            laleHedefVer(yeniX, yeniY, false, false);
            lale.kararZaman = 2.8 + Math.random() * 2.0;
          } else if (r < 0.62) {
            lale.eylem = "kosuyor";
            laleHedefVer(yeniX, yeniY, true, false);
            lale.kararZaman = 1.9 + Math.random() * 1.4;
          } else if (r < 0.84) {
            laleHedefVer(yeniX, yeniY, true, true);
            lale.kararZaman = 1.7 + Math.random() * 1.2;
          } else {
            lale.eylem = "donuyor";
            lale.spinHizi = 3.2;
            lale.enerjiPatlamasi = 0.8;
            lale.kararZaman = 2.1 + Math.random() * 1.2;
          }
        }

        // Hedefe akıcı hareket
        const fx = lale.hedefX - lale.x;
        const fy = lale.hedefY - lale.y;
        const mesafe = Math.hypot(fx, fy);

        if (lale.eylem === "donuyor") {
          lale.vx *= 0.92;
          lale.vy *= 0.92;
        } else if (mesafe > 12) {
          const maksHiz = (lale.eylem === "kosuyor" ? 290 : 125) * ayarlar.hiz;
          const hedefVx = (fx / mesafe) * Math.min(maksHiz, mesafe * 2.6);
          const hedefVy = (fy / mesafe) * Math.min(maksHiz, mesafe * 2.6);
          lale.vx += (hedefVx - lale.vx) * Math.min(1, dt * 4.5);
          lale.vy += (hedefVy - lale.vy) * Math.min(1, dt * 4.5);
        } else {
          lale.vx *= 0.9;
          lale.vy *= 0.9;
          if (lale.eylem === "kosuyor" && lale.yukseklik < 4) lale.eylem = "yuruyor";
        }
      }

      lale.x += lale.vx * dt;
      lale.y += lale.vy * dt;

      // Ekran sınırları içinde tut
      const sinirX = Math.max(55, genislik * 0.08);
      const sinirUst = Math.max(92, yukseklik * 0.14);
      const sinirAlt = yukseklik - Math.max(85, yukseklik * 0.12);
      if (lale.x < sinirX) { lale.x = sinirX; lale.vx = Math.abs(lale.vx); }
      if (lale.x > genislik - sinirX) { lale.x = genislik - sinirX; lale.vx = -Math.abs(lale.vx); }
      if (lale.y < sinirUst) { lale.y = sinirUst; lale.vy = Math.abs(lale.vy); }
      if (lale.y > sinirAlt) { lale.y = sinirAlt; lale.vy = -Math.abs(lale.vy); }

      // Zıplama & Yerçekimi fiziği (Sübhanallah — doğadaki mizan)
      const yercekimi = 760;
      if (lale.yukseklik > 0 || lale.vyukseklik > 0) {
        lale.vyukseklik -= yercekimi * dt;
        lale.yukseklik += lale.vyukseklik * dt;

        // İniş anı!
        if (lale.yukseklik <= 0) {
          lale.yukseklik = 0;
          lale.vyukseklik = 0;
          lale.ezilmeX = 1.24;
          lale.ezilmeY = 0.78;
          lale.eylem = Math.hypot(lale.vx, lale.vy) > 150 ? "kosuyor" : "yuruyor";
          lale.enerjiPatlamasi = 1.0;

          sokDalgasiEkle(lale.x, lale.y + 30, 0.9, 260);
          kivilcimPatlat(lale.x, lale.y + 26, 14, 0.85);
          inisSesiCal();

          // Spektrum yüzeyi modunda suya düşüş halkası oluştur
          if (ayarlar.mod === 5) {
            sicramaDalgalari.push({ x: lale.x, y: lale.y, t0: zaman });
            if (sicramaDalgalari.length > 6) sicramaDalgalari.shift();
          }
        }
      }

      // Adım sekmesi & 3D dönüş açıları
      const hizBuyukluk = Math.hypot(lale.vx, lale.vy);
      lale.adimFaz += dt * (2.6 + hizBuyukluk * 0.032) * ayarlar.hiz;

      const hedefSpin = lale.eylem === "donuyor" ? 3.1 : 0.45 + Math.min(1.5, hizBuyukluk * 0.005);
      lale.spinHizi += (hedefSpin - lale.spinHizi) * Math.min(1, dt * 3.5);
      lale.donmeY += lale.spinHizi * dt * ayarlar.hiz;

      if (lale.taklaKalan > 0.02) {
        const adim = Math.min(lale.taklaKalan, dt * 7.8);
        lale.donmeY += adim;
        lale.taklaKalan -= adim;
      }

      const hedefPitch = Math.sin(zaman * 1.1) * 0.14 + (lale.vyukseklik * -0.0005);
      const hedefRoll = Math.max(-0.34, Math.min(0.34, lale.vx * 0.0012));
      lale.donmeX += (hedefPitch - lale.donmeX) * Math.min(1, dt * 5);
      lale.donmeZ += (hedefRoll - lale.donmeZ) * Math.min(1, dt * 6);

      // Squash & stretch geri toparlanma
      lale.ezilmeX += (1 - lale.ezilmeX) * Math.min(1, dt * 9);
      lale.ezilmeY += (1 - lale.ezilmeY) * Math.min(1, dt * 9);
      lale.enerjiPatlamasi *= Math.pow(0.25, dt);

      // Hızlı koşu/zıplama anında arkaya hayalet iz bırak
      if ((hizBuyukluk > 140 || lale.yukseklik > 14 || lale.eylem === "donuyor") && zaman - lale.sonIzZaman > 0.045) {
        laleIzleri.push({
          x: lale.x,
          y: lale.y - lale.yukseklik - Math.abs(Math.sin(lale.adimFaz)) * 10,
          donmeY: lale.donmeY,
          donmeZ: lale.donmeZ,
          olcek: 0.24 * ayarlar.laleOlcek * (1 + lale.yukseklik * 0.0012),
          opaklik: 0.22
        });
        if (laleIzleri.length > 10) laleIzleri.shift();
        lale.sonIzZaman = zaman;
      }

      if (telEylem) telEylem.textContent = eylemMetni[lale.eylem] || "YÜRÜYOR";
    }

    // ==================== 11 KATMANLI GERÇEK 3D HACİMLİ LALE ÇİZİCİ ====================
    function lale3DCiz(zaman, nefes, zeminYMod5 = null) {
      const temelOlcek = Math.min(genislik, yukseklik) < 620 ? 0.22 : 0.29;
      const olcek = temelOlcek * ayarlar.laleOlcek * (1 + nefes * 0.055);
      const adimSekme = lale.yukseklik < 2 ? Math.abs(Math.sin(lale.adimFaz)) * 11 : 0;
      const tabanY = zeminYMod5 !== null ? zeminYMod5 : lale.y;
      const guncelY = tabanY - lale.yukseklik - adimSekme;
      const parlaklikCarpani = ayarlar.parlama;

      // 1. Zemin Perspektif Gölgesi (zıpladıkça küçülür ve yumuşar -> gerçek 3D derinlik!)
      const golgeOran = Math.max(0.32, 1 - lale.yukseklik / 240);
      ciz.save();
      ciz.translate(lale.x, tabanY + 46 * olcek / 0.29);
      const golgeGrad = ciz.createRadialGradient(0, 0, 2, 0, 0, 48 * olcek / 0.29 * golgeOran);
      golgeGrad.addColorStop(0, `rgba(255, 255, 255, ${0.22 * golgeOran * parlaklikCarpani})`);
      golgeGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ciz.fillStyle = golgeGrad;
      ciz.scale(1.4, 0.34);
      ciz.beginPath();
      ciz.arc(0, 0, 52 * (olcek / 0.29) * golgeOran, 0, Math.PI * 2);
      ciz.fill();
      ciz.restore();

      // 2. Koşu/Zıplama Hayalet İzleri
      for (let i = laleIzleri.length - 1; i >= 0; i--) {
        const iz = laleIzleri[i];
        iz.opaklik *= 0.86;
        if (iz.opaklik < 0.02) {
          laleIzleri.splice(i, 1);
          continue;
        }
        const yEn = Math.cos(iz.donmeY);
        const guvenliX = Math.abs(yEn) < 0.08 ? (yEn >= 0 ? 0.08 : -0.08) : yEn;
        ciz.save();
        ciz.translate(iz.x, iz.y);
        ciz.rotate(iz.donmeZ);
        ciz.scale(iz.olcek * guvenliX, iz.olcek);
        ciz.translate(-880, -968);
        ciz.fillStyle = `rgba(255, 255, 255, ${iz.opaklik})`;
        ciz.fill(laleYolu);
        ciz.restore();
      }

      // 3. Yumuşak Işık Halesi (Hızlı radial gradient — FPS düşürmez!)
      const haleYaricap = (92 + nefes * 26 + lale.enerjiPatlamasi * 42) * (olcek / 0.29);
      const hale = ciz.createRadialGradient(lale.x, guncelY, 6, lale.x, guncelY, haleYaricap);
      hale.addColorStop(0, `rgba(255, 255, 255, ${Math.min(0.45, (0.16 + lale.enerjiPatlamasi * 0.2) * parlaklikCarpani)})`);
      hale.addColorStop(1, "rgba(255, 255, 255, 0)");
      ciz.fillStyle = hale;
      ciz.beginPath();
      ciz.arc(lale.x, guncelY, haleYaricap, 0, Math.PI * 2);
      ciz.fill();

      // 4. 11 Katmanlı Gerçek 3D Ekstrüzyon Gövdesi (Arkadan Öne Sıralama!)
      const cosY = Math.cos(lale.donmeY);
      const sinY = Math.sin(lale.donmeY);
      const sinX = Math.sin(lale.donmeX);
      const guvenliCosY = Math.abs(cosY) < 0.05 ? (cosY >= 0 ? 0.05 : -0.05) : cosY;
      const perspektifOlcek = 1 + lale.yukseklik * 0.0014;
      const sonOlcekX = olcek * perspektifOlcek * lale.ezilmeX * guvenliCosY;
      const sonOlcekY = olcek * perspektifOlcek * lale.ezilmeY * (0.94 + Math.cos(lale.donmeX) * 0.06);

      const yarimKatman = genislik < 780 ? 2 : 3; // Mobil: 5 katman, Masaüstü: 7 katman (buz gibi 3D)
      const kalinlik = 3.2 * (olcek / 0.29);
      const adim = cosY >= 0 ? 1 : -1;
      const bas = cosY >= 0 ? -yarimKatman : yarimKatman;
      const bit = cosY >= 0 ? yarimKatman : -yarimKatman;

      for (let i = bas; adim > 0 ? i <= bit : i >= bit; i += adim) {
        const enOnYuz = i === bit;
        const derinlikOrani = (i + yarimKatman) / (yarimKatman * 2); // 0..1
        const ox = sinY * i * kalinlik;
        const oy = -sinX * i * kalinlik * 0.65;

        ciz.save();
        ciz.translate(lale.x + ox, guncelY + oy);
        ciz.rotate(lale.donmeZ);
        ciz.scale(sonOlcekX, sonOlcekY);
        ciz.translate(-880, -968);

        if (ayarlar.telKafes) {
          ciz.strokeStyle = enOnYuz ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.22)";
          ciz.lineWidth = enOnYuz ? 5 : 2;
          ciz.stroke(laleYolu);
        } else if (enOnYuz) {
          // Ön yüz — ışığı yansıtan parlak gümüş/beyaz
          const isik = Math.min(1, 0.72 + Math.abs(cosY) * 0.28 + lale.enerjiPatlamasi * 0.2);
          ciz.fillStyle = `rgba(255, 255, 255, ${isik})`;
          ciz.fill(laleYolu);
          ciz.strokeStyle = "rgba(255, 255, 255, 0.9)";
          ciz.lineWidth = 3;
          ciz.stroke(laleYolu);
        } else {
          // Yan/arka kalınlık katmanları — metalik gri derinlik
          const ton = Math.floor(85 + derinlikOrani * 115);
          ciz.fillStyle = `rgba(${ton}, ${ton + 4}, ${ton + 10}, 0.88)`;
          ciz.fill(laleYolu);
        }
        ciz.restore();
      }
    }

    // ==================== 6 BAĞIMSIZ SİNEMATİK MÜHENDİSLİK SAHNESİ ====================
    function arkaYildizlariCiz(zaman, dt) {
      const pX = (ayarlar.fareX - genislik / 2) * 0.025;
      const pY = (ayarlar.fareY - yukseklik / 2) * 0.025;
      const adet = Math.floor((ayarlar.yogunluk / 160) * yildizlar.length);

      ciz.fillStyle = "rgba(255,255,255,0.32)";
      for (let i = 0; i < adet; i++) {
        const y = yildizlar[i];
        y.y += y.hiz * dt * ayarlar.hiz;
        if (y.y > 1.05) { y.y = -0.05; y.x = Math.random(); }
        const sx = y.x * genislik - pX * y.z;
        const sy = y.y * yukseklik - pY * y.z;
        const alfa = (0.14 + Math.sin(zaman * 1.8 + i) * 0.08) * y.z;
        ciz.fillStyle = `rgba(255, 255, 255, ${Math.max(0.05, alfa)})`;
        ciz.fillRect(sx, sy, y.boyut, y.boyut);
      }
    }

    // SAHNE 1: 3D Mikroçip (Silikon Die) ve Akan Elektron Yolları
    function sahneMikrocip(zaman, nefes) {
      const hatSayisi = Math.max(12, Math.floor(ayarlar.yogunluk / 5));
      const mx = lale.x;
      const my = lale.y - lale.yukseklik * 0.6;
      const yariCap = Math.min(genislik, yukseklik) * 0.56;

      // Arka PCB ızgarası
      ciz.strokeStyle = "rgba(255, 255, 255, 0.035)";
      ciz.lineWidth = 1;
      const kare = 64;
      ciz.beginPath();
      for (let x = 0; x < genislik; x += kare) { ciz.moveTo(x, 0); ciz.lineTo(x, yukseklik); }
      for (let y = 0; y < yukseklik; y += kare) { ciz.moveTo(0, y); ciz.lineTo(genislik, y); }
      ciz.stroke();

      // Merkezden çıkan bakır/gümüş veri yolları ve akan elektronlar
      for (let i = 0; i < hatSayisi; i++) {
        const aci = (i / hatSayisi) * Math.PI * 2 + Math.sin(zaman * 0.12) * 0.04;
        const r1 = 36;
        const rKiril = 110 + (i % 3) * 45;
        const r2 = yariCap;

        const x1 = mx + Math.cos(aci) * r1;
        const y1 = my + Math.sin(aci) * r1;
        const xm = mx + Math.cos(aci) * rKiril;
        const ym = my + Math.sin(aci) * rKiril;
        const kirilAci = aci + (i % 2 === 0 ? 0.25 : -0.25);
        const x2 = mx + Math.cos(kirilAci) * r2;
        const y2 = my + Math.sin(kirilAci) * r2;

        ciz.strokeStyle = `rgba(255, 255, 255, ${0.09 + lale.enerjiPatlamasi * 0.16})`;
        ciz.lineWidth = 1;
        ciz.beginPath();
        ciz.moveTo(x1, y1);
        ciz.lineTo(xm, ym);
        ciz.lineTo(x2, y2);
        ciz.stroke();

        // Köşe pedi (Via)
        ciz.fillStyle = "rgba(255, 255, 255, 0.28)";
        ciz.beginPath();
        ciz.arc(xm, ym, 2.2, 0, Math.PI * 2);
        ciz.fill();

        // İki yönlü akan elektron paketleri
        const p = (zaman * (0.45 + lale.enerjiPatlamasi * 0.7) * ayarlar.hiz + i * 0.19) % 1;
        let ex, ey;
        if (p < 0.4) {
          const u = p / 0.4;
          ex = x1 + (xm - x1) * u;
          ey = y1 + (ym - y1) * u;
        } else {
          const u = (p - 0.4) / 0.6;
          ex = xm + (x2 - xm) * u;
          ey = ym + (y2 - ym) * u;
        }
        ciz.fillStyle = `rgba(255, 255, 255, ${0.85 * Math.min(1.2, ayarlar.parlama)})`;
        ciz.beginPath();
        ciz.arc(ex, ey, 2.3 + lale.enerjiPatlamasi * 1.2, 0, Math.PI * 2);
        ciz.fill();
      }

      // Oyuncu lale en önde
      lale3DCiz(zaman, nefes);
    }

    // SAHNE 2: Canlı Elektromanyetik Alan ve Kutup Çizgileri
    function sahneManyetikAlan(zaman, nefes) {
      const mx = lale.x;
      const my = lale.y - lale.yukseklik;
      const cekimX = (ayarlar.fareX - mx) * 0.16;
      const cekimY = (ayarlar.fareY - my) * 0.16;
      const halkaSayisi = 8;

      ciz.save();
      ciz.translate(mx, my);
      ciz.rotate(lale.donmeZ * 0.8 + Math.sin(zaman * 0.25) * 0.08);

      // Sağ ve sol manyetik dipol lobları
      for (let taraf = -1; taraf <= 1; taraf += 2) {
        for (let i = 1; i <= halkaSayisi; i++) {
          const rx = i * 28 + Math.sin(zaman * 1.3 + i) * 6 + lale.enerjiPatlamasi * 14;
          const ry = i * 20;
          ciz.strokeStyle = `rgba(255, 255, 255, ${Math.max(0.05, 0.3 - i * 0.028)})`;
          ciz.lineWidth = 1;
          ciz.beginPath();
          ciz.ellipse(
            taraf * rx * 0.82 + cekimX * (i / halkaSayisi) * 0.4,
            cekimY * (i / halkaSayisi) * 0.4,
            rx * 0.85,
            ry * 1.28,
            0,
            0,
            Math.PI * 2
          );
          ciz.stroke();

          // Alan çizgisi üzerinde dolaşan manyetik akı fotonu
          const aci = zaman * (0.9 + i * 0.1) * ayarlar.hiz * taraf + i;
          const fx = taraf * rx * 0.82 + cekimX * (i / halkaSayisi) * 0.4 + Math.cos(aci) * rx * 0.85;
          const fy = cekimY * (i / halkaSayisi) * 0.4 + Math.sin(aci) * ry * 1.28;
          ciz.fillStyle = "rgba(255, 255, 255, 0.78)";
          ciz.beginPath();
          ciz.arc(fx, fy, 1.9, 0, Math.PI * 2);
          ciz.fill();
        }
      }
      ciz.restore();

      lale3DCiz(zaman, nefes);
    }

    // SAHNE 3: 3D Kuantum Atom (Gerçek Z-Sıralı Elektron Yörüngeleri!)
    function sahneKuantumAtom(zaman, nefes) {
      const mx = lale.x;
      const my = lale.y - lale.yukseklik;
      const yorungeSayisi = 5;
      const onElektronlar = [];

      // Önce halkaları ve arkadaki elektronları çiz
      for (let i = 0; i < yorungeSayisi; i++) {
        const egim = (i / yorungeSayisi) * Math.PI + zaman * 0.08 * ayarlar.hiz;
        const rx = (118 + i * 26 + lale.enerjiPatlamasi * 28) * ayarlar.laleOlcek;
        const ry = (42 + i * 10 + lale.enerjiPatlamasi * 8) * ayarlar.laleOlcek;

        ciz.save();
        ciz.translate(mx, my);
        ciz.rotate(egim);
        ciz.strokeStyle = `rgba(255, 255, 255, ${0.14 + (i === 0 ? 0.12 : 0)})`;
        ciz.lineWidth = 1;
        ciz.beginPath();
        ciz.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ciz.stroke();
        ciz.restore();

        const aci = zaman * (1.2 + i * 0.28 + lale.enerjiPatlamasi * 0.9) * ayarlar.hiz + i * 1.3;
        const lx = Math.cos(aci) * rx;
        const ly = Math.sin(aci) * ry;
        const sinE = Math.sin(egim);
        const cosE = Math.cos(egim);
        const wx = mx + lx * cosE - ly * sinE;
        const wy = my + lx * sinE + ly * cosE;
        const derinlik = Math.sin(aci); // <0 arkada, >=0 önde

        if (derinlik < 0) {
          ciz.fillStyle = "rgba(255, 255, 255, 0.42)";
          ciz.beginPath();
          ciz.arc(wx, wy, 2.2, 0, Math.PI * 2);
          ciz.fill();
        } else {
          onElektronlar.push({ x: wx, y: wy, d: derinlik });
        }
      }

      // Merkezde gerçek 3D oyuncu lale çekirdek olarak durur
      lale3DCiz(zaman, nefes);

      // Ön taraftan geçen elektronları lalenin ÜSTÜNE çiz!
      for (let k = 0; k < onElektronlar.length; k++) {
        const e = onElektronlar[k];
        const r = 3.2 + e.d * 1.4;
        ciz.fillStyle = "rgba(255, 255, 255, 0.95)";
        ciz.beginPath();
        ciz.arc(e.x, e.y, r, 0, Math.PI * 2);
        ciz.fill();
      }
    }

    // SAHNE 4: Canlı Mantık Devresi ve Sinyal Matrisi (VE / VEYA / XOR)
    const kapilar = ["&", "≥1", "=1", "0", "1"];
    function sahneMantikMatrisi(zaman, nefes) {
      const adim = Math.max(68, Math.floor(110 - ayarlar.yogunluk * 0.25));
      ciz.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ciz.textAlign = "center";
      ciz.textBaseline = "middle";

      for (let x = adim * 0.5; x < genislik; x += adim) {
        for (let y = adim * 0.5; y < yukseklik; y += adim) {
          const d = Math.hypot(x - lale.x, y - lale.y);
          const nabiz = Math.sin(d * 0.025 - zaman * 2.8 * ayarlar.hiz);
          const yakin = d < 180 + lale.enerjiPatlamasi * 120;
          const aktif = nabiz > 0.35 || (yakin && nabiz > 0.05);

          if (aktif) {
            ciz.strokeStyle = yakin ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.1)";
            ciz.strokeRect(x - 14, y - 12, 28, 24);
            ciz.fillStyle = yakin ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.38)";
            const idx = Math.abs(Math.floor(x * 0.03 + y * 0.02 + zaman * 1.2)) % kapilar.length;
            ciz.fillText(kapilar[idx], x, y);
          } else {
            ciz.fillStyle = "rgba(255,255,255,0.1)";
            ciz.fillText("0", x, y);
          }
        }
      }

      lale3DCiz(zaman, nefes);
    }

    // SAHNE 5: 3D Dalga Kılavuzu / Spektrum Yüzeyi (Lale Dalga Sörfü Yapar!)
    function dalgaYuksekligiHesapla(x, satirY, zaman) {
      let y = Math.sin(x * 0.012 + zaman * 1.6 * ayarlar.hiz) * 14
            + Math.cos(satirY * 0.028 - zaman * 1.2 * ayarlar.hiz) * 10;
      const dLale = Math.hypot(x - lale.x, satirY - lale.y);
      y += Math.sin(dLale * 0.04 - zaman * 3.4 * ayarlar.hiz) * Math.max(0, 1 - dLale / 380) * 14;

      // Sıçrama / iniş halkaları
      for (let s = 0; s < sicramaDalgalari.length; s++) {
        const sd = sicramaDalgalari[s];
        const yas = zaman - sd.t0;
        if (yas > 2.2) continue;
        const r = yas * 220;
        const fark = Math.abs(Math.hypot(x - sd.x, satirY - sd.y) - r);
        if (fark < 42) {
          y -= Math.cos((fark / 42) * Math.PI * 0.5) * 26 * (1 - yas / 2.2);
        }
      }
      return y;
    }

    function sahneSpektrumYuzeyi(zaman, nefes) {
      const satirSayisi = 15;
      const sutunSayisi = 34;
      const ufukY = yukseklik * 0.34;
      const altY = yukseklik * 0.96;

      ciz.lineWidth = 1;
      for (let r = 0; r < satirSayisi; r++) {
        const t = r / (satirSayisi - 1);
        const tabanY = ufukY + Math.pow(t, 1.35) * (altY - ufukY);
        ciz.strokeStyle = `rgba(255, 255, 255, ${0.06 + t * 0.25})`;
        ciz.beginPath();
        for (let c = 0; c <= sutunSayisi; c++) {
          const sx = (c / sutunSayisi) * genislik;
          const yuk = dalgaYuksekligiHesapla(sx, tabanY, zaman) * (0.45 + t * 0.75);
          if (c === 0) ciz.moveTo(sx, tabanY + yuk);
          else ciz.lineTo(sx, tabanY + yuk);
        }
        ciz.stroke();
      }

      // Lale dalganın tam üstünde sörf yapar!
      const altDalga = dalgaYuksekligiHesapla(lale.x, lale.y, zaman);
      lale3DCiz(zaman, nefes, lale.y + altDalga);
    }

    // SAHNE 6: Lazer Tarayıcı / Faz Dizili Radar (Phased Array)
    const hedefler = [];
    for (let i = 0; i < 8; i++) {
      hedefler.push({ a: (i / 8) * Math.PI * 2 + 0.3, rOran: 0.26 + (i % 3) * 0.25 });
    }

    function sahneFazRadari(zaman, nefes) {
      const mx = lale.x;
      const my = lale.y - lale.yukseklik * 0.3;
      const maksR = Math.min(genislik, yukseklik) * 0.44;

      // Dış halka ve kılavuz artısı
      for (let i = 1; i <= 4; i++) {
        ciz.strokeStyle = `rgba(255, 255, 255, ${i === 4 ? 0.2 : 0.09})`;
        ciz.lineWidth = 1;
        ciz.beginPath();
        ciz.arc(mx, my, (maksR / 4) * i, 0, Math.PI * 2);
        ciz.stroke();
      }
      ciz.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ciz.beginPath();
      ciz.moveTo(mx - maksR, my); ciz.lineTo(mx + maksR, my);
      ciz.moveTo(mx, my - maksR); ciz.lineTo(mx, my + maksR);
      ciz.stroke();

      // Dönen yumuşak tarama yelpazesi
      const tarama = zaman * 1.15 * ayarlar.hiz;
      const yayGrad = ciz.createRadialGradient(mx, my, 12, mx, my, maksR);
      yayGrad.addColorStop(0, "rgba(255, 255, 255, 0.22)");
      yayGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ciz.fillStyle = yayGrad;
      ciz.beginPath();
      ciz.moveTo(mx, my);
      ciz.arc(mx, my, maksR, tarama - 0.5, tarama);
      ciz.closePath();
      ciz.fill();

      // Keskin tarama çizgisi
      ciz.strokeStyle = "rgba(255, 255, 255, 0.72)";
      ciz.lineWidth = 1.6;
      ciz.beginPath();
      ciz.moveTo(mx, my);
      ciz.lineTo(mx + Math.cos(tarama) * maksR, my + Math.sin(tarama) * maksR);
      ciz.stroke();

      // Gizli hedefler ve koordinat kilidi
      ciz.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ciz.textAlign = "left";
      for (let i = 0; i < hedefler.length; i++) {
        const h = hedefler[i];
        const hx = mx + Math.cos(h.a) * maksR * h.rOran;
        const hy = my + Math.sin(h.a) * maksR * h.rOran;
        const fark = ((tarama - h.a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const iz = fark < 1.2 ? 1 - fark / 1.2 : 0.1;

        ciz.fillStyle = `rgba(255, 255, 255, ${iz})`;
        ciz.beginPath();
        ciz.arc(hx, hy, 2.4 + iz * 2, 0, Math.PI * 2);
        ciz.fill();

        if (iz > 0.35) {
          ciz.strokeStyle = `rgba(255, 255, 255, ${iz * 0.8})`;
          ciz.strokeRect(hx - 7, hy - 7, 14, 14);
          ciz.fillText(`H0${i + 1}`, hx + 11, hy + 3);
        }
      }

      lale3DCiz(zaman, nefes);
    }

    // ==================== EFEKTLER: ŞOK DALGASI & KIVILCIM ====================
    function efektleriCiz(dt) {
      // Şok dalgaları
      for (let i = sokDalgalari.length - 1; i >= 0; i--) {
        const d = sokDalgalari[i];
        d.r += d.hiz * dt;
        d.opaklik *= Math.pow(0.18, dt);
        ciz.beginPath();
        ciz.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ciz.strokeStyle = `rgba(255, 255, 255, ${d.opaklik})`;
        ciz.lineWidth = 1.5;
        ciz.stroke();
        if (d.opaklik < 0.025) sokDalgalari.splice(i, 1);
      }

      // Kıvılcımlar
      for (let i = kivilcimlar.length - 1; i >= 0; i--) {
        const k = kivilcimlar[i];
        k.omur -= dt;
        if (k.omur <= 0) { kivilcimlar.splice(i, 1); continue; }
        k.vy += 240 * dt;
        k.x += k.vx * dt;
        k.y += k.vy * dt;
        ciz.fillStyle = `rgba(255, 255, 255, ${(k.omur / k.maxOmur) * 0.9})`;
        ciz.fillRect(k.x, k.y, k.boyut, k.boyut);
      }
    }

    // ==================== OSİLOSKOP VE EKOLAYZIR ====================
    function osiloskopCiz(zaman) {
      if (!osiCiz) return;
      osiCiz.clearRect(0, 0, osiGenislik, osiYukseklik);
      osiCiz.strokeStyle = "rgba(255, 255, 255, 0.85)";
      osiCiz.lineWidth = 1.6;
      osiCiz.beginPath();

      const frekans = ayarlar.sesMod === "reaktor" ? 0.068 : ayarlar.sesMod === "nabiz" ? 0.036 : 0.022;
      const genlik = (ayarlar.sesAcik ? 28 : 13) + lale.enerjiPatlamasi * 12;

      for (let x = 0; x <= osiGenislik; x += 2) {
        const zarf = Math.sin((x / osiGenislik) * Math.PI);
        const y = osiYukseklik / 2
          + Math.sin(x * frekans + zaman * 4.2 * ayarlar.hiz) * genlik * zarf
          + Math.sin(x * frekans * 2.1 - zaman * 2.5) * 4 * zarf;
        if (x === 0) osiCiz.moveTo(x, y);
        else osiCiz.lineTo(x, y);
      }
      osiCiz.stroke();

      // Ekolayzır çubukları (ses açıkken canlı hareket)
      if (ayarlar.sesAcik && ekoCubuklar.length > 0) {
        for (let i = 0; i < ekoCubuklar.length; i++) {
          const deger = Math.abs(Math.sin(zaman * 5.2 + i * 0.45)) * 20 + 4 + lale.enerjiPatlamasi * 6;
          ekoCubuklar[i].style.height = `${Math.min(28, deger)}px`;
        }
      }
    }

    // ==================== TEK, SAĞLAM VE KESİNTİSİZ ANA DÖNGÜ ====================
    let sonZaman = performance.now();
    let fpsSayac = 0;
    let fpsZaman = sonZaman;

    function anaDongu(simdi) {
      if (window.murtzDuraklat) return;
      if (!sekmeAktif) return;
      const dt = Math.min(0.05, Math.max(0.001, (simdi - sonZaman) / 1000));
      sonZaman = simdi;
      const zaman = simdi / 1000;
      const nefes = (Math.sin((zaman * ayarlar.bpm / 60) * Math.PI * 2) + 1) * 0.5;

      ciz.clearRect(0, 0, genislik, yukseklik);

      arkaYildizlariCiz(zaman, dt);
      laleGuncelle(dt, zaman);
      sesGuncelle();

      switch (ayarlar.mod) {
        case 1: sahneMikrocip(zaman, nefes); break;
        case 2: sahneManyetikAlan(zaman, nefes); break;
        case 3: sahneKuantumAtom(zaman, nefes); break;
        case 4: sahneMantikMatrisi(zaman, nefes); break;
        case 5: sahneSpektrumYuzeyi(zaman, nefes); break;
        case 6: sahneFazRadari(zaman, nefes); break;
        default: sahneMikrocip(zaman, nefes); break;
      }

      efektleriCiz(dt);
      osiloskopCiz(zaman);

      fpsSayac++;
      if (simdi - fpsZaman >= 1000) {
        if (telFps) telFps.textContent = `${fpsSayac} FPS`;
        fpsSayac = 0;
        fpsZaman = simdi;
        if (telSaat) {
          telSaat.textContent = new Date().toLocaleTimeString("tr-TR", { hour12: false });
        }
      }

      window.murtzKareId = window.requestAnimationFrame(anaDongu);
    }
    window.murtzKareId = window.requestAnimationFrame(anaDongu);

    // ==================== MOD, ETKİLEŞİM VE KONTROLLER ====================
    function modSec(yeniMod) {
      ayarlar.mod = yeniMod;
      const bilgi = sahneBilgisi[yeniMod] || sahneBilgisi[1];
      if (telMod) telMod.textContent = bilgi.ad;
      if (telRol) telRol.textContent = `ROL: ${bilgi.rol}`;

      document.querySelectorAll(".mod-dugme[data-mod]").forEach((dugme) => {
        dugme.classList.toggle("aktif", Number(dugme.dataset.mod) === yeniMod);
      });

      lale.enerjiPatlamasi = 1;
      laleZiplat(0.95, true);
      bildirimGoster(`${bilgi.ad} • Rol: ${bilgi.rol}`);
    }

    document.querySelectorAll(".mod-dugme[data-mod]").forEach((b) => {
      b.addEventListener("click", () => modSec(Number(b.dataset.mod)));
    });

    document.querySelectorAll(".ses-mod-dugme").forEach((b) => {
      b.addEventListener("click", () => {
        ayarlar.sesMod = b.dataset.sesmod;
        document.querySelectorAll(".ses-mod-dugme").forEach((x) => x.classList.toggle("aktif", x === b));
        sesGuncelle();
      });
    });

    if (sesDugme) sesDugme.addEventListener("click", () => sesDegistir());

    const ziplatDugme = document.getElementById("dugme-ziplat");
    if (ziplatDugme) ziplatDugme.addEventListener("click", () => laleZiplat(1.15, true));

    const panelZiplat = document.getElementById("panel-ziplat");
    if (panelZiplat) panelZiplat.addEventListener("click", () => laleZiplat(1.15, true));

    // Fare hareketi & ekrana tıklayınca lalenin koşup zıplaması
    window.addEventListener("pointermove", (e) => {
      ayarlar.fareX = e.clientX;
      ayarlar.fareY = e.clientY;
      if (telKoord) {
        telKoord.textContent = `X:${String(Math.round(e.clientX)).padStart(3, "0")} Y:${String(Math.round(e.clientY)).padStart(3, "0")}`;
      }
    });

    window.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a, input, aside, .komut-penceresi, .sifre-penceresi, .tanilama-penceresi")) {
        return;
      }
      sokDalgasiEkle(e.clientX, e.clientY, 1, 340);
      kivilcimPatlat(e.clientX, e.clientY, 8, 0.55);
      laleHedefVer(e.clientX, e.clientY, true, true);
    });

    // Tek tıkla e-posta kopyalama (küçük ikon kutucuğu)
    const epostaDugme = document.getElementById("kopyala-eposta");
    if (epostaDugme) {
      epostaDugme.addEventListener("click", () => {
        panoyaKopyala(epostaDugme.dataset.kopya || "info@murtz.com.tr");
      });
    }

    // ==================== ÖZEL ŞİFRELİ AR-GE KASASI ====================
    function sifrePencereAc(projeId) {
      aktifKasaHedefi = projeId;
      if (sifreBaslik) sifreBaslik.textContent = `${projeId} • Yetki Doğrulama`;
      if (sifreHata) sifreHata.classList.add("gizli");
      if (sifreGiris) sifreGiris.value = "";
      if (sifrePenceresi) sifrePenceresi.classList.remove("gizli");
      if (sifreGiris) sifreGiris.focus();
    }

    function sifreKontrol() {
      const girilen = (sifreGiris?.value || "").trim().toLowerCase();
      if (girilen === kasaAnahtari && aktifKasaHedefi) {
        const kart = document.querySelector(`.kilitli-kart[data-proje="${aktifKasaHedefi}"]`);
        if (kart) {
          kart.classList.add("acildi");
          const btn = kart.querySelector(".kasa-ac-dugme");
          if (btn) btn.textContent = "Erişim Açıldı ✓";
        }
        if (sifrePenceresi) sifrePenceresi.classList.add("gizli");
        laleZiplat(1.2, true);
        bildirimGoster("Yetki doğrulandı • Elhamdülillah");
      } else {
        if (sifreHata) sifreHata.classList.remove("gizli");
      }
    }

    document.querySelectorAll(".kasa-ac-dugme").forEach((b) => {
      b.addEventListener("click", () => sifrePencereAc(b.dataset.hedef));
    });
    document.getElementById("sifre-onay")?.addEventListener("click", sifreKontrol);
    document.getElementById("sifre-iptal")?.addEventListener("click", () => sifrePenceresi?.classList.add("gizli"));
    sifreGiris?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") sifreKontrol();
    });

    // ==================== KONTROL PANELİ ====================
    document.getElementById("dugme-panel")?.addEventListener("click", () => kontrolPaneli?.classList.toggle("gizli"));
    document.getElementById("panel-kapat")?.addEventListener("click", () => kontrolPaneli?.classList.add("gizli"));
    document.getElementById("ayar-hiz")?.addEventListener("input", (e) => { ayarlar.hiz = Number(e.target.value); });
    document.getElementById("ayar-yogunluk")?.addEventListener("input", (e) => { ayarlar.yogunluk = Number(e.target.value); });
    document.getElementById("ayar-bpm")?.addEventListener("input", (e) => {
      ayarlar.bpm = Number(e.target.value);
      if (telBpm) telBpm.textContent = `${ayarlar.bpm} BPM`;
    });
    document.getElementById("ayar-parlama")?.addEventListener("input", (e) => { ayarlar.parlama = Number(e.target.value); });
    document.getElementById("ayar-olcek")?.addEventListener("input", (e) => { ayarlar.laleOlcek = Number(e.target.value); });

    function telKafesDegistir() {
      ayarlar.telKafes = !ayarlar.telKafes;
      document.body.classList.toggle("tel-kafes", ayarlar.telKafes);
      bildirimGoster(ayarlar.telKafes ? "Tel Kafes (CAD) Modu Açık" : "Normal Görünüm");
    }

    function vitrinDegistir() {
      ayarlar.vitrin = !ayarlar.vitrin;
      document.body.classList.toggle("vitrin-modu", ayarlar.vitrin);
      bildirimGoster(ayarlar.vitrin ? "Sinema Vitrin (Zen) Modu Açık" : "Normal Görünüm");
    }

    document.getElementById("dugme-telkafes")?.addEventListener("click", telKafesDegistir);
    document.getElementById("dugme-vitrin")?.addEventListener("click", vitrinDegistir);

    // ==================== SİSTEM TANILAMA (SELF-TEST) ====================
    function tanilamaCalistir() {
      if (!tanilamaPenceresi || !tanilamaCikti) return;
      const satirlar = [
        "Çekirdek Matematik Motoru ....... [TAMAM]",
        "11 Katmanlı 3D Oyuncu Lale ...... [AKTİF]",
        "6 Bağımsız Mühendislik Sahnesi .. [HAZIR]",
        "Harici Kütüphane Yükü ........... [0 KB]",
        "Hamd, Şükür ve Tevekkül ......... [DAİMİ]"
      ];
      tanilamaCikti.textContent = "Tanılama başlatıldı...\n";
      tanilamaPenceresi.classList.remove("gizli");
      satirlar.forEach((satir, idx) => {
        window.setTimeout(() => {
          tanilamaCikti.textContent += `${satir}\n`;
        }, 220 * (idx + 1));
      });
    }
    document.getElementById("tanilama-kapat")?.addEventListener("click", () => tanilamaPenceresi?.classList.add("gizli"));

    // ==================== KOMUT KONSOLU (/ veya Ctrl+K) ====================
    function komutCalistir(ham) {
      const k = ham.trim().toLowerCase();
      if (!k) return;

      if (k.startsWith("mod ")) {
        const no = Number(k.replace("mod ", ""));
        if (no >= 1 && no <= 6) { modSec(no); konsolKapat(); return; }
      } else if (k === "zipla" || k === "zıpla") {
        laleZiplat(1.25, true); konsolKapat(); return;
      } else if (k === "kos" || k === "koş") {
        laleHedefVer(genislik * (0.15 + Math.random() * 0.7), yukseklik * (0.25 + Math.random() * 0.5), true, false);
        konsolKapat(); return;
      } else if (k === "don" || k === "dön") {
        lale.eylem = "donuyor"; lale.spinHizi = 4.2; lale.kararZaman = 3.2; konsolKapat(); return;
      } else if (k === "yuru" || k === "yürü") {
        lale.eylem = "yuruyor"; konsolKapat(); return;
      } else if (k === "telkafes") {
        telKafesDegistir(); konsolKapat(); return;
      } else if (k === "vitrin") {
        vitrinDegistir(); konsolKapat(); return;
      } else if (k === "ses ac" || k === "ses aç") {
        sesDegistir(true); konsolKapat(); return;
      } else if (k === "ses kapat") {
        sesDegistir(false); konsolKapat(); return;
      } else if (k === "kopyala mail" || k === "mail") {
        panoyaKopyala("info@murtz.com.tr"); konsolKapat(); return;
      } else if (k === "test") {
        konsolKapat(); tanilamaCalistir(); return;
      } else if (k === "hamd" || k === "sukur" || k === "şükür") {
        bildirimGoster("Elhamdülillahi Rabbil Alemin • Tevekkül ile"); konsolKapat(); return;
      } else if (k === "mimari" || k === "iletisim" || k === "yetkinlikler") {
        document.getElementById(k)?.scrollIntoView({ behavior: "smooth" }); konsolKapat(); return;
      } else if (k === "arge" || k === "kasa") {
        document.getElementById("arge-kasasi")?.scrollIntoView({ behavior: "smooth" }); konsolKapat(); return;
      } else if (k === "kayitlar") {
        document.getElementById("surum-gunlugu")?.scrollIntoView({ behavior: "smooth" }); konsolKapat(); return;
      } else if (k === "basa") {
        window.scrollTo({ top: 0, behavior: "smooth" }); konsolKapat(); return;
      }

      if (komutSonuc) {
        komutSonuc.textContent = "Komutlar: mod 1..6, zipla, kos, don, telkafes, vitrin, test, ses ac/kapat, mail, hamd";
      }
    }

    function konsolAc() {
      if (!komutPenceresi) return;
      komutPenceresi.classList.remove("gizli");
      if (komutGiris) { komutGiris.value = ""; komutGiris.focus(); }
    }

    function konsolKapat() {
      if (komutPenceresi) komutPenceresi.classList.add("gizli");
    }

    document.getElementById("dugme-konsol")?.addEventListener("click", konsolAc);
    document.querySelectorAll(".komut-kisayollar button").forEach((b) => {
      b.addEventListener("click", () => komutCalistir(b.dataset.komut || ""));
    });

    komutGiris?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") komutCalistir(komutGiris.value);
    });

    // Global klavye kısayolları
    window.addEventListener("keydown", (e) => {
      const k = e.key.toLowerCase();
      if (e.key === "Escape") {
        konsolKapat();
        sifrePenceresi?.classList.add("gizli");
        tanilamaPenceresi?.classList.add("gizli");
        return;
      }

      const yaziyor = document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA");
      if ((e.key === "/" || (e.ctrlKey && k === "k")) && !yaziyor) {
        e.preventDefault();
        konsolAc();
        return;
      }
      if (yaziyor) return;

      basiliTuslar.add(k);
      if (k === "g") telKafesDegistir();
      else if (k === "v") vitrinDegistir();
      else if (k === "j") laleZiplat(1.15, true);
      else if (k >= "1" && k <= "6") modSec(Number(k));
    });

    window.addEventListener("keyup", (e) => {
      basiliTuslar.delete(e.key.toLowerCase());
    });
  // Sekme arka plandayken veya okuma modundayken sıfır işlemci / sıfır pil kullanımı

function donguYenidenBaslat() {
  if (!sekmeAktif || window.murtzDuraklat) return;
  if (window.murtzKareId) window.cancelAnimationFrame(window.murtzKareId);
  sonZaman = performance.now();
  window.murtzKareId = window.requestAnimationFrame(anaDongu);
}

document.addEventListener("visibilitychange", () => {
  sekmeAktif = !document.hidden;
  if (sekmeAktif) donguYenidenBaslat();
});

// Okuma Modu ve manuel duraklatma köprüsü (index.html ile ortak)
window.murtzMotorDurum = function (durdur) {
  window.murtzDuraklat = Boolean(durdur);
  if (window.murtzDuraklat) {
    if (window.murtzKareId) {
      window.cancelAnimationFrame(window.murtzKareId);
      window.murtzKareId = 0;
    }
  } else {
    donguYenidenBaslat();
  }
};
  } catch (hata) {
    // Allah korusun beklenmedik bir hata olursa bile perde açılsın
    const perde = document.getElementById("uyanis-ekrani");
    if (perde) perde.classList.add("kapandi");
    console.error("Murtz başlatma hatası:", hata);
  }
})();
// Telif yılını otomatik güncelle
const guncelYil = new Date().getFullYear();
const telifYazi = document.getElementById("telif-yazi");
if (telifYazi) {
  telifYazi.setAttribute("data-tr", `© ${guncelYil} Murtz • Tüm Hakları Saklıdır`);
  telifYazi.setAttribute("data-en", `© ${guncelYil} Murtz • All Rights Reserved`);
  telifYazi.textContent = telifYazi.getAttribute(document.documentElement.lang === "en" ? "data-en" : "data-tr");
}
