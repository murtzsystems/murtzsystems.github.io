(() => {
  // 1) Sistem Uyanış Sekansı
  window.addEventListener("load", () => {
    const uyanis = document.getElementById("uyanis-ekrani");
    if (uyanis) {
      setTimeout(() => uyanis.classList.add("gizli"), 850);
    }
  });

  const tuval = document.getElementById("biyosfer-tuval");
  const dalgaTuval = document.getElementById("dalga-tuval");
  if (!tuval || !dalgaTuval) return;

  const cizim = tuval.getContext("2d");
  const dalgaCizim = dalgaTuval.getContext("2d");

  const fpsEl = document.getElementById("fps-gosterge");
  const nabizEl = document.getElementById("nabiz-gosterge");
  const modDugmeleri = document.querySelectorAll(".mod-dugme");
  const sesDugmesi = document.getElementById("ses-dugmesi");
  const sesMetin = document.getElementById("ses-metin");

  let genislik = 0;
  let yukseklik = 0;
  let zaman = 0;
  let aktifMod = "biyosfer";
  let kaydirma = 0;
  let guncelFps = 60;
  let guncelNabiz = 72;

  const fare = { x: 0, y: 0, hedefX: 0, hedefY: 0, hiz: 0 };

  // 2) Manyetik Cam Kart Işık Takibi
  document.querySelectorAll(".isikli-kart").forEach((kart) => {
    kart.addEventListener("mousemove", (e) => {
      const kutu = kart.getBoundingClientRect();
      kart.style.setProperty("--fare-x", `${e.clientX - kutu.left}px`);
      kart.style.setProperty("--fare-y", `${e.clientY - kutu.top}px`);
    });
  });

  // 3) Organik Ses Motoru + AnalyserNode (0 KB Harici Dosya)
  let sesBaglam = null;
  let anaKazanc = null;
  let analizor = null;
  let sesVerisi = null;
  let ambiyansOsilator1 = null;
  let ambiyansOsilator2 = null;
  let sesAcik = false;

  function sesSisteminiBaslat() {
    if (sesBaglam) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    sesBaglam = new AudioCtx();
    anaKazanc = sesBaglam.createGain();
    anaKazanc.gain.value = 0.0;

    analizor = sesBaglam.createAnalyser();
    analizor.fftSize = 128;
    sesVerisi = new Uint8Array(analizor.frequencyBinCount);

    anaKazanc.connect(analizor);
    analizor.connect(sesBaglam.destination);

    ambiyansOsilator1 = sesBaglam.createOscillator();
    ambiyansOsilator2 = sesBaglam.createOscillator();
    const filtre = sesBaglam.createBiquadFilter();

    ambiyansOsilator1.type = "sine";
    ambiyansOsilator1.frequency.value = 55;
    ambiyansOsilator2.type = "triangle";
    ambiyansOsilator2.frequency.value = 82.41;

    filtre.type = "lowpass";
    filtre.frequency.value = 180;

    const icKazanc = sesBaglam.createGain();
    icKazanc.gain.value = 0.28;

    ambiyansOsilator1.connect(filtre);
    ambiyansOsilator2.connect(filtre);
    filtre.connect(icKazanc);
    icKazanc.connect(anaKazanc);

    ambiyansOsilator1.start();
    ambiyansOsilator2.start();
  }

  function sesDurumunuAyarla(yeniDurum) {
    sesSisteminiBaslat();
    if (sesBaglam.state === "suspended") sesBaglam.resume();
    sesAcik = yeniDurum;
    sesDugmesi.classList.toggle("acik", sesAcik);
    sesDugmesi.setAttribute("aria-pressed", String(sesAcik));
    sesMetin.textContent = sesAcik ? "Ses: Açık" : "Ses: Kapalı";

    const hedef = sesAcik ? 0.35 : 0.0;
    anaKazanc.gain.cancelScheduledValues(sesBaglam.currentTime);
    anaKazanc.gain.linearRampToValueAtTime(hedef, sesBaglam.currentTime + 0.3);
    if (sesAcik) tepkiSesiCal(260, 0.18);
  }

  function tepkiSesiCal(frekans = 340, sure = 0.12) {
    if (!sesAcik || !sesBaglam) return;
    const simdi = sesBaglam.currentTime;
    const osc = sesBaglam.createOscillator();
    const kazanc = sesBaglam.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(frekans, simdi);
    osc.frequency.exponentialRampToValueAtTime(frekans * 1.45, simdi + sure);

    kazanc.gain.setValueAtTime(0.08, simdi);
    kazanc.gain.exponentialRampToValueAtTime(0.001, simdi + sure);

    osc.connect(kazanc);
    kazanc.connect(analizor);
    osc.start(simdi);
    osc.stop(simdi + sure);
  }

  sesDugmesi.addEventListener("click", () => sesDurumunuAyarla(!sesAcik));

  document.querySelectorAll(".tepki-sesi").forEach((el) => {
    el.addEventListener("mouseenter", () => tepkiSesiCal(420, 0.07));
    el.addEventListener("click", () => tepkiSesiCal(280, 0.12));
  });

  // 4) Etkileşimli Türkçe Çekirdek Konsolu
  const konsolAcBtn = document.getElementById("konsol-ac-btn");
  const konsolKapatBtn = document.getElementById("konsol-kapat-btn");
  const konsolPaneli = document.getElementById("konsol-paneli");
  const konsolCikti = document.getElementById("konsol-cikti");
  const konsolGirdi = document.getElementById("konsol-girdi");

  function konsolYaz(metin) {
    const p = document.createElement("p");
    p.textContent = metin;
    konsolCikti.appendChild(p);
    konsolCikti.scrollTop = konsolCikti.scrollHeight;
  }

  function konsolAcKapat(zorla) {
    const acikMi = typeof zorla === "boolean" ? zorla : !konsolPaneli.classList.contains("acik");
    konsolPaneli.classList.toggle("acik", acikMi);
    konsolPaneli.setAttribute("aria-hidden", String(!acikMi));
    if (acikMi) setTimeout(() => konsolGirdi.focus(), 120);
  }

  konsolAcBtn.addEventListener("click", () => konsolAcKapat());
  konsolKapatBtn.addEventListener("click", () => konsolAcKapat(false));

  window.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== konsolGirdi) {
      e.preventDefault();
      konsolAcKapat(true);
    } else if (e.key === "Escape") {
      konsolAcKapat(false);
    }
  });

  function modDegistir(yeniMod) {
    aktifMod = yeniMod;
    modDugmeleri.forEach((b) => b.classList.toggle("aktif", b.dataset.mod === yeniMod));
  }

  konsolGirdi.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const komut = konsolGirdi.value.trim().toLowerCase();
    konsolGirdi.value = "";
    if (!komut) return;

    konsolYaz(`> ${komut}`);
    tepkiSesiCal(320, 0.08);

    if (komut === "yardim") {
      konsolYaz("Komutlar: durum, nabiz, mod biyosfer, mod reaktor, mod dalga, ses ac, ses kapat, temizle");
    } else if (komut === "durum") {
      konsolYaz(`Durum: CANLI | Mod: ${aktifMod.toUpperCase()} | Kütüphane: 0 KB | ${guncelFps} FPS`);
    } else if (komut === "nabiz") {
      konsolYaz(`Anlık organizma nabzı: ${guncelNabiz} BPM`);
    } else if (komut === "mod biyosfer") {
      modDegistir("biyosfer");
      konsolYaz("Sahne modu -> BİYOSFER");
    } else if (komut === "mod reaktor") {
      modDegistir("reaktor");
      konsolYaz("Sahne modu -> ÇEKİRDEK");
    } else if (komut === "mod dalga") {
      modDegistir("dalga");
      konsolYaz("Sahne modu -> YÜZEY");
    } else if (komut === "ses ac") {
      sesDurumunuAyarla(true);
      konsolYaz("Akustik motor aktif.");
    } else if (komut === "ses kapat") {
      sesDurumunuAyarla(false);
      konsolYaz("Akustik motor sessize alındı.");
    } else if (komut === "temizle") {
      konsolCikti.innerHTML = "";
    } else {
      konsolYaz(`Bilinmeyen komut: "${komut}". "yardim" yazabilirsiniz.`);
    }
  });

  // 5) 3D Biyosfer ve Scroll ile Şekil Değiştirme Motoru
  function boyutlandir() {
    const oran = Math.min(window.devicePixelRatio || 1, 2);
    genislik = window.innerWidth;
    yukseklik = window.innerHeight;
    tuval.width = genislik * oran;
    tuval.height = yukseklik * oran;
    cizim.setTransform(oran, 0, 0, oran, 0, 0);

    dalgaTuval.width = genislik * oran;
    dalgaTuval.height = 54 * oran;
    dalgaCizim.setTransform(oran, 0, 0, oran, 0, 0);
  }

  const hucreler = [];
  for (let i = 0; i < 160; i++) {
    const teta = Math.acos(1 - (2 * (i + 0.5)) / 160);
    const fi = Math.PI * (1 + Math.sqrt(5)) * i;
    hucreler.push({ teta, fi, faz: Math.random() * Math.PI * 2 });
  }

  function dondur(x, y, z, ax, ay) {
    const y1 = y * Math.cos(ax) - z * Math.sin(ax);
    const z1 = y * Math.sin(ax) + z * Math.cos(ax);
    const x2 = x * Math.cos(ay) + z1 * Math.sin(ay);
    const z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
    return { x: x2, y: y1, z: z2 };
  }

  function projekteEt(p, mx, my, mesafe = 680) {
    const olcek = mesafe / (mesafe + p.z);
    return { x: mx + p.x * olcek, y: my + p.y * olcek, olcek, z: p.z };
  }

  function biyosferCiz(mx, my, yaricap) {
    const aciY = zaman * 0.28 + fare.x * 1.1;
    const aciX = 0.2 + fare.y * 0.7 + kaydirma * 1.2;
    const nefes = 1 + Math.sin(zaman * 1.8) * 0.06 + fare.hiz * 0.04;
    // Scroll arttıkça küre yatay sinir ağına yayılır
    const dagilma = Math.sin(kaydirma * Math.PI) * 1.15;

    const izdusumler = hucreler.map((h) => {
      const dalga = Math.sin(zaman * 2.2 + h.faz + h.teta * 3) * 16;
      const r = (yaricap + dalga) * nefes * (1 + dagilma * 0.6);
      const x = r * Math.sin(h.teta) * Math.cos(h.fi) * (1 + dagilma * 0.45);
      const y = r * Math.cos(h.teta) * (1 - dagilma * 0.35);
      const z = r * Math.sin(h.teta) * Math.sin(h.fi);
      return projekteEt(dondur(x, y, z, aciX, aciY), mx, my);
    });

    for (let i = 0; i < izdusumler.length; i++) {
      const a = izdusumler[i];
      for (let j = i + 1; j < izdusumler.length; j++) {
        const b = izdusumler[j];
        const mesafe = Math.hypot(a.x - b.x, a.y - b.y);
        if (mesafe < 70) {
          cizim.beginPath();
          cizim.moveTo(a.x, a.y);
          cizim.lineTo(b.x, b.y);
          cizim.strokeStyle = `rgba(225, 240, 255, ${(1 - mesafe / 70) * 0.25})`;
          cizim.lineWidth = 0.75;
          cizim.stroke();
        }
      }

      const boyut = Math.max(1.1, 2.8 * a.olcek);
      cizim.beginPath();
      cizim.arc(a.x, a.y, boyut, 0, Math.PI * 2);
      cizim.fillStyle = `rgba(255, 255, 255, ${0.35 + a.olcek * 0.55})`;
      cizim.fill();
    }

    [1.18, 1.34].forEach((carpan, idx) => {
      cizim.beginPath();
      cizim.arc(mx, my, yaricap * carpan * nefes * (1 - dagilma * 0.15), 0, Math.PI * 2);
      cizim.strokeStyle = idx === 0 ? "rgba(255,255,255,0.14)" : "rgba(200,225,255,0.08)";
      cizim.lineWidth = 1;
      cizim.stroke();
    });
  }

  function reaktorCiz(mx, my, yaricap) {
    for (let h = 0; h < 6; h++) {
      cizim.beginPath();
      const r = yaricap * (0.45 + h * 0.14) * (1 + Math.sin(zaman * 2 + h) * 0.05);
      const ax = zaman * (0.35 + h * 0.08) + fare.y * 0.8 + kaydirma;
      const ay = zaman * (0.25 - h * 0.05) + fare.x * 1.1;
      for (let k = 0; k <= 72; k++) {
        const a = (Math.PI * 2 * k) / 72;
        const p = projekteEt(dondur(Math.cos(a) * r, Math.sin(a) * r, 0, ax, ay), mx, my);
        if (k === 0) cizim.moveTo(p.x, p.y);
        else cizim.lineTo(p.x, p.y);
      }
      cizim.strokeStyle = `rgba(255, 255, 255, ${0.14 + (h / 6) * 0.35})`;
      cizim.lineWidth = 1.1;
      cizim.stroke();
    }
  }

  function dalgaYuzeyiCiz() {
    for (let r = 0; r < 16; r++) {
      cizim.beginPath();
      const derinlik = r / 16;
      for (let c = 0; c < 32; c++) {
        const x = (c / 31) * genislik;
        const dalga = Math.sin(c * 0.38 + zaman * 1.7 + fare.x * 2) * 26 + Math.cos(r * 0.5 - zaman * 1.2) * 18;
        const y = yukseklik * 0.42 + r * 26 + dalga * (0.5 + derinlik * 0.6);
        if (c === 0) cizim.moveTo(x, y);
        else cizim.lineTo(x, y);
      }
      cizim.strokeStyle = `rgba(225, 240, 255, ${0.06 + derinlik * 0.28})`;
      cizim.lineWidth = 1;
      cizim.stroke();
    }
  }

  // Alt Kenar Canlı Osiloskop / Kalp Atışı Çizgisi
  function osiloskopCiz() {
    dalgaCizim.clearRect(0, 0, genislik, 54);
    dalgaCizim.beginPath();
    if (sesAcik && analizor && sesVerisi) {
      analizor.getByteTimeDomainData(sesVerisi);
      const adim = genislik / sesVerisi.length;
      for (let i = 0; i < sesVerisi.length; i++) {
        const v = (sesVerisi[i] - 128) / 128;
        const x = i * adim;
        const y = 27 + v * 22;
        if (i === 0) dalgaCizim.moveTo(x, y);
        else dalgaCizim.lineTo(x, y);
      }
      dalgaCizim.strokeStyle = "rgba(255, 255, 255, 0.72)";
      dalgaCizim.lineWidth = 1.4;
    } else {
      for (let x = 0; x <= genislik; x += 12) {
        const y = 27 + Math.sin(x * 0.015 + zaman * 3) * (2.5 + fare.hiz * 3);
        if (x === 0) dalgaCizim.moveTo(x, y);
        else dalgaCizim.lineTo(x, y);
      }
      dalgaCizim.strokeStyle = "rgba(255, 255, 255, 0.22)";
      dalgaCizim.lineWidth = 1;
    }
    dalgaCizim.stroke();
  }

  // Ana Döngü
  let sonFps = performance.now();
  let kare = 0;

  function dongu(simdi) {
    zaman += 0.014;
    const dx = fare.hedefX - fare.x;
    const dy = fare.hedefY - fare.y;
    fare.x += dx * 0.06;
    fare.y += dy * 0.06;
    fare.hiz = Math.min(2, Math.hypot(dx, dy) * 8);

    if (sesAcik && ambiyansOsilator1 && sesBaglam) {
      ambiyansOsilator1.frequency.setTargetAtTime(55 + Math.sin(zaman * 1.4) * 3 + fare.hiz * 8, sesBaglam.currentTime, 0.15);
    }

    cizim.clearRect(0, 0, genislik, yukseklik);

    const mx = genislik > 900 ? genislik * (0.68 - kaydirma * 0.18) : genislik * 0.5;
    const my = genislik > 900 ? yukseklik * 0.48 : yukseklik * 0.44;
    const r = Math.min(genislik, yukseklik) * (genislik > 900 ? 0.28 : 0.34);

    if (aktifMod === "biyosfer") biyosferCiz(mx, my, r);
    else if (aktifMod === "reaktor") reaktorCiz(mx, my, r);
    else dalgaYuzeyiCiz();

    osiloskopCiz();

    kare++;
    if (simdi - sonFps >= 600) {
      guncelFps = Math.round((kare * 1000) / (simdi - sonFps));
      guncelNabiz = Math.round(70 + fare.hiz * 24 + Math.sin(zaman) * 4);
      if (fpsEl) fpsEl.textContent = `${guncelFps} FPS`;
      if (nabizEl) nabizEl.textContent = `${guncelNabiz} BPM`;
      kare = 0;
      sonFps = simdi;
    }

    requestAnimationFrame(dongu);
  }

  modDugmeleri.forEach((btn) => {
    btn.addEventListener("click", () => modDegistir(btn.dataset.mod));
  });

  window.addEventListener("resize", boyutlandir);
  window.addEventListener("mousemove", (e) => {
    fare.hedefX = (e.clientX / window.innerWidth - 0.5) * 2;
    fare.hedefY = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  window.addEventListener("scroll", () => {
    const maks = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    kaydirma = Math.min(window.scrollY / maks, 1);
  });

  boyutlandir();
  requestAnimationFrame(dongu);
})();
