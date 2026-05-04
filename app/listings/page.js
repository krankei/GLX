"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const allListings = [
  { id: 1, title: "RTX 4070 Super", price: 45000, condition: "Like New", location: "Delhi", tag: "GPU", desc: "Barely used, comes with original box." },
  { id: 2, title: "Ryzen 7 5800X", price: 18500, condition: "Used", location: "Mumbai", tag: "CPU", desc: "Great condition, stock cooler included." },
  { id: 3, title: "FIFA 25 PC Key", price: 1200, condition: "New", location: "Online", tag: "Game", desc: "Unused key, instant delivery." },
  { id: 4, title: "32GB DDR5 RAM", price: 9800, condition: "Like New", location: "Bangalore", tag: "RAM", desc: "Kingston Fury 6000MHz, used for 2 months." },
  { id: 5, title: "PS5 DualSense", price: 5500, condition: "Used", location: "Pune", tag: "Controller", desc: "Minor scratches, works perfectly." },
  { id: 6, title: "LG 27\" 144Hz", price: 22000, condition: "Good", location: "Hyderabad", tag: "Monitor", desc: "IPS panel, 1ms response time." },
  { id: 7, title: "GTX 1080 Ti", price: 18000, condition: "Used", location: "Chennai", tag: "GPU", desc: "Still crushes 1080p games." },
  { id: 8, title: "Intel i9 12900K", price: 28000, condition: "Like New", location: "Delhi", tag: "CPU", desc: "Unlocked, great for streaming." },
  { id: 9, title: "GTA VI PC Key", price: 4500, condition: "New", location: "Online", tag: "Game", desc: "Pre-order key, sealed." },
  { id: 10, title: "Corsair 16GB DDR4", price: 4200, condition: "Good", location: "Kolkata", tag: "RAM", desc: "RGB, 3200MHz, working perfectly." },
  { id: 11, title: "Xbox Controller", price: 3800, condition: "Like New", location: "Jaipur", tag: "Controller", desc: "Carbon black edition, barely used." },
  { id: 12, title: "Samsung 32\" 4K", price: 35000, condition: "Good", location: "Ahmedabad", tag: "Monitor", desc: "Stunning display, HDMI 2.1." },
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
    <main style={{ minHeight: "100vh", backgroundColor: "var(--bg)", color: "var(--text)" }}>

      {/* Navbar */}
      <nav style={{
        borderBottom: "1px solid var(--border)",
        padding: "0 2rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        backgroundColor: "var(--bg)",
        zIndex: 100,
      }}>
        <a href="/" style={{ textDecoration: "none", color: "var(--text)" }}>
          <span style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.03em" }}>
            GL<span style={{ color: "var(--accent)" }}>X</span>
          </span>
        </a>
        <div style={{ display: "flex", gap: "2rem", fontSize: "0.9rem", color: "var(--muted)" }}>
          <a href="/listings" style={{ color: "var(--accent)", textDecoration: "none" }}>Browse</a>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Sell</a>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Find Squad</a>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <button style={{
            padding: "0.5rem 1.2rem", borderRadius: "8px",
            border: "1px solid var(--border)", background: "transparent",
            color: "var(--text)", cursor: "pointer", fontFamily: "var(--font-syne)", fontSize: "0.85rem",
          }}>Login</button>
          <button style={{
            padding: "0.5rem 1.2rem", borderRadius: "8px", border: "none",
            background: "var(--accent)", color: "#0d0d0d", cursor: "pointer",
            fontWeight: 700, fontFamily: "var(--font-syne)", fontSize: "0.85rem",
          }}>Sign Up</button>
        </div>
      </nav>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem", display: "flex", gap: "2rem" }}>

        {/* Sidebar Filters */}
        <aside style={{
          width: "240px",
          flexShrink: 0,
          position: "sticky",
          top: "80px",
          alignSelf: "flex-start",
        }}>
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "14px",
            padding: "1.5rem",
          }}>
            <h3 style={{ fontWeight: 700, marginBottom: "1.5rem", fontSize: "1rem" }}>Filters</h3>

            {/* Category */}
            <div style={{ marginBottom: "1.5rem" }}>
              <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: "0.75rem", letterSpacing: "0.05em" }}>CATEGORY</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                {tags.map(tag => (
                  <button key={tag} onClick={() => setActiveTag(tag)} style={{
                    padding: "0.5rem 0.8rem",
                    borderRadius: "8px",
                    border: "1px solid",
                    borderColor: activeTag === tag ? "var(--accent)" : "transparent",
                    background: activeTag === tag ? "rgba(185,255,102,0.1)" : "transparent",
                    color: activeTag === tag ? "var(--accent)" : "var(--muted)",
                    cursor: "pointer",
                    textAlign: "left",
                    fontSize: "0.9rem",
                    fontFamily: "var(--font-dm)",
                  }}>{tag}</button>
                ))}
              </div>
            </div>

            {/* Condition */}
            <div style={{ marginBottom: "1.5rem" }}>
              <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: "0.75rem", letterSpacing: "0.05em" }}>CONDITION</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                {conditions.map(c => (
                  <button key={c} onClick={() => setActiveCondition(c)} style={{
                    padding: "0.5rem 0.8rem",
                    borderRadius: "8px",
                    border: "1px solid",
                    borderColor: activeCondition === c ? "var(--accent)" : "transparent",
                    background: activeCondition === c ? "rgba(185,255,102,0.1)" : "transparent",
                    color: activeCondition === c ? "var(--accent)" : "var(--muted)",
                    cursor: "pointer",
                    textAlign: "left",
                    fontSize: "0.9rem",
                    fontFamily: "var(--font-dm)",
                  }}>{c}</button>
                ))}
              </div>
            </div>

            {/* Max Price */}
            <div>
              <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: "0.75rem", letterSpacing: "0.05em" }}>MAX PRICE</div>
              <div style={{ color: "var(--accent)", fontWeight: 700, marginBottom: "0.5rem", fontFamily: "var(--font-syne)" }}>
                ₹{maxPrice.toLocaleString()}
              </div>
              <input type="range" min="1000" max="100000" step="1000"
                value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
                style={{ width: "100%", accentColor: "var(--accent)" }}
              />
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div style={{ flex: 1 }}>

          {/* Search + Sort */}
          <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
            <input
              placeholder="Search listings..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                flex: 1, padding: "0.75rem 1rem", borderRadius: "10px",
                border: "1px solid var(--border)", background: "var(--card)",
                color: "var(--text)", fontSize: "0.95rem", fontFamily: "var(--font-dm)", outline: "none",
              }}
            />
            <select value={sort} onChange={e => setSort(e.target.value)} style={{
              padding: "0.75rem 1rem", borderRadius: "10px",
              border: "1px solid var(--border)", background: "var(--card)",
              color: "var(--text)", fontSize: "0.9rem", fontFamily: "var(--font-dm)",
              cursor: "pointer", outline: "none",
            }}>
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* Results count */}
          <div style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "1rem" }}>
            {filtered.length} listings found
          </div>

          {/* Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1rem",
          }}>
            {filtered.length === 0 ? (
              <div style={{ color: "var(--muted)", padding: "2rem 0" }}>No listings match your filters.</div>
            ) : filtered.map(item => (
              <div key={item.id} style={{
                background: "var(--card)", border: "1px solid var(--border)",
                borderRadius: "14px", padding: "1.2rem", cursor: "pointer", transition: "border-color 0.2s",
              }}
                onClick={() => router.push(`/listings/${item.id}`)}
                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
              >
                <div style={{
                  height: "130px", background: "#1e1e1e", borderRadius: "8px",
                  marginBottom: "1rem", display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "2rem",
                }}>🖼️</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.4rem" }}>
                  <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{item.title}</div>
                  <span style={{
                    fontSize: "0.7rem", padding: "0.2rem 0.6rem", borderRadius: "999px",
                    background: "#1e1e1e", color: "var(--accent)", border: "1px solid var(--border)", whiteSpace: "nowrap",
                  }}>{item.tag}</span>
                </div>
                <div style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: "0.4rem" }}>
                  {item.condition} · {item.location}
                </div>
                <div style={{ fontSize: "0.82rem", color: "var(--muted)", marginBottom: "0.8rem" }}>{item.desc}</div>
                <div style={{
                  fontSize: "1.1rem", fontWeight: 700,
                  fontFamily: "var(--font-syne)", color: "var(--accent)",
                }}>₹{item.price.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
} 