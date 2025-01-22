const presetInput = document.getElementById("preset");
const accentInput = document.getElementById("accent");
const bgInput = document.getElementById("bg");
const inkInput = document.getElementById("ink");
const applyButton = document.getElementById("apply");
const randomButton = document.getElementById("random");

const presets = {
  editorial: { accent: "#0a53d6", bg: "#f4f7fb", ink: "#1a2232", font: '"Instrument Sans", sans-serif' },
  retro: { accent: "#c5481b", bg: "#f8e8c8", ink: "#342410", font: '"Courier New", monospace' },
  clean: { accent: "#08a790", bg: "#edf7f5", ink: "#113230", font: '"Manrope", sans-serif' },
  film: { accent: "#d4b57a", bg: "#1b1b1f", ink: "#e9e6df", font: '"Libre Baskerville", serif' }
};

function applyTheme({ accent, bg, ink, font }) {
  const root = document.documentElement;
  root.style.setProperty("--accent", accent);
  root.style.setProperty("--bg", bg);
  root.style.setProperty("--ink", ink);
  document.body.style.fontFamily = font || '"Instrument Sans", sans-serif';

  accentInput.value = accent;
  bgInput.value = bg;
  inkInput.value = ink;
}

presetInput.addEventListener("input", () => {
  applyTheme(presets[presetInput.value]);
});

applyButton.addEventListener("click", () => {
  applyTheme({ accent: accentInput.value, bg: bgInput.value, ink: inkInput.value, font: null });
});

randomButton.addEventListener("click", () => {
  const rand = () => `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0")}`;
  applyTheme({ accent: rand(), bg: rand(), ink: rand(), font: null });
});

applyTheme(presets.editorial);
