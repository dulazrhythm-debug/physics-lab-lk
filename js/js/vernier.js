
/* ==========================================
   PHYSICS LAB LK
   REAL 2D VERNIER CALLIPERS SIMULATION
   ========================================== */

(() => {
  const canvas = document.getElementById("vernierCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  const lab = {
    object: "block",
    mode: "external",
    position: 280,
    min: 0,
    max: 50,
    language: "en"
  };

  const objects = {
    block: {
      name: "Rectangular block",
      si: "ඝනකාර වස්තුව",
      mode: "external",
      size: 24,
      method: "Measure the external length or thickness using the lower jaws."
    },
    sphere: {
      name: "Solid sphere",
      si: "ඝන ගෝලය",
      mode: "external",
      size: 20,
      method: "Measure the external diameter of the sphere using the lower jaws."
    },
    cylinder: {
      name: "Hollow cylinder",
      si: "හිස් සිලින්ඩරය",
      mode: "internal",
      size: 18,
      method: "Measure the internal diameter using the upper jaws."
    },
    pipe: {
      name: "PVC pipe",
      si: "PVC නළය",
      mode: "external",
      size: 25,
      method: "Measure the external diameter of the pipe using the lower jaws."
    },
    container: {
      name: "Container depth",
      si: "භාජනයක ගැඹුර",
      mode: "depth",
      size: 30,
      method: "Place the base of the caliper on the rim and extend the depth rod."
    },
    ring: {
      name: "Circular ring",
      si: "වළල්ල",
      mode: "internal",
      size: 22,
      method: "Measure the internal diameter of the ring using the upper jaws."
    }
  };

  const modeNames = {
    external: "External measurement",
    internal: "Internal measurement",
    depth: "Depth measurement"
  };

  function createControls() {
    const area = document.getElementById("apparatus-area");

    const old = document.getElementById("vernierControls");
    if (old) old.remove();

    const controls = document.createElement("div");
    controls.id = "vernierControls";

    controls.style.cssText = `
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(190px,1fr));
      gap:12px;
      margin:15px 0;
    `;

    controls.innerHTML = `
      <label style="display:block;color:#c9d9ee">
        Select object / වස්තුව
        <select id="objectSelect" style="${inputStyle()}">
          <option value="block">Rectangular block / ඝනකාර වස්තුව</option>
          <option value="sphere">Solid sphere / ඝන ගෝලය</option>
          <option value="cylinder">Hollow cylinder / හිස් සිලින්ඩරය</option>
          <option value="pipe">PVC pipe / PVC නළය</option>
          <option value="container">Container depth / භාජනය</option>
          <option value="ring">Circular ring / වළල්ල</option>
        </select>
      </label>

      <label style="display:block;color:#c9d9ee">
        Measurement mode / මිනුම් ක්‍රමය
        <select id="modeSelect" style="${inputStyle()}">
          <option value="external">External / බාහිර</option>
          <option value="internal">Internal / අභ්‍යන්තර</option>
          <option value="depth">Depth / ගැඹුර</option>
        </select>
      </label>

      <label style="display:block;color:#c9d9ee">
        Move the sliding jaw / හකු ගෙනයන්න
        <input id="jawSlider" type="range"
          min="0" max="50" value="24"
          style="width:100%;margin-top:14px">
      </label>
    `;

    const method = document.createElement("div");
    method.id = "vernierMethod";
    method.style.cssText = `
      background:#0a192b;
      border:1px solid #29415f;
      padding:14px;
      border-radius:10px;
      color:#d5e6fa;
      line-height:1.6;
      margin:12px 0;
    `;

    const reading = document.createElement("div");
    reading.id = "vernierReading";
    reading.style.cssText = `
      background:#102c48;
      border:1px solid #327fbd;
      padding:15px;
      border-radius:10px;
      margin:12px 0;
      font-size:16px;
      line-height:1.8;
    `;

    area.insertBefore(controls, canvas);
    area.insertBefore(method, canvas);
    area.insertBefore(reading, canvas);

    document.getElementById("objectSelect").addEventListener("change", e => {
      lab.object = e.target.value;
      lab.mode = objects[lab.object].mode;
      lab.position = objects[lab.object].size;
      syncControls();
      draw();
    });

    document.getElementById("modeSelect").addEventListener("change", e => {
      lab.mode = e.target.value;
      draw();
    });

    document.getElementById("jawSlider").addEventListener("input", e => {
      lab.position = Number(e.target.value);
      draw();
    });
  }

  function inputStyle() {
    return `
      display:block;
      width:100%;
      margin-top:7px;
      padding:11px;
      background:#10243a;
      color:white;
      border:1px solid #36536f;
      border-radius:8px;
    `;
  }

  function syncControls() {
    document.getElementById("objectSelect").value = lab.object;
    document.getElementById("modeSelect").value = lab.mode;
    document.getElementById("jawSlider").value = lab.position;
  }

  function resize() {
    const width = Math.max(320, canvas.clientWidth || 900);
    const height = 470;
    const ratio = window.devicePixelRatio || 1;

    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.height = height + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }

  function roundedRect(x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();

    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function drawScale(x, y, length, divisions, spacing) {
    ctx.strokeStyle = "#d5e5f5";
    ctx.fillStyle = "#d5e5f5";
    ctx.font = "10px Arial";

    for (let i = 0; i <= divisions; i++) {
      const px = x + i * spacing;
      const major = i % 10 === 0;
      const medium = i % 5 === 0;

      ctx.beginPath();
      ctx.moveTo(px, y);
      ctx.lineTo(px, y + (major ? 17 : medium ? 12 : 7));
      ctx.stroke();

      if (major && i < divisions) {
        ctx.fillText(String(i), px - 3, y + 29);
      }
    }
  }

  function drawObject(x, y, w, h) {
    const type = lab.object;

    ctx.save();

    if (type === "block") {
      roundedRect(x, y, w, h, 3, "#a8b8c8", "#e1eaf3");
      ctx.fillStyle = "#718ba2";
      ctx.beginPath();
      ctx.moveTo(x + w, y);
      ctx.lineTo(x + w + 18, y - 12);
      ctx.lineTo(x + w + 18, y + h - 12);
      ctx.lineTo(x + w, y + h);
      ctx.fill();
    }

    if (type === "sphere") {
      const r = Math.min(h, w) / 2;
      const grad = ctx.createRadialGradient(
        x + w * 0.35, y + h * 0.28, 2,
        x + w / 2, y + h / 2, r
      );
      grad.addColorStop(0, "#f4f8ff");
      grad.addColorStop(0.4, "#aebdce");
      grad.addColorStop(1, "#4c6177");

      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + h / 2, r, r, 0, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "#e0eaf4";
      ctx.stroke();
    }

    if (type === "cylinder" || type === "pipe") {
      ctx.fillStyle = type === "pipe" ? "#8bc8db" : "#aab8c7";
      ctx.fillRect(x, y + 12, w, h - 24);

      ctx.beginPath();
      ctx.ellipse(x, y + h / 2, 13, (h - 24) / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#dce7f0";
      ctx.fill();
      ctx.strokeStyle = "#718ba2";
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(x, y + h / 2, 7, (h - 24) / 2 - 6, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#091525";
      ctx.fill();
      ctx.strokeStyle = "#607b94";
      ctx.stroke();
    }

    if (type === "container") {
      ctx.fillStyle = "#8bc8db";
      ctx.fillRect(x, y + 15, w, h - 15);
      ctx.fillStyle = "#091525";
      ctx.fillRect(x + 9, y + 22, w - 18, h - 28);
      ctx.strokeStyle = "#c6e7f2";
      ctx.lineWidth = 4;
      ctx.strokeRect(x, y + 15, w, h - 15);
    }

    if (type === "ring") {
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#9daec0";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + h / 2, w / 2 - 9, h / 2 - 9, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#091525";
      ctx.fill();
    }

    ctx.restore();
  }

  function drawCaliper() {
    const w = canvas.clientWidth;
    const scale = Math.min(w / 900, 1.15);
    const baseX = 55 * scale;
    const baseY = 210;
    const jawX = baseX + 250 + lab.position * 5;

    // Main beam
    roundedRect(baseX, baseY, w - baseX - 40, 28, 4, "#b8c8d8", "#f2f6fb");

    // Main scale
    drawScale(baseX + 10, baseY + 28, 650, 65, 9);

    // Sliding body
    roundedRect(jawX, baseY - 17, 105, 65, 6, "#718ba2", "#dce9f5");

    // Vernier scale
    drawScale(jawX + 10, baseY + 49, 80, 10, 8);

    // Main fixed jaw and sliding jaw
    if (lab.mode === "external") {
      // External lower jaws
      roundedRect(baseX + 10, baseY + 28, 18, 120, 3, "#a9bbc9", "#e8f2fc");
      roundedRect(jawX + 12, baseY + 48, 18, 100, 3, "#a9bbc9", "#e8f2fc");

      // Object between jaws
      const objectWidth = Math.max(20, jawX - baseX - 20);
      drawObject(baseX + 30, baseY + 80, objectWidth, 45);

      // Internal jaws shown above
      ctx.fillStyle = "#a9bbc9";
      ctx.fillRect(baseX + 10, baseY - 17, 8, -65);
      ctx.fillRect(jawX + 12, baseY - 17, 8, -65);

      ctx.fillStyle = "#a9bbc9";
      ctx.fillRect(baseX + 10, baseY - 82, 30, 8);
      ctx.fillRect(jawX + 12, baseY - 82, 30, 8);
    }

    if (lab.mode === "internal") {
      // Upper measuring jaws
      ctx.fillStyle = "#b8c8d8";
      ctx.fillRect(baseX + 10, baseY - 17, 9, -85);
      ctx.fillRect(jawX + 12, baseY - 17, 9, -85);
      ctx.fillRect(baseX + 10, baseY - 102, 35, 8);
      ctx.fillRect(jawX - 20, baseY - 102, 35, 8);

      drawObject(baseX + 45, baseY - 95,
        Math.max(35, jawX - baseX - 65), 65);
    }

    if (lab.mode === "depth") {
      // Depth rod at end of beam
      ctx.fillStyle = "#dce7f0";
      ctx.fillRect(w - 75, baseY + 20, 7, 170);
      ctx.fillRect(w - 90, baseY + 185, 35, 7);

      drawObject(w - 190, baseY + 70, 100, 100);
      ctx.fillStyle = "#eaf2ff";
      ctx.font = "12px Arial";
      ctx.fillText("Depth rod", w - 160, baseY + 205);
    }

    // Labels
    ctx.fillStyle = "#eaf2ff";
    ctx.font = "12px Arial";
    ctx.fillText("MAIN SCALE", baseX + 10, baseY + 78);
    ctx.fillText("VERNIER SCALE", jawX + 10, baseY + 125);
    ctx.fillText("FIXED JAW", baseX + 10, baseY + 165);
    ctx.fillText("SLIDING JAW", jawX + 10, baseY + 165);

    ctx.fillStyle = "#75c1ff";
    ctx.font = "bold 15px Arial";
    ctx.fillText("VERNIER CALLIPERS", baseX, 35);
  }

  function draw() {
    const w = canvas.clientWidth;
    if (!w) return;

    ctx.clearRect(0, 0, w, 470);

    const gradient = ctx.createLinearGradient(0, 0, 0, 470);
    gradient.addColorStop(0, "#10243a");
    gradient.addColorStop(1, "#081525");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, 470);

    // Grid
    ctx.strokeStyle = "rgba(130,170,210,0.08)";
    ctx.lineWidth = 1;

    for (let x = 0; x < w; x += 25) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 470);
      ctx.stroke();
    }

    for (let y = 0; y < 470; y += 25) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    drawCaliper();
    updateReading();
  }

  function updateReading() {
    const data = objects[lab.object];

    // Demonstration reading; not a calibrated physical measurement.
    const mainScale = Math.floor(lab.position);
    const vernierScale = Math.round((lab.position - mainScale) * 10);
    const reading = mainScale + vernierScale * 0.1;

    document.getElementById("vernierMethod").innerHTML =
      "<b>Method / ක්‍රමය</b><br>" +
      data.method;

    document.getElementById("vernierReading").innerHTML =
      "<b>Selected object:</b> " + data.name +
      "<br><b>Measurement mode:</b> " + modeNames[lab.mode] +
      "<br><b>Illustrative reading:</b> " + reading.toFixed(1) + " mm" +
      "<br><small style='color:#a9bfd5'>Demonstration value only. This is not yet a calibrated real Vernier reading.</small>";
  }

  createControls();
  syncControls();
  resize();

  window.addEventListener("resize", resize);

  window.PHYSICS_Vernier = {
    state: lab,
    objects,
    draw,
    reset: () => {
      lab.position = objects[lab.object].size;
      syncControls();
      draw();
    }
  };
})();
