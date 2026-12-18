(() => {
  const tuval = document.getElementById("biyosfer-tuval");
  if (!tuval) return;
  const cizim = tuval.getContext("2d");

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

  const fare = { x: 0, y: 0, hedefX: 0, hedefY: 0, hiz: 0 };

  // ---------------- ORGANİK SES MOTORU (0 KB HARİCİ DOSYA) ----------------
  let sesBaglam = null;
  let anaKazanc = null;
  let ambiyansOsilator1 = null;
  let ambiyansOsilator2 = null;
  let sesAcik = false;

  function sesSisteminiBaslat() {
    if (sesBaglam) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    sesBaglam = new AudioCtx();
    anaKazanc = sesBaglam.createGain();
    anaKazanc.gain.value = 0.0;
    anaKazanc.connect(sesBaglam.destination);

    // Derin, buzlu nefes alan ambiyans
    ambiyansOsilator1 = sesBaglam.createOscillator();
    ambiyansOsilator2 = sesBaglam.createOscillator();
    const filtre = sesBaglam.createBiquadFilter();

    ambiyansOsilator1.type = "sine";
    ambiyansOsilator1.frequency.value = 55; // Derin A1
    ambiyansOsilator2.type = "triangle";
    ambiyansOsilator2.frequency.value = 82.41; // Yumuşak E2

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

  function tepkiSesiCal(frekans = 340, sure = 0.14) {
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
    kazanc.connect(sesBaglam.destination);
    osc.start(simdi);
    osc.stop(simdi + sure);
  }

  sesDugmesi.addEventListener("click", () => {
    sesSisteminiBaslat();
    if (sesBaglam.state === "suspended") sesBaglam.resume();
    sesAcik = !sesAcik;
    sesDugmesi.classList.toggle("acik", sesAcik);
    sesDugmesi.setAttribute("aria-pressed", String(sesAcik));
    sesMetin.textContent = sesAcik ? "Ses: Açık" : "Ses: Kapalı";

    const hedef = sesAcik ? 0.35 : 0.0;
    anaKazanc.gain.cancelScheduledValues(sesBaglam.currentTime);
    anaKazanc.gain.linearRampToValueAtTime(hedef, sesBaglam.currentTime + 0.35);
    if (sesAcik) tepkiSesiCal(260, 0.2);
  });

  document.querySelectorAll(".tepki-sesi").forEach((el) => {
    el.addEventListener("mouseenter", () => tepkiSesiCal(420, 0.08));
    el.addEventListener("click", () => tepkiSesiCal(280, 0.14));
  });

  // ---------------- 3D BİYOSFER VE MATEMATİK MOTORU ----------------
  function boyutlandir() {
    const oran = Math.min(window.devicePixelRatio || 1, 2);
    genislik = window.innerWidth;
    yukseklik = window.innerHeight;
    tuval.width = genislik * oran;
    tuval.height = yukseklik * oran;
    cizim.setTransform(oran, 0, 0, oran, 0, 0);
  }

  // Biyosfer üzerindeki canlı hücre / düğüm noktaları
  const hucreler = [];
  for (let i = 0; i < 160; i++) {
    const teta = Math.acos(1 - 2 * (i + 0.5) / 160);
    const fi = Math.PI * (1 + Math.sqrt(5)) * i;
    hucreler.push({
      teta,
      fi,
      faz: Math.random() * Math.PI * 2
    });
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
    const aciX = 0.2 + fare.y * 0.7 + kaydirma * 0.6;
    const nefes = 1 + Math.sin(zaman * 1.8) * 0.06 + fare.hiz * 0.04;

    const izdusumler = hucreler.map((h) => {
      const dalga = Math.sin(zaman * 2.2 + h.faz + h.teta * 3) * 16;
      const r = (yaricap + dalga) * nefes;
      const x = r * Math.sin(h.teta) * Math.cos(h.fi);
      const y = r * Math.cos(h.teta);
      const z = r * Math.sin(h.teta) * Math.sin(h.fi);
      return projekteEt(dondur(x, y, z, aciX, aciY), mx, my);
    });

    // Canlı sinir ağı bağlantıları
    for (let i = 0; i < izdusumler.length; i++) {
      const a = izdusumler[i];
      for (let j = i + 1; j < izdusumler.length; j++) {
        const b = izdusumler[j];
        const mesafe = Math.hypot(a.x - b.x, a.y - b.y);
        if (mesafe < 68) {
          const alfa = (1 - mesafe / 68) * 0.26;
          cizim.beginPath();
          cizim.moveTo(a.x, a.y);
          cizim.lineTo(b.x, b.y);
          cizim.strokeStyle = `rgba(225, 240, 255, ${alfa})`;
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

    // Dış buzlu atmosfer haleleri
    [1.18, 1.34].forEach((carpan, idx) => {
      cizim.beginPath();
      cizim.arc(mx, my, yaricap * carpan * nefes, 0, Math.PI * 2);
      cizim.strokeStyle = idx === 0 ? "rgba(255,255,255,0.14)" : "rgba(200,225,255,0.08)";
      cizim.lineWidth = 1;
      cizim.stroke();
    });
  }

  function reaktorCiz(mx, my, yaricap) {
    const halkalar = 6;
    for (let h = 0; h < halkalar; h++) {
      cizim.beginPath();
      const r = yaricap * (0.45 + h * 0.14) * (1 + Math.sin(zaman * 2 + h) * 0.05);
      const ax = zaman * (0.35 + h * 0.08) + fare.y * 0.8;
      const ay = zaman * (0.25 - h * 0.05) + fare.x * 1.1;
      for (let k = 0; k <= 72; k++) {
        const a = (Math.PI * 2 * k) / 72;
        const p = projekteEt(dondur(Math.cos(a) * r, Math.sin(a) * r, 0, ax, ay), mx, my);
        if (k === 0) cizim.moveTo(p.x, p.y);
        else cizim.lineTo(p.x, p.y);
      }
      cizim.strokeStyle = `rgba(255, 255, 255, ${0.14 + (h / halkalar) * 0.35})`;
      cizim.lineWidth = 1.1;
      cizim.stroke();
    }
  }

  function dalgaYuzeyiCiz() {
    const satir = 16;
    const sutun = 32;
    for (let r = 0; r < satir; r++) {
      cizim.beginPath();
      const derinlik = r / satir;
      for (let c = 0; c < sutun; c++) {
        const x = (c / (sutun - 1)) * genislik;
        const dalga =
          Math.sin(c * 0.38 + zaman * 1.7 + fare.x * 2) * 26 +
          Math.cos(r * 0.5 - zaman * 1.2) * 18;
        const y = yukseklik * 0.42 + r * 26 + dalga * (0.5 + derinlik * 0.6);
        if (c === 0) cizim.moveTo(x, y);
        else cizim.lineTo(x, y);
      }
      cizim.strokeStyle = `rgba(225, 240, 255, ${0.06 + derinlik * 0.28})`;
      cizim.lineWidth = 1;
      cizim.stroke();
    }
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

    // Ambiyans sesinin nefes alması
    if (sesAcik && ambiyansOsilator1 && sesBaglam) {
      ambiyansOsilator1.frequency.setTargetAtTime(55 + Math.sin(zaman * 1.4) * 3 + fare.hiz * 8, sesBaglam.currentTime, 0.15);
    }

    cizim.clearRect(0, 0, genislik, yukseklik);

    const mx = genislik > 900 ? genislik * 0.68 : genislik * 0.5;
    const my = genislik > 900 ? yukseklik * 0.48 : yukseklik * 0.44;
    const r = Math.min(genislik, yukseklik) * (genislik > 900 ? 0.28 : 0.34);

    if (aktifMod === "biyosfer") biyosferCiz(mx, my, r);
    else if (aktifMod === "reaktor") reaktorCiz(mx, my, r);
    else dalgaYuzeyiCiz();

    kare++;
    if (simdi - sonFps >= 600) {
      const fps = Math.round((kare * 1000) / (simdi - sonFps));
      if (fpsEl) fpsEl.textContent = `${fps} FPS`;
      if (nabizEl) nabizEl.textContent = `${Math.round(70 + fare.hiz * 24 + Math.sin(zaman) * 4)} BPM`;
      kare = 0;
      sonFps = simdi;
    }

    requestAnimationFrame(dongu);
  }

  modDugmeleri.forEach((btn) => {
    btn.addEventListener("click", () => {
      modDugmeleri.forEach((b) => b.classList.remove("aktif"));
      btn.classList.add("aktif");
      aktifMod = btn.dataset.mod;
    });
  });

  window.addEventListener("resize", boyutlandir);
  window.addEventListener("mousemove", (e) => {
    fare.hedefX = (e.clientX / window.innerWidth - 0.5) * 2;
    fare.hedefY = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  window.addEventListener("scroll", () => {
    kaydirma = Math.min(window.scrollY / window.innerHeight, 1);
  });

  boyutlandir();
  requestAnimationFrame(dongu);
})();
