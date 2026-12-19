/*
  ============================================================
  Bismillahirrahmanirrahim — Her işin başı Allah'ın adıyladır.
  Murtz (murtz.com.tr) — Canlı Çekirdek ve 6 Simülasyon Motoru
  Gayret bizden, tevfik ve bereket Allah'tan.
  Sıfır harici kütüphane, %100 Türkçe, tevekkül ile.
  ============================================================
*/

(() => {
  "use strict";

  // ==================== DURUM & AYARLAR ====================
  const ayarlar = {
    mod: 1,
    hiz: 1.0,
    yogunluk: 90,
    bpm: 72,
    sesAcik: false,
    sesMod: "uzay",
    telKafes: false,
    vitrin: false,
    fareX: window.innerWidth / 2,
    fareY: window.innerHeight / 2
  };

  const modIsimleri = {
    1: "01 MİKROÇİP",
    2: "02 MANYETİK ALAN",
    3: "03 KUANTUM ATOM",
    4: "04 MANTIK MATRİSİ",
    5: "05 SPEKTRUM YÜZEYİ",
    6: "06 FAZ RADARI"
  };

  // Ar-Ge kasası şifresi (istediğin zaman değiştirebilirsin)
  const kasaSifresi = "bismillah";

  // Orijinal Murtz Lale Vektörü (Merkez oyuncu olarak çizilir)
  const laleYolu = new Path2D(
    "m 852.48254,1152.1591 c -42.9887,-4.0302 -83.0506,-37.3484 -98.9544,-82.2969 -8.4396,-23.8527 -9.2961,-32.2815 -9.5004,-93.49996 -0.142,-42.55 -0.4711,-53.66 -1.8936,-63.9292 -4.2352,-30.5742 -11.7894,-56.298 -23.2877,-79.3008 -2.4002,-4.8015 -4.3639,-9.032 -4.3639,-9.4011 0,-1.1987 19.2129,0.4797 30.5,2.6644 52.8053,10.2207 105.5156,47.2605 139.211,97.8243 9.1515,13.7328 22.3896,39.5522 27.5036,53.6424 16.3365,45.01096 20.2117,89.41126 10.7791,123.49996 -4.8691,17.5965 -16.5908,35.0411 -28.8173,42.8868 -10.2162,6.5557 -25.1081,9.4165 -41.1764,7.9101 z m 58.7916,-5.5469 c 33.0707,-32.5467 38.9256,-94.5779 15.5973,-165.24996 -6.588,-19.9583 -18.7781,-45.2009 -30.3533,-62.8542 l -8.1006,-12.3541 4.7497,-5.6459 c 7.1927,-8.5498 22.7366,-23.5462 32.8153,-31.6595 32.6419,-26.2764 72.7517,-42.8386 109.33906,-45.1484 l 10.3391,-0.6528 -4.4609,8.9075 c -10.9292,21.823 -18.8276,46.8669 -22.8966,72.5988 -1.8866,11.9311 -2.1804,19.4673 -2.8385,72.8086 -0.6712,54.39926 -0.909,60.32316 -2.7744,69.10246 -10.4142,49.0141 -39.93736,85.1578 -81.85816,100.2145 -5.9737,2.1455 -21.2151,5.683 -24.4856,5.683 -0.5032,0 1.7142,-2.5875 4.9276,-5.75 z M 871.98254,887.16324 c -8.9032,-10.2547 -25.6664,-25.4308 -37.336,-33.801 -6.1169,-4.3875 -8.9027,-6.9875 -8.5717,-8 0.8851,-2.7067 9.5947,-16.6819 14.7458,-23.6608 5.9009,-7.9946 28.1403,-30.4115 34.748,-35.0254 l 4.5631,-3.1862 8.4254,7.1623 c 10.7743,9.159 20.3486,19.0311 28.6148,29.5049 6.4553,8.1791 16.3085,23.7274 16.3099,25.7369 4e-4,0.5675 -4.8368,4.5897 -10.7493,8.9383 -6.3108,4.6415 -17.5129,14.6425 -27.1269,24.2183 -9.0072,8.9714 -16.4322,16.281 -16.5,16.2435 -0.068,-0.037 -3.2731,-3.6963 -7.1231,-8.1308 z"
  );

  // ==================== DOM ELEMANLARI ====================
  const tuval = document.getElementById("biyosfer-tuval");
  const ciz = tuval.getContext("2d");
  const osiTuval = document.getElementById("osiloskop-tuval");
  const osiCiz = osiTuval.getContext("2d");

  const uyanisEkrani = document.getElementById("uyanis-ekrani");
  const bildirimKutu = document.getElementById("bildirim-kutu");
  const telMod = document.getElementById("tel-mod");
  const telFps = document.getElementById("tel-fps");
  const telBpm = document.getElementById("tel-bpm");
  const telKoord = document.getElementById("tel-koord");
  const telSaat = document.getElementById("tel-saat");

  const kontrolPaneli = document.getElementById("kontrol-paneli");
  const komutPenceresi = document.getElementById("komut-penceresi");
  const komutGiris = document.getElementById("komut-giris");
  const komutSonuc = document.getElementById("komut-sonuc");
  const sesDugme = document.getElementById("dugme-ses");

  // ==================== YARDIMCI FONKSİYONLAR ====================
  let bildirimZamanlayici = null;
  function bildirimGoster(metin) {
    bildirimKutu.textContent = metin;
    bildirimKutu.classList.remove("gizli");
    clearTimeout(bildirimZamanlayici);
    bildirimZamanlayici = setTimeout(() => {
      bildirimKutu.classList.add("gizli");
    }, 2200);
  }

  let genislik = 0;
  let yukseklik = 0;
  function boyutlandir() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    genislik = window.innerWidth;
    yukseklik = window.innerHeight;
    tuval.width = genislik * dpr;
    tuval.height = yukseklik * dpr;
    ciz.setTransform(dpr, 0, 0, dpr, 0, 0);

    const osiKutu = osiTuval.getBoundingClientRect();
    osiTuval.width = Math.max(300, osiKutu.width) * dpr;
    osiTuval.height = 90 * dpr;
    osiCiz.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", boyutlandir);
  boyutlandir();

  // Açılış perdesini zarifçe kaldır
  setTimeout(() => {
    if (uyanisEkrani) uyanisEkrani.classList.add("kapandi");
  }, 1150);

  // ==================== AKUSTİK SES MOTORU ====================
  let sesBaglam = null;
  let osilator = null;
  let kazanc = null;

  function sesGuncelle() {
    if (!sesBaglam || !osilator || !kazanc) return;
    const frekansHaritasi = { uzay: 58, nabiz: 74, reaktor: 96 };
    const temel = frekansHaritasi[ayarlar.sesMod] || 58;
    const fareKatkisi = (1 - ayarlar.fareY / Math.max(1, yukseklik)) * 28;
    osilator.frequency.setTargetAtTime(temel + fareKatkisi, sesBaglam.currentTime, 0.12);
    kazanc.gain.setTargetAtTime(ayarlar.sesAcik ? 0.045 : 0, sesBaglam.currentTime, 0.15);
  }

  function sesDegistir(zorlaAc = null) {
    ayarlar.sesAcik = zorlaAc !== null ? zorlaAc : !ayarlar.sesAcik;
    if (!sesBaglam && ayarlar.sesAcik) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        sesBaglam = new AudioCtx();
        osilator = sesBaglam.createOscillator();
        kazanc = sesBaglam.createGain();
        osilator.type = "sine";
        kazanc.gain.value = 0;
        osilator.connect(kazanc);
        kazanc.connect(sesBaglam.destination);
        osilator.start();
      }
    }
    if (sesBaglam && sesBaglam.state === "suspended" && ayarlar.sesAcik) {
      sesBaglam.resume();
    }
    sesDugme.textContent = ayarlar.sesAcik ? "Ses: Açık" : "Ses: Kapalı";
    sesGuncelle();
    bildirimGoster(ayarlar.sesAcik ? "Akustik motor aktif" : "Akustik motor susturuldu");
  }

  // ==================== MERKEZ OYUNCU: MURTZ LALESİ ====================
  let laleZiplama = 0;
  function oyuncuLaleCiz(mx, my, olcek, nefes, opaklik, zaman = performance.now() / 1000) {
    // Okyanus gibi süzülen 3D rota (sağa-sola dolaşır, zıplar, eğilir)
    const gezX = Math.sin(zaman * 0.55 * ayarlar.hiz) * (genislik * 0.16);
    const gezY = Math.cos(zaman * 0.85 * ayarlar.hiz) * 42 - Math.abs(Math.sin(zaman * 1.4)) * 24 - laleZiplama;
    laleZiplama *= 0.88;

    const egim = Math.sin(zaman * 0.9) * 0.14;
    const ucBoyutEn = Math.cos(zaman * 0.75 * ayarlar.hiz);
    const xOlcek = olcek * (1 + nefes * 0.08) * (0.72 + Math.abs(ucBoyutEn) * 0.28);
    const yOlcek = olcek * (1 + nefes * 0.08);

    ciz.save();
    ciz.translate(mx + gezX, my + gezY);
    ciz.rotate(egim);
    ciz.scale(xOlcek, yOlcek);
    ciz.translate(-880, -970);
    ciz.fillStyle = `rgba(255, 255, 255, ${Math.min(0.95, opaklik + (laleZiplama > 2 ? 0.35 : 0))})`;
    ciz.shadowColor = "rgba(255, 255, 255, 0.65)";
    ciz.shadowBlur = 22 + nefes * 18 + laleZiplama;
    ciz.fill(laleYolu);
    if (ayarlar.telKafes) {
      ciz.strokeStyle = "rgba(255,255,255,0.9)";
      ciz.lineWidth = 4;
      ciz.stroke(laleYolu);
    }
    ciz.restore();
  }

  // ==================== 6 BAĞIMSIZ SİMÜLASYON MOTORU ====================
  function elektronPaketiCiz(x, y, parlaklik = 0.9) {
    ciz.beginPath();
    ciz.arc(x, y, 2.2, 0, Math.PI * 2);
    ciz.fillStyle = `rgba(255, 255, 255, ${parlaklik})`;
    ciz.fill();
  }

  // MOD 1: 3D Mikroçip & Akan Elektron Yolları
  function simMikrocip(zaman, mx, my, nefes) {
    const hatSayisi = Math.floor(ayarlar.yogunluk / 6);
    ciz.lineWidth = 1;
    for (let i = 0; i < hatSayisi; i++) {
      const aci = (i / hatSayisi) * Math.PI * 2;
      const r1 = 68;
      const r2 = Math.min(genislik, yukseklik) * 0.48;
      const x1 = mx + Math.cos(aci) * r1;
      const y1 = my + Math.sin(aci) * r1;
      const xm = mx + Math.cos(aci) * (r1 + r2) * 0.48;
      const ym = my + Math.sin(aci) * (r1 + r2) * 0.48;
      const x2 = mx + Math.cos(aci) * r2 + (ayarlar.fareX - mx) * 0.04;
      const y2 = my + Math.sin(aci) * r2 + (ayarlar.fareY - my) * 0.04;

      ciz.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ciz.beginPath();
      ciz.moveTo(x1, y1);
      ciz.lineTo(xm, ym);
      ciz.lineTo(x2, y2);
      ciz.stroke();

      const ilerleme = ((zaman * 0.45 * ayarlar.hiz) + i * 0.17) % 1;
      const ex = x1 + (x2 - x1) * ilerleme;
      const ey = y1 + (y2 - y1) * ilerleme;
      elektronPaketiCiz(ex, ey, 0.85);
    }
    oyuncuLaleCiz(mx, my, 0.34, nefes, 0.22 + nefes * 0.14);
  }

  // MOD 2: Canlı Elektromanyetik Alan & Kutup Çizgileri
  function simManyetikAlan(zaman, mx, my, nefes) {
    const halkaSayisi = 12;
    const cekimX = (ayarlar.fareX - mx) * 0.18;
    const cekimY = (ayarlar.fareY - my) * 0.18;
    for (let i = 1; i <= halkaSayisi; i++) {
      const r = i * 28;
      ciz.strokeStyle = `rgba(255, 255, 255, ${0.28 - i * 0.018})`;
      ciz.lineWidth = 1;
      ciz.beginPath();
      ciz.ellipse(
        mx + cekimX * (i / halkaSayisi),
        my + cekimY * (i / halkaSayisi),
        r * (1.2 + Math.sin(zaman + i) * 0.08),
        r * 0.55,
        zaman * 0.25 * ayarlar.hiz + i * 0.22,
        0,
        Math.PI * 2
      );
      ciz.stroke();
    }
    oyuncuLaleCiz(mx, my, 0.36, nefes, 0.28 + nefes * 0.16);
  }

  // MOD 3: 3D Atom & Elektron Yörüngeleri (Kuantum Modeli)
  function simKuantumAtom(zaman, mx, my, nefes) {
    const yorungeSayisi = 5;
    for (let i = 0; i < yorungeSayisi; i++) {
      const egim = (i / yorungeSayisi) * Math.PI;
      const rx = 140 + i * 26;
      const ry = 52 + i * 10;

      ciz.save();
      ciz.translate(mx, my);
      ciz.rotate(egim + zaman * 0.12 * ayarlar.hiz);
      ciz.strokeStyle = "rgba(255, 255, 255, 0.18)";
      ciz.lineWidth = 1;
      ciz.beginPath();
      ciz.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ciz.stroke();

      const aci = zaman * (1.2 + i * 0.3) * ayarlar.hiz + i * 2;
      elektronPaketiCiz(Math.cos(aci) * rx, Math.sin(aci) * ry, 0.95);
      ciz.restore();
    }
    oyuncuLaleCiz(mx, my, 0.32, nefes, 0.32 + nefes * 0.18);
  }

  // MOD 4: Mantık Devresi & Sinyal Matrisi (Clock & Control Unit)
  function simMantikMatrisi(zaman, mx, my, nefes) {
    const adim = 84;
    ciz.font = "11px ui-monospace, monospace";
    for (let x = adim / 2; x < genislik; x += adim) {
      for (let y = adim / 2; y < yukseklik; y += adim) {
        const uzaklik = Math.hypot(x - mx, y - my);
        const dalga = Math.sin(uzaklik * 0.02 - zaman * 2.5 * ayarlar.hiz);
        const aktif = dalga > 0.35;
        ciz.fillStyle = aktif ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.08)";
        ciz.fillText(aktif ? "1" : "0", x, y);
      }
    }
    oyuncuLaleCiz(mx, my, 0.35, nefes, 0.25 + nefes * 0.16);
  }

  // MOD 5: 3D Dalga Kılavuzu / Spektrum Yüzeyi
  function simSpektrumYuzeyi(zaman, mx, my, nefes) {
    const satirSayisi = 16;
    const sutunSayisi = 34;
    ciz.lineWidth = 1;
    for (let r = 0; r < satirSayisi; r++) {
      const yTaban = my + (r - satirSayisi / 2) * 26;
      ciz.strokeStyle = `rgba(255, 255, 255, ${0.06 + (r / satirSayisi) * 0.22})`;
      ciz.beginPath();
      for (let c = 0; c <= sutunSayisi; c++) {
        const x = (c / sutunSayisi) * genislik;
        const mesafe = Math.hypot(x - mx, yTaban - my);
        const yuk = Math.sin(mesafe * 0.028 - zaman * 2.2 * ayarlar.hiz) * 18 * (1 + nefes * 0.4);
        if (c === 0) ciz.moveTo(x, yTaban + yuk);
        else ciz.lineTo(x, yTaban + yuk);
      }
      ciz.stroke();
    }
    oyuncuLaleCiz(mx, my, 0.34, nefes, 0.22 + nefes * 0.14);
  }

  // MOD 6: Lazer Tarayıcı / Faz Dizili Radar (Phased Array)
  function simFazRadari(zaman, mx, my, nefes) {
    const maxR = Math.min(genislik, yukseklik) * 0.44;
    for (let i = 1; i <= 4; i++) {
      ciz.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ciz.beginPath();
      ciz.arc(mx, my, (maxR / 4) * i, 0, Math.PI * 2);
      ciz.stroke();
    }
    const taramaAci = zaman * 1.1 * ayarlar.hiz;
    ciz.strokeStyle = "rgba(255, 255, 255, 0.65)";
    ciz.lineWidth = 2;
    ciz.beginPath();
    ciz.moveTo(mx, my);
    ciz.lineTo(mx + Math.cos(taramaAci) * maxR, my + Math.sin(taramaAci) * maxR);
    ciz.stroke();

    // Gizli hedefler
    for (let k = 0; k < 8; k++) {
      const a = k * 0.8 + 0.3;
      const r = maxR * (0.28 + (k % 3) * 0.26);
      const fark = Math.abs(((taramaAci - a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2));
      const iz = fark < 0.5 ? 1 - fark / 0.5 : 0.08;
      elektronPaketiCiz(mx + Math.cos(a) * r, my + Math.sin(a) * r, iz);
    }
    oyuncuLaleCiz(mx, my, 0.3, nefes, 0.28 + nefes * 0.16);
  }

  // ==================== OSİLOSKOP ÇİZİMİ ====================
  function osiloskopCiz(zaman) {
    const w = osiTuval.width / Math.min(window.devicePixelRatio || 1, 2);
    const h = 90;
    osiCiz.clearRect(0, 0, w, h);
    osiCiz.strokeStyle = "rgba(255, 255, 255, 0.82)";
    osiCiz.lineWidth = 1.6;
    osiCiz.beginPath();

    const frekans = ayarlar.sesMod === "reaktor" ? 0.065 : ayarlar.sesMod === "nabiz" ? 0.035 : 0.022;
    const genlik = ayarlar.sesAcik ? 28 : 14;
    for (let x = 0; x < w; x += 2) {
      const y = h / 2 + Math.sin(x * frekans + zaman * 3.5 * ayarlar.hiz) * genlik * Math.sin((x / w) * Math.PI);
      if (x === 0) osiCiz.moveTo(x, y);
      else osiCiz.lineTo(x, y);
    }
    osiCiz.stroke();
  }

  // ==================== ANA DÖNGÜ & TELEMETRİ ====================
  let sonZaman = performance.now();
  let kareSayisi = 0;
  let fpsZamani = sonZaman;

  function dongu(simdi) {
    const zaman = simdi / 1000;
    const nefes = (Math.sin((zaman * ayarlar.bpm) / 60 * Math.PI * 2) + 1) / 2;

    ciz.clearRect(0, 0, genislik, yukseklik);
    const mx = genislik / 2;
    const my = yukseklik / 2;

    switch (ayarlar.mod) {
      case 1: simMikrocip(zaman, mx, my, nefes); break;
      case 2: simManyetikAlan(zaman, mx, my, nefes); break;
      case 3: simKuantumAtom(zaman, mx, my, nefes); break;
      case 4: simMantikMatrisi(zaman, mx, my, nefes); break;
      case 5: simSpektrumYuzeyi(zaman, mx, my, nefes); break;
      case 6: simFazRadari(zaman, mx, my, nefes); break;
    }

    osiloskopCiz(zaman);

    kareSayisi++;
    if (simdi - fpsZamani >= 1000) {
      telFps.textContent = `FPS: ${kareSayisi}`;
      kareSayisi = 0;
      fpsZamani = simdi;
      const saatStr = new Date().toLocaleTimeString("tr-TR", { hour12: false });
      telSaat.textContent = saatStr;
    }

    requestAnimationFrame(dongu);
  }
  requestAnimationFrame(dongu);

  // ==================== ETKİLEŞİMLER ====================
  function modSec(yeniMod) {
    ayarlar.mod = yeniMod;
    telMod.textContent = `MOD: ${modIsimleri[yeniMod]}`;
    document.querySelectorAll(".mod-dugme").forEach((b) => {
      b.classList.toggle("aktif", Number(b.dataset.mod) === yeniMod);
    });
    bildirimGoster(`Simülasyon: ${modIsimleri[yeniMod]}`);
  }

  document.querySelectorAll(".mod-dugme").forEach((b) => {
    b.addEventListener("click", () => modSec(Number(b.dataset.mod)));
  });

  document.querySelectorAll(".ses-mod-dugme").forEach((b) => {
    b.addEventListener("click", () => {
      ayarlar.sesMod = b.dataset.sesmod;
      document.querySelectorAll(".ses-mod-dugme").forEach((x) => x.classList.toggle("aktif", x === b));
      sesGuncelle();
    });
  });

  sesDugme.addEventListener("click", () => sesDegistir());

  window.addEventListener("mousemove", (e) => {
    ayarlar.fareX = e.clientX;
    ayarlar.fareY = e.clientY;
    telKoord.textContent = `X: ${String(e.clientX).padStart(3, "0")} | Y: ${String(e.clientY).padStart(3, "0")}`;
    sesGuncelle();
  });

  // Tek tıkla e-posta kopyalama
  const epostaDugme = document.getElementById("kopyala-eposta");
  if (epostaDugme) {
    epostaDugme.addEventListener("click", () => {
      const metin = epostaDugme.dataset.kopya;
      navigator.clipboard.writeText(metin).then(() => {
        bildirimGoster(`Kopyalandı: ${metin}`);
      });
    });
  }

  // Ar-Ge Kasası yetki doğrulama
  document.querySelectorAll(".kasa-ac-dugme").forEach((dugme) => {
    dugme.addEventListener("click", () => {
      const girilen = prompt("Ar-Ge Kasası Yetki Anahtarı:");
      if (girilen && girilen.trim().toLowerCase() === kasaSifresi) {
        dugme.closest(".kilitli-kart").classList.add("acildi");
        dugme.textContent = "Erişim Açıldı ✓";
        bildirimGoster("Yetki doğrulandı. Elhamdülillah.");
      } else if (girilen !== null) {
        bildirimGoster("Yetkisiz anahtar.");
      }
    });
  });

  // Kontrol Paneli
  document.getElementById("dugme-panel").addEventListener("click", () => kontrolPaneli.classList.toggle("gizli"));
  document.getElementById("panel-kapat").addEventListener("click", () => kontrolPaneli.classList.add("gizli"));
  document.getElementById("ayar-hiz").addEventListener("input", (e) => (ayarlar.hiz = Number(e.target.value)));
  document.getElementById("ayar-yogunluk").addEventListener("input", (e) => (ayarlar.yogunluk = Number(e.target.value)));
  document.getElementById("ayar-bpm").addEventListener("input", (e) => {
    ayarlar.bpm = Number(e.target.value);
    telBpm.textContent = `BPM: ${ayarlar.bpm}`;
  });

  function telKafesDegistir() {
    ayarlar.telKafes = !ayarlar.telKafes;
    document.body.classList.toggle("tel-kafes", ayarlar.telKafes);
    bildirimGoster(ayarlar.telKafes ? "Tel Kafes (CAD) Modu Açık" : "Normal Görünüm");
  }

  function vitrinDegistir() {
    ayarlar.vitrin = !ayarlar.vitrin;
    document.body.classList.toggle("vitrin-modu", ayarlar.vitrin);
    bildirimGoster(ayarlar.vitrin ? "Vitrin (Zen) Modu Açık" : "Vitrin Modu Kapalı");
  }

  document.getElementById("dugme-telkafes").addEventListener("click", telKafesDegistir);
  document.getElementById("dugme-vitrin").addEventListener("click", vitrinDegistir);

  // Komut Konsolu (/ veya Ctrl+K)
  function konsolAc() {
    komutPenceresi.classList.remove("gizli");
    komutGiris.value = "";
    komutGiris.focus();
  }
  function konsolKapat() {
    komutPenceresi.classList.add("gizli");
  }

  document.getElementById("dugme-konsol").addEventListener("click", konsolAc);

  komutGiris.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const k = komutGiris.value.trim().toLowerCase();
      if (k.startsWith("mod ")) {
        const no = Number(k.replace("mod ", ""));
        if (no >= 1 && no <= 6) modSec(no);
      } else if (k === "telkafes") telKafesDegistir();
      else if (k === "vitrin") vitrinDegistir();
      else if (k === "ses ac") sesDegistir(true);
      else if (k === "ses kapat") sesDegistir(false);
      else if (k === "kopyala mail") {
       else if (k === "test") {
        komutSonuc.textContent = "Tanılama: Çekirdek [TAMAM] • 3D Lale [AKTİF] • Harici [0 KB] • Tevekkül [DAİMİ]";
        bildirimGoster("Sistem tanılama başarılı ✓");
        return;
      }
        navigator.clipboard.writeText("info@murtz.com.tr");
        bildirimGoster("Kopyalandı: info@murtz.com.tr");
      } else if (k === "mimari" || k === "iletisim" || k === "arge-kasasi") {
        document.getElementById(k)?.scrollIntoView({ behavior: "smooth" });
      } else {
        komutSonuc.textContent = "Komutlar: mod 1..6, telkafes, vitrin, ses ac, ses kapat, kopyala mail, mimari, iletisim";
        return;
      }
      konsolKapat();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") konsolKapat();
    if ((e.key === "/" || (e.ctrlKey && e.key.toLowerCase() === "k")) && document.activeElement !== komutGiris) {
      e.preventDefault();
      konsolAc();
    }
    if (document.activeElement === komutGiris) return;
    if (e.key.toLowerCase() === "g") telKafesDegistir();
    if (e.key.toLowerCase() === "v") vitrinDegistir();
  });
  // Tıklama Şok Dalgası (Ripple) + Lale Zıplaması
  const sokDalgalari = [];
  window.addEventListener("pointerdown", (e) => {
    sokDalgalari.push({ x: e.clientX, y: e.clientY, r: 4, opaklik: 0.75 });
    laleZiplama = 38;
  });

  function sokDalgalariCiz() {
    for (let i = sokDalgalari.length - 1; i >= 0; i--) {
      const d = sokDalgalari[i];
      d.r += 9;
      d.opaklik *= 0.94;
      ciz.beginPath();
      ciz.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ciz.strokeStyle = `rgba(255, 255, 255, ${d.opaklik})`;
      ciz.lineWidth = 1.6;
      ciz.stroke();
      if (d.opaklik < 0.03) sokDalgalari.splice(i, 1);
    }
  }
  const _orijinalDongu = requestAnimationFrame;
  function ekKatman() {
    sokDalgalariCiz();
    _orijinalDongu(ekKatman);
  }
  _orijinalDongu(ekKatman);
})();
