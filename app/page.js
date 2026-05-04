"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const categories = [
  { name: "Graphics Cards", icon: "🎮", count: "1.2k listings" },
  { name: "Processors", icon: "⚡", count: "890 listings" },
  { name: "RAM & Storage", icon: "💾", count: "2.1k listings" },
  { name: "Game Keys", icon: "🔑", count: "3.4k listings" },
  { name: "Monitors", icon: "🖥️", count: "670 listings" },
  { name: "Controllers", icon: "🕹️", count: "540 listings" },
];

const listings = [
  { id: 1, title: "RTX 4070 Super", price: "₹45,000", condition: "Like New", location: "Delhi", tag: "GPU" },
  { id: 2, title: "Ryzen 7 5800X", price: "₹18,500", condition: "Used", location: "Mumbai", tag: "CPU" },
  { id: 3, title: "FIFA 25 PC Key", price: "₹1,200", condition: "New", location: "Online", tag: "Game" },
  { id: 4, title: "32GB DDR5 RAM", price: "₹9,800", condition: "Like New", location: "Bangalore", tag: "RAM" },
  { id: 5, title: "PS5 DualSense", price: "₹5,500", condition: "Used", location: "Pune", tag: "Controller" },
  { id: 6, title: "LG 27\" 144Hz", price: "₹22,000", condition: "Good", location: "Hyderabad", tag: "Monitor" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  return (
    <main style={{
      minHeight: "100vh",
      backgroundColor: "#080808",
      color: "#f0f0f0",
      backgroundImage: `
        radial-gradient(ellipse 80% 40% at 50% 0%, rgba(185,255,102,0.13) 0%, transparent 70%),
        linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
      `,
      backgroundSize: "100% 100%, 44px 44px, 44px 44px",
    }}>

      {/* Navbar */}
      <nav style={{
        borderBottom: "1px solid #1e1e1e",
        padding: "0 2.5rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        backgroundColor: "rgba(8,8,8,0.8)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        zIndex: 100,
      }}>
        <span style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.03em", fontFamily: "Syne, sans-serif" }}>
          GL<span style={{ color: "#b9ff66", textShadow: "0 0 20px rgba(185,255,102,0.5)" }}>X</span>
        </span>
        <div style={{ display: "flex", gap: "0.25rem" }}>
          {[["Browse", "/listings"], ["Sell", "/sell"], ["Find Squad", "/squad"]].map(([label, href]) => (
            <a key={href} href={href} style={{
              padding: "0.45rem 1rem", borderRadius: "8px",
              fontSize: "0.88rem", color: "#aaa",
              textDecoration: "none", fontFamily: "Syne, sans-serif",
              transition: "all 0.15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.color = "#f0f0f0"; e.currentTarget.style.background = "#111"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "#aaa"; e.currentTarget.style.background = "transparent"; }}
            >{label}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button onClick={() => router.push("/login")} style={{
            padding: "0.5rem 1.1rem", borderRadius: "8px",
            border: "1px solid #2a2a2a", background: "transparent",
            color: "#aaa", cursor: "pointer", fontFamily: "Syne, sans-serif",
            fontSize: "0.85rem", fontWeight: 600,
          }}>Login</button>
          <button onClick={() => router.push("/login")} style={{
            padding: "0.5rem 1.1rem", borderRadius: "8px",
            border: "none", background: "#b9ff66",
            color: "#0d0d0d", cursor: "pointer", fontWeight: 700,
            fontFamily: "Syne, sans-serif", fontSize: "0.85rem",
            boxShadow: "0 0 20px rgba(185,255,102,0.25)",
          }}>Sign Up</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: "7rem 2rem 5rem", maxWidth: "860px", margin: "0 auto", textAlign: "center" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "0.5rem",
          padding: "0.35rem 1rem", borderRadius: "999px",
          border: "1px solid rgba(185,255,102,0.25)",
          background: "rgba(185,255,102,0.06)",
          fontSize: "0.78rem", color: "#b9ff66",
          marginBottom: "2rem", letterSpacing: "0.08em",
          fontWeight: 600,
        }}>
          🎮 INDIA'S FIRST GAMING MARKETPLACE
        </div>
        <h1 style={{
          fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
          fontWeight: 800, lineHeight: 1.02,
          letterSpacing: "-0.04em", marginBottom: "1.5rem",
          fontFamily: "Syne, sans-serif",
        }}>
          Buy & Sell{" "}
          <span style={{ color: "#b9ff66", textShadow: "0 0 40px rgba(185,255,102,0.3)" }}>PC Parts</span>
          {" "}and{" "}
          <span style={{ color: "#b9ff66", textShadow: "0 0 40px rgba(185,255,102,0.3)" }}>Games</span>
          {" "}with Gamers You Trust
        </h1>
        <p style={{
          fontSize: "1.1rem", color: "#888",
          marginBottom: "2.5rem", lineHeight: 1.7,
          maxWidth: "560px", margin: "0 auto 2.5rem",
        }}>
          GLX is India's first dedicated gaming marketplace. Trade components, keys, and gear — built for the community, by the community.
        </p>

        {/* Search */}
        <div style={{ display: "flex", gap: "0.75rem", maxWidth: "540px", margin: "0 auto" }}>
          <input
            placeholder="Search RTX 4070, FIFA 25, DDR5..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              flex: 1, padding: "0.95rem 1.2rem", borderRadius: "12px",
              border: "1px solid #222", background: "rgba(255,255,255,0.04)",
              color: "#f0f0f0", fontSize: "0.95rem", outline: "none",
              backdropFilter: "blur(8px)",
            }}
          />
          <button
            onClick={() => router.push(`/listings`)}
            style={{
              padding: "0.95rem 1.8rem", borderRadius: "12px",
              border: "none", background: "#b9ff66",
              color: "#0d0d0d", fontWeight: 700,
              fontSize: "0.95rem", cursor: "pointer",
              fontFamily: "Syne, sans-serif",
              boxShadow: "0 0 24px rgba(185,255,102,0.3)",
              whiteSpace: "nowrap",
            }}>Search</button>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: "2.5rem", justifyContent: "center", marginTop: "3rem" }}>
          {[["8,200+", "Listings"], ["4,100+", "Gamers"], ["98%", "Safe Trades"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1.4rem", fontWeight: 800, color: "#b9ff66", fontFamily: "Syne, sans-serif" }}>{num}</div>
              <div style={{ fontSize: "0.78rem", color: "#555", marginTop: "0.2rem" }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: "3rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "1.5rem", fontFamily: "Syne, sans-serif", letterSpacing: "-0.02em" }}>
          Browse Categories
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "1rem" }}>
          {categories.map(cat => (
            <div key={cat.name}
              onClick={() => router.push("/listings")}
              style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid #1e1e1e",
                borderRadius: "14px", padding: "1.3rem", cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(185,255,102,0.4)";
                e.currentTarget.style.background = "rgba(185,255,102,0.05)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "#1e1e1e";
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
              }}
            >
              <div style={{ fontSize: "1.8rem", marginBottom: "0.6rem" }}>{cat.icon}</div>
              <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: "0.25rem", fontFamily: "Syne, sans-serif" }}>{cat.name}</div>
              <div style={{ fontSize: "0.75rem", color: "#555" }}>{cat.count}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Listings */}
      <section style={{ padding: "3rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: "1.3rem", fontWeight: 700, fontFamily: "Syne, sans-serif", letterSpacing: "-0.02em" }}>Recent Listings</h2>
          <a href="/listings" style={{ color: "#b9ff66", fontSize: "0.88rem", textDecoration: "none" }}>View all →</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
          {listings.map(item => (
            <div key={item.id}
              onClick={() => router.push(`/listings/${item.id}`)}
              style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid #1e1e1e",
                borderRadius: "16px", padding: "1.3rem", cursor: "pointer", transition: "all 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(185,255,102,0.35)";
                e.currentTarget.style.background = "rgba(185,255,102,0.04)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "#1e1e1e";
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{
                height: "140px", background: "rgba(255,255,255,0.04)", borderRadius: "10px",
                marginBottom: "1rem", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "2.5rem", border: "1px solid #1a1a1a",
              }}>🖼️</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.4rem" }}>
                <div style={{ fontWeight: 600, fontSize: "0.95rem", fontFamily: "Syne, sans-serif" }}>{item.title}</div>
                <span style={{
                  fontSize: "0.68rem", padding: "0.2rem 0.6rem", borderRadius: "999px",
                  background: "rgba(185,255,102,0.08)", color: "#b9ff66",
                  border: "1px solid rgba(185,255,102,0.2)", whiteSpace: "nowrap",
                }}>{item.tag}</span>
              </div>
              <div style={{ fontSize: "0.8rem", color: "#555", marginBottom: "0.75rem" }}>
                {item.condition} · {item.location}
              </div>
              <div style={{ fontSize: "1.15rem", fontWeight: 800, color: "#b9ff66", fontFamily: "Syne, sans-serif" }}>
                {item.price}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: "3rem 2rem", maxWidth: "1100px", margin: "0 auto 3rem" }}>
        <div style={{
          background: "rgba(185,255,102,0.06)",
          border: "1px solid rgba(185,255,102,0.2)",
          borderRadius: "20px", padding: "3rem",
          textAlign: "center",
          backgroundImage: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(185,255,102,0.08), transparent)",
        }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.75rem", fontFamily: "Syne, sans-serif", letterSpacing: "-0.02em" }}>
            Ready to sell your gear?
          </h2>
          <p style={{ color: "#888", marginBottom: "1.5rem", fontSize: "1rem" }}>
            Post your listing in under 2 minutes. Free for everyone.
          </p>
          <button onClick={() => router.push("/sell")} style={{
            padding: "0.9rem 2.2rem", borderRadius: "12px", border: "none",
            background: "#b9ff66", color: "#0d0d0d", fontWeight: 700,
            fontSize: "1rem", cursor: "pointer", fontFamily: "Syne, sans-serif",
            boxShadow: "0 0 30px rgba(185,255,102,0.3)",
          }}>Post a Listing →</button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid #1a1a1a", padding: "2rem",
        textAlign: "center", color: "#444", fontSize: "0.82rem",
      }}>
        © 2026 GLX — Game. List. Xchange. · Built for gamers 🎮
      </footer>
    </main>
  );
}