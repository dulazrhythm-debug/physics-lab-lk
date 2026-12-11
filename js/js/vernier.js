
(() => {
  const canvas = document.getElementById("vernierCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = 1000;
  canvas.height = 390;

  const state = {
    jawPosition: 285,
    objectType: "cylinder",
    objectSize: 25,
    mode: "external"
  };

  const FIXED_X = 160;
  const PIXELS_PER_MM = 5;
  const LEAST_COUNT = 0.1;

  let lastObjectSize = state.objectSize;
  let dragging = false;

  const $ = id => document.getElementById(id);

  function gradient(x1, y1, x2, y2, stops) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  function roundedRect(x, y, w, h, r, fill) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawBackground() {
    ctx.fillStyle = "#101b2c";
    ctx.fillRect(0, 0, 1000, 390);

    ctx.strokeStyle = "rgba(120,160,210,0.07)";
    ctx.lineWidth = 1;

    for (let x = 0; x < 1000; x += 25) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 390);
      ctx.stroke();
    }

    for (let y = 0; y < 390; y += 25) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1000, y);
      ctx.stroke();
    }
  }

  function drawBeam() {
    roundedRect(
      125, 225, 800, 37, 5,
      gradient(0, 225, 0, 262, [
        [0, "#e4eaf0"],
        [0.25, "#8999aa"],
        [0.55, "#d8e0e8"],
        [1, "#65788c"]
      ])
    );

    ctx.fillStyle = "#28394d";
    ctx.fillRect(125, 258, 800, 4);

    // Main scale
    ctx.strokeStyle = "#142335";
    ctx.fillStyle = "#142335";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 140; i++) {
      const x = FIXED_X + i * PIXELS_PER_MM;
      if (x > 920) break;

      const tickHeight = i % 10 === 0 ? 19 : i % 5 === 0 ? 13 : 7;

      ctx.beginPath();
      ctx.moveTo(x, 225);
      ctx.lineTo(x, 225 + tickHeight);
      ctx.stroke();

      if (i % 10 === 0) {
        ctx.font = "11px Arial";
        ctx.textAlign = "center";
        ctx.fillText(String(i), x, 218);
      }
    }

    ctx.font = "bold 11px Arial";
    ctx.fillText("MAIN SCALE (mm)", 850, 215);
  }

  function drawObject() {
    const x1 = FIXED_X + 9;
    const x2 = state.jawPosition - 9;
    const width = Math.max(8, x2 - x1);

    if (state.objectType === "cylinder") {
      ctx.fillStyle = "#b6c4d2";
      ctx.fillRect(x1, 285, width, 31);

      ctx.fillStyle = "#eaf2f8";
      ctx.beginPath();
      ctx.ellipse(x1, 300.5, 6, 15.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#71869b";
      ctx.beginPath();
      ctx.ellipse(x2, 300.5, 6, 15.5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (state.objectType === "sphere") {
      const radius = Math.max(10, Math.min(width / 2, 32));

      const g = gradient(x1, 275, x2, 325, [
        [0, "#f2f6fb"],
        [0.4, "#819bb4"],
        [1, "#344c68"]
      ]);

      ctx.beginPath();
      ctx.ellipse((x1 + x2) / 2, 300, radius, radius, 0, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    } else {
      ctx.fillStyle = "#8fa9c0";
      ctx.fillRect(x1, 280, width, 40);
      ctx.strokeStyle = "#d7e4ef";
      ctx.strokeRect(x1, 280, width, 40);
    }
  }

  function drawJaws() {
    const x = state.jawPosition;

    // Fixed jaw
    roundedRect(
      145, 250, 30, 105, 4,
      gradient(145, 0, 175, 0, [
        [0, "#6d8298"],
        [0.5, "#e1e9f0"],
        [1, "#60758a"]
      ])
    );

    roundedRect(160, 250, 15, 91, 2, "#b8c7d5");

    // Movable jaw body
    roundedRect(
      x - 15, 250, 31, 105, 4,
      gradient(x - 15, 0, x + 16, 0, [
        [0, "#60758a"],
        [0.5, "#e1e9f0"],
        [1, "#71869b"]
      ])
    );

    roundedRect(x - 15, 250, 15, 91, 2, "#cbd7e2");

    // Jaw tips
    ctx.fillStyle = "#eaf0f5";
    ctx.fillRect(160, 250, 15, 5);
    ctx.fillRect(x - 15, 250, 15, 5);

    // Movable jaw grip
    roundedRect(x - 22, 340, 45, 10, 3, "#405b78");

    // Vernier scale
    roundedRect(
      x, 267, 190, 34, 3,
      gradient(0, 267, 0, 301, [
        [0, "#d8e2eb"],
        [1, "#879bad"]
      ])
    );

    ctx.strokeStyle = "#17283b";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 10; i++) {
      const vx = x + i * PIXELS_PER_MM * 0.9;

      ctx.beginPath();
      ctx.moveTo(vx, 267);
      ctx.lineTo(vx, i % 5 === 0 ? 287 : 279);
      ctx.stroke();

      if (i % 5 === 0) {
        ctx.fillStyle = "#17283b";
        ctx.font = "10px Arial";
        ctx.textAlign = "center";
        ctx.fillText(String(i), vx, 297);
      }
    }

    ctx.fillStyle = "#d8e2eb";
    ctx.font = "bold 11px Arial";
    ctx.textAlign = "left";
    ctx.fillText("VERNIER", x + 100, 292);
  }

  function calculateReading() {
    const rawReading = (state.jawPosition - FIXED_X) / PIXELS_PER_MM;

    const reading = Math.max(
      0,
      Math.round(rawReading / LEAST_COUNT) * LEAST_COUNT
    );

    const msr = Math.floor(reading + 0.00001);
    const vsr = Math.round((reading - msr) / LEAST_COUNT);

    return {
      reading,
      msr,
      vsr,
      correction: 0
    };
  }

  function updateReadings() {
    const r = calculateReading();
    const final = r.reading + r.correction;

    $("finalReading").innerHTML =
      `${final.toFixed(2)} <span>mm</span>`;

    $("mainScaleReading").textContent =
      `${r.msr.toFixed(2)} mm`;

    $("vernierScaleReading").textContent =
      `${(r.vsr * LEAST_COUNT).toFixed(2)} mm`;

    $("leastCount").textContent = "0.10 mm";
    $("zeroCorrection").textContent =
      `${r.correction.toFixed(2)} mm`;
  }

  function draw() {
    // Detect changes made using the object-size slider
    if (state.objectSize !== lastObjectSize) {
      state.jawPosition =
        FIXED_X + Number(state.objectSize) * PIXELS_PER_MM;

      lastObjectSize = state.objectSize;
    }

    state.jawPosition = Math.max(
      FIXED_X,
      Math.min(850, state.jawPosition)
    );

    drawBackground();
    drawBeam();
    drawObject();
    drawJaws();
    updateReadings();
  }

  function reset() {
    state.jawPosition =
      FIXED_X + Number(state.objectSize) * PIXELS_PER_MM;

    lastObjectSize = state.objectSize;
    state.mode = "external";
    state.objectType = "cylinder";

    draw();
  }

  function pointerPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height
    };
  }

  canvas.addEventListener("pointerdown", event => {
    const p = pointerPosition(event);

    if (
      p.x >= state.jawPosition - 28 &&
      p.x <= state.jawPosition + 28 &&
      p.y >= 225 &&
      p.y <= 360
    ) {
      dragging = true;
      canvas.setPointerCapture(event.pointerId);
    }
  });

  canvas.addEventListener("pointermove", event => {
    if (!dragging) return;

    const p = pointerPosition(event);

    state.jawPosition = Math.max(
      FIXED_X,
      Math.min(850, p.x)
    );

    // Keep the slider synchronized with the jaw
    state.objectSize = Math.round(
      ((state.jawPosition - FIXED_X) / PIXELS_PER_MM) * 10
    ) / 10;

    const slider = $("objectSize");
    if (slider) {
      slider.value = Math.max(
        Number(slider.min),
        Math.min(Number(slider.max), state.objectSize)
      );
    }

    const sizeLabel = $("objectSizeValue");
    if (sizeLabel) {
      sizeLabel.textContent = state.objectSize;
    }

    lastObjectSize = state.objectSize;
    draw();
  });

  canvas.addEventListener("pointerup", () => {
    dragging = false;
  });

  canvas.addEventListener("pointercancel", () => {
    dragging = false;
  });

  window.PHYSICS_Vernier = {
    state,
    draw,
    reset
  };

  draw();
})();
