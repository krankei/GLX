"use client";
import { useState, use } from "react";

const allListings = [
  { id: 1, title: "RTX 4070 Super", price: 45000, condition: "Like New", location: "Delhi", tag: "GPU", desc: "Barely used, comes with original box. Purchased 3 months ago from Nehru Place. No issues whatsoever, upgrading to 4090.", seller: "rahul_gamer", sellerRating: 4.8, sellerSince: "2023" },
  { id: 2, title: "Ryzen 7 5800X", price: 18500, condition: "Used", location: "Mumbai", tag: "CPU", desc: "Great condition, stock cooler included. Used for gaming and light video editing for 1 year.", seller: "pcmaster99", sellerRating: 4.5, sellerSince: "2022" },
  { id: 3, title: "FIFA 25 PC Key", price: 1200, condition: "New", location: "Online", tag: "Game", desc: "Unused key, instant delivery via email. Bought as extra, don't need it.", seller: "keyseller_in", sellerRating: 4.9, sellerSince: "2021" },
  { id: 4, title: "32GB DDR5 RAM", price: 9800, condition: "Like New", location: "Bangalore", tag: "RAM", desc: "Kingston Fury 6000MHz, used for 2 months. Upgrading to 64GB kit.", seller: "techdeals_blr", sellerRating: 4.7, sellerSince: "2023" },
  { id: 5, title: "PS5 DualSense", price: 5500, condition: "Used", location: "Pune", tag: "Controller", desc: "Minor scratches on back, works perfectly. All buttons responsive.", seller: "console_king", sellerRating: 4.3, sellerSince: "2022" },
  { id: 6, title: "LG 27\" 144Hz", price: 22000, condition: "Good", location: "Hyderabad", tag: "Monitor", desc: "IPS panel, 1ms response time. No dead pixels, stand included.", seller: "monitor_deals", sellerRating: 4.6, sellerSince: "2022" },
  { id: 7, title: "GTX 1080 Ti", price: 18000, condition: "Used", location: "Chennai", tag: "GPU", desc: "Still crushes 1080p games. Cleaned and repasted recently.", seller: "gpustore_chn", sellerRating: 4.4, sellerSince: "2021" },
  { id: 8, title: "Intel i9 12900K", price: 28000, condition: "Like New", location: "Delhi", tag: "CPU", desc: "Unlocked, great for streaming and gaming. Used for 6 months only.", seller: "rahul_gamer", sellerRating: 4.8, sellerSince: "2023" },
  { id: 9, title: "GTA VI PC Key", price: 4500, condition: "New", location: "Online", tag: "Game", desc: "Pre-order key, sealed. Will be delivered on launch day.", seller: "keyseller_in", sellerRating: 4.9, sellerSince: "2021" },
  { id: 10, title: "Corsair 16GB DDR4", price: 4200, condition: "Good", location: "Kolkata", tag: "RAM", desc: "RGB, 3200MHz, working perfectly. Removed from old build.", seller: "pcparts_kol", sellerRating: 4.2, sellerSince: "2022" },
  { id: 11, title: "Xbox Controller", price: 3800, condition: "Like New", location: "Jaipur", tag: "Controller", desc: "Carbon black edition, barely used. Comes with USB-C cable.", seller: "xboxfan_jp", sellerRating: 4.6, sellerSince: "2023" },
  { id: 12, title: "Samsung 32\" 4K", price: 35000, condition: "Good", location: "Ahmedabad", tag: "Monitor", desc: "Stunning display, HDMI 2.1. Perfect for PS5 and PC gaming.", seller: "techdeals_ahm", sellerRating: 4.5, sellerSince: "2022" },
];

export default function ListingDetail({ params }) {
  const { id } = use(params);
  const [messageSent, setMessageSent] = useState(false);
  const item = allListings.find(l => l.id === Number(id));

  if (!item) return (
    <main style={{ minHeight: "100vh", backgroundColor: "var(--bg)", color: "var(--text)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>😕</div>
        <h2>Listing not found</h2>
        <a href="/listings" style={{ color: "var(--accent)" }}>Back to listings</a>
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
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Sell</a>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Find Squad</a>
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

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2.5rem 2rem" }}>

        {/* Back link */}
        <a href="/listings" style={{ color: "var(--muted)", textDecoration: "none", fontSize: "0.9rem", display: "inline-flex", alignItems: "center", gap: "0.4rem", marginBottom: "2rem" }}>
          ← Back to listings
        </a>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "2rem" }}>

          {/* Left — Image + Details */}
          <div>
            {/* Image */}
            <div style={{
              height: "360px", background: "var(--card)", borderRadius: "16px",
              border: "1px solid var(--border)", display: "flex",
              alignItems: "center", justifyContent: "center",
              fontSize: "5rem", marginBottom: "1.5rem",
            }}>🖼️</div>

            {/* Title + Tag */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.75rem" }}>
              <h1 style={{ fontSize: "1.8rem", fontWeight: 800, letterSpacing: "-0.03em" }}>{item.title}</h1>
              <span style={{
                fontSize: "0.75rem", padding: "0.3rem 0.8rem", borderRadius: "999px",
                background: "rgba(185,255,102,0.1)", color: "var(--accent)",
                border: "1px solid rgba(185,255,102,0.3)", whiteSpace: "nowrap",
              }}>{item.tag}</span>
            </div>

            {/* Price */}
            <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--accent)", fontFamily: "var(--font-syne)", marginBottom: "1.5rem" }}>
              ₹{item.price.toLocaleString()}
            </div>

            {/* Meta */}
            <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
              {[
                { label: "Condition", value: item.condition },
                { label: "Location", value: item.location },
                { label: "Category", value: item.tag },
              ].map(m => (
                <div key={m.label} style={{
                  background: "var(--card)", border: "1px solid var(--border)",
                  borderRadius: "10px", padding: "0.6rem 1rem",
                }}>
                  <div style={{ fontSize: "0.7rem", color: "var(--muted)", marginBottom: "0.2rem" }}>{m.label}</div>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{m.value}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px", padding: "1.5rem" }}>
              <h3 style={{ fontWeight: 700, marginBottom: "0.75rem", fontSize: "1rem" }}>Description</h3>
              <p style={{ color: "var(--muted)", lineHeight: 1.7, fontSize: "0.95rem" }}>{item.desc}</p>
            </div>
          </div>

          {/* Right — Seller Card */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

            {/* Seller Info */}
            <div style={{
              background: "var(--card)", border: "1px solid var(--border)",
              borderRadius: "14px", padding: "1.5rem",
            }}>
              <h3 style={{ fontWeight: 700, marginBottom: "1.2rem", fontSize: "1rem" }}>Seller</h3>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                <div style={{
                  width: "48px", height: "48px", borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--accent), #66ffcc)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 800, color: "#0d0d0d", fontSize: "1.1rem",
                }}>
                  {item.seller[0].toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>{item.seller}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>Member since {item.sellerSince}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "1.2rem" }}>
                <span style={{ color: "var(--accent)", fontSize: "1rem" }}>★</span>
                <span style={{ fontWeight: 700 }}>{item.sellerRating}</span>
                <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>/ 5.0 rating</span>
              </div>

              {/* Contact Button */}
              {!messageSent ? (
                <button onClick={() => setMessageSent(true)} style={{
                  width: "100%", padding: "0.85rem",
                  borderRadius: "10px", border: "none",
                  background: "var(--accent)", color: "#0d0d0d",
                  fontWeight: 700, fontSize: "0.95rem",
                  cursor: "pointer", fontFamily: "var(--font-syne)",
                }}>
                  Contact Seller
                </button>
              ) : (
                <div style={{
                  width: "100%", padding: "0.85rem", borderRadius: "10px",
                  background: "rgba(185,255,102,0.1)", border: "1px solid rgba(185,255,102,0.3)",
                  color: "var(--accent)", fontWeight: 600, textAlign: "center", fontSize: "0.9rem",
                }}>
                  ✓ Message sent! Seller will reply soon.
                </div>
              )}
            </div>

            {/* Safety Tips */}
            <div style={{
              background: "var(--card)", border: "1px solid var(--border)",
              borderRadius: "14px", padding: "1.5rem",
            }}>
              <h3 style={{ fontWeight: 700, marginBottom: "1rem", fontSize: "0.95rem" }}>🛡️ Safety Tips</h3>
              {[
                "Meet in a public place",
                "Test the item before paying",
                "Never pay in advance",
                "Use GLX verified payments",
              ].map(tip => (
                <div key={tip} style={{ fontSize: "0.82rem", color: "var(--muted)", marginBottom: "0.5rem", display: "flex", gap: "0.5rem" }}>
                  <span style={{ color: "var(--accent)" }}>✓</span> {tip}
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}