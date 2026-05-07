"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const allListings = [
  { id: 1, title: "RTX 4070 Super", price: 45000, condition: "Like New", location: "Delhi", tag: "GPU", desc: "Barely used, comes with original box.", accent: "#b9ff66" },
  { id: 2, title: "Ryzen 7 5800X", price: 18500, condition: "Used", location: "Mumbai", tag: "CPU", desc: "Great condition, stock cooler included.", accent: "#66ffee" },
  { id: 3, title: "FIFA 25 PC Key", price: 1200, condition: "New", location: "Online", tag: "Game", desc: "Unused key, instant delivery.", accent: "#b9ff66" },
  { id: 4, title: "32GB DDR5 RAM", price: 9800, condition: "Like New", location: "Bangalore", tag: "RAM", desc: "Kingston Fury 6000MHz, used for 2 months.", accent: "#66ffee" },
  { id: 5, title: "PS5 DualSense", price: 5500, condition: "Used", location: "Pune", tag: "Controller", desc: "Minor scratches, works perfectly.", accent: "#b9ff66" },
  { id: 6, title: "LG 27\" 144Hz", price: 22000, condition: "Good", location: "Hyderabad", tag: "Monitor", desc: "IPS panel, 1ms response time.", accent: "#66ffee" },
  { id: 7, title: "GTX 1080 Ti", price: 18000, condition: "Used", location: "Chennai", tag: "GPU", desc: "Still crushes 1080p games.", accent: "#b9ff66" },
  { id: 8, title: "Intel i9 12900K", price: 28000, condition: "Like New", location: "Delhi", tag: "CPU", desc: "Unlocked, great for streaming.", accent: "#66ffee" },
  { id: 9, title: "GTA VI PC Key", price: 4500, condition: "New", location: "Online", tag: "Game", desc: "Pre-order key, sealed.", accent: "#b9ff66" },
  { id: 10, title: "Corsair 16GB DDR4", price: 4200, condition: "Good", location: "Kolkata", tag: "RAM", desc: "RGB, 3200MHz, working perfectly.", accent: "#66ffee" },
  { id: 11, title: "Xbox Controller", price: 3800, condition: "Like New", location: "Jaipur", tag: "Controller", desc: "Carbon black edition, barely used.", accent: "#b9ff66" },
  { id: 12, title: "Samsung 32\" 4K", price: 35000, condition: "Good", location: "Ahmedabad", tag: "Monitor", desc: "Stunning display, HDMI 2.1.", accent: "#66ffee" },
];

const tags = ["All", "GPU", "CPU", "Game", "RAM", "Controller", "Monitor"];
const conditions = ["All", "New", "Like New", "Used", "Good"];

export default function Listings() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [activeCondition, setActiveCondition] = useState("All");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [sort, setSort] = useState("newest");
  const router = useRouter();

  const filtered = allListings
    .filter(item => {
      const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
      const matchTag = activeTag === "All" || item.tag === activeTag;
      const matchCondition = activeCondition === "All" || item.condition === activeCondition;
      const matchPrice = item.price <= maxPrice;
      return matchSearch && matchTag && matchCondition && matchPrice;
    })
    .sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      return b.id - a.id;
    });

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#050505", color: "#eeeee4", position: "relative" }}>

      {/* Background glows */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-50px", left: "50%", transform: "translateX(-50%)", width: "600px", height: "300px", background: "radial-gradient(ellipse at 50% 0%, rgba(185,255,102,0.12) 0%, transparent 65%)", filter: "blur(20px)" }} />
        <div style={{ position: "absolute", top: "40%", right: "-50px", width: "300px", height: "300px", background: "radial-gradient(ellipse, rgba(102,255,238,0.07) 0%, transparent 70%)", filter: "blur(30px)" }} />
      </div>

      {/* Navbar */}
      <nav style={{
        borderBottom: "1px solid #1a1a1a", padding: "0 2.5rem", height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100,
        backgroundColor: "rgba(5,5,5,0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      }}>
        <a href="/" style={{ textDecoration: "none", fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.03em", fontFamily: "Syne, sans-serif", color: "#eeeee4" }}>
          GL<span style={{ color: "#b9ff66", textShadow: "0 0 20px rgba(185,255,102,0.6)" }}>X</span>
        </a>
        <div style={{ display: "flex", gap: "0.25rem" }}>
          {[["Browse", "/listings", true], ["Sell", "/sell", false], ["Find Squad", "/squad", false]].map(([label, href, active]) => (
            <a key={href} href={href} style={{
              padding: "0.45rem 1rem", borderRadius: "6px", fontSize: "0.85rem",
              color: active ? "#b9ff66" : "#888", textDecoration: "none",
              fontFamily: "Syne, sans-serif", border: active ? "1px solid rgba(185,255,102,0.2)" : "1px solid transparent",
              background: active ? "rgba(185,255,102,0.05)" : "transparent",
            }}>{label}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: "0.6rem" }}>
          <button onClick={() => router.push("/login")} style={{ padding: "0.5rem 1.1rem", borderRadius: "6px", border: "1px solid #2a2a2a", background: "transparent", color: "#888", cursor: "pointer", fontFamily: "Syne, sans-serif", fontSize: "0.82rem", fontWeight: 600 }}>Login</button>
          <button onClick={() => router.push("/login")} style={{ padding: "0.5rem 1.1rem", borderRadius: "6px", border: "1px solid rgba(185,255,102,0.4)", background: "rgba(185,255,102,0.08)", color: "#b9ff66", cursor: "pointer", fontWeight: 700, fontFamily: "Syne, sans-serif", fontSize: "0.82rem" }}>Sign Up</button>
        </div>
      </nav>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2.5rem 2rem", display: "flex", gap: "2rem", position: "relative", zIndex: 1 }}>

        {/* Sidebar */}
        <aside style={{ width: "220px", flexShrink: 0, position: "sticky", top: "80px", alignSelf: "flex-start" }}>
          <div style={{ border: "1px solid #1a1a1a", borderRadius: "10px", overflow: "hidden", background: "#0a0a0a" }}>
            <div style={{ padding: "1rem 1.2rem", borderBottom: "1px solid #1a1a1a", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", color: "#444", fontFamily: "Syne, sans-serif" }}>FILTERS</div>

            <div style={{ padding: "1.2rem", borderBottom: "1px solid #1a1a1a" }}>
              <div style={{ fontSize: "0.68rem", color: "#444", marginBottom: "0.75rem", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>CATEGORY</div>
              {tags.map(tag => (
                <button key={tag} onClick={() => setActiveTag(tag)} style={{
                  display: "block", width: "100%", padding: "0.45rem 0.75rem", borderRadius: "5px",
                  border: "none", background: activeTag === tag ? "rgba(185,255,102,0.1)" : "transparent",
                  color: activeTag === tag ? "#b9ff66" : "#555", cursor: "pointer",
                  textAlign: "left", fontSize: "0.85rem", fontFamily: "Syne, sans-serif",
                  marginBottom: "0.1rem", transition: "all 0.15s",
                }}>{tag}</button>
              ))}
            </div>

            <div style={{ padding: "1.2rem", borderBottom: "1px solid #1a1a1a" }}>
              <div style={{ fontSize: "0.68rem", color: "#444", marginBottom: "0.75rem", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>CONDITION</div>
              {conditions.map(c => (
                <button key={c} onClick={() => setActiveCondition(c)} style={{
                  display: "block", width: "100%", padding: "0.45rem 0.75rem", borderRadius: "5px",
                  border: "none", background: activeCondition === c ? "rgba(102,255,238,0.1)" : "transparent",
                  color: activeCondition === c ? "#66ffee" : "#555", cursor: "pointer",
                  textAlign: "left", fontSize: "0.85rem", fontFamily: "Syne, sans-serif",
                  marginBottom: "0.1rem", transition: "all 0.15s",
                }}>{c}</button>
              ))}
            </div>

            <div style={{ padding: "1.2rem" }}>
              <div style={{ fontSize: "0.68rem", color: "#444", marginBottom: "0.75rem", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>MAX PRICE</div>
              <div style={{ color: "#b9ff66", fontWeight: 800, marginBottom: "0.75rem", fontFamily: "Syne, sans-serif", fontSize: "1.1rem", textShadow: "0 0 10px rgba(185,255,102,0.4)" }}>
                ₹{maxPrice.toLocaleString()}
              </div>
              <input type="range" min="1000" max="100000" step="1000"
                value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#b9ff66", cursor: "pointer" }}
              />
            </div>
          </div>
        </aside>

        {/* Main */}
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem" }}>
            <div style={{ flex: 1, display: "flex", border: "1px solid #1a1a1a", borderRadius: "8px", overflow: "hidden", background: "#0a0a0a" }}>
              <span style={{ padding: "0 1rem", color: "#333", display: "flex", alignItems: "center" }}>⌕</span>
              <input placeholder="Search listings..." value={search} onChange={e => setSearch(e.target.value)}
                style={{ flex: 1, padding: "0.75rem 0", background: "transparent", border: "none", color: "#eeeee4", fontSize: "0.9rem", fontFamily: "DM Sans, sans-serif", outline: "none" }} />
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{
              padding: "0.75rem 1rem", borderRadius: "8px", border: "1px solid #1a1a1a",
              background: "#0a0a0a", color: "#888", fontSize: "0.85rem",
              fontFamily: "Syne, sans-serif", cursor: "pointer", outline: "none",
            }}>
              <option value="newest">NEWEST</option>
              <option value="price-low">PRICE ↑</option>
              <option value="price-high">PRICE ↓</option>
            </select>
          </div>

          <div style={{ fontSize: "0.72rem", color: "#444", marginBottom: "1.2rem", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif" }}>
            {filtered.length} RESULTS FOUND
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1px", border: "1px solid #1a1a1a", borderRadius: "10px", overflow: "hidden" }}>
            {filtered.length === 0 ? (
              <div style={{ padding: "3rem", color: "#444", fontFamily: "Syne, sans-serif", fontSize: "0.85rem", letterSpacing: "0.1em" }}>NO LISTINGS FOUND</div>
            ) : filtered.map((item, i) => (
              <div key={item.id}
                onClick={() => router.push(`/listings/${item.id}`)}
                style={{ background: "#0a0a0a", padding: "1.2rem", cursor: "pointer", transition: "background 0.2s", borderRight: (i + 1) % 3 !== 0 ? "1px solid #1a1a1a" : "none", borderBottom: "1px solid #1a1a1a" }}
                onMouseEnter={e => e.currentTarget.style.background = "#0f0f0f"}
                onMouseLeave={e => e.currentTarget.style.background = "#0a0a0a"}
              >
                <div style={{ height: "120px", background: "#0d0d0d", borderRadius: "6px", marginBottom: "1rem", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.8rem", border: "1px solid #1a1a1a", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 100%, ${item.accent}12 0%, transparent 70%)` }} />
                  🖼️
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.4rem" }}>
                  <div style={{ fontWeight: 700, fontSize: "0.88rem", fontFamily: "Syne, sans-serif", color: "#ddd" }}>{item.title}</div>
                  <span style={{ fontSize: "0.62rem", padding: "0.15rem 0.5rem", borderRadius: "3px", background: `${item.accent}12`, color: item.accent, border: `1px solid ${item.accent}25`, whiteSpace: "nowrap", fontFamily: "Syne, sans-serif", fontWeight: 700 }}>{item.tag}</span>
                </div>
                <div style={{ fontSize: "0.72rem", color: "#444", marginBottom: "0.4rem", letterSpacing: "0.04em" }}>{item.condition.toUpperCase()} · {item.location.toUpperCase()}</div>
                <div style={{ fontSize: "0.78rem", color: "#555", marginBottom: "0.75rem" }}>{item.desc}</div>
                <div style={{ fontSize: "1rem", fontWeight: 800, color: item.accent, fontFamily: "Syne, sans-serif" }}>₹{item.price.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}