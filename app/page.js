"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthButton from "./components/AuthButton";

const categories = [
  { name: "Graphics Cards", icon: "⚡", count: "1.2k", color: "rgba(185,255,102,0.08)" },
  { name: "Processors", icon: "🔲", count: "890", color: "rgba(102,255,238,0.08)" },
  { name: "RAM & Storage", icon: "💿", count: "2.1k", color: "rgba(185,255,102,0.08)" },
  { name: "Game Keys", icon: "🗝️", count: "3.4k", color: "rgba(102,255,238,0.08)" },
  { name: "Monitors", icon: "📺", count: "670", color: "rgba(185,255,102,0.08)" },
  { name: "Controllers", icon: "🎮", count: "540", color: "rgba(102,255,238,0.08)" },
];

const listings = [
  { id: 1, title: "RTX 4070 Super", price: "₹45,000", condition: "Like New", location: "Delhi", tag: "GPU", accent: "#b9ff66" },
  { id: 2, title: "Ryzen 7 5800X", price: "₹18,500", condition: "Used", location: "Mumbai", tag: "CPU", accent: "#66ffee" },
  { id: 3, title: "FIFA 25 PC Key", price: "₹1,200", condition: "New", location: "Online", tag: "Game", accent: "#b9ff66" },
  { id: 4, title: "32GB DDR5 RAM", price: "₹9,800", condition: "Like New", location: "Bangalore", tag: "RAM", accent: "#66ffee" },
  { id: 5, title: "PS5 DualSense", price: "₹5,500", condition: "Used", location: "Pune", tag: "Controller", accent: "#b9ff66" },
  { id: 6, title: "LG 27\" 144Hz", price: "₹22,000", condition: "Good", location: "Hyderabad", tag: "Monitor", accent: "#66ffee" },
];

const S = {
  nav: {
    borderBottom: "1px solid #1a1a1a",
    padding: "0 2.5rem", height: "64px",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    position: "sticky", top: 0, zIndex: 100,
    backgroundColor: "rgba(5,5,5,0.85)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
  },
  logo: { fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.03em", fontFamily: "Syne, sans-serif", textDecoration: "none", color: "#eeeee4" },
  btnLogin: {
    padding: "0.5rem 1.1rem", borderRadius: "6px",
    border: "1px solid #2a2a2a", background: "transparent",
    color: "#888", cursor: "pointer", fontFamily: "Syne, sans-serif",
    fontSize: "0.82rem", fontWeight: 600,
  },
  btnSignup: {
    padding: "0.5rem 1.1rem", borderRadius: "6px",
    border: "1px solid rgba(185,255,102,0.4)",
    background: "rgba(185,255,102,0.08)",
    color: "#b9ff66", cursor: "pointer", fontWeight: 700,
    fontFamily: "Syne, sans-serif", fontSize: "0.82rem",
    boxShadow: "0 0 16px rgba(185,255,102,0.1)",
  },
};

export default function Home() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#050505", color: "#eeeee4", position: "relative" }}>

      {/* Top glow */}
      <div style={{
        position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)",
        width: "600px", height: "300px", pointerEvents: "none", zIndex: 0,
        background: "radial-gradient(ellipse at 50% 0%, rgba(185,255,102,0.12) 0%, transparent 70%)",
      }} />

      {/* Navbar */}
      <nav style={S.nav}>
        <a href="/" style={S.logo}>
          GL<span style={{ color: "#b9ff66", textShadow: "0 0 20px rgba(185,255,102,0.6)" }}>X</span>
        </a>
        <div style={{ display: "flex", gap: "0.25rem" }}>
          {[["Browse", "/listings"], ["Sell", "/sell"], ["Find Squad", "/squad"]].map(([label, href]) => (
            <a key={href} href={href} style={{
              padding: "0.45rem 1rem", borderRadius: "6px", fontSize: "0.85rem",
              color: "#888", textDecoration: "none", fontFamily: "Syne, sans-serif",
              border: "1px solid transparent", transition: "all 0.15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.color = "#b9ff66"; e.currentTarget.style.borderColor = "rgba(185,255,102,0.2)"; e.currentTarget.style.background = "rgba(185,255,102,0.05)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "#888"; e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.background = "transparent"; }}
            >{label}</a>
          ))}
        </div>
        <AuthButton />
      </nav>

      {/* Hero */}
      <section style={{ padding: "8rem 2rem 5rem", maxWidth: "900px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>

        <div style={{
          display: "inline-flex", alignItems: "center", gap: "0.6rem",
          padding: "0.3rem 1rem 0.3rem 0.6rem", borderRadius: "999px",
          border: "1px solid rgba(185,255,102,0.25)",
          background: "rgba(185,255,102,0.05)",
          fontSize: "0.75rem", color: "#b9ff66",
          marginBottom: "2.5rem", letterSpacing: "0.1em", fontWeight: 600,
        }}>
          <span style={{ background: "#b9ff66", color: "#050505", borderRadius: "999px", padding: "0.1rem 0.5rem", fontSize: "0.65rem", fontWeight: 800 }}>NEW</span>
          INDIA'S FIRST GAMING MARKETPLACE
        </div>

        <h1 style={{
          fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: 800,
          lineHeight: 0.95, letterSpacing: "-0.05em",
          marginBottom: "2rem", fontFamily: "Syne, sans-serif",
        }}>
          <span style={{ display: "block", color: "#eeeee4" }}>BUY & SELL</span>
          <span style={{ display: "block", color: "#b9ff66", textShadow: "0 0 60px rgba(185,255,102,0.3)" }}>PC PARTS</span>
          <span style={{ display: "block", color: "#eeeee4" }}>& GAMES</span>
        </h1>

        <p style={{ fontSize: "1rem", color: "#666", marginBottom: "3rem", lineHeight: 1.7, maxWidth: "500px", margin: "0 auto 3rem" }}>
          GLX is India's dedicated gaming marketplace. Trade components, keys, and gear — built for the community.
        </p>

        {/* Search */}
        <div style={{
          display: "flex", gap: "0", maxWidth: "560px", margin: "0 auto 4rem",
          border: "1px solid #2a2a2a", borderRadius: "10px", overflow: "hidden",
          background: "#0a0a0a", boxShadow: "0 0 30px rgba(185,255,102,0.07)",
        }}>
          <span style={{ padding: "0 1rem", color: "#444", display: "flex", alignItems: "center", fontSize: "1rem" }}>⌕</span>
          <input
            placeholder="Search RTX 4070, FIFA 25, DDR5..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === "Enter" && router.push("/listings")}
            style={{
              flex: 1, padding: "0.95rem 0", background: "transparent",
              border: "none", color: "#eeeee4", fontSize: "0.92rem",
              fontFamily: "DM Sans, sans-serif", outline: "none",
            }}
          />
          <button onClick={() => router.push("/listings")} style={{
            padding: "0 1.8rem", background: "#b9ff66", border: "none",
            color: "#050505", fontWeight: 800, fontSize: "0.85rem",
            cursor: "pointer", fontFamily: "Syne, sans-serif", letterSpacing: "0.05em",
            boxShadow: "-8px 0 20px rgba(185,255,102,0.2)",
          }}>SEARCH</button>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", justifyContent: "center", gap: "0" }}>
          {[["8,200+", "Listings"], ["4,100+", "Gamers"], ["98%", "Safe Trades"]].map(([num, label], i) => (
            <div key={label} style={{
              textAlign: "center", padding: "0 2.5rem",
              borderRight: i < 2 ? "1px solid #1a1a1a" : "none",
            }}>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#b9ff66", fontFamily: "Syne, sans-serif", letterSpacing: "-0.02em" }}>{num}</div>
              <div style={{ fontSize: "0.75rem", color: "#444", marginTop: "0.2rem", letterSpacing: "0.08em" }}>{label.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: "4rem 2rem", maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
          <div style={{ width: "3px", height: "1.2rem", background: "#b9ff66", borderRadius: "2px", boxShadow: "0 0 8px rgba(185,255,102,0.6)" }} />
          <h2 style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", color: "#666", fontFamily: "Syne, sans-serif" }}>BROWSE CATEGORIES</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(165px, 1fr))", gap: "1px", border: "1px solid #1a1a1a", borderRadius: "12px", overflow: "hidden" }}>
          {categories.map((cat, i) => (
            <div key={cat.name}
              onClick={() => router.push("/listings")}
              style={{
                background: "#0a0a0a", padding: "1.5rem 1.2rem",
                cursor: "pointer", transition: "all 0.2s",
                borderRight: (i + 1) % 3 !== 0 ? "1px solid #1a1a1a" : "none",
                borderBottom: i < 3 ? "1px solid #1a1a1a" : "none",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = cat.color; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#0a0a0a"; }}
            >
              <div style={{ fontSize: "1.6rem", marginBottom: "0.8rem", filter: "grayscale(0.3)" }}>{cat.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "0.88rem", marginBottom: "0.25rem", fontFamily: "Syne, sans-serif", color: "#ddd" }}>{cat.name}</div>
              <div style={{ fontSize: "0.72rem", color: "#444", letterSpacing: "0.05em" }}>{cat.count} LISTINGS</div>
            </div>
          ))}
        </div>
      </section>

      {/* Listings */}
      <section style={{ padding: "2rem 2rem 4rem", maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{ width: "3px", height: "1.2rem", background: "#66ffee", borderRadius: "2px", boxShadow: "0 0 8px rgba(102,255,238,0.6)" }} />
            <h2 style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", color: "#666", fontFamily: "Syne, sans-serif" }}>RECENT LISTINGS</h2>
          </div>
          <a href="/listings" style={{ color: "#b9ff66", fontSize: "0.8rem", textDecoration: "none", letterSpacing: "0.05em", fontFamily: "Syne, sans-serif" }}>VIEW ALL →</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "1px", border: "1px solid #1a1a1a", borderRadius: "12px", overflow: "hidden" }}>
          {listings.map((item, i) => (
            <div key={item.id}
              onClick={() => router.push(`/listings/${item.id}`)}
              style={{
                background: "#0a0a0a", padding: "1.4rem", cursor: "pointer",
                transition: "all 0.2s", position: "relative",
                borderRight: (i + 1) % 2 !== 0 ? "1px solid #1a1a1a" : "none",
                borderBottom: i < 4 ? "1px solid #1a1a1a" : "none",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#0f0f0f"; e.currentTarget.querySelector(".price-tag").style.textShadow = `0 0 20px ${item.accent}80`; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#0a0a0a"; e.currentTarget.querySelector(".price-tag").style.textShadow = "none"; }}
            >
              {/* Image placeholder */}
              <div style={{
                height: "130px", background: "#0d0d0d", borderRadius: "6px",
                marginBottom: "1rem", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "2rem", border: "1px solid #1a1a1a",
                position: "relative", overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", inset: 0,
                  background: `radial-gradient(ellipse at 50% 100%, ${item.accent}15 0%, transparent 70%)`,
                }} />
                🖼️
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                <div style={{ fontWeight: 700, fontSize: "0.92rem", fontFamily: "Syne, sans-serif", color: "#ddd" }}>{item.title}</div>
                <span style={{
                  fontSize: "0.65rem", padding: "0.2rem 0.5rem", borderRadius: "4px",
                  background: `${item.accent}15`, color: item.accent,
                  border: `1px solid ${item.accent}30`, whiteSpace: "nowrap", letterSpacing: "0.05em",
                  fontFamily: "Syne, sans-serif", fontWeight: 700,
                }}>{item.tag}</span>
              </div>
              <div style={{ fontSize: "0.75rem", color: "#555", marginBottom: "0.75rem", letterSpacing: "0.03em" }}>
                {item.condition.toUpperCase()} · {item.location.toUpperCase()}
              </div>
              <div className="price-tag" style={{ fontSize: "1.1rem", fontWeight: 800, color: item.accent, fontFamily: "Syne, sans-serif", transition: "text-shadow 0.2s" }}>
                {item.price}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "2rem 2rem 6rem", maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{
          border: "1px solid rgba(185,255,102,0.15)", borderRadius: "12px",
          padding: "4rem 2rem", textAlign: "center", position: "relative", overflow: "hidden",
          background: "rgba(185,255,102,0.03)",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse 60% 80% at 50% 100%, rgba(185,255,102,0.08), transparent)",
            pointerEvents: "none",
          }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <h2 style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)", fontWeight: 800, marginBottom: "0.75rem", fontFamily: "Syne, sans-serif", letterSpacing: "-0.03em" }}>
              Got gear to sell?
            </h2>
            <p style={{ color: "#555", marginBottom: "2rem", fontSize: "0.95rem" }}>Post your listing in under 2 minutes. Free for everyone.</p>
            <button onClick={() => router.push("/sell")} style={{
              padding: "0.9rem 2.5rem", borderRadius: "8px", border: "none",
              background: "#b9ff66", color: "#050505", fontWeight: 800,
              fontSize: "0.9rem", cursor: "pointer", fontFamily: "Syne, sans-serif",
              letterSpacing: "0.05em", boxShadow: "0 0 40px rgba(185,255,102,0.25)",
            }}>POST A LISTING →</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid #1a1a1a", padding: "2rem 2.5rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        color: "#333", fontSize: "0.78rem", fontFamily: "Syne, sans-serif", letterSpacing: "0.05em",
      }}>
        <span>GL<span style={{ color: "#b9ff66" }}>X</span> © 2026</span>
        <span>GAME. LIST. XCHANGE.</span>
        <span>BUILT FOR GAMERS 🎮</span>
      </footer>
    </main>
  );
}