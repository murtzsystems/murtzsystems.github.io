(() => {
  const tuval = document.getElementById("tuval-sahne");
  if (!tuval) return;

  const cizim = tuval.getContext("2d");
  let genislik = 0;
  let yukseklik = 0;
  let parcalar = [];
  const fare = { x: null, y: null, yaricap: 150 };

  function boyutlandir() {
    genislik = tuval.width = tuval.offsetWidth;
    yukseklik = tuval.height = tuval.offsetHeight;
    const adet = Math.min(90, Math.floor((genislik * yukseklik) / 14000));
    parcalar = [];
    for (let i = 0; i < adet; i++) {
      parcalar.push({
        x: Math.random() * genislik,
        y: Math.random() * yukseklik,
        hx: (Math.random() - 0.5) * 0.55,
        hy: (Math.random() - 0.5) * 0.55,
        boyut: Math.random() * 1.8 + 0.6
      });
    }
  }

  function sahneyiCiz() {
    cizim.clearRect(0, 0, genislik, yukseklik);

    for (let i = 0; i < parcalar.length; i++) {
      const p = parcalar[i];
      p.x += p.hx;
      p.y += p.hy;

      if (p.x < 0 || p.x > genislik) p.hx *= -1;
      if (p.y < 0 || p.y > yukseklik) p.hy *= -1;

      cizim.beginPath();
      cizim.arc(p.x, p.y, p.boyut, 0, Math.PI * 2);
      cizim.fillStyle = "rgba(255, 255, 255, 0.75)";
      cizim.fill();

      for (let j = i + 1; j < parcalar.length; j++) {
        const diger = parcalar[j];
        const fx = p.x - diger.x;
        const fy = p.y - diger.y;
        const mesafe = Math.hypot(fx, fy);

        if (mesafe < 130) {
          cizim.beginPath();
          cizim.moveTo(p.x, p.y);
          cizim.lineTo(diger.x, diger.y);
          cizim.strokeStyle = `rgba(255, 255, 255, ${(1 - mesafe / 130) * 0.22})`;
          cizim.lineWidth = 0.8;
          cizim.stroke();
        }
      }

      if (fare.x !== null && fare.y !== null) {
        const mx = p.x - fare.x;
        const my = p.y - fare.y;
        const fareMesafe = Math.hypot(mx, my);
        if (fareMesafe < fare.yaricap) {
          cizim.beginPath();
          cizim.moveTo(p.x, p.y);
          cizim.lineTo(fare.x, fare.y);
          cizim.strokeStyle = `rgba(255, 255, 255, ${(1 - fareMesafe / fare.yaricap) * 0.45})`;
          cizim.lineWidth = 1;
          cizim.stroke();
        }
      }
    }

    requestAnimationFrame(sahneyiCiz);
  }

  window.addEventListener("resize", boyutlandir);
  window.addEventListener("mousemove", (olay) => {
    fare.x = olay.clientX;
    fare.y = olay.clientY;
  });
  window.addEventListener("mouseleave", () => {
    fare.x = null;
    fare.y = null;
  });

  boyutlandir();
  sahneyiCiz();
})();
