"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function Login() {
  const router = useRouter();
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [confirmEmail, setConfirmEmail] = useState(false);

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    setError("");
    if (!form.email || !form.password) return;
    if (isSignup && !form.username) { setError("Username is required."); return; }
    setLoading(true);

    if (isSignup) {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: { data: { username: form.username } }
      });
      if (signUpError) { setError(signUpError.message); setLoading(false); return; }
      if (data.user) {
        await supabase.from("profiles").insert({ id: data.user.id, username: form.username });
        setConfirmEmail(true);
      }
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      });
      if (signInError) { setError(signInError.message); setLoading(false); return; }
      setDone(true);
      setTimeout(() => router.push("/"), 1500);
    }
    setLoading(false);
  };

  const inputStyle = {
    width: "100%", padding: "0.85rem 1rem", borderRadius: "8px",
    border: "1px solid #1a1a1a", background: "#0a0a0a",
    color: "#eeeee4", fontSize: "0.9rem",
    fontFamily: "DM Sans, sans-serif", outline: "none",
  };

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#050505", color: "#eeeee4", display: "flex", flexDirection: "column", position: "relative" }}>

      {/* Background */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-60%)", width: "600px", height: "400px", background: "radial-gradient(ellipse, rgba(185,255,102,0.08) 0%, transparent 70%)", filter: "blur(30px)" }} />
      </div>

      {/* Navbar */}
      <nav style={{ borderBottom: "1px solid #1a1a1a", padding: "0 2.5rem", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "rgba(5,5,5,0.85)", backdropFilter: "blur(20px)", position: "relative", zIndex: 10 }}>
        <a href="/" style={{ textDecoration: "none", fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.03em", fontFamily: "Syne, sans-serif", color: "#eeeee4" }}>
          GL<span style={{ color: "#b9ff66", textShadow: "0 0 20px rgba(185,255,102,0.6)" }}>X</span>
        </a>
      </nav>

      {/* Card */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", position: "relative", zIndex: 1 }}>
        <div style={{ width: "100%", maxWidth: "420px", border: "1px solid #1a1a1a", borderRadius: "16px", padding: "2.5rem", background: "#0a0a0a" }}>

          {/* Confirm email state */}
          {confirmEmail ? (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📧</div>
              <h2 style={{ fontWeight: 800, marginBottom: "0.5rem", fontFamily: "Syne, sans-serif", color: "#b9ff66" }}>CHECK YOUR EMAIL</h2>
              <p style={{ color: "#555", fontSize: "0.88rem", lineHeight: 1.6 }}>
                We sent a confirmation link to <span style={{ color: "#888" }}>{form.email}</span>. Click it to activate your account.
              </p>
            </div>

          ) : done ? (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎮</div>
              <h2 style={{ fontWeight: 800, marginBottom: "0.5rem", fontFamily: "Syne, sans-serif", color: "#b9ff66" }}>WELCOME BACK!</h2>
              <p style={{ color: "#555", fontSize: "0.88rem" }}>Redirecting you now...</p>
            </div>

          ) : (
            <>
              {/* Header */}
              <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                <div style={{ fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.5rem", fontFamily: "Syne, sans-serif" }}>
                  GL<span style={{ color: "#b9ff66", textShadow: "0 0 20px rgba(185,255,102,0.5)" }}>X</span>
                </div>
                <h1 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.3rem", fontFamily: "Syne, sans-serif" }}>
                  {isSignup ? "Create Account" : "Welcome Back"}
                </h1>
                <p style={{ color: "#444", fontSize: "0.82rem" }}>
                  {isSignup ? "Join the gaming marketplace" : "Sign in to your GLX account"}
                </p>
              </div>

              {/* Toggle */}
              <div style={{ display: "flex", background: "#050505", borderRadius: "8px", padding: "0.25rem", marginBottom: "1.5rem", border: "1px solid #1a1a1a" }}>
                {["Login", "Sign Up"].map((tab, i) => (
                  <button key={tab} onClick={() => { setIsSignup(i === 1); setError(""); }} style={{
                    flex: 1, padding: "0.5rem", borderRadius: "6px", border: "none",
                    background: isSignup === (i === 1) ? "#111" : "transparent",
                    color: isSignup === (i === 1) ? "#b9ff66" : "#444",
                    fontWeight: isSignup === (i === 1) ? 700 : 400,
                    cursor: "pointer", fontSize: "0.85rem", fontFamily: "Syne, sans-serif",
                    transition: "all 0.2s",
                  }}>{tab}</button>
                ))}
              </div>

              {/* Fields */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.5rem" }}>
                {isSignup && (
                  <div>
                    <label style={{ fontSize: "0.68rem", fontWeight: 700, display: "block", marginBottom: "0.5rem", color: "#444", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>USERNAME</label>
                    <input placeholder="e.g. xkratos99" value={form.username} onChange={e => update("username", e.target.value)} style={inputStyle} />
                  </div>
                )}
                <div>
                  <label style={{ fontSize: "0.68rem", fontWeight: 700, display: "block", marginBottom: "0.5rem", color: "#444", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>EMAIL</label>
                  <input type="email" placeholder="you@email.com" value={form.email} onChange={e => update("email", e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label style={{ fontSize: "0.68rem", fontWeight: 700, display: "block", marginBottom: "0.5rem", color: "#444", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>PASSWORD</label>
                  <input type="password" placeholder="••••••••" value={form.password} onChange={e => update("password", e.target.value)} style={inputStyle} />
                </div>
              </div>

              {/* Error */}
              {error && (
                <div style={{ padding: "0.75rem 1rem", borderRadius: "8px", background: "rgba(255,80,80,0.08)", border: "1px solid rgba(255,80,80,0.2)", color: "#ff5050", fontSize: "0.82rem", marginBottom: "1rem", fontFamily: "Syne, sans-serif" }}>
                  ⚠ {error}
                </div>
              )}

              {/* Submit */}
              <button onClick={handleSubmit} disabled={loading || !form.email || !form.password} style={{
                width: "100%", padding: "0.9rem", borderRadius: "8px", border: "none",
                background: (!form.email || !form.password) ? "#111" : "#b9ff66",
                color: (!form.email || !form.password) ? "#333" : "#050505",
                fontWeight: 800, fontSize: "0.85rem", letterSpacing: "0.08em",
                cursor: (!form.email || !form.password) ? "not-allowed" : "pointer",
                fontFamily: "Syne, sans-serif", transition: "all 0.2s",
                boxShadow: (!form.email || !form.password) ? "none" : "0 0 24px rgba(185,255,102,0.2)",
              }}>
                {loading ? "PLEASE WAIT..." : isSignup ? "CREATE ACCOUNT →" : "LOGIN →"}
              </button>

              <p style={{ textAlign: "center", fontSize: "0.78rem", color: "#444", marginTop: "1.2rem", fontFamily: "Syne, sans-serif" }}>
                {isSignup ? "Already have an account? " : "Don't have an account? "}
                <span onClick={() => { setIsSignup(!isSignup); setError(""); }} style={{ color: "#b9ff66", cursor: "pointer", fontWeight: 700 }}>
                  {isSignup ? "LOGIN" : "SIGN UP"}
                </span>
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}