import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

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

const colorLabels = [
  { key: "accent", label: "Accent Color" },
  { key: "bgMain", label: "Main Background" },
  { key: "bgCard", label: "Card Background" },
  { key: "textMain", label: "Primary Text" },
  { key: "textSecondary", label: "Secondary Text" },
  { key: "textMuted", label: "Muted Text" },
];

function getSavedSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("themeSettings") || "null");

    if (saved) {
      const savedTheme = ["dark", "light", "custom"].includes(saved.theme)
        ? saved.theme
        : "dark";

      return {
        theme: savedTheme,
        palettes: {
          dark: { ...defaultPalettes.dark, ...saved.palettes?.dark },
          light: { ...defaultPalettes.light, ...saved.palettes?.light },
          custom: { ...defaultPalettes.custom, ...saved.palettes?.custom },
        },
      };
    }

    const oldCustom = JSON.parse(localStorage.getItem("customTheme") || "null");
    const oldLight = JSON.parse(localStorage.getItem("lightTextColors") || "null");

    const oldTheme = localStorage.getItem("theme");
    const theme = ["dark", "light", "custom"].includes(oldTheme)
      ? oldTheme
      : "dark";

    return {
      theme,
      palettes: {
        dark: { ...defaultPalettes.dark },
        light: { ...defaultPalettes.light, ...(oldLight || {}) },
        custom: { ...defaultPalettes.custom, ...(oldCustom || {}) },
      },
    };
  } catch {
    return {
      theme: "dark",
      palettes: {
        dark: { ...defaultPalettes.dark },
        light: { ...defaultPalettes.light },
        custom: { ...defaultPalettes.custom },
      },
    };
  }
}

const DESKTOP_MIN = 1281;

function Navbar() {
  const [savedSettings] = useState(getSavedSettings);

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [theme, setTheme] = useState(savedSettings.theme);
  const [palettes, setPalettes] = useState(savedSettings.palettes);

  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [customizerClosing, setCustomizerClosing] = useState(false);
  const [draftTheme, setDraftTheme] = useState(savedSettings.theme);
  const [draftColors, setDraftColors] = useState({
    ...savedSettings.palettes[savedSettings.theme],
  });

  const headerRef = useRef(null);
  const bodyRef = useRef(null);
  const dropdownRef = useRef(null);
  const closeTimer = useRef(null);
  const lastScrollY = useRef(0);

  /* ---------------- THEME VARIABLES ---------------- */
  useEffect(() => {
    const root = document.documentElement;
    const colors = palettes[theme] || defaultPalettes.dark;

    root.setAttribute("data-theme", theme);

    const { bgMain, bgCard, textMain, textSecondary, textMuted, accent } = colors;

    root.style.setProperty("--bg-main", bgMain);
    root.style.setProperty("--bg-card", bgCard);
    root.style.setProperty("--card-bg", bgCard);
    root.style.setProperty("--surface-bg", bgCard);
    root.style.setProperty("--hover-bg", bgCard);

    root.style.setProperty("--text-main", textMain);
    root.style.setProperty("--text-secondary", textSecondary);
    root.style.setProperty("--text-muted", textMuted);
    root.style.setProperty("--accent", accent);

    const validHex = /^#[0-9A-Fa-f]{6}$/.test(accent) ? accent : "#03ea04";

    const r = parseInt(validHex.slice(1, 3), 16);
    const g = parseInt(validHex.slice(3, 5), 16);
    const b = parseInt(validHex.slice(5, 7), 16);

    root.style.setProperty("--accent-rgb", `${r}, ${g}, ${b}`);
    root.style.setProperty("--accent-soft", `rgba(${r}, ${g}, ${b}, 0.15)`);
    root.style.setProperty("--accent-glow", `rgba(${r}, ${g}, ${b}, 0.4)`);
    root.style.setProperty("--accent-glow-strong", `rgba(${r}, ${g}, ${b}, 0.65)`);

    root.style.setProperty(
      "--border-color",
      theme === "light" ? "rgba(0,0,0,0.10)" : "rgba(255,255,255,0.10)"
    );
    root.style.setProperty(
      "--border-strong",
      theme === "light" ? "rgba(0,0,0,0.20)" : "rgba(255,255,255,0.20)"
    );
    root.style.setProperty(
      "--shadow-color",
      theme === "light" ? "rgba(0,0,0,0.10)" : "rgba(0,0,0,0.50)"
    );

    localStorage.setItem("theme", theme);
    localStorage.setItem("themeSettings", JSON.stringify({ theme, palettes }));
  }, [theme, palettes]);

  /* ---------------- CUSTOMIZER ---------------- */
  const openCustomizer = () => {
    clearTimeout(closeTimer.current);
    setCustomizerClosing(false);
    setDraftTheme(theme);
    setDraftColors({ ...palettes[theme] });
    setCustomizerOpen(true);
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const closeCustomizer = () => {
    setCustomizerClosing(true);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setCustomizerOpen(false);
      setCustomizerClosing(false);
    }, 260);
  };

  const selectDraftTheme = (selected) => {
    setDraftTheme(selected);
    setDraftColors({ ...palettes[selected] });
  };

  const updateDraftColor = (key, value) => {
    setDraftColors((prev) => ({ ...prev, [key]: value }));
  };

  const applyThemeChanges = () => {
    setPalettes((prev) => ({ ...prev, [draftTheme]: { ...draftColors } }));
    setTheme(draftTheme);
    closeCustomizer();
  };

  const resetDraft = () => {
    setDraftColors({ ...defaultPalettes[draftTheme] });
  };

  const cancelCustomizer = () => {
    setDraftTheme(theme);
    setDraftColors({ ...palettes[theme] });
    closeCustomizer();
  };

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  /* ---------------- SCROLL HIDE / SHOW ---------------- */
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);

      if (y <= 80 || menuOpen || dropdownOpen || customizerOpen) {
        setHidden(false);
      } else if (y > lastScrollY.current + 6) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6) {
        setHidden(false);
      }

      lastScrollY.current = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen, dropdownOpen, customizerOpen]);

  /* ---------------- CLOSE DROPDOWN ON OUTSIDE CLICK ---------------- */
  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  /* ---------------- SPOTLIGHT + GENTLE TILT ---------------- */
  const rafRef = useRef(0);

  const handleTilt = (e) => {
    const header = headerRef.current;
    const body = bodyRef.current;

    if (!header || !body) return;
    if (window.innerWidth < DESKTOP_MIN) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { clientX, clientY } = e;
    if (rafRef.current) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = header.getBoundingClientRect();
      const px = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
      const py = Math.min(Math.max((clientY - rect.top) / rect.height, 0), 1);

      body.style.setProperty("--ry", `${((px - 0.5) * 3).toFixed(2)}deg`);
      body.style.setProperty("--rx", `${((0.5 - py) * -3).toFixed(2)}deg`);
      body.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      body.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    });
  };

  const resetTilt = () => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;

    const body = bodyRef.current;
    if (!body) return;

    body.style.setProperty("--rx", "0deg");
    body.style.setProperty("--ry", "0deg");
    body.style.setProperty("--mx", "50%");
    body.style.setProperty("--my", "50%");
  };

  /* ---------------- NAV HANDLERS ---------------- */
  const handleHomeClick = () => {
    setMenuOpen(false);
    setDropdownOpen(false);

    setTimeout(() => {
      window.dispatchEvent(new Event("triggerHomeAnimation"));
    }, 150);
  };

  const handleNavigation = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const accentPresets = [
    "#03ea04",
    "#6957e8",
    "#159e9a",
    "#f59e0b",
    "#ed4264",
    "#2696ed",
  ];

  return (
    <>
      <header
        ref={headerRef}
        className={`navbar ${scrolled ? "navbar-scrolled" : ""} ${
          hidden ? "navbar-hidden" : ""
        }`}
        onMouseMove={handleTilt}
        onMouseLeave={resetTilt}
      >
        <div ref={bodyRef} className="navbar-body">
          <div className="navbar-glass" aria-hidden="true" />

          <div className="navbar-container">
            <div className="navbar-left">
              <Link
                to="/"
                className="hit"
                onClick={handleHomeClick}
                aria-label="KINETIX Fitness Club Home"
              >
                <div className="navbar-logo">
                  <div className="navbar-brand-icon">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className="navbar-brand-words">
                    <strong>KINETIX</strong>
                    <small>FITNESS CLUB</small>
                  </div>
                </div>
              </Link>
            </div>

            <nav className={`navbar-menu ${menuOpen ? "menu-open" : ""}`}>
              <Link to="/" className="hit" onClick={handleHomeClick}>
                <span className="nav-link">Home</span>
              </Link>

              <Link to="/about" className="hit" onClick={handleNavigation}>
                <span className="nav-link">About</span>
              </Link>

              <div
                className={`nav-item-dropdown ${dropdownOpen ? "is-open" : ""}`}
                ref={dropdownRef}
              >
                <button
                  type="button"
                  className="hit"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  aria-expanded={dropdownOpen}
                >
                  <span className="nav-link dropdown-toggle">
                    Services <span className="dropdown-arrow">▼</span>
                  </span>
                </button>

                <div className={`dropdown-menu ${dropdownOpen ? "show" : ""}`}>
                  <Link
                    to="/trainers"
                    className="dropdown-item"
                    onClick={handleNavigation}
                  >
                    Trainers
                  </Link>

                  <Link
                    to="/ClassroomPage"
                    className="dropdown-item"
                    onClick={handleNavigation}
                  >
                    Classes
                  </Link>

                  <Link
                    to="/schedules"
                    className="dropdown-item"
                    onClick={handleNavigation}
                  >
                    Schedules
                  </Link>

                  <Link
                    to="/GalleryPage"
                    className="dropdown-item"
                    onClick={handleNavigation}
                  >
                    Gallery
                  </Link>

                  <Link
                    to="/faqpage"
                    className="dropdown-item"
                    onClick={handleNavigation}
                  >
                    FAQs
                  </Link>
                </div>
              </div>

              <Link to="/dashboard" className="hit" onClick={handleNavigation}>
                <span className="nav-link dashboard-link">Dashboard</span>
              </Link>

              <Link to="/plans" className="hit" onClick={handleNavigation}>
                <span className="nav-link">Membership</span>
              </Link>

              <Link to="/contact" className="hit" onClick={handleNavigation}>
                <span className="nav-link">Contact</span>
              </Link>

              <div className="mobile-auth">
                <Link to="/login" onClick={handleNavigation}>
                  Login
                </Link>
                <Link to="/signup" onClick={handleNavigation}>
                  Register ↗
                </Link>
              </div>
            </nav>

            <div className="navbar-right">
              <button
                type="button"
                className="hit"
                onClick={openCustomizer}
                aria-label="Open theme customizer"
                title="Customize appearance"
              >
                <span className="theme-toggle-btn">
                  {theme === "light" ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="5" />
                      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  )}
                </span>
              </button>

              <Link to="/login" className="hit hit-auth" onClick={handleNavigation}>
                <span className="login-nav-button">Login</span>
              </Link>

              <Link to="/signup" className="hit hit-auth" onClick={handleNavigation}>
                <span className="register-button">
                  <span>Register</span>
                  <span className="join-arrow">↗</span>
                </span>
              </Link>

              <button
                type="button"
                className={`menu-toggle ${menuOpen ? "active" : ""}`}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </header>

      {customizerOpen && (
        <div
          className={`theme-modal-overlay ${customizerClosing ? "closing" : ""}`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) cancelCustomizer();
          }}
        >
          <div className="theme-modal" role="dialog" aria-modal="true">
            <div className="theme-modal-header">
              <div>
                <span className="theme-modal-eyebrow">KINETIX APPEARANCE</span>
                <h2>Theme Customizer</h2>
                <p>Personalize your website experience</p>
              </div>

              <button
                type="button"
                className="theme-modal-close"
                onClick={cancelCustomizer}
              >
                ×
              </button>
            </div>

            <div className="theme-modal-body">
              <section className="theme-setting-section">
                <div className="theme-section-heading">
                  <span className="theme-section-number">01</span>
                  <div>
                    <h3>Theme Mode</h3>
                    <p>Choose your preferred appearance</p>
                  </div>
                </div>

                <div className="theme-mode-grid">
                  {[
                    { id: "light", label: "Light", icon: "☀" },
                    { id: "dark", label: "Dark", icon: "☾" },
                    { id: "custom", label: "Custom", icon: "◉" },
                  ].map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      className="hit hit-block"
                      onClick={() => selectDraftTheme(item.id)}
                    >
                      <span
                        className={`theme-mode-card ${
                          draftTheme === item.id ? "selected" : ""
                        }`}
                      >
                        <span className="mode-icon">{item.icon}</span>
                        <strong>{item.label}</strong>
                        <span className="theme-mode-check">✓</span>
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="theme-setting-section">
                <div className="theme-section-heading">
                  <span className="theme-section-number">02</span>
                  <div>
                    <h3>Accent Color</h3>
                    <p>Buttons, links, icons and highlights</p>
                  </div>
                </div>

                <div className="accent-presets">
                  {accentPresets.map((color) => (
                    <button
                      type="button"
                      key={color}
                      className="hit"
                      onClick={() => updateDraftColor("accent", color)}
                      aria-label={`Use accent ${color}`}
                    >
                      <span
                        className={`accent-swatch ${
                          draftColors.accent === color ? "selected" : ""
                        }`}
                        style={{ "--swatch-color": color }}
                      />
                    </button>
                  ))}

                  <label className="accent-custom-swatch">
                    <input
                      type="color"
                      value={draftColors.accent}
                      onChange={(e) => updateDraftColor("accent", e.target.value)}
                    />
                    +
                  </label>
                </div>
              </section>

              {[
                {
                  number: "03",
                  title: "Background Colors",
                  subtitle: "Website and card surfaces",
                  keys: ["bgMain", "bgCard"],
                },
                {
                  number: "04",
                  title: "Text Colors",
                  subtitle: "Customize website typography",
                  keys: ["textMain", "textSecondary", "textMuted"],
                },
              ].map((section) => (
                <section className="theme-setting-section" key={section.number}>
                  <div className="theme-section-heading">
                    <span className="theme-section-number">{section.number}</span>
                    <div>
                      <h3>{section.title}</h3>
                      <p>{section.subtitle}</p>
                    </div>
                  </div>

                  <div className="theme-color-grid">
                    {colorLabels
                      .filter((item) => section.keys.includes(item.key))
                      .map((item) => (
                        <label className="theme-color-control" key={item.key}>
                          <span>{item.label}</span>
                          <div className="theme-color-input-wrap">
                            <input
                              type="color"
                              value={draftColors[item.key]}
                              onChange={(e) =>
                                updateDraftColor(item.key, e.target.value)
                              }
                            />
                            <code>{draftColors[item.key].toUpperCase()}</code>
                          </div>
                        </label>
                      ))}
                  </div>
                </section>
              ))}

              <section className="theme-live-preview">
                <span className="theme-preview-label">COLOR PREVIEW</span>

                <div
                  className="theme-preview-card"
                  style={{
                    background: draftColors.bgMain,
                    borderColor: draftColors.accent,
                  }}
                >
                  <div
                    className="theme-preview-inner"
                    style={{ background: draftColors.bgCard }}
                  >
                    <strong style={{ color: draftColors.textMain }}>
                      KINETIX FITNESS CLUB
                    </strong>
                    <p style={{ color: draftColors.textSecondary }}>
                      Your fitness journey starts here.
                    </p>
                    <small style={{ color: draftColors.textMuted }}>
                      Preview of secondary information
                    </small>
                    <span
                      className="theme-preview-button"
                      style={{
                        background: draftColors.accent,
                        color: "#071007",
                      }}
                    >
                      GET STARTED
                    </span>
                  </div>
                </div>
              </section>
            </div>

            <div className="theme-modal-footer">
              <button type="button" className="hit" onClick={resetDraft}>
                <span className="theme-reset-btn">↺ Reset</span>
              </button>

              <div className="theme-footer-actions">
                <button type="button" className="hit" onClick={cancelCustomizer}>
                  <span className="theme-cancel-btn">Cancel</span>
                </button>

                <button type="button" className="hit" onClick={applyThemeChanges}>
                  <span className="theme-apply-btn">Apply Changes →</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
