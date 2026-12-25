// src/components/Hero/Hero.jsx  (apni existing Hero.jsx ki jagah replace karein)
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./KinetixIntro.css";

const defaultPalettes = {
  dark: {
    bgMain: "#050706",
    bgCard: "#111513",
    textMain: "#ffffff",
    textSecondary: "#d0d0d0",
    textMuted: "#a0a0a0",
    accent: "#03ea04",
  },
  light: {
    bgMain: "#f4f4f4",
    bgCard: "#ffffff",
    textMain: "#171717",
    textSecondary: "#555555",
    textMuted: "#999999",
    accent: "#16a326",
  },
  custom: {
    bgMain: "#050706",
    bgCard: "#111513",
    textMain: "#ffffff",
    textSecondary: "#d0d0d0",
    textMuted: "#a0a0a0",
    accent: "#03ea04",
  },
};

/* Navbar ki saved theme settings (localStorage) wapas lena */
function getIntroTheme() {
  try {
    const saved = JSON.parse(localStorage.getItem("themeSettings") || "null");

    if (saved) {
      const theme = ["dark", "light", "custom"].includes(saved.theme)
        ? saved.theme
        : "dark";

      const palettes = {
        dark: { ...defaultPalettes.dark, ...saved.palettes?.dark },
        light: { ...defaultPalettes.light, ...saved.palettes?.light },
        custom: { ...defaultPalettes.custom, ...saved.palettes?.custom },
      };

      return { theme, colors: palettes[theme] };
    }

    const oldCustom = JSON.parse(localStorage.getItem("customTheme") || "null");
    const oldLight = JSON.parse(localStorage.getItem("lightTextColors") || "null");
    const oldTheme = localStorage.getItem("theme");
    const theme = ["dark", "light", "custom"].includes(oldTheme)
      ? oldTheme
      : "dark";

    const palettes = {
      dark: { ...defaultPalettes.dark },
      light: { ...defaultPalettes.light, ...(oldLight || {}) },
      custom: { ...defaultPalettes.custom, ...(oldCustom || {}) },
    };

    return { theme, colors: palettes[theme] };
  } catch {
    return { theme: "dark", colors: defaultPalettes.dark };
  }
}

const LETTERS = "KINETIX".split("");

/*
  Logo geometry (viewBox 0 0 120 120):
  - Box   : x 10 -> 110, y 10 -> 110  (center 60, 60)
  - K     : x 30 -> 90,  y 28 -> 92   (center 60, 60)  => box ke andar bilkul beech mein
*/
const K_PATH =
  "M30 28 H46 V54 L68 28 H88 L62 58 L90 92 H69 L46 63 V92 H30 Z";
const BOX_PATH = "M10 10 H110 V110 H10 Z";

/*
  duration   : intro kitni der chalega (ms). Loading bar aur percentage isi se sync hain.
  onComplete : (optional) jab 100% ho jaye tab call hota hai.
  Parent ka timer kam az kam 3800ms rakhein taake animation poori dikhe.
*/
function KinetixIntro({ duration = 3400, onComplete }) {
  const rootRef = useRef(null);
  const completeRef = useRef(onComplete);
  const [{ theme, colors }] = useState(getIntroTheme);
  const [percent, setPercent] = useState(0);

  completeRef.current = onComplete;

  /* Theme variables ref se set hote hain (inline style ke baghair) */
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const validHex = /^#[0-9A-Fa-f]{6}$/.test(colors.accent)
      ? colors.accent
      : "#03ea04";

    const r = parseInt(validHex.slice(1, 3), 16);
    const g = parseInt(validHex.slice(3, 5), 16);
    const b = parseInt(validHex.slice(5, 7), 16);

    el.style.setProperty("--bg-main", colors.bgMain);
    el.style.setProperty("--bg-card", colors.bgCard);
    el.style.setProperty("--text-main", colors.textMain);
    el.style.setProperty("--text-secondary", colors.textSecondary);
    el.style.setProperty("--text-muted", colors.textMuted);
    el.style.setProperty("--accent", validHex);
    el.style.setProperty("--accent-rgb", `${r}, ${g}, ${b}`);
    el.style.setProperty("--accent-soft", `rgba(${r}, ${g}, ${b}, 0.15)`);
    el.style.setProperty("--accent-glow", `rgba(${r}, ${g}, ${b}, 0.45)`);
    el.style.setProperty("--kx-load", `${duration}ms`);
  }, [colors, duration]);

  /* Percentage counter */
  useEffect(() => {
    let frame;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setPercent(Math.round(t * 100));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else if (completeRef.current) {
        completeRef.current();
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration]);

  return (
    <div className="kx-intro" data-theme={theme} ref={rootRef}>
      {/* Background */}
      <div className="kx-grid" />
      <div className="kx-glow kx-glow-one" />
      <div className="kx-glow kx-glow-two" />
      <div className="kx-scan" />

      {/* Corner frame */}
      <span className="kx-corner kx-corner-tl" />
      <span className="kx-corner kx-corner-tr" />
      <span className="kx-corner kx-corner-bl" />
      <span className="kx-corner kx-corner-br" />

      {/* Top label */}
      <div className="kx-top-label">
        <span className="kx-dot" />
        EST. FOR STRENGTH
      </div>

      {/* Main content */}
      <div className="kx-content">
        <div className="kx-logo">
          <span className="kx-ring" />
          <svg viewBox="0 0 120 120" className="kx-logo-svg" aria-hidden="true">
            {/* K ka fill (box ke beech mein) */}
            <path className="kx-logo-fill" d={K_PATH} />
            {/* K ki outline draw animation */}
            <path className="kx-draw" pathLength="1" d={K_PATH} />
            {/* Box ki outline draw animation */}
            <path className="kx-draw kx-draw-frame" pathLength="1" d={BOX_PATH} />
            {/* Box ke do corner marks */}
            <path className="kx-corner-mark" d="M10 30 V10 H30" />
            <path className="kx-corner-mark" d="M90 110 H110 V90" />
          </svg>
        </div>

        <h1 className="kx-word" aria-label="KINETIX">
          {LETTERS.map((letter, index) => (
            <span className="kx-letter" key={`${letter}-${index}`} aria-hidden="true">
              {letter}
            </span>
          ))}
        </h1>

        <div className="kx-line" />

        <p className="kx-tagline">
          FITNESS <span>•</span> STRENGTH <span>•</span> PERFORMANCE
        </p>

        {/* Loader */}
        <div
          className="kx-loader"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={percent}
        >
          <div className="kx-loader-top">
            <span>LOADING EXPERIENCE</span>
            <strong>{percent}%</strong>
          </div>
          <div className="kx-loader-track">
            <div className="kx-loader-fill" />
          </div>
        </div>
      </div>

     
    </div>
  );
}

export default KinetixIntro;