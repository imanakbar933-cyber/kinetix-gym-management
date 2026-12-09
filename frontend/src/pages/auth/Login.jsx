import LoginForm from "../../components/auth/LoginForm.jsx";
import "./Login.css";

export default function Login() {
  return (
    <main className="kinetix-login">
      {/* Theme-aware background: colour wash + photo + grid + glow */}
      <div className="login-bg" aria-hidden="true">
        <div className="bg-image" />
        <div className="bg-wash" />
        <div className="bg-grid" />
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-watermark">STRONGER</div>
      </div>

      {/* Only visible when the page has no navbar of its own */}
      <div className="login-top-brand">
        <div className="brand-icon" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="brand-words">
          <strong>KINETIX</strong>
          <small>FITNESS CLUB</small>
        </div>
      </div>

      <div className="login-main">
        <section className="login-panel-wrap">
          <div className="neon-frame neon-frame-back" />
          <div className="neon-frame neon-frame-front" />

          <div className="login-panel">
            <div className="panel-heading">
              <h2>
                Welcome <span>Back</span>
              </h2>
              <p>Log in to continue your fitness journey</p>
            </div>

            <LoginForm />
          </div>
        </section>
      </div>

      <ul className="login-benefits">
        <li>
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M5 19v10M11 14v20M16 20h16M32 20h-1v8h1M37 14v20M43 19v10M11 24h26" />
          </svg>
          STRONGER BODY
        </li>
        <li>
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M24 8c-5-5-13 1-12 7-7 2-8 11-2 15-2 7 5 12 11 8l3-4V8ZM24 8c5-5 13 1 12 7 7 2 8 11 2 15 2 7-5 12-11 8l-3-4V8ZM16 18l5 4-5 4M32 18l-5 4 5 4M19 33l5-4 5 4M24 12v24" />
          </svg>
          HEALTHIER MIND
        </li>
        <li>
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="m24 4 6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2 6-13Z" />
            <path d="m18 24 4 4 8-9" />
          </svg>
          BETTER YOU
        </li>
      </ul>
    </main>
  );
}