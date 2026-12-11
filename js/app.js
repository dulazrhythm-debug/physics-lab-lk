
const $ = (id) => document.getElementById(id);

const lab = window.PHYSICS_Vernier;

if (!lab) {
  console.error("Vernier Lab module not found.");
} else {
  const controls = $("controlArea");

  // Experiment controls
  controls.innerHTML = `
    <div class="control-group">
      <label for="measurementMode">Measurement Type / මිනුම් වර්ගය</label>
      <select id="measurementMode">
        <option value="external">External Measurement</option>
        <option value="internal">Internal Measurement</option>
        <option value="depth">Depth Measurement</option>
      </select>
    </div>

    <div class="control-group">
      <label for="objectType">Object / මනින වස්තුව</label>
      <select id="objectType">
        <option value="cylinder">Cylinder</option>
        <option value="sphere">Sphere</option>
        <option value="block">Rectangular Block</option>
      </select>
    </div>

    <div class="control-group">
      <label for="objectSize">
        Object Size: <span id="objectSizeValue">25</span> mm
      </label>
      <input
        id="objectSize"
        type="range"
        min="5"
        max="60"
        value="25"
      >
    </div>

    <button id="resetExperiment" type="button">
      ↻ Reset Experiment
    </button>
  `;

  const modeSelect = $("measurementMode");
  const objectSelect = $("objectType");
  const sizeSlider = $("objectSize");
  const sizeValue = $("objectSizeValue");
  const resetButton = $("resetExperiment");

  // Update measurement mode
  modeSelect.addEventListener("change", () => {
    lab.state.mode = modeSelect.value;

    const names = {
      external: "EXTERNAL MEASUREMENT",
      internal: "INTERNAL MEASUREMENT",
      depth: "DEPTH MEASUREMENT"
    };

    $("labMode").textContent = names[lab.state.mode];
    $("simulationStatus").textContent = "MODE CHANGED";

    lab.draw();
  });

  // Select object
  objectSelect.addEventListener("change", () => {
    lab.state.objectType = objectSelect.value;

    $("simulationStatus").textContent = "OBJECT CHANGED";
    lab.draw();
  });

  // Change object size
  sizeSlider.addEventListener("input", () => {
    lab.state.objectSize = Number(sizeSlider.value);
    sizeValue.textContent = sizeSlider.value;

    $("simulationStatus").textContent = "SIZE ADJUSTED";
    lab.draw();
  });

  // Reset experiment
  resetButton.addEventListener("click", () => {
    lab.reset();

    modeSelect.value = "external";
    objectSelect.value = "cylinder";
    sizeSlider.value = "25";
    sizeValue.textContent = "25";

    $("labMode").textContent = "EXTERNAL MEASUREMENT";
    $("simulationStatus").textContent = "READY";

    lab.draw();
  });

  // Sinhala / English welcome text
  let sinhala = false;

  $("languageBtn").addEventListener("click", () => {
    sinhala = !sinhala;

    $("welcomeText").textContent = sinhala
      ? "අන්තර්ක්‍රියාකාරී අතථ්‍ය භෞතික විද්‍යාගාරයක සැබෑ පරීක්ෂණ අත්දැකීම ලබාගන්න."
      : "Experience real physics experiments in an interactive virtual laboratory.";
  });

  // Initial setup
  $("labMode").textContent = "EXTERNAL MEASUREMENT";
  $("simulationStatus").textContent = "READY";

  lab.draw();
}
