import {
  FilesetResolver,
  HandLandmarker,
} from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/vision_bundle.mjs";

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

const KHMER_RUNES = ["ॐ", "☸", "✦", "❖", "៚", "✧", "◈", "✵"];
const KHMER_YANTRA_GLYPHS = ["ន", "មោ", "ពុ", "ទ្ធា", "យ", "អ", "ឧ", "ម", "ភ", "ទ", "សិ", "ជ័យ"];
const KHMER_GRID_CHARS = ["ន", "ម", "ពុ", "ទ្ធា", "ឱម", "យ", "ភ", "ទ", "ជ័យ"];

const MAGIC_STYLES = {
  yantra: {
    id: "yantra",
    label: "យ័ន្តសីលមាស • GOLDEN YANTRA",
    primary: "#fbbf24",
    secondary: "#f97316",
    accent: "#38bdf8",
    glow: "rgba(251, 191, 36, 0.34)",
    particles: ["#fbbf24", "#fde047", "#fb923c"],
    runeColor: "#fef08a",
  },
  inferno: {
    id: "inferno",
    label: "វេទមន្តភ្លើង • INFERNO FIRE",
    primary: "#ff5722",
    secondary: "#fb923c",
    accent: "#fde047",
    glow: "rgba(255, 87, 34, 0.36)",
    particles: ["#ff3d00", "#ff9100", "#fde047"],
    runeColor: "#fed7aa",
  },
  storm: {
    id: "storm",
    label: "រន្ទះ & ទឹកកក • LIGHTNING & FROST",
    primary: "#38bdf8",
    secondary: "#a5f3fc",
    accent: "#818cf8",
    glow: "rgba(56, 189, 248, 0.35)",
    particles: ["#38bdf8", "#cffafe", "#818cf8"],
    runeColor: "#e0f2fe",
  },
  cosmic: {
    id: "cosmic",
    label: "អវកាសវេទមន្ត • COSMIC VOID",
    primary: "#c084fc",
    secondary: "#f43f9e",
    accent: "#22d3ee",
    glow: "rgba(192, 132, 252, 0.35)",
    particles: ["#c084fc", "#f472b6", "#22d3ee"],
    runeColor: "#f5d0fe",
  },
  prism: {
    id: "prism",
    label: "ពហុពណ៌គ្រប់ស្តាយ • PRISM ALL",
    primary: "#22d3ee",
    secondary: "#f472b6",
    accent: "#fbbf24",
    glow: "rgba(34, 211, 238, 0.3)",
    particles: ["#fbbf24", "#f472b6", "#22d3ee", "#4ade80", "#c084fc"],
    runeColor: "#ffffff",
  },
  khmer: {
    id: "khmer",
    label: "យ័ន្តខ្មែរ • KHMER SACRED YANTRA",
    primary: "#f59e0b",
    secondary: "#ef4444",
    accent: "#fef08a",
    glow: "rgba(245, 158, 11, 0.36)",
    particles: ["#fbbf24", "#ef4444", "#fef08a", "#fb923c"],
    runeColor: "#fef3c7",
  },
  beasts: {
    id: "beasts",
    label: "សីលនាគ & សត្វ • DRAGON & BEASTS",
    primary: "#fbbf24",
    secondary: "#10b981",
    accent: "#f97316",
    glow: "rgba(251, 191, 36, 0.36)",
    particles: ["#fbbf24", "#34d399", "#fb923c", "#fef08a"],
    runeColor: "#fef3c7",
  },
  sakyant: {
    id: "sakyant",
    label: "យ័ន្តសម្រែករាជសី • SAK YANT",
    primary: "#fbbf24",
    secondary: "#ef4444",
    accent: "#fef08a",
    glow: "rgba(251, 191, 36, 0.38)",
    particles: ["#fbbf24", "#ef4444", "#fef08a", "#fb923c"],
    runeColor: "#fef3c7",
  },
};

const SAK_YANT_CONFIGS = [
  {
    id: "rajasi_1",
    label: "🦁 សម្រែករាជសី ១ • RAJASI I",
    url: "/yants/rajasi_1.jpg",
    crop: { x: 0.04, y: 0.02, w: 0.92, h: 0.95 },
    rotateDeg: 0,
    threshold: 185,
  },
  {
    id: "rajasi_left",
    label: "🦁 សម្រែករាជសី (ឆ្វេង) • RAJASI LEFT",
    url: "/yants/yant_03.jpg",
    crop: { x: 0.02, y: 0.02, w: 0.96, h: 0.96 },
    rotateDeg: 0,
    threshold: 138,
  },
  {
    id: "rajasi_2",
    label: "🐉 រាជសី-នាគ ២ • RAJASI II",
    url: "/yants/rajasi_2.jpg",
    crop: { x: 0.04, y: 0.02, w: 0.94, h: 0.95 },
    rotateDeg: 0,
    threshold: 138,
  },
  {
    id: "dual_red",
    label: "🔥 យ័ន្តភ្លោះខ្មៅ-ក្រហម • TWIN RAJASI",
    url: "/yants/dual_red.jpg",
    crop: { x: 0.05, y: 0.05, w: 0.9, h: 0.9 },
    rotateDeg: -90,
    threshold: 145,
  },
  {
    id: "tiger_left_art",
    label: "🐯 ខ្លាសបែរឆ្វេង (សិល្បៈ) • TIGER ART",
    url: "/yants/yant_06.jpg",
    crop: { x: 0.16, y: 0.06, w: 0.72, h: 0.88 },
    rotateDeg: 0,
    threshold: 135,
  },
  {
    id: "tiger_lookback",
    label: "🐯 ខ្លាសបែរឆ្វេង (ច្បាស់) • TIGER LEFT",
    url: "/yants/tiger_lookback.jpg",
    crop: { x: 0.04, y: 0.14, w: 0.92, h: 0.84 },
    rotateDeg: 0,
    threshold: 185,
  },
  {
    id: "tiger_roar",
    label: "🐯 ខ្លាសបែរស្ដាំ • TIGER RIGHT",
    url: "/yants/tiger_roar.jpg",
    crop: { x: 0.04, y: 0.14, w: 0.92, h: 0.84 },
    rotateDeg: 0,
    threshold: 185,
  },
  {
    id: "tiger_arched",
    label: "☸️ ខ្លាសនមោពុទ្ធាយ • ARCHED TIGER",
    url: "/yants/tiger_arched.jpg",
    crop: { x: 0.08, y: 0.08, w: 0.84, h: 0.84 },
    rotateDeg: 0,
    threshold: 185,
  },
];

const BEAST_FORMS = [
  { id: "dragon", label: "🐉 នាគរាជ • DRAGON SPIRIT", emoji: "🐉", primary: "#fbbf24", secondary: "#10b981", accent: "#fde047" },
  { id: "garuda", label: "🦅 គ្រុឌ / ហង្ស • GARUDA PHOENIX", emoji: "🦅", primary: "#f97316", secondary: "#ef4444", accent: "#fef08a" },
  { id: "tiger", label: "🐯 ខ្លាសសីល • SPIRIT TIGER", emoji: "🐯", primary: "#38bdf8", secondary: "#e0f2fe", accent: "#818cf8" },
  { id: "lion", label: "🦁 រាជសីហ៍ • GUARDIAN LION", emoji: "🦁", primary: "#f59e0b", secondary: "#dc2626", accent: "#fef08a" },
  { id: "elephant", label: "🐘 ដំរីស័ក្តិសិទ្ធិ • SACRED ELEPHANT", emoji: "🐘", primary: "#a855f7", secondary: "#22d3ee", accent: "#fef08a" },
  { id: "all_beasts", label: "🐾 សត្វទាំងអស់ • ALL BEASTS", emoji: "🐾", primary: "#fbbf24", secondary: "#22d3ee", accent: "#f43f9e" },
];

const STYLE_KEYS = Object.keys(MAGIC_STYLES);

const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const statusDot = document.getElementById("statusDot");
const modelStatus = document.getElementById("modelStatus");
const cameraSelect = document.getElementById("cameraSelect");
const toggleCameraBtn = document.getElementById("toggleCameraBtn");
const nextStyleBtn = document.getElementById("nextStyleBtn");
const nextFormBtn = document.getElementById("nextFormBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const toggleSidebarBtn = document.getElementById("toggleSidebarBtn");
const stageWrapper = document.getElementById("stageWrapper");
const mainGrid = document.querySelector(".main-grid");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const zoomInBtn = document.getElementById("zoomInBtn");
const resetBtn = document.getElementById("resetBtn");
const dragonAuraToggle = document.getElementById("dragonAuraToggle");
const autoFormToggle = document.getElementById("autoFormToggle");
const autoStyleToggle = document.getElementById("autoStyleToggle");
const gestureZoomToggle = document.getElementById("gestureZoomToggle");
const mirrorToggle = document.getElementById("mirrorToggle");
const landmarksToggle = document.getElementById("landmarksToggle");
const emptyStage = document.getElementById("emptyStage");
const styleLabel = document.getElementById("styleLabel");
const formLabel = document.getElementById("formLabel");
const spellLabel = document.getElementById("spellLabel");
const handsLabel = document.getElementById("handsLabel");
const zoomLabel = document.getElementById("zoomLabel");
const styleGrid = document.getElementById("styleGrid");
const formGrid = document.getElementById("formGrid");
const gestureList = document.getElementById("gestureList");
const toastEl = document.getElementById("toast");

let handLandmarker = null;
let stream = null;
let rafId = null;
let running = false;
let zoom = 1.0;
let lastVideoTime = -1;
let lastStyleSwitchAt = 0;
let lastAutoSwitchAt = 0;
let lastAutoFormAt = 0;
let activeStyleIndex = STYLE_KEYS.indexOf("sakyant");
let activeFormIndex = 0;
let latestHands = [];
let activeSpells = new Set();
let currentSpellText = "READY";
let toastTimer = null;

const particles = [];
const shockwaves = [];
const trails = [[], []];

const STYLE_SWITCH_COOLDOWN_MS = 1000;
const AUTO_CYCLE_MS = 4500;
const AUTO_FORM_MS = 4500;

function buildBeastSealSprites() {
  return BEAST_FORMS.slice(0, 5).map((beast) => {
    const size = 192;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const g = c.getContext("2d");
    const mid = size / 2;
    const r = 78;

    g.shadowBlur = 14;
    g.shadowColor = beast.primary;
    g.strokeStyle = beast.primary;
    g.lineWidth = 3.5;
    g.beginPath();
    g.arc(mid, mid, r, 0, Math.PI * 2);
    g.stroke();

    g.strokeStyle = beast.secondary;
    g.lineWidth = 2.2;
    g.beginPath();
    g.arc(mid, mid, r * 0.82, 0, Math.PI * 2);
    g.stroke();

    // 8-point sacred star
    g.strokeStyle = beast.accent;
    g.lineWidth = 1.8;
    for (let s = 0; s < 2; s++) {
      g.beginPath();
      for (let i = 0; i <= 4; i++) {
        const a = (s * Math.PI) / 4 + (i / 4) * Math.PI * 2;
        const x = mid + Math.cos(a) * (r * 0.78);
        const y = mid + Math.sin(a) * (r * 0.78);
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.stroke();
    }

    // Beast icon at heart of seal
    g.shadowBlur = 16;
    g.shadowColor = beast.primary;
    g.font = "62px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(beast.emoji, mid, mid + 4);
    return c;
  });
}

const BEAST_SPRITES = buildBeastSealSprites();
const SAK_YANT_SPRITES = new Map();

function loadSakYantSprites() {
  for (const cfg of SAK_YANT_CONFIGS) {
    const img = new Image();
    img.onload = () => {
      const sx = Math.round(cfg.crop.x * img.width);
      const sy = Math.round(cfg.crop.y * img.height);
      const sw = Math.round(cfg.crop.w * img.width);
      const sh = Math.round(cfg.crop.h * img.height);

      const rotated = Math.abs(cfg.rotateDeg) === 90;
      const maxDim = 420;
      const srcW = rotated ? sh : sw;
      const srcH = rotated ? sw : sh;
      const scale = Math.min(maxDim / srcW, maxDim / srcH);
      const outW = Math.max(1, Math.round(srcW * scale));
      const outH = Math.max(1, Math.round(srcH * scale));

      const off = document.createElement("canvas");
      off.width = outW;
      off.height = outH;
      const g = off.getContext("2d");

      g.save();
      g.translate(outW / 2, outH / 2);
      if (cfg.rotateDeg) g.rotate((cfg.rotateDeg * Math.PI) / 180);
      const drawW = rotated ? outH : outW;
      const drawH = rotated ? outW : outH;
      g.drawImage(img, sx, sy, sw, sh, -drawW / 2, -drawH / 2, drawW, drawH);
      g.restore();

      const imgData = g.getImageData(0, 0, outW, outH);
      const data = imgData.data;
      const thresh = cfg.threshold;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const gr = data[i + 1];
        const b = data[i + 2];
        const lum = 0.299 * r + 0.587 * gr + 0.114 * b;
        const isRedInk = r - gr > 34 && r - b > 34;

        if (isRedInk) {
          const strength = clamp((205 - gr) / 95, 0, 1);
          data[i] = 255;
          data[i + 1] = 68;
          data[i + 2] = 58;
          data[i + 3] = Math.round(strength * 255);
        } else if (lum < thresh) {
          const strength = clamp((thresh - lum) / 85, 0, 1);
          data[i] = 255;
          data[i + 1] = 212;
          data[i + 2] = 88;
          data[i + 3] = Math.round(strength * 255);
        } else {
          data[i + 3] = 0;
        }
      }
      g.putImageData(imgData, 0, 0);
      SAK_YANT_SPRITES.set(cfg.id, off);
    };
    img.src = cfg.url;
  }
}

loadSakYantSprites();

function drawSakYantSprite(cx, cy, r, nowSec, palette, handIdx = 0) {
  const cfg = SAK_YANT_CONFIGS[activeFormIndex];
  const sprite = SAK_YANT_SPRITES.get(cfg.id);

  // Subtle rotating Khmer aura ring behind the Sak Yant
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.45);
  grad.addColorStop(0, "rgba(251, 191, 36, 0.28)");
  grad.addColorStop(0.6, "rgba(239, 68, 68, 0.12)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.45, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = palette.primary;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.24, 0, Math.PI * 2);
  ctx.stroke();

  if (sprite) {
    const breathe = 1 + Math.sin(nowSec * 2.5) * 0.04;
    const maxSize = r * 2.35 * breathe;
    const scale = Math.min(maxSize / sprite.width, maxSize / sprite.height);
    const dw = sprite.width * scale;
    const dh = sprite.height * scale;

    ctx.globalAlpha = 0.96;
    ctx.shadowBlur = 18;
    ctx.shadowColor = "#f59e0b";
    ctx.drawImage(sprite, cx - dw / 2, cy - dh / 2, dw, dh);
  }
  ctx.restore();

  if (dragonAuraToggle.checked) {
    drawAnimatedDragon(cx, cy, r * 1.08, nowSec, palette, handIdx * Math.PI);
  }
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2200);
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function getActivePalette(nowSec) {
  const base = MAGIC_STYLES[STYLE_KEYS[activeStyleIndex]];
  if (base.id === "beasts") {
    const bf = BEAST_FORMS[activeFormIndex];
    return {
      ...base,
      primary: bf.primary,
      secondary: bf.secondary,
      accent: bf.accent,
      particles: [bf.primary, bf.secondary, bf.accent, "#fef08a"],
    };
  }
  if (base.id !== "prism") return base;
  const hue = (nowSec * 90) % 360;
  return {
    ...base,
    primary: `hsl(${hue}, 95%, 60%)`,
    secondary: `hsl(${(hue + 60) % 360}, 95%, 62%)`,
    accent: `hsl(${(hue + 180) % 360}, 95%, 65%)`,
    glow: `hsla(${hue}, 95%, 60%, 0.34)`,
  };
}

function setStyleByIndex(idx, announce = true) {
  activeStyleIndex = ((idx % STYLE_KEYS.length) + STYLE_KEYS.length) % STYLE_KEYS.length;
  const styleObj = MAGIC_STYLES[STYLE_KEYS[activeStyleIndex]];
  styleLabel.textContent = styleObj.label;

  for (const btn of styleGrid.querySelectorAll(".style-btn")) {
    btn.classList.toggle("active", btn.dataset.style === styleObj.id);
  }
  if (announce) showToast(styleObj.label);
}

function setBeastFormByIndex(idx, announce = true) {
  activeFormIndex = ((idx % SAK_YANT_CONFIGS.length) + SAK_YANT_CONFIGS.length) % SAK_YANT_CONFIGS.length;
  const formObj = SAK_YANT_CONFIGS[activeFormIndex];
  formLabel.textContent = formObj.label;

  for (const btn of formGrid.querySelectorAll(".form-btn")) {
    btn.classList.toggle("active", btn.dataset.form === formObj.id);
  }
  if (announce) showToast(formObj.label);
}

function fingerStates(lm) {
  const indexUp = lm[8].y < lm[6].y;
  const middleUp = lm[12].y < lm[10].y;
  const ringUp = lm[16].y < lm[14].y;
  const pinkyUp = lm[20].y < lm[18].y;
  const thumbUpVertical = lm[4].y < lm[3].y && lm[3].y < lm[2].y && lm[4].y < lm[5].y;
  const palmDistThumb = Math.hypot(lm[4].x - lm[17].x, lm[4].y - lm[17].y);
  const palmWidth = Math.hypot(lm[5].x - lm[17].x, lm[5].y - lm[17].y);
  const thumbExtended = palmDistThumb > palmWidth * 1.15;

  return {
    four: [indexUp, middleUp, ringUp, pinkyUp],
    fourCount: [indexUp, middleUp, ringUp, pinkyUp].filter(Boolean).length,
    thumbUpVertical,
    thumbExtended,
  };
}

function classifyHandPose(lm) {
  const s = fingerStates(lm);
  const [i, m, r, p] = s.four;

  if (s.thumbUpVertical && s.fourCount === 0) return "SWITCH";
  if (s.fourCount === 0) return "ORB";
  if (i && !m && !r && !p) return "WAND";
  if (i && m && !r && !p) return "PORTAL";
  if (i && m && r && !p) return "TRIDENT";
  if (s.fourCount === 4 && s.thumbExtended) return "SEAL";
  if (s.fourCount === 4) return "SHIELD";
  return "SEAL";
}

function mapPoint(pt, w, h, mirrored) {
  return {
    x: (0.5 + ((mirrored ? 1 - pt.x : pt.x) - 0.5) * zoom) * w,
    y: (0.5 + (pt.y - 0.5) * zoom) * h,
  };
}

function spawnParticles(x, y, count, colors, speed = 2.6, size = 3.2) {
  for (let i = 0; i < count; i++) {
    if (particles.length >= 220) particles.shift();
    const angle = Math.random() * Math.PI * 2;
    const mag = (0.35 + Math.random() * 0.95) * speed;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * mag,
      vy: Math.sin(angle) * mag - 0.3,
      life: 1.0,
      decay: 0.02 + Math.random() * 0.025,
      size: size * (0.6 + Math.random() * 0.85),
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
}

function spawnShockwave(x, y, color) {
  shockwaves.push({ x, y, radius: 16, maxRadius: 260, alpha: 1.0, color });
}

function updateAndDrawParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.015;
    p.life -= p.decay;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = clamp(p.life, 0, 1);
    ctx.shadowBlur = 12;
    ctx.shadowColor = p.color;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const s = shockwaves[i];
    s.radius += 11;
    s.alpha -= 0.045;
    if (s.alpha <= 0 || s.radius >= s.maxRadius) {
      shockwaves.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = s.alpha;
    ctx.strokeStyle = s.color;
    ctx.shadowBlur = 20;
    ctx.shadowColor = s.color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function drawPolygon(cx, cy, radius, sides, rotation) {
  ctx.beginPath();
  for (let i = 0; i <= sides; i++) {
    const a = rotation + (i / sides) * Math.PI * 2;
    const x = cx + Math.cos(a) * radius;
    const y = cy + Math.sin(a) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function drawLightningBolt(p1, p2, color, jitter = 16) {
  const segments = 8;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = color;
  ctx.shadowBlur = 16;
  ctx.shadowColor = color;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const x = p1.x + (p2.x - p1.x) * t + (Math.random() - 0.5) * jitter;
    const y = p1.y + (p2.y - p1.y) * t + (Math.random() - 0.5) * jitter;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();
  ctx.restore();
}

function drawUnalom(x, y, angle, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.22, 0, Math.PI * 1.85);
  ctx.moveTo(0, -size * 0.2);
  ctx.bezierCurveTo(-size * 0.28, -size * 0.42, size * 0.28, -size * 0.62, 0, -size * 0.85);
  ctx.lineTo(0, -size * 1.25);
  ctx.stroke();
  ctx.restore();
}

function drawSacredGrid(cx, cy, halfSize, rotation, palette, showChars = true) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  const full = halfSize * 2;
  const cell = full / 3;

  ctx.strokeStyle = palette.primary;
  ctx.lineWidth = 2.2;
  ctx.strokeRect(-halfSize, -halfSize, full, full);

  ctx.lineWidth = 1.4;
  for (let i = 1; i < 3; i++) {
    const offset = -halfSize + cell * i;
    ctx.beginPath();
    ctx.moveTo(offset, -halfSize);
    ctx.lineTo(offset, halfSize);
    ctx.moveTo(-halfSize, offset);
    ctx.lineTo(halfSize, offset);
    ctx.stroke();
  }

  if (showChars) {
    ctx.fillStyle = palette.runeColor;
    ctx.font = `bold ${Math.max(11, Math.round(cell * 0.46))}px "Khmer OS Battambang", "Noto Sans Khmer", serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    let idx = 0;
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        ctx.fillText(KHMER_GRID_CHARS[idx++], -halfSize + cell * (col + 0.5), -halfSize + cell * (row + 0.5));
      }
    }
  }
  ctx.restore();
}

// ==================================================
// ANIMATED SKY DRAGON / NAGA SPIRIT (សីលនាគរាជ)
// ==================================================
function drawAnimatedDragon(cx, cy, radius, nowSec, palette, phaseOffset = 0) {
  const segCount = 34;
  const pts = [];

  for (let i = 0; i < segCount; i++) {
    const t = nowSec * 2.3 + phaseOffset - i * 0.16;
    const wave = Math.sin(t * 2.2) * (radius * 0.22);
    const rx = radius * 1.32 + wave;
    const ry = radius * 0.88 - wave * 0.4;
    const x = cx + Math.cos(t) * rx + Math.sin(t * 2) * (radius * 0.18);
    const y = cy + Math.sin(t) * ry + Math.cos(t * 3) * (radius * 0.14);
    pts.push({ x, y });
  }

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  // Glowing dragon spine aura
  ctx.strokeStyle = palette.secondary;
  ctx.shadowBlur = 22;
  ctx.shadowColor = palette.primary;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 10;
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();

  // Tapered dragon body scales & dorsal spines
  for (let i = segCount - 1; i >= 1; i--) {
    const p = pts[i];
    const prev = pts[i - 1];
    const angle = Math.atan2(prev.y - p.y, prev.x - p.x);
    const ratio = 1 - i / segCount;
    const bodyR = 4 + ratio * 16;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(angle);

    // Body scale circle
    ctx.fillStyle = i % 2 === 0 ? palette.primary : palette.secondary;
    ctx.globalAlpha = 0.78;
    ctx.beginPath();
    ctx.ellipse(0, 0, bodyR * 1.15, bodyR * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dorsal flame spine
    if (i % 2 === 0) {
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -bodyR * 0.65);
      ctx.lineTo(-bodyR * 0.7, -bodyR * 1.55);
      ctx.lineTo(bodyR * 0.25, -bodyR * 0.7);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Horned Dragon Head
  const head = pts[0];
  const neck = pts[1];
  const headAngle = Math.atan2(head.y - neck.y, head.x - neck.x);

  ctx.save();
  ctx.translate(head.x, head.y);
  ctx.rotate(headAngle);
  ctx.shadowBlur = 24;
  ctx.shadowColor = palette.primary;

  // Snout & Jaw
  ctx.fillStyle = palette.primary;
  ctx.beginPath();
  ctx.moveTo(28, 0);
  ctx.lineTo(6, -13);
  ctx.lineTo(-14, -10);
  ctx.lineTo(-10, 0);
  ctx.lineTo(-14, 10);
  ctx.lineTo(6, 13);
  ctx.closePath();
  ctx.fill();

  // Naga / Dragon Horns
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-4, -9);
  ctx.quadraticCurveTo(-22, -26, -38, -20);
  ctx.moveTo(-4, 9);
  ctx.quadraticCurveTo(-22, 26, -38, 20);
  ctx.stroke();

  // Flowing Whiskers
  ctx.strokeStyle = "#fef08a";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(18, -5);
  ctx.quadraticCurveTo(2, -24 + Math.sin(nowSec * 8) * 6, -24, -28);
  ctx.moveTo(18, 5);
  ctx.quadraticCurveTo(2, 24 - Math.sin(nowSec * 8) * 6, -24, 28);
  ctx.stroke();

  // Glowing Dragon Eye
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(8, -5, 3.3, 0, Math.PI * 2);
  ctx.arc(8, 5, 3.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  ctx.restore();

  if (Math.random() < 0.65) {
    spawnParticles(head.x, head.y, 1, palette.particles, 2.2, 3);
  }
}

// ==================================================
// ANIMATED GARUDA / PHOENIX WINGS (គ្រុឌ / ហង្ស)
// ==================================================
function drawGarudaWings(cx, cy, r, nowSec, palette) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.shadowBlur = 18;
  ctx.shadowColor = palette.primary;

  const flap = Math.sin(nowSec * 3.8) * 0.16;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(side, 1);
    ctx.rotate(flap);

    for (let f = 0; f < 6; f++) {
      const len = r * (1.85 - f * 0.16);
      const ang = -0.58 + f * 0.21;
      ctx.strokeStyle = f % 2 === 0 ? palette.primary : palette.secondary;
      ctx.lineWidth = 4.2 - f * 0.4;
      ctx.beginPath();
      ctx.moveTo(r * 0.28, -r * 0.08 + f * 7);
      ctx.quadraticCurveTo(
        len * 0.55,
        Math.sin(ang) * len - r * 0.42,
        Math.cos(ang) * len,
        Math.sin(ang) * len
      );
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

// ==================================================
// TIGER CLAW SLASHES (ខ្លាសសីល)
// ==================================================
function drawTigerClaws(cx, cy, r, nowSec, palette) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.shadowBlur = 18;
  ctx.shadowColor = palette.primary;
  const pulse = (nowSec * 1.8) % 1;
  ctx.globalAlpha = 0.9 - pulse * 0.3;

  for (let i = -1; i <= 1; i++) {
    ctx.strokeStyle = i === 0 ? palette.accent : palette.primary;
    ctx.lineWidth = 5 - Math.abs(i);
    ctx.beginPath();
    ctx.arc(cx + i * 22, cy + i * 16, r * 1.15, -Math.PI * 0.72, -Math.PI * 0.12);
    ctx.stroke();
  }
  ctx.restore();
}

// ==================================================
// GUARDIAN LION MANE RAYS (រាជសីហ៍)
// ==================================================
function drawLionMane(cx, cy, r, nowSec, palette) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.shadowBlur = 16;
  ctx.shadowColor = palette.primary;
  const rays = 16;
  for (let i = 0; i < rays; i++) {
    const a = nowSec * 0.5 + (i / rays) * Math.PI * 2;
    const inner = r * 0.92;
    const outer = r * (1.28 + (i % 2) * 0.14);
    ctx.strokeStyle = i % 2 === 0 ? palette.primary : palette.secondary;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a - 0.08) * inner, cy + Math.sin(a - 0.08) * inner);
    ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
    ctx.lineTo(cx + Math.cos(a + 0.08) * inner, cy + Math.sin(a + 0.08) * inner);
    ctx.stroke();
  }
  ctx.restore();
}

// ==================================================
// KHMER YANTRA + BEAST SEALS (សីលរូបនាគ និងសត្វ)
// ==================================================
function drawKhmerYantra(cx, cy, r, nowSec, palette, centerEmoji = null) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  const grad = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r * 1.38);
  grad.addColorStop(0, palette.glow);
  grad.addColorStop(0.55, "rgba(239, 68, 68, 0.14)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.38, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 16;
  ctx.shadowColor = palette.primary;

  const petals = 16;
  ctx.strokeStyle = palette.secondary;
  ctx.lineWidth = 1.7;
  for (let i = 0; i < petals; i++) {
    const a = nowSec * 0.28 + (i / petals) * Math.PI * 2;
    const bx1 = cx + Math.cos(a - 0.14) * (r * 0.88);
    const by1 = cy + Math.sin(a - 0.14) * (r * 0.88);
    const tipX = cx + Math.cos(a) * (r * 1.08);
    const tipY = cy + Math.sin(a) * (r * 1.08);
    const bx2 = cx + Math.cos(a + 0.14) * (r * 0.88);
    const by2 = cy + Math.sin(a + 0.14) * (r * 0.88);
    ctx.beginPath();
    ctx.moveTo(bx1, by1);
    ctx.quadraticCurveTo(cx + Math.cos(a - 0.06) * (r * 1.02), cy + Math.sin(a - 0.06) * (r * 1.02), tipX, tipY);
    ctx.quadraticCurveTo(cx + Math.cos(a + 0.06) * (r * 1.02), cy + Math.sin(a + 0.06) * (r * 1.02), bx2, by2);
    ctx.stroke();
  }

  for (let i = 0; i < 8; i++) {
    const a = nowSec * 0.22 + (i / 8) * Math.PI * 2;
    drawUnalom(cx + Math.cos(a) * (r * 1.1), cy + Math.sin(a) * (r * 1.1), a + Math.PI / 2, r * 0.24, palette.accent);
  }

  ctx.strokeStyle = palette.primary;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = palette.secondary;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2);
  ctx.stroke();

  ctx.font = `bold ${Math.max(13, Math.round(r * 0.145))}px "Khmer OS Battambang", "Noto Sans Khmer", serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = palette.runeColor;
  ctx.shadowColor = palette.primary;
  for (let i = 0; i < KHMER_YANTRA_GLYPHS.length; i++) {
    const a = -nowSec * 0.42 + (i / KHMER_YANTRA_GLYPHS.length) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * (r * 0.77), cy + Math.sin(a) * (r * 0.77));
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(KHMER_YANTRA_GLYPHS[i], 0, 0);
    ctx.restore();
  }

  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 1.6;
  drawPolygon(cx, cy, r * 0.62, 4, nowSec * 0.35);
  drawPolygon(cx, cy, r * 0.62, 4, nowSec * 0.35 + Math.PI / 4);

  if (centerEmoji) {
    ctx.font = `${Math.round(r * 0.65)}px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(centerEmoji, cx, cy + 2);
  } else {
    drawSacredGrid(cx, cy, r * 0.34, Math.sin(nowSec * 0.6) * 0.08, palette, true);
  }
  ctx.restore();
}

function drawBeastSealMode(cx, cy, r, nowSec, palette, handIdx = 0) {
  const form = BEAST_FORMS[activeFormIndex];

  if (form.id === "dragon") {
    drawKhmerYantra(cx, cy, r * 0.85, nowSec, palette, "🐉");
    drawAnimatedDragon(cx, cy, r, nowSec, palette, handIdx * Math.PI);
  } else if (form.id === "garuda") {
    drawGarudaWings(cx, cy, r, nowSec, palette);
    drawKhmerYantra(cx, cy, r * 0.85, nowSec, palette, "🦅");
  } else if (form.id === "tiger") {
    drawKhmerYantra(cx, cy, r * 0.85, nowSec, palette, "🐯");
    drawTigerClaws(cx, cy, r, nowSec, palette);
  } else if (form.id === "lion") {
    drawLionMane(cx, cy, r, nowSec, palette);
    drawKhmerYantra(cx, cy, r * 0.85, nowSec, palette, "🦁");
  } else if (form.id === "elephant") {
    drawKhmerYantra(cx, cy, r * 0.92, nowSec, palette, "🐘");
  } else if (form.id === "all_beasts") {
    drawKhmerYantra(cx, cy, r * 0.8, nowSec, palette, null);
    drawAnimatedDragon(cx, cy, r * 1.15, nowSec, palette, handIdx * Math.PI);

    // 5 orbiting beast seal sprites (🐉 🦅 🐯 🦁 🐘)
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const orbitR = r * 1.48;
    const sealSize = clamp(r * 0.62, 54, 96);
    for (let i = 0; i < BEAST_SPRITES.length; i++) {
      const a = nowSec * 0.8 + (i / BEAST_SPRITES.length) * Math.PI * 2;
      const sx = cx + Math.cos(a) * orbitR;
      const sy = cy + Math.sin(a) * orbitR;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.drawImage(BEAST_SPRITES[i], -sealSize / 2, -sealSize / 2, sealSize, sealSize);
      ctx.restore();
    }
    ctx.restore();
  }
}

function drawGrandSeal(cx, cy, r, nowSec, palette) {
  if (palette.id === "khmer") {
    drawKhmerYantra(cx, cy, r, nowSec, palette);
    return;
  }
  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.28);
  grad.addColorStop(0, palette.glow);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.28, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 18;
  ctx.shadowColor = palette.primary;
  ctx.strokeStyle = palette.primary;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = palette.secondary;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.87, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([11, 8]);
  ctx.lineDashOffset = -nowSec * 42;
  ctx.strokeStyle = palette.runeColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.1, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = palette.primary;
  ctx.lineWidth = 2.2;
  drawPolygon(cx, cy, r * 0.84, 4, nowSec * 0.95);
  drawPolygon(cx, cy, r * 0.84, 4, nowSec * 0.95 + Math.PI / 4);

  ctx.strokeStyle = palette.accent;
  ctx.shadowColor = palette.accent;
  ctx.lineWidth = 1.8;
  drawPolygon(cx, cy, r * 0.55, 3, -nowSec * 1.45);
  drawPolygon(cx, cy, r * 0.55, 3, -nowSec * 1.45 + Math.PI);

  ctx.font = `bold ${Math.max(14, Math.round(r * 0.16))}px serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = palette.runeColor;
  ctx.shadowColor = palette.primary;
  for (let i = 0; i < KHMER_RUNES.length; i++) {
    const a = nowSec * 0.75 + (i / KHMER_RUNES.length) * Math.PI * 2;
    ctx.fillText(KHMER_RUNES[i], cx + Math.cos(a) * (r * 0.98), cy + Math.sin(a) * (r * 0.98));
  }

  ctx.fillStyle = palette.runeColor;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawShieldBarrier(cx, cy, r, nowSec, palette) {
  if (palette.id === "beasts") {
    const form = BEAST_FORMS[activeFormIndex];
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.shadowBlur = 18;
    ctx.shadowColor = palette.primary;
    ctx.strokeStyle = palette.secondary;
    ctx.lineWidth = 2.8;
    drawPolygon(cx, cy, r * 1.0, 8, nowSec * 0.35);
    drawPolygon(cx, cy, r * 0.74, 8, -nowSec * 0.45);
    ctx.font = `${Math.round(r * 0.7)}px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(form.emoji === "🐾" ? "🐉" : form.emoji, cx, cy + 2);
    ctx.restore();
    return;
  }
  if (palette.id === "khmer") {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.shadowBlur = 18;
    ctx.shadowColor = palette.primary;
    ctx.strokeStyle = palette.secondary;
    ctx.lineWidth = 2.6;
    drawPolygon(cx, cy, r * 0.96, 8, nowSec * 0.25);
    drawSacredGrid(cx, cy, r * 0.48, 0, palette, true);
    drawUnalom(cx, cy - r * 0.96, 0, r * 0.32, palette.accent);
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.shadowBlur = 18;
  ctx.shadowColor = palette.accent;
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 3;
  drawPolygon(cx, cy, r * 1.02, 6, nowSec * 0.6);
  ctx.strokeStyle = palette.primary;
  ctx.lineWidth = 2;
  drawPolygon(cx, cy, r * 0.78, 6, -nowSec * 0.9);
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawPortal(p1, p2, nowSec, palette) {
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
  const r = clamp(dist * 0.72, 32, 130);

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.shadowBlur = 18;
  ctx.shadowColor = palette.accent;
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(mx, my, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = palette.primary;
  drawPolygon(mx, my, r * 0.78, 6, nowSec * 2.1);
  drawLightningBolt(p1, p2, palette.secondary, 10);

  if (palette.id === "beasts") {
    const form = BEAST_FORMS[activeFormIndex];
    ctx.font = `${Math.round(r * 0.62)}px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(form.emoji === "🐾" ? "🐉" : form.emoji, mx, my + 2);
  }
  ctx.restore();
}

function drawEnergyOrb(cx, cy, r, nowSec, palette) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.35, palette.primary);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  if (palette.id === "beasts") {
    const form = BEAST_FORMS[activeFormIndex];
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = `${Math.round(r * 0.68)}px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(form.emoji === "🐾" ? "🐉" : form.emoji, cx, cy + 2);
    ctx.restore();
    return;
  }

  if (palette.id === "khmer") {
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = nowSec * 1.4 + (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
      ctx.stroke();
    }
    ctx.fillStyle = palette.runeColor;
    ctx.font = `bold ${Math.round(r * 0.48)}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("☸", cx, cy);
    ctx.restore();
    return;
  }

  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, r * 0.95, r * 0.4, nowSec * 2.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(cx, cy, r * 0.95, r * 0.4, -nowSec * 2.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawTrail(trail, palette) {
  if (trail.length < 2) return;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = 1; i < trail.length; i++) {
    const a = trail[i - 1];
    const b = trail[i];
    const t = i / trail.length;
    ctx.strokeStyle = palette.primary;
    ctx.globalAlpha = t * 0.85;
    ctx.shadowBlur = 16;
    ctx.shadowColor = palette.secondary;
    ctx.lineWidth = 3 + t * 11;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSkeleton(lm, w, h, mirrored, palette) {
  if (!landmarksToggle.checked) return;
  ctx.save();
  ctx.strokeStyle = palette.primary;
  ctx.globalAlpha = 0.72;
  ctx.lineWidth = 2.2;
  for (const [a, b] of HAND_CONNECTIONS) {
    const pa = mapPoint(lm[a], w, h, mirrored);
    const pb = mapPoint(lm[b], w, h, mirrored);
    ctx.beginPath();
    ctx.moveTo(pa.x, pa.y);
    ctx.lineTo(pb.x, pb.y);
    ctx.stroke();
  }
  ctx.fillStyle = palette.runeColor;
  for (const pt of lm) {
    const p = mapPoint(pt, w, h, mirrored);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawSourceWithZoom(targetCtx, source, w, h, mirrored) {
  const sw = source.videoWidth || source.width;
  const sh = source.videoHeight || source.height;
  if (!sw || !sh) return;

  const cropW = sw / zoom;
  const cropH = sh / zoom;
  const sx = (sw - cropW) / 2;
  const sy = (sh - cropH) / 2;

  targetCtx.save();
  if (mirrored) {
    targetCtx.translate(w, 0);
    targetCtx.scale(-1, 1);
  }
  targetCtx.drawImage(source, sx, sy, cropW, cropH, 0, 0, w, h);
  targetCtx.restore();
}

function updateHud() {
  spellLabel.textContent = currentSpellText;
  handsLabel.textContent = `${latestHands.length} / 2`;
  zoomLabel.textContent = `${zoom.toFixed(1)}x`;
  for (const li of gestureList.querySelectorAll("li")) {
    li.classList.toggle("active", activeSpells.has(li.dataset.spell));
  }
}

async function initHandLandmarker() {
  try {
    modelStatus.textContent = "Loading 2-Hand MediaPipe HandLandmarker...";
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/wasm"
    );
    handLandmarker = await HandLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
        delegate: "GPU",
      },
      runningMode: "VIDEO",
      numHands: 2,
      minHandDetectionConfidence: 0.65,
      minHandPresenceConfidence: 0.65,
      minTrackingConfidence: 0.65,
    });
    statusDot.classList.add("ready");
    modelStatus.textContent = "Ready — សីលនាគ & សត្វទេវកថា (No-Capture)";
  } catch (err) {
    console.error(err);
    modelStatus.textContent = "Model load failed (check internet access for MediaPipe CDN)";
    showToast("Could not load MediaPipe model.");
  }
}

async function populateCameras() {
  if (!navigator.mediaDevices?.enumerateDevices) return;
  const devices = await navigator.mediaDevices.enumerateDevices();
  const videoInputs = devices.filter((d) => d.kind === "videoinput");
  const current = cameraSelect.value;
  cameraSelect.innerHTML = "";
  if (videoInputs.length === 0) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "Default Camera";
    cameraSelect.appendChild(opt);
    return;
  }
  videoInputs.forEach((dev, idx) => {
    const opt = document.createElement("option");
    opt.value = dev.deviceId;
    opt.textContent = dev.label || `Camera ${idx + 1}`;
    cameraSelect.appendChild(opt);
  });
  if (current) cameraSelect.value = current;
}

function processFrame() {
  if (!running) return;

  const w = video.videoWidth || 1280;
  const h = video.videoHeight || 720;
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }

  const nowMs = performance.now();
  const nowSec = nowMs * 0.001;
  const mirrored = mirrorToggle.checked;

  if (autoStyleToggle.checked && nowMs - lastAutoSwitchAt > AUTO_CYCLE_MS) {
    lastAutoSwitchAt = nowMs;
    setStyleByIndex(activeStyleIndex + 1, false);
  }

  if (autoFormToggle.checked && nowMs - lastAutoFormAt > AUTO_FORM_MS) {
    lastAutoFormAt = nowMs;
    setBeastFormByIndex(activeFormIndex + 1, false);
  }

  const palette = getActivePalette(nowSec);

  if (handLandmarker && video.readyState >= 2 && video.currentTime !== lastVideoTime) {
    lastVideoTime = video.currentTime;
    const result = handLandmarker.detectForVideo(video, nowMs);
    latestHands = (result.landmarks || []).map((lm) => ({
      lm,
      pose: classifyHandPose(lm),
    }));

    activeSpells = new Set(latestHands.map((hnd) => hnd.pose));
    if (latestHands.length === 2) activeSpells.add("DUAL");

    const poseLabels = {
      WAND: "ព្រួញវេទមន្ត • ARCANE WAND",
      PORTAL: "ច្រកទ្វារវេទមន្ត • PORTAL",
      TRIDENT: "ត្រីសូល៍រន្ទះ • TRIDENT",
      SHIELD: "រនាំងសីល • SHIELD",
      SEAL: palette.id === "sakyant"
        ? SAK_YANT_CONFIGS[activeFormIndex].label
        : palette.id === "beasts"
          ? BEAST_FORMS[activeFormIndex].label
          : "យ័ន្តសីលធំ • GRAND SEAL",
      ORB: "បន្ទុះថាមពល • POWER ORB",
      SWITCH: palette.id === "sakyant" || palette.id === "beasts"
        ? "ប្ដូរយ័ន្ត • SWITCH YANT"
        : "ប្ដូរស្តាយ • STYLE SWITCH",
    };

    if (latestHands.length === 0) {
      currentSpellText = "SHOW YOUR HAND(S)";
    } else if (latestHands.length === 2) {
      currentSpellText = `DUAL SPELL • ${latestHands[0].pose} + ${latestHands[1].pose}`;
    } else {
      currentSpellText = poseLabels[latestHands[0].pose] || "MAGIC ACTIVE";
    }

    latestHands.forEach((hnd, idx) => {
      const lm = hnd.lm;
      const pose = hnd.pose;

      if (pose === "WAND") {
        const tip = mapPoint(lm[8], w, h, mirrored);
        trails[idx].push(tip);
        if (trails[idx].length > 20) trails[idx].shift();
        spawnParticles(tip.x, tip.y, 3, palette.particles, 2.3, 3.2);
      } else {
        if (trails[idx].length > 0) trails[idx].shift();
      }

      if (pose === "PORTAL" && gestureZoomToggle.checked) {
        const dist = Math.hypot(lm[8].x - lm[12].x, lm[8].y - lm[12].y);
        const targetZoom = clamp(1.0 + dist * 3.5, 1.0, 2.5);
        zoom = zoom * 0.75 + targetZoom * 0.25;
      }

      if (pose === "SWITCH" && nowMs - lastStyleSwitchAt > STYLE_SWITCH_COOLDOWN_MS) {
        lastStyleSwitchAt = nowMs;
        const thumb = mapPoint(lm[4], w, h, mirrored);
        if (palette.id === "sakyant" || palette.id === "beasts") {
          setBeastFormByIndex(activeFormIndex + 1, true);
        } else {
          setStyleByIndex(activeStyleIndex + 1, true);
        }
        const nextPalette = getActivePalette(nowSec);
        spawnShockwave(thumb.x, thumb.y, nextPalette.primary);
        spawnParticles(thumb.x, thumb.y, 28, nextPalette.particles, 5.2, 4);
      }

      if (pose === "SEAL" || pose === "SHIELD" || pose === "ORB") {
        const palm = mapPoint(lm[9], w, h, mirrored);
        spawnParticles(palm.x, palm.y, 2, palette.particles, 2.8, 3);
      }
    });

    for (let i = latestHands.length; i < 2; i++) {
      if (trails[i].length > 0) trails[i].shift();
    }
  }

  drawSourceWithZoom(ctx, video, w, h, mirrored);

  latestHands.forEach((hnd, idx) => {
    const lm = hnd.lm;
    const pose = hnd.pose;
    const palm = mapPoint(lm[9], w, h, mirrored);
    const wrist = mapPoint(lm[0], w, h, mirrored);
    const span = Math.hypot(palm.x - wrist.x, palm.y - wrist.y);
    const radius = clamp(span * 1.45, 72, 225);

    if (pose === "SEAL") {
      if (palette.id === "sakyant") {
        drawSakYantSprite(palm.x, palm.y, radius, nowSec, palette, idx);
      } else if (palette.id === "beasts") {
        drawBeastSealMode(palm.x, palm.y, radius, nowSec, palette, idx);
      } else {
        drawGrandSeal(palm.x, palm.y, radius, nowSec, palette);
      }
    } else if (pose === "SHIELD") {
      if (palette.id === "sakyant") {
        drawSakYantSprite(palm.x, palm.y, radius * 0.9, nowSec, palette, idx);
      } else {
        drawShieldBarrier(palm.x, palm.y, radius, nowSec, palette);
      }
    } else if (pose === "PORTAL") {
      const p1 = mapPoint(lm[8], w, h, mirrored);
      const p2 = mapPoint(lm[12], w, h, mirrored);
      drawPortal(p1, p2, nowSec, palette);
    } else if (pose === "TRIDENT") {
      const p1 = mapPoint(lm[8], w, h, mirrored);
      const p2 = mapPoint(lm[12], w, h, mirrored);
      const p3 = mapPoint(lm[16], w, h, mirrored);
      drawLightningBolt(p1, p2, palette.accent, 18);
      drawLightningBolt(p2, p3, palette.primary, 18);
      drawLightningBolt(p3, p1, palette.secondary, 18);
      if (palette.id === "sakyant") {
        drawSakYantSprite(palm.x, palm.y, radius * 0.8, nowSec, palette, idx);
      }
      spawnParticles(p2.x, p2.y, 2, palette.particles, 2.5, 2.8);
    } else if (pose === "ORB") {
      drawEnergyOrb(palm.x, palm.y, clamp(span * 0.85, 40, 110), nowSec, palette);
    } else if (pose === "WAND") {
      const tip = mapPoint(lm[8], w, h, mirrored);
      if (palette.id === "sakyant") {
        drawSakYantSprite(tip.x, tip.y, 75, nowSec, palette, idx);
      } else if (palette.id === "beasts") {
        drawAnimatedDragon(tip.x, tip.y, 68, nowSec, palette, idx * Math.PI);
      } else {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = palette.runeColor;
        ctx.shadowBlur = 22;
        ctx.shadowColor = palette.primary;
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    drawTrail(trails[idx], palette);
    drawSkeleton(lm, w, h, mirrored, palette);
  });

  if (latestHands.length === 2) {
    const pA = mapPoint(latestHands[0].lm[9], w, h, mirrored);
    const pB = mapPoint(latestHands[1].lm[9], w, h, mirrored);
    drawLightningBolt(pA, pB, palette.primary, 24);
    drawLightningBolt(pA, pB, palette.accent, 14);
    spawnParticles((pA.x + pB.x) / 2, (pA.y + pB.y) / 2, 2, palette.particles, 3.2, 3.2);
  }

  updateAndDrawParticles();
  updateHud();
  rafId = requestAnimationFrame(processFrame);
}

async function startCamera() {
  try {
    const deviceId = cameraSelect.value;
    stream = await navigator.mediaDevices.getUserMedia({
      video: {
        ...(deviceId ? { deviceId: { exact: deviceId } } : {}),
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    });
    video.srcObject = stream;
    await video.play();
    await populateCameras();

    running = true;
    emptyStage.classList.add("hidden");
    toggleCameraBtn.textContent = "Stop Camera";
    statusDot.classList.add("live");
    modelStatus.textContent = "Live Magic Active • ហាមថត (No photo capture)";
    rafId = requestAnimationFrame(processFrame);
  } catch (err) {
    console.error(err);
    showToast(`Camera error: ${err.message}`);
    modelStatus.textContent = "Camera access denied or unavailable";
  }
}

function stopCamera() {
  running = false;
  cancelAnimationFrame(rafId);
  if (stream) {
    stream.getTracks().forEach((t) => t.stop());
    stream = null;
  }
  video.srcObject = null;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  emptyStage.classList.remove("hidden");
  toggleCameraBtn.textContent = "Start Camera";
  statusDot.classList.remove("live");
  latestHands = [];
  activeSpells.clear();
  particles.length = 0;
  shockwaves.length = 0;
  trails[0].length = 0;
  trails[1].length = 0;
  lastVideoTime = -1;
  currentSpellText = "READY";
  updateHud();
}

toggleCameraBtn.addEventListener("click", () => {
  if (running) stopCamera();
  else startCamera();
});

cameraSelect.addEventListener("change", () => {
  if (running) {
    stopCamera();
    startCamera();
  }
});

nextStyleBtn.addEventListener("click", () => {
  setStyleByIndex(activeStyleIndex + 1, true);
});

nextFormBtn.addEventListener("click", () => {
  if (STYLE_KEYS[activeStyleIndex] !== "sakyant" && STYLE_KEYS[activeStyleIndex] !== "beasts") {
    setStyleByIndex(STYLE_KEYS.indexOf("sakyant"), false);
  }
  setBeastFormByIndex(activeFormIndex + 1, true);
});

fullscreenBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    stageWrapper.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.();
  }
});

toggleSidebarBtn.addEventListener("click", () => {
  const isWide = mainGrid.classList.toggle("wide-mode");
  toggleSidebarBtn.textContent = isWide ? "◫ Show Panel" : "◫ Wide View";
});

for (const btn of styleGrid.querySelectorAll(".style-btn")) {
  btn.addEventListener("click", () => {
    const idx = STYLE_KEYS.indexOf(btn.dataset.style);
    if (idx !== -1) setStyleByIndex(idx, true);
  });
}

for (const btn of formGrid.querySelectorAll(".form-btn")) {
  btn.addEventListener("click", () => {
    const idx = SAK_YANT_CONFIGS.findIndex((f) => f.id === btn.dataset.form);
    if (idx !== -1) {
      if (STYLE_KEYS[activeStyleIndex] !== "sakyant") {
        setStyleByIndex(STYLE_KEYS.indexOf("sakyant"), false);
      }
      setBeastFormByIndex(idx, true);
    }
  });
}

zoomInBtn.addEventListener("click", () => {
  zoom = clamp(zoom + 0.2, 1.0, 2.5);
  updateHud();
});

zoomOutBtn.addEventListener("click", () => {
  zoom = clamp(zoom - 0.2, 1.0, 2.5);
  updateHud();
});

resetBtn.addEventListener("click", () => {
  zoom = 1.0;
  autoStyleToggle.checked = false;
  autoFormToggle.checked = false;
  setStyleByIndex(STYLE_KEYS.indexOf("sakyant"), false);
  setBeastFormByIndex(0, true);
  updateHud();
});

window.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
  if (e.key === " ") {
    e.preventDefault();
    setStyleByIndex(activeStyleIndex + 1, true);
  } else if (e.key.toLowerCase() === "q") {
    nextFormBtn.click();
  } else if (e.key >= "1" && e.key <= "8") {
    setStyleByIndex(Number(e.key) - 1, true);
  } else if (e.key === "+" || e.key === "=") {
    zoom = clamp(zoom + 0.2, 1.0, 2.5);
  } else if (e.key === "-") {
    zoom = clamp(zoom - 0.2, 1.0, 2.5);
  } else if (e.key.toLowerCase() === "f") {
    fullscreenBtn.click();
  } else if (e.key.toLowerCase() === "r") {
    zoom = 1.0;
  }
});

setStyleByIndex(STYLE_KEYS.indexOf("sakyant"), false);
setBeastFormByIndex(0, false);
initHandLandmarker();
populateCameras();
updateHud();
