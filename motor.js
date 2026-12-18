(() => {
  const tuval = document.getElementById("tuval-sahne");
  if (!tuval) return;
  const cizim = tuval.getContext("2d");

  const fpsEl = document.getElementById("fps-gosterge");
  const noktaEl = document.getElementById("nokta-gosterge");
  const modDugmeleri = document.querySelectorAll(".mod-dugme");

  let genislik = 0;
  let yukseklik = 0;
  let zaman = 0;
  let aktifMod = "hepsi";
  let kaydirmaOrani = 0;

  const fare = { x: 0, y: 0, hedefX: 0, hedefY: 0 };

  function boyutlandir() {
    const oran = Math.min(window.devicePixelRatio || 1, 2);
    genislik = tuval.offsetWidth;
    yukseklik = tuval.offsetHeight;
    tuval.width = genislik * oran;
    tuval.height = yukseklik * oran;
    cizim.setTransform(oran, 0, 0, oran, 0, 0);
  }

  // 3D nokta döndürme ve perspektif projeksiyonu
  function dondur(x, y, z, aciX, aciY, aciZ = 0) {
    let y1 = y * Math.cos(aciX) - z * Math.sin(aciX);
    let z1 = y * Math.sin(aciX) + z * Math.cos(aciX);

    let x2 = x * Math.cos(aciY) + z1 * Math.sin(aciY);
    let z2 = -x * Math.sin(aciY) + z1 * Math.cos(aciY);

    let x3 = x2 * Math.cos(aciZ) - y1 * Math.sin(aciZ);
    let y3 = x2 * Math.sin(aciZ) + y1 * Math.cos(aciZ);

    return { x: x3, y: y3, z: z2 };
  }

  function projekteEt(p, merkezX, merkezY, mesafe = 680) {
    const olcek = mesafe / (mesafe + p.z);
    return {
      x: merkezX + p.x * olcek,
      y: merkezY + p.y * olcek,
      olcek,
      z: p.z
    };
  }

  // 1) 3D Tel Kafes Küre + Yörünge Halkaları
  function kureCiz(merkezX, merkezY, yaricap) {
    let sayac = 0;
    const enlemSayisi = 10;
    const boylamSayisi = 18;
    const aciY = zaman * 0.28 + fare.x * 1.1;
    const aciX = 0.25 + fare.y * 0.7 + kaydirmaOrani * 0.8;

    for (let i = 1; i < enlemSayisi; i++) {
      const teta = (Math.PI * i) / enlemSayisi;
      cizim.beginPath();
      for (let j = 0; j <= boylamSayisi * 2; j++) {
        const fi = (Math.PI * 2 * j) / (boylamSayisi * 2);
        const x = yaricap * Math.sin(teta) * Math.cos(fi);
        const y = yaricap * Math.cos(teta);
        const z = yaricap * Math.sin(teta) * Math.sin(fi);
        const p = projekteEt(dondur(x, y, z, aciX, aciY), merkezX, merkezY);
        if (j === 0) cizim.moveTo(p.x, p.y);
        else cizim.lineTo(p.x, p.y);
        sayac++;
      }
      cizim.strokeStyle = "rgba(255, 255, 255, 0.12)";
      cizim.lineWidth = 0.8;
      cizim.stroke();
    }

    for (let j = 0; j < boylamSayisi; j++) {
      const fi = (Math.PI * 2 * j) / boylamSayisi;
      cizim.beginPath();
      for (let i = 0; i <= 28; i++) {
        const teta = (Math.PI * i) / 28;
        const x = yaricap * Math.sin(teta) * Math.cos(fi);
        const y = yaricap * Math.cos(teta);
        const z = yaricap * Math.sin(teta) * Math.sin(fi);
        const p = projekteEt(dondur(x, y, z, aciX, aciY), merkezX, merkezY);
        if (i === 0) cizim.moveTo(p.x, p.y);
        else cizim.lineTo(p.x, p.y);
        sayac++;
      }
      cizim.strokeStyle = "rgba(255, 255, 255, 0.11)";
      cizim.lineWidth = 0.75;
      cizim.stroke();
    }

    // Yörünge Halkaları
    [1.24, 1.42].forEach((carpan, idx) => {
      cizim.beginPath();
      const egimX = idx === 0 ? 1.15 : 0.45;
      const egimZ = idx === 0 ? zaman * 0.25 : -zaman * 0.18;
      for (let k = 0; k <= 90; k++) {
        const a = (Math.PI * 2 * k) / 90;
        const r = yaricap * carpan;
        const d = dondur(Math.cos(a) * r, Math.sin(a) * r, 0, egimX + fare.y * 0.4, aciY * 0.6, egimZ);
        const p = projekteEt(d, merkezX, merkezY);
        if (k === 0) cizim.moveTo(p.x, p.y);
        else cizim.lineTo(p.x, p.y);
        sayac++;
      }
      cizim.strokeStyle = idx === 0 ? "rgba(255,255,255,0.34)" : "rgba(255,255,255,0.18)";
      cizim.lineWidth = idx === 0 ? 1.1 : 0.8;
      cizim.stroke();
    });

    return sayac;
  }

  // 2) İç İçe Geçen 3D Çekirdek / Kuantum Reaktör
  function reaktorCiz(merkezX, merkezY, temelBoyut) {
    let sayac = 0;
    const hiz = 1 + kaydirmaOrani * 2.5;
    const katmanlar = [
      { boyut: temelBoyut * 0.45, aciX: zaman * 0.9 * hiz, aciY: zaman * 1.1 * hiz, alfa: 0.75 },
      { boyut: temelBoyut * 0.72, aciX: -zaman * 0.6 * hiz, aciY: zaman * 0.8 * hiz, alfa: 0.45 }
    ];

    const koseler = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ];
    const kenarlar = [
      [0,1],[1,2],[2,3],[3,0],
      [4,5],[5,6],[6,7],[7,4],
      [0,4],[1,5],[2,6],[3,7]
    ];

    katmanlar.forEach((kat) => {
      const nefes = 1 + Math.sin(zaman * 2.2) * 0.08 + kaydirmaOrani * 0.35;
      const noktalar = koseler.map(([x, y, z]) => {
        const d = dondur(
          x * kat.boyut * nefes,
          y * kat.boyut * nefes,
          z * kat.boyut * nefes,
          kat.aciX + fare.y * 0.9,
          kat.aciY + fare.x * 1.2,
          zaman * 0.25
        );
        sayac++;
        return projekteEt(d, merkezX, merkezY);
      });

      cizim.strokeStyle = `rgba(255, 255, 255, ${kat.alfa})`;
      cizim.lineWidth = 1.1;
      kenarlar.forEach(([a, b]) => {
        cizim.beginPath();
        cizim.moveTo(noktalar[a].x, noktalar[a].y);
        cizim.lineTo(noktalar[b].x, noktalar[b].y);
        cizim.stroke();
      });

      noktalar.forEach((n) => {
        cizim.beginPath();
        cizim.arc(n.x, n.y, Math.max(1.2, 2.5 * n.olcek), 0, Math.PI * 2);
        cizim.fillStyle = "#ffffff";
        cizim.fill();
      });
    });

    return sayac;
  }

  // 3) Canlı Topografik 3D Dalga Arazisi
  function araziCiz() {
    let sayac = 0;
    const satir = 18;
    const sutun = 34;
    const aralikX = genislik / (sutun - 10);
    const baslangicY = yukseklik * 0.62;

    for (let r = 0; r < satir; r++) {
      cizim.beginPath();
      const derinlik = r / satir;
      for (let c = 0; c < sutun; c++) {
        const nx = (c - sutun / 2) * aralikX;
        const dalga =
          Math.sin(c * 0.35 + zaman * 1.6) * 18 +
          Math.cos(r * 0.45 - zaman * 1.2) * 14 +
          Math.sin((c + r) * 0.22 + fare.x * 3) * 10;

        const olcek = 0.62 + derinlik * 0.72;
        const x = genislik / 2 + nx * olcek;
        const y = baslangicY + r * 18 * olcek - dalga * olcek;

        if (c === 0) cizim.moveTo(x, y);
        else cizim.lineTo(x, y);
        sayac++;
      }
      cizim.strokeStyle = `rgba(255, 255, 255, ${0.04 + derinlik * 0.2})`;
      cizim.lineWidth = 0.85;
      cizim.stroke();
    }

    return sayac;
  }

  // FPS Ölçümü ve Ana Döngü
  let sonFpsZamani = performance.now();
  let kareSayisi = 0;

  function sahneyiCiz(simdi) {
    zaman += 0.014;
    fare.x += (fare.hedefX - fare.x) * 0.06;
    fare.y += (fare.hedefY - fare.y) * 0.06;

    cizim.clearRect(0, 0, genislik, yukseklik);

    const merkezX = genislik > 900 ? genislik * 0.68 : genislik * 0.5;
    const merkezY = genislik > 900 ? yukseklik * 0.48 : yukseklik * 0.42;
    const temelYaricap = Math.min(genislik, yukseklik) * (genislik > 900 ? 0.27 : 0.32);

    let toplamNokta = 0;

    if (aktifMod === "hepsi" || aktifMod === "arazi") {
      toplamNokta += araziCiz();
    }
    if (aktifMod === "hepsi" || aktifMod === "kure") {
      toplamNokta += kureCiz(merkezX, merkezY, temelYaricap);
    }
    if (aktifMod === "hepsi" || aktifMod === "reaktor") {
      toplamNokta += reaktorCiz(merkezX, merkezY, temelYaricap * 0.68);
    }

    kareSayisi++;
    if (simdi - sonFpsZamani >= 600) {
      const fps = Math.round((kareSayisi * 1000) / (simdi - sonFpsZamani));
      if (fpsEl) fpsEl.textContent = `${fps} FPS`;
      if (noktaEl) noktaEl.textContent = toplamNokta.toLocaleString("tr-TR");
      kareSayisi = 0;
      sonFpsZamani = simdi;
    }

    requestAnimationFrame(sahneyiCiz);
  }

  // Mod Butonları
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
    kaydirmaOrani = Math.min(window.scrollY / window.innerHeight, 1);
  });

  boyutlandir();
  requestAnimationFrame(sahneyiCiz);
})();
