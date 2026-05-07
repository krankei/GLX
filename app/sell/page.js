"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const tags = ["GPU", "CPU", "RAM", "Monitor", "Controller", "Game", "Other"];
const conditions = ["New", "Like New", "Good", "Used"];

export default function Sell() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ title: "", price: "", tag: "", condition: "", location: "", desc: "" });
  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));
  const handleSubmit = () => { if (!form.title || !form.price || !form.tag || !form.condition || !form.location) return; setSubmitted(true); };

  const inputStyle = {
    width: "100%", padding: "0.85rem 1rem", borderRadius: "8px",
    border: "1px solid #1a1a1a", background: "#0a0a0a",
    color: "#eeeee4", fontSize: "0.9rem", fontFamily: "DM Sans, sans-serif", outline: "none",
  };

  if (submitted) return (
    <main style={{ minHeight: "100vh", backgroundColor: "#050505", color: "#eeeee4", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "600px", height: "400px", background: "radial-gradient(ellipse, rgba(185,255,102,0.1) 0%, transparent 70%)", filter: "blur(30px)" }} />
      </div>
      <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎉</div>
        <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.75rem", fontFamily: "Syne, sans-serif", color: "#b9ff66", textShadow: "0 0 30px rgba(185,255,102,0.4)" }}>LISTING POSTED!</h2>
        <p style={{ color: "#555", marginBottom: "2rem" }}>Your item is now live on GLX.</p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <button onClick={() => router.push("/listings")} style={{ padding: "0.75rem 1.5rem", borderRadius: "8px", border: "none", background: "#b9ff66", color: "#050505", fontWeight: 800, cursor: "pointer", fontFamily: "Syne, sans-serif", fontSize: "0.85rem", letterSpacing: "0.05em" }}>BROWSE LISTINGS</button>
          <button onClick={() => { setSubmitted(false); setForm({ title: "", price: "", tag: "", condition: "", location: "", desc: "" }); }} style={{ padding: "0.75rem 1.5rem", borderRadius: "8px", border: "1px solid #2a2a2a", background: "transparent", color: "#888", cursor: "pointer", fontFamily: "Syne, sans-serif", fontSize: "0.85rem" }}>POST ANOTHER</button>
        </div>
      </div>
    </main>
  );

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#050505", color: "#eeeee4", position: "relative" }}>

      {/* Background */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-50px", left: "50%", transform: "translateX(-50%)", width: "600px", height: "300px", background: "radial-gradient(ellipse at 50% 0%, rgba(185,255,102,0.1) 0%, transparent 65%)", filter: "blur(20px)" }} />
        <div style={{ position: "absolute", bottom: 0, right: 0, width: "300px", height: "300px", background: "radial-gradient(ellipse, rgba(102,255,238,0.07) 0%, transparent 70%)", filter: "blur(30px)" }} />
      </div>

      {/* Navbar */}
      <nav style={{ borderBottom: "1px solid #1a1a1a", padding: "0 2.5rem", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, backgroundColor: "rgba(5,5,5,0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}>
        <a href="/" style={{ textDecoration: "none", fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.03em", fontFamily: "Syne, sans-serif", color: "#eeeee4" }}>
          GL<span style={{ color: "#b9ff66", textShadow: "0 0 20px rgba(185,255,102,0.6)" }}>X</span>
        </a>
        <div style={{ display: "flex", gap: "0.25rem" }}>
          {[["Browse", "/listings", false], ["Sell", "/sell", true], ["Find Squad", "/squad", false]].map(([label, href, active]) => (
            <a key={href} href={href} style={{ padding: "0.45rem 1rem", borderRadius: "6px", fontSize: "0.85rem", color: active ? "#b9ff66" : "#888", textDecoration: "none", fontFamily: "Syne, sans-serif", border: active ? "1px solid rgba(185,255,102,0.2)" : "1px solid transparent", background: active ? "rgba(185,255,102,0.05)" : "transparent" }}>{label}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: "0.6rem" }}>
          <button onClick={() => router.push("/login")} style={{ padding: "0.5rem 1.1rem", borderRadius: "6px", border: "1px solid #2a2a2a", background: "transparent", color: "#888", cursor: "pointer", fontFamily: "Syne, sans-serif", fontSize: "0.82rem", fontWeight: 600 }}>Login</button>
          <button onClick={() => router.push("/login")} style={{ padding: "0.5rem 1.1rem", borderRadius: "6px", border: "1px solid rgba(185,255,102,0.4)", background: "rgba(185,255,102,0.08)", color: "#b9ff66", cursor: "pointer", fontWeight: 700, fontFamily: "Syne, sans-serif", fontSize: "0.82rem" }}>Sign Up</button>
        </div>
      </nav>

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "3.5rem 2rem", position: "relative", zIndex: 1 }}>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
          <div style={{ width: "3px", height: "1.4rem", background: "#b9ff66", borderRadius: "2px", boxShadow: "0 0 8px rgba(185,255,102,0.6)" }} />
          <span style={{ fontSize: "0.68rem", color: "#444", letterSpacing: "0.15em", fontFamily: "Syne, sans-serif", fontWeight: 700 }}>NEW LISTING</span>
        </div>
        <h1 style={{ fontSize: "2.2rem", fontWeight: 800, letterSpacing: "-0.04em", marginBottom: "0.5rem", fontFamily: "Syne, sans-serif" }}>
          Post a <span style={{ color: "#b9ff66", textShadow: "0 0 30px rgba(185,255,102,0.3)" }}>Listing</span>
        </h1>
        <p style={{ color: "#444", marginBottom: "2.5rem", fontSize: "0.9rem" }}>Fill in the details to list your item on GLX.</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

          {/* Title */}
          <div>
            <label style={{ fontSize: "0.7rem", fontWeight: 700, display: "block", marginBottom: "0.6rem", color: "#555", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>ITEM TITLE *</label>
            <input placeholder="e.g. RTX 4070 Super, FIFA 25 PC Key..." value={form.title} onChange={e => update("title", e.target.value)} style={inputStyle} />
          </div>

          {/* Price */}
          <div>
            <label style={{ fontSize: "0.7rem", fontWeight: 700, display: "block", marginBottom: "0.6rem", color: "#555", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>PRICE (₹) *</label>
            <input type="number" placeholder="e.g. 15000" value={form.price} onChange={e => update("price", e.target.value)} style={inputStyle} />
          </div>

          {/* Category */}
          <div>
            <label style={{ fontSize: "0.7rem", fontWeight: 700, display: "block", marginBottom: "0.6rem", color: "#555", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>CATEGORY *</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {tags.map(tag => (
                <button key={tag} onClick={() => update("tag", tag)} style={{
                  padding: "0.45rem 1rem", borderRadius: "6px", cursor: "pointer",
                  fontSize: "0.82rem", fontFamily: "Syne, sans-serif", fontWeight: 600,
                  border: form.tag === tag ? "1px solid rgba(185,255,102,0.4)" : "1px solid #1a1a1a",
                  background: form.tag === tag ? "rgba(185,255,102,0.08)" : "#0a0a0a",
                  color: form.tag === tag ? "#b9ff66" : "#555",
                  transition: "all 0.15s",
                }}>{tag}</button>
              ))}
            </div>
          </div>

          {/* Condition */}
          <div>
            <label style={{ fontSize: "0.7rem", fontWeight: 700, display: "block", marginBottom: "0.6rem", color: "#555", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>CONDITION *</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {conditions.map(c => (
                <button key={c} onClick={() => update("condition", c)} style={{
                  padding: "0.45rem 1rem", borderRadius: "6px", cursor: "pointer",
                  fontSize: "0.82rem", fontFamily: "Syne, sans-serif", fontWeight: 600,
                  border: form.condition === c ? "1px solid rgba(102,255,238,0.4)" : "1px solid #1a1a1a",
                  background: form.condition === c ? "rgba(102,255,238,0.08)" : "#0a0a0a",
                  color: form.condition === c ? "#66ffee" : "#555",
                  transition: "all 0.15s",
                }}>{c}</button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <label style={{ fontSize: "0.7rem", fontWeight: 700, display: "block", marginBottom: "0.6rem", color: "#555", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>LOCATION *</label>
            <input placeholder="e.g. Delhi, Mumbai, Online..." value={form.location} onChange={e => update("location", e.target.value)} style={inputStyle} />
          </div>

          {/* Description */}
          <div>
            <label style={{ fontSize: "0.7rem", fontWeight: 700, display: "block", marginBottom: "0.6rem", color: "#555", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>DESCRIPTION</label>
            <textarea placeholder="Describe your item — condition details, what's included, reason for selling..." value={form.desc} onChange={e => update("desc", e.target.value)} rows={4} style={{ ...inputStyle, resize: "vertical" }} />
          </div>

          {/* Photo upload */}
          <div>
            <label style={{ fontSize: "0.7rem", fontWeight: 700, display: "block", marginBottom: "0.6rem", color: "#555", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>PHOTOS</label>
            <div style={{ border: "1px dashed #2a2a2a", borderRadius: "10px", padding: "2.5rem", textAlign: "center", cursor: "pointer", color: "#333", background: "#0a0a0a" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(185,255,102,0.3)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "#2a2a2a"}
            >
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📷</div>
              <div style={{ fontSize: "0.82rem", color: "#444", fontFamily: "Syne, sans-serif", letterSpacing: "0.05em" }}>CLICK TO UPLOAD PHOTOS</div>
              <div style={{ fontSize: "0.75rem", color: "#333", marginTop: "0.3rem" }}>Coming soon — enabled after auth</div>
            </div>
          </div>

          {/* Submit */}
          <button onClick={handleSubmit} disabled={!form.title || !form.price || !form.tag || !form.condition || !form.location} style={{
            width: "100%", padding: "1rem", borderRadius: "8px", border: "none",
            background: (!form.title || !form.price || !form.tag || !form.condition || !form.location) ? "#111" : "#b9ff66",
            color: (!form.title || !form.price || !form.tag || !form.condition || !form.location) ? "#333" : "#050505",
            fontWeight: 800, fontSize: "0.88rem", letterSpacing: "0.08em",
            cursor: (!form.title || !form.price || !form.tag || !form.condition || !form.location) ? "not-allowed" : "pointer",
            fontFamily: "Syne, sans-serif", transition: "all 0.2s",
            boxShadow: (!form.title || !form.price || !form.tag || !form.condition || !form.location) ? "none" : "0 0 30px rgba(185,255,102,0.25)",
          }}>POST LISTING →</button>

        </div>
      </div>
    </main>
  );
}