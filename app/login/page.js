"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = () => {
    if (!form.email || !form.password) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      setTimeout(() => router.push("/"), 1500);
    }, 1200);
  };

  return (
    <main style={{
      minHeight: "100vh", backgroundColor: "var(--bg)", color: "var(--text)",
      display: "flex", flexDirection: "column",
    }}>

      {/* Navbar */}
      <nav style={{
        borderBottom: "1px solid var(--border)", padding: "0 2rem", height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <a href="/" style={{ textDecoration: "none", color: "var(--text)" }}>
          <span style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.03em" }}>
            GL<span style={{ color: "var(--accent)" }}>X</span>
          </span>
        </a>
      </nav>

      {/* Auth Card */}
      <div style={{
        flex: 1, display: "flex", alignItems: "center",
        justifyContent: "center", padding: "2rem",
      }}>
        <div style={{
          width: "100%", maxWidth: "420px",
          background: "var(--card)", border: "1px solid var(--border)",
          borderRadius: "20px", padding: "2.5rem",
        }}>

          {done ? (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎮</div>
              <h2 style={{ fontWeight: 800, marginBottom: "0.5rem" }}>
                {isSignup ? "Welcome to GLX!" : "Welcome back!"}
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>Redirecting you now...</p>
            </div>
          ) : (
            <>
              {/* Logo */}
              <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                <div style={{ fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.5rem" }}>
                  GL<span style={{ color: "var(--accent)" }}>X</span>
                </div>
                <h1 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.3rem" }}>
                  {isSignup ? "Create your account" : "Welcome back"}
                </h1>
                <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
                  {isSignup ? "Join the gaming marketplace" : "Sign in to your GLX account"}
                </p>
              </div>

              {/* Toggle */}
              <div style={{
                display: "flex", background: "var(--bg)",
                borderRadius: "10px", padding: "0.3rem",
                marginBottom: "1.5rem", border: "1px solid var(--border)",
              }}>
                {["Login", "Sign Up"].map((tab, i) => (
                  <button key={tab} onClick={() => setIsSignup(i === 1)} style={{
                    flex: 1, padding: "0.5rem",
                    borderRadius: "8px", border: "none",
                    background: isSignup === (i === 1) ? "var(--card)" : "transparent",
                    color: isSignup === (i === 1) ? "var(--text)" : "var(--muted)",
                    fontWeight: isSignup === (i === 1) ? 700 : 400,
                    cursor: "pointer", fontSize: "0.9rem",
                    fontFamily: "var(--font-syne)",
                    boxShadow: isSignup === (i === 1) ? "0 1px 4px rgba(0,0,0,0.3)" : "none",
                    transition: "all 0.2s",
                  }}>{tab}</button>
                ))}
              </div>

              {/* Fields */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.5rem" }}>
                {isSignup && (
                  <div>
                    <label style={{ fontSize: "0.82rem", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>Username</label>
                    <input
                      placeholder="e.g. xkratos99"
                      value={form.username}
                      onChange={e => update("username", e.target.value)}
                      style={{
                        width: "100%", padding: "0.8rem 1rem", borderRadius: "10px",
                        border: "1px solid var(--border)", background: "var(--bg)",
                        color: "var(--text)", fontSize: "0.9rem",
                        fontFamily: "var(--font-dm)", outline: "none",
                      }}
                    />
                  </div>
                )}
                <div>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>Email</label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={e => update("email", e.target.value)}
                    style={{
                      width: "100%", padding: "0.8rem 1rem", borderRadius: "10px",
                      border: "1px solid var(--border)", background: "var(--bg)",
                      color: "var(--text)", fontSize: "0.9rem",
                      fontFamily: "var(--font-dm)", outline: "none",
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => update("password", e.target.value)}
                    style={{
                      width: "100%", padding: "0.8rem 1rem", borderRadius: "10px",
                      border: "1px solid var(--border)", background: "var(--bg)",
                      color: "var(--text)", fontSize: "0.9rem",
                      fontFamily: "var(--font-dm)", outline: "none",
                    }}
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={loading || !form.email || !form.password}
                style={{
                  width: "100%", padding: "0.9rem",
                  borderRadius: "10px", border: "none",
                  background: (!form.email || !form.password) ? "var(--border)" : "var(--accent)",
                  color: (!form.email || !form.password) ? "var(--muted)" : "#0d0d0d",
                  fontWeight: 700, fontSize: "0.95rem",
                  cursor: (!form.email || !form.password) ? "not-allowed" : "pointer",
                  fontFamily: "var(--font-syne)",
                  transition: "background 0.2s",
                }}
              >
                {loading ? "Please wait..." : isSignup ? "Create Account" : "Login"}
              </button>

              <p style={{ textAlign: "center", fontSize: "0.82rem", color: "var(--muted)", marginTop: "1.2rem" }}>
                {isSignup ? "Already have an account? " : "Don't have an account? "}
                <span
                  onClick={() => setIsSignup(!isSignup)}
                  style={{ color: "var(--accent)", cursor: "pointer", fontWeight: 600 }}
                >
                  {isSignup ? "Login" : "Sign Up"}
                </span>
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}