
(() => {
  "use strict";

  const canvas = document.getElementById("vernierCanvas");
  const ctx = canvas.getContext("2d");

  const state = {
    jawPosition: 300,
    dragging: false,
    lastX: 0,
    objectType: "cylinder",
    objectSize: 25,
    mode: "external"
  };

  const W = 1000;
  const H = 390;
  const MAIN_START = 65;
  const PX_PER_MM = 10;
  const MAIN_LENGTH = 850;
  const ZERO_X = MAIN_START + state.jawPosition;

  canvas.width = W;
  canvas.height = H;

  function roundRect(x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  function drawMetal(x, y, w, h, radius = 4) {
    const gradient = ctx.createLinearGradient(x, y, x, y + h);
    gradient.addColorStop(0, "#e2e8f0");
    gradient.addColorStop(0.25, "#64748b");
    gradient.addColorStop(0.5, "#cbd5e1");
    gradient.addColorStop(0.75, "#475569");
    gradient.addColorStop(1, "#94a3b8");

    roundRect(x, y, w, h, radius, gradient, "#334155");
  }

  function drawMainScale() {
    const x = MAIN_START;
    const y = 165;

    drawMetal(x, y, MAIN_LENGTH, 30);

    ctx.font = "13px Arial";
    ctx.fillStyle = "#0f172a";
    ctx.textAlign = "center";

    for (let i = 0; i <= 80; i++) {
      const px = x + i * PX_PER_MM;
      const length = i % 10 === 0 ? 23 :
                     i % 5 === 0 ? 16 : 9;

      ctx.beginPath();
      ctx.moveTo(px, y);
      ctx.lineTo(px, y + length);
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = 1.3;
      ctx.stroke();

      if (i % 10 === 0) {
        ctx.fillText(String(i / 10), px, y + 44);
      }
    }
  }

  function drawObject() {
    const x = state.jawPosition - state.objectSize * PX_PER_MM;
    const y = 125;
    const width = state.objectSize * PX_PER_MM;

    if (state.objectType === "cylinder") {
      const gradient = ctx.createLinearGradient(x, y, x, y + 70);
      gradient.addColorStop(0, "#38bdf8");
      gradient.addColorStop(0.5, "#0369a1");
      gradient.addColorStop(1, "#0c4a6e");

      roundRect(x, y, width, 70, 8, gradient, "#7dd3fc");
    }

    if (state.objectType === "block") {
      roundRect(x, y, width, 70, 2, "#64748b", "#cbd5e1");
    }

    if (state.objectType === "sphere") {
      ctx.beginPath();
      ctx.ellipse(x + width / 2, y + 35, width / 2, 35, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#38bdf8";
      ctx.fill();
      ctx.strokeStyle = "#bae6fd";
      ctx.stroke();
    }
  }

  function drawFixedJaw() {
    drawMetal(45, 115, 20, 125);
    drawMetal(45, 115, 100, 12);
    drawMetal(45, 228, 100, 12);

    ctx.fillStyle = "#0f172a";
    ctx.font = "12px Arial";
    ctx.fillText("FIXED JAW", 85, 265);
  }

  function drawMovingJaw() {
    const x = MAIN_START + state.jawPosition;

    drawMetal(x - 10, 150, 22, 80);
    drawMetal(x - 10, 115, 10, 45);
    drawMetal(x - 10, 230, 10, 45);

    ctx.fillStyle = "#0f172a";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.fillText("MOVING JAW", x, 290);
  }

  function drawVernierScale() {
    const x = MAIN_START + state.jawPosition - 10;
    const y = 225;

    drawMetal(x - 5, y, 155, 34);

    ctx.strokeStyle = "#111827";
    ctx.fillStyle = "#111827";
    ctx.font = "10px Arial";

    for (let i = 0; i <= 10; i++) {
      const px = x + i * 10;

      ctx.beginPath();
      ctx.moveTo(px, y);
      ctx.lineTo(px, y + (i % 5 === 0 ? 19 : 12));
      ctx.stroke();

      if (i % 5 === 0) {
        ctx.fillText(String(i), px, y + 30);
      }
    }
  }

  function drawLabels() {
    ctx.textAlign = "left";
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 15px Arial";
    ctx.fillText("MAIN SCALE", 65, 145);
    ctx.fillText("VERNIER SCALE", 65, 320);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "12px Arial";
    ctx.fillText("DRAG THE MOVING JAW", 700, 350);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = "#101d31";
    ctx.fillRect(0, 0, W, H);

    drawObject();
    drawMainScale();
    drawFixedJaw();
    drawMovingJaw();
    drawVernierScale();
    drawLabels();
  }

  function pointerX(event) {
    const rect = canvas.getBoundingClientRect();
    return (event.clientX - rect.left) * W / rect.width;
  }

  canvas.addEventListener("pointerdown", event => {
    state.dragging = true;
    state.lastX = pointerX(event);
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove", event => {
    if (!state.dragging) return;

    const x = pointerX(event);
    const delta = x - state.lastX;

    state.jawPosition = Math.max(
      100,
      Math.min(700, state.jawPosition + delta)
    );

    state.lastX = x;
    draw();
  });

  canvas.addEventListener("pointerup", () => {
    state.dragging = false;
  });

  canvas.addEventListener("pointercancel", () => {
    state.dragging = false;
  });

  window.addEventListener("resize", draw);

  window.PHYSICS_Vernier = {
    state,
    draw,
    reset() {
      state.jawPosition = 300;
      draw();
    }
  };

  draw();
})();
