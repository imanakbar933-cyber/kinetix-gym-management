import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./SignUp.css";

const fieldIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

function EyeIcon({ open }) {
  return open ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.5 0 9 7 9 7s-1.2 2.4-3.5 4.2M6.2 6.2C4.1 7.7 3 12 3 12s3.5 7 9 7a10 10 0 0 0 3-.5" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

const SignUp = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Hide the navbar and footer while this page is open.
  // (They stay mounted, so the saved theme colours are still applied.)
  useEffect(() => {
    document.body.classList.add("signup-active");
    return () => document.body.classList.remove("signup-active");
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match. Please check and try again.");
      return;
    }

    setMessage(
      "Sign up service is not connected yet. Please connect the KINETIX registration API."
    );
  };

  const handleGoogleSignIn = () => {
    setIsGoogleLoading(true);
    setMessage("");
    setTimeout(() => {
      setIsGoogleLoading(false);
      setMessage("Google sign-up simulated successfully!");
    }, 2000);
  };

  return (
    <div className="su-page">
      {/* Theme-aware background (same as the login page) */}
      <div className="su-bg" aria-hidden="true">
        <div className="su-bg-image" />
        <div className="su-bg-wash" />
        <div className="su-bg-grid" />
        <div className="su-bg-orb su-bg-orb-1" />
        <div className="su-bg-orb su-bg-orb-2" />
        <div className="su-bg-watermark">JOURNEY</div>
      </div>

      {/* Brand (the navbar is hidden on this page) */}
      <Link to="/" className="su-brand" aria-label="KINETIX Fitness Club Home">
        <div className="su-brand-icon" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="su-brand-words">
          <strong>KINETIX</strong>
          <small>FITNESS CLUB</small>
        </div>
      </Link>

      <div className="su-main">
        <motion.section
          className="su-panel-wrap"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="su-neon su-neon-back" />
          <div className="su-neon su-neon-front" />

          <div className="su-panel">
            <div className="su-heading">
              <svg viewBox="0 0 24 24" className="su-bolt" aria-hidden="true">
                <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
              </svg>
              <h2>
                CREATE <span>YOUR ACCOUNT</span>
              </h2>
            </div>
            <p className="su-subtitle">
              Join KINETIX and take the first step towards a healthier and
              stronger you.
            </p>

            <motion.form
              className="su-form"
              onSubmit={handleSubmit}
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
              }}
            >
              <motion.div className="su-row" variants={fieldIn}>
                <label className="su-field">
                  <span className="su-hidden">Full name</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Full Name"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </label>

                <label className="su-field">
                  <span className="su-hidden">Phone number</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </label>
              </motion.div>

              <motion.div className="su-row su-row-single" variants={fieldIn}>
                <label className="su-field">
                  <span className="su-hidden">Email address</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                  <input
                    type="email"
                    placeholder="Email Address"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </label>
              </motion.div>

              <motion.div className="su-row" variants={fieldIn}>
                <label className="su-field">
                  <span className="su-hidden">Password</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="su-eye"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </label>

                <label className="su-field">
                  <span className="su-hidden">Confirm password</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm Password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="su-eye"
                    onClick={() => setShowConfirmPassword((p) => !p)}
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    <EyeIcon open={showConfirmPassword} />
                  </button>
                </label>
              </motion.div>

              {message && (
                <p className="su-message" role="status">
                  {message}
                </p>
              )}

              <motion.button type="submit" className="su-submit" variants={fieldIn}>
                <span>SIGN UP</span>
                <span className="su-arrow">→</span>
              </motion.button>
            </motion.form>

            <div className="su-divider">
              <span>OR</span>
            </div>

            <button
              type="button"
              className="su-google"
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading}
            >
              {isGoogleLoading ? (
                <>
                  <span className="su-spinner" /> Connecting...
                </>
              ) : (
                <>
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt=""
                    width="20"
                    height="20"
                  />
                  Continue with Google
                </>
              )}
            </button>

            <p className="su-login-link">
              Already have an account? <Link to="/login">Log In</Link>
            </p>
          </div>
        </motion.section>
      </div>

      <p className="su-tagline">TRAIN &nbsp;/&nbsp; IMPROVE &nbsp;/&nbsp; ACHIEVE</p>
    </div>
  );
};

export default SignUp;