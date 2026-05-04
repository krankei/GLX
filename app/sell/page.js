"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const tags = ["GPU", "CPU", "RAM", "Monitor", "Controller", "Game", "Other"];
const conditions = ["New", "Like New", "Good", "Used"];

export default function Sell() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: "",
    price: "",
    tag: "",
    condition: "",
    location: "",
    desc: "",
  });

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = () => {
    if (!form.title || !form.price || !form.tag || !form.condition || !form.location) return;
    setSubmitted(true);
  };

  if (submitted) return (
    <main style={{ minHeight: "100vh", backgroundColor: "var(--bg)", color: "var(--text)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎉</div>
        <h2 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.75rem" }}>Listing Posted!</h2>
        <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>Your item is now live on GLX.</p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <button onClick={() => router.push("/listings")} style={{
            padding: "0.75rem 1.5rem", borderRadius: "10px", border: "none",
            background: "var(--accent)", color: "#0d0d0d", fontWeight: 700,
            cursor: "pointer", fontFamily: "var(--font-syne)",
          }}>Browse Listings</button>
          <button onClick={() => { setSubmitted(false); setForm({ title: "", price: "", tag: "", condition: "", location: "", desc: "" }); }} style={{
            padding: "0.75rem 1.5rem", borderRadius: "10px",
            border: "1px solid var(--border)", background: "transparent",
            color: "var(--text)", cursor: "pointer", fontFamily: "var(--font-syne)",
          }}>Post Another</button>
        </div>
      </div>
    </main>
  );

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "var(--bg)", color: "var(--text)" }}>

      {/* Navbar */}
      <nav style={{
        borderBottom: "1px solid var(--border)", padding: "0 2rem", height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, backgroundColor: "var(--bg)", zIndex: 100,
      }}>
        <a href="/" style={{ textDecoration: "none", color: "var(--text)" }}>
          <span style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.03em" }}>
            GL<span style={{ color: "var(--accent)" }}>X</span>
          </span>
        </a>
        <div style={{ display: "flex", gap: "2rem", fontSize: "0.9rem", color: "var(--muted)" }}>
          <a href="/listings" style={{ color: "inherit", textDecoration: "none" }}>Browse</a>
          <a href="/sell" style={{ color: "var(--accent)", textDecoration: "none" }}>Sell</a>
          <a href="/squad" style={{ color: "inherit", textDecoration: "none" }}>Find Squad</a>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <button style={{
            padding: "0.5rem 1.2rem", borderRadius: "8px", border: "1px solid var(--border)",
            background: "transparent", color: "var(--text)", cursor: "pointer",
            fontFamily: "var(--font-syne)", fontSize: "0.85rem",
          }}>Login</button>
          <button style={{
            padding: "0.5rem 1.2rem", borderRadius: "8px", border: "none",
            background: "var(--accent)", color: "#0d0d0d", cursor: "pointer",
            fontWeight: 700, fontFamily: "var(--font-syne)", fontSize: "0.85rem",
          }}>Sign Up</button>
        </div>
      </nav>

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "3rem 2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.5rem" }}>
          Post a Listing
        </h1>
        <p style={{ color: "var(--muted)", marginBottom: "2.5rem" }}>
          Fill in the details below to list your item on GLX.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

          {/* Title */}
          <div>
            <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.5rem" }}>
              Item Title *
            </label>
            <input
              placeholder="e.g. RTX 4070 Super, FIFA 25 PC Key..."
              value={form.title}
              onChange={e => update("title", e.target.value)}
              style={{
                width: "100%", padding: "0.85rem 1rem", borderRadius: "10px",
                border: "1px solid var(--border)", background: "var(--card)",
                color: "var(--text)", fontSize: "0.95rem",
                fontFamily: "var(--font-dm)", outline: "none",
              }}
            />
          </div>

          {/* Price */}
          <div>
            <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.5rem" }}>
              Price (₹) *
            </label>
            <input
              type="number"
              placeholder="e.g. 15000"
              value={form.price}
              onChange={e => update("price", e.target.value)}
              style={{
                width: "100%", padding: "0.85rem 1rem", borderRadius: "10px",
                border: "1px solid var(--border)", background: "var(--card)",
                color: "var(--text)", fontSize: "0.95rem",
                fontFamily: "var(--font-dm)", outline: "none",
              }}
            />
          </div>

          {/* Category */}
          <div>
            <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.5rem" }}>
              Category *
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
              {tags.map(tag => (
                <button key={tag} onClick={() => update("tag", tag)} style={{
                  padding: "0.5rem 1rem", borderRadius: "8px",
                  border: "1px solid",
                  borderColor: form.tag === tag ? "var(--accent)" : "var(--border)",
                  background: form.tag === tag ? "rgba(185,255,102,0.1)" : "var(--card)",
                  color: form.tag === tag ? "var(--accent)" : "var(--muted)",
                  cursor: "pointer", fontSize: "0.85rem",
                  fontFamily: "var(--font-dm)",
                }}>{tag}</button>
              ))}
            </div>
          </div>

          {/* Condition */}
          <div>
            <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.5rem" }}>
              Condition *
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
              {conditions.map(c => (
                <button key={c} onClick={() => update("condition", c)} style={{
                  padding: "0.5rem 1rem", borderRadius: "8px",
                  border: "1px solid",
                  borderColor: form.condition === c ? "var(--accent)" : "var(--border)",
                  background: form.condition === c ? "rgba(185,255,102,0.1)" : "var(--card)",
                  color: form.condition === c ? "var(--accent)" : "var(--muted)",
                  cursor: "pointer", fontSize: "0.85rem",
                  fontFamily: "var(--font-dm)",
                }}>{c}</button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.5rem" }}>
              Location *
            </label>
            <input
              placeholder="e.g. Delhi, Mumbai, Online..."
              value={form.location}
              onChange={e => update("location", e.target.value)}
              style={{
                width: "100%", padding: "0.85rem 1rem", borderRadius: "10px",
                border: "1px solid var(--border)", background: "var(--card)",
                color: "var(--text)", fontSize: "0.95rem",
                fontFamily: "var(--font-dm)", outline: "none",
              }}
            />
          </div>

          {/* Description */}
          <div>
            <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.5rem" }}>
              Description
            </label>
            <textarea
              placeholder="Describe your item — condition details, what's included, reason for selling..."
              value={form.desc}
              onChange={e => update("desc", e.target.value)}
              rows={4}
              style={{
                width: "100%", padding: "0.85rem 1rem", borderRadius: "10px",
                border: "1px solid var(--border)", background: "var(--card)",
                color: "var(--text)", fontSize: "0.95rem",
                fontFamily: "var(--font-dm)", outline: "none",
                resize: "vertical",
              }}
            />
          </div>

          {/* Image Upload placeholder */}
          <div>
            <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.5rem" }}>
              Photos
            </label>
            <div style={{
              border: "2px dashed var(--border)", borderRadius: "12px",
              padding: "2.5rem", textAlign: "center", cursor: "pointer",
              color: "var(--muted)", fontSize: "0.9rem",
            }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📷</div>
              <div>Click to upload photos</div>
              <div style={{ fontSize: "0.8rem", marginTop: "0.3rem" }}>Coming soon — photo upload will be enabled with auth</div>
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!form.title || !form.price || !form.tag || !form.condition || !form.location}
            style={{
              width: "100%", padding: "1rem",
              borderRadius: "12px", border: "none",
              background: (!form.title || !form.price || !form.tag || !form.condition || !form.location)
                ? "var(--border)" : "var(--accent)",
              color: (!form.title || !form.price || !form.tag || !form.condition || !form.location)
                ? "var(--muted)" : "#0d0d0d",
              fontWeight: 700, fontSize: "1rem",
              cursor: (!form.title || !form.price || !form.tag || !form.condition || !form.location)
                ? "not-allowed" : "pointer",
              fontFamily: "var(--font-syne)",
              transition: "background 0.2s",
            }}
          >
            Post Listing
          </button>
        </div>
      </div>
    </main>
  );
}