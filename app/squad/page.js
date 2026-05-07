"use client";
import { useState } from "react";

const games = ["All", "Valorant", "BGMI", "Free Fire", "CS2", "FIFA 25", "GTA Online", "Minecraft", "Apex Legends"];
const modes = ["All", "Competitive", "Casual"];

const squads = [
  { id: 1, game: "Valorant", title: "Looking for Radiant duo", user: "xkratos99", rank: "Diamond 2", region: "Delhi NCR", mode: "Ranked", slots: 1, desc: "Main Jett/Reyna, looking for a serious duo for ranked grind. 18+ only, must have mic.", tag: "Competitive", accent: "#b9ff66" },
  { id: 2, game: "BGMI", title: "Squad for Conqueror push", user: "bgmi_beast", rank: "Ace", region: "Mumbai", mode: "Squad", slots: 2, desc: "Daily player, 5+ KD. Looking for 2 more for conqueror push this season.", tag: "Competitive", accent: "#b9ff66" },
  { id: 3, game: "Minecraft", title: "SMP server members needed", user: "craftking", rank: "N/A", region: "Online", mode: "Survival", slots: 4, desc: "Starting a new vanilla SMP. Chill vibes only, no griefing. All ages welcome.", tag: "Casual", accent: "#66ffee" },
  { id: 4, game: "CS2", title: "5-stack for Premier", user: "headshot_hs", rank: "13,400 ELO", region: "Bangalore", mode: "Premier", slots: 3, desc: "High ELO player looking for 3 more to build a consistent 5-stack. Voice comms required.", tag: "Competitive", accent: "#b9ff66" },
  { id: 5, game: "Apex Legends", title: "Chill ranked sessions", user: "apex_chill", rank: "Platinum", region: "Hyderabad", mode: "Ranked", slots: 2, desc: "Looking for chill teammates for ranked. No toxicity, just vibes and wins.", tag: "Casual", accent: "#66ffee" },
  { id: 6, game: "FIFA 25", title: "FUT Champions squad", user: "fut_god", rank: "Elite", region: "Online", mode: "FUT", slots: 1, desc: "Elite rank player, need 1 more for weekend league games. Must know meta.", tag: "Competitive", accent: "#b9ff66" },
  { id: 7, game: "GTA Online", title: "Heist crew wanted", user: "gta_heist", rank: "N/A", region: "Online", mode: "Heist", slots: 3, desc: "Running all heists from start. New players welcome, just be active and communicative.", tag: "Casual", accent: "#66ffee" },
  { id: 8, game: "Free Fire", title: "BR Rank push to Heroic", user: "ff_sniper", rank: "Diamond", region: "Chennai", mode: "BR Ranked", slots: 2, desc: "Consistent player aiming for Heroic this season. Need 2 reliable squadmates.", tag: "Competitive", accent: "#b9ff66" },
];

export default function Squad() {
  const [activeGame, setActiveGame] = useState("All");
  const [activeMode, setActiveMode] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [posted, setPosted] = useState(false);
  const [form, setForm] = useState({ game: "", rank: "", mode: "", region: "", title: "", desc: "" });
  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const filtered = squads.filter(s => {
    const matchGame = activeGame === "All" || s.game === activeGame;
    const matchMode = activeMode === "All" || s.tag === activeMode;
    return matchGame && matchMode;
  });

  const inputStyle = { width: "100%", padding: "0.75rem 1rem", borderRadius: "8px", border: "1px solid #1a1a1a", background: "#050505", color: "#eeeee4", fontFamily: "DM Sans, sans-serif", outline: "none", fontSize: "0.88rem" };

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#050505", color: "#eeeee4", position: "relative" }}>

      {/* Background */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-50px", left: "50%", transform: "translateX(-50%)", width: "700px", height: "350px", background: "radial-gradient(ellipse at 50% 0%, rgba(102,255,238,0.1) 0%, transparent 65%)", filter: "blur(20px)" }} />
        <div style={{ position: "absolute", top: "50%", left: "-100px", width: "350px", height: "350px", background: "radial-gradient(ellipse, rgba(185,255,102,0.07) 0%, transparent 70%)", filter: "blur(30px)" }} />
      </div>

      {/* Navbar */}
      <nav style={{ borderBottom: "1px solid #1a1a1a", padding: "0 2.5rem", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, backgroundColor: "rgba(5,5,5,0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}>
        <a href="/" style={{ textDecoration: "none", fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.03em", fontFamily: "Syne, sans-serif", color: "#eeeee4" }}>
          GL<span style={{ color: "#b9ff66", textShadow: "0 0 20px rgba(185,255,102,0.6)" }}>X</span>
        </a>
        <div style={{ display: "flex", gap: "0.25rem" }}>
          {[["Browse", "/listings", false], ["Sell", "/sell", false], ["Find Squad", "/squad", true]].map(([label, href, active]) => (
            <a key={href} href={href} style={{ padding: "0.45rem 1rem", borderRadius: "6px", fontSize: "0.85rem", color: active ? "#66ffee" : "#888", textDecoration: "none", fontFamily: "Syne, sans-serif", border: active ? "1px solid rgba(102,255,238,0.2)" : "1px solid transparent", background: active ? "rgba(102,255,238,0.05)" : "transparent" }}>{label}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: "0.6rem" }}>
          <button onClick={() => window.location.href = "/login"} style={{ padding: "0.5rem 1.1rem", borderRadius: "6px", border: "1px solid #2a2a2a", background: "transparent", color: "#888", cursor: "pointer", fontFamily: "Syne, sans-serif", fontSize: "0.82rem", fontWeight: 600 }}>Login</button>
          <button onClick={() => window.location.href = "/login"} style={{ padding: "0.5rem 1.1rem", borderRadius: "6px", border: "1px solid rgba(185,255,102,0.4)", background: "rgba(185,255,102,0.08)", color: "#b9ff66", cursor: "pointer", fontWeight: 700, fontFamily: "Syne, sans-serif", fontSize: "0.82rem" }}>Sign Up</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ borderBottom: "1px solid #1a1a1a", padding: "4rem 2rem 3rem", textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", padding: "0.3rem 1rem 0.3rem 0.6rem", borderRadius: "999px", border: "1px solid rgba(102,255,238,0.25)", background: "rgba(102,255,238,0.05)", fontSize: "0.75rem", color: "#66ffee", marginBottom: "1.5rem", letterSpacing: "0.1em", fontWeight: 600 }}>
          <span style={{ background: "#66ffee", color: "#050505", borderRadius: "999px", padding: "0.1rem 0.5rem", fontSize: "0.65rem", fontWeight: 800 }}>LFG</span>
          FIND YOUR SQUAD
        </div>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.04em", marginBottom: "0.75rem", fontFamily: "Syne, sans-serif" }}>
          Find Gamers.<br />
          <span style={{ color: "#66ffee", textShadow: "0 0 40px rgba(102,255,238,0.3)" }}>Build Squads.</span>
        </h1>
        <p style={{ color: "#555", maxWidth: "480px", margin: "0 auto 2rem", lineHeight: 1.7, fontSize: "0.92rem" }}>
          Connect with players in your city or online. Find your ranked duo, chill squad, or heist crew.
        </p>
        <button onClick={() => setShowForm(!showForm)} style={{
          padding: "0.85rem 2rem", borderRadius: "8px", border: showForm ? "1px solid #2a2a2a" : "none",
          background: showForm ? "transparent" : "#66ffee",
          color: showForm ? "#888" : "#050505",
          fontWeight: 800, fontSize: "0.85rem", cursor: "pointer",
          fontFamily: "Syne, sans-serif", letterSpacing: "0.05em",
          boxShadow: showForm ? "none" : "0 0 30px rgba(102,255,238,0.2)",
        }}>
          {showForm ? "✕ CANCEL" : "+ POST LFG"}
        </button>
      </div>

      {/* LFG Form */}
      {showForm && (
        <div style={{ maxWidth: "680px", margin: "2rem auto", padding: "0 2rem", position: "relative", zIndex: 1 }}>
          {posted ? (
            <div style={{ border: "1px solid rgba(102,255,238,0.2)", borderRadius: "12px", padding: "2.5rem", textAlign: "center", background: "rgba(102,255,238,0.04)" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🎮</div>
              <div style={{ fontWeight: 800, color: "#66ffee", fontSize: "1.1rem", fontFamily: "Syne, sans-serif", letterSpacing: "0.05em" }}>LFG POST LIVE!</div>
              <div style={{ color: "#555", marginTop: "0.5rem", fontSize: "0.88rem" }}>Players can now find and join your squad.</div>
            </div>
          ) : (
            <div style={{ border: "1px solid #1a1a1a", borderRadius: "12px", padding: "2rem", background: "#0a0a0a" }}>
              <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", color: "#444", fontFamily: "Syne, sans-serif", marginBottom: "1.5rem" }}>POST LFG</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <input placeholder="Title (e.g. Looking for Valorant duo)" value={form.title} onChange={e => update("title", e.target.value)} style={inputStyle} />
                <div style={{ display: "flex", gap: "1rem" }}>
                  <input placeholder="Game" value={form.game} onChange={e => update("game", e.target.value)} style={{ ...inputStyle }} />
                  <input placeholder="Your Rank" value={form.rank} onChange={e => update("rank", e.target.value)} style={{ ...inputStyle }} />
                </div>
                <div style={{ display: "flex", gap: "1rem" }}>
                  <input placeholder="Mode (Ranked, Casual...)" value={form.mode} onChange={e => update("mode", e.target.value)} style={{ ...inputStyle }} />
                  <input placeholder="Region / City" value={form.region} onChange={e => update("region", e.target.value)} style={{ ...inputStyle }} />
                </div>
                <textarea placeholder="What are you looking for in a teammate?" value={form.desc} onChange={e => update("desc", e.target.value)} rows={3} style={{ ...inputStyle, resize: "vertical" }} />
                <button onClick={() => { if (form.title && form.game) setPosted(true); }} style={{ padding: "0.85rem", borderRadius: "8px", border: "none", background: "#66ffee", color: "#050505", fontWeight: 800, cursor: "pointer", fontFamily: "Syne, sans-serif", letterSpacing: "0.05em", fontSize: "0.85rem", boxShadow: "0 0 20px rgba(102,255,238,0.2)" }}>
                  POST LFG →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2.5rem 2rem", position: "relative", zIndex: 1 }}>

        {/* Filters */}
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" }}>
          {games.map(g => (
            <button key={g} onClick={() => setActiveGame(g)} style={{
              padding: "0.35rem 0.85rem", borderRadius: "999px", cursor: "pointer",
              fontSize: "0.78rem", fontFamily: "Syne, sans-serif", fontWeight: 600,
              border: activeGame === g ? "1px solid rgba(102,255,238,0.4)" : "1px solid #1a1a1a",
              background: activeGame === g ? "rgba(102,255,238,0.08)" : "transparent",
              color: activeGame === g ? "#66ffee" : "#555", transition: "all 0.15s",
            }}>{g}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}>
          {modes.map(m => (
            <button key={m} onClick={() => setActiveMode(m)} style={{
              padding: "0.35rem 0.85rem", borderRadius: "999px", cursor: "pointer",
              fontSize: "0.78rem", fontFamily: "Syne, sans-serif", fontWeight: 600,
              border: activeMode === m ? "1px solid rgba(185,255,102,0.4)" : "1px solid #1a1a1a",
              background: activeMode === m ? "rgba(185,255,102,0.08)" : "transparent",
              color: activeMode === m ? "#b9ff66" : "#555", transition: "all 0.15s",
            }}>{m}</button>
          ))}
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: "1px", border: "1px solid #1a1a1a", borderRadius: "12px", overflow: "hidden" }}>
          {filtered.map((squad, i) => (
            <div key={squad.id} style={{
              background: "#0a0a0a", padding: "1.5rem", cursor: "pointer", transition: "background 0.2s",
              borderRight: (i + 1) % 2 !== 0 ? "1px solid #1a1a1a" : "none",
              borderBottom: "1px solid #1a1a1a",
            }}
              onMouseEnter={e => e.currentTarget.style.background = "#0f0f0f"}
              onMouseLeave={e => e.currentTarget.style.background = "#0a0a0a"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                <div>
                  <div style={{ fontSize: "0.65rem", color: squad.accent, fontWeight: 700, marginBottom: "0.3rem", letterSpacing: "0.1em", fontFamily: "Syne, sans-serif", textShadow: `0 0 10px ${squad.accent}60` }}>{squad.game.toUpperCase()}</div>
                  <div style={{ fontWeight: 700, fontSize: "0.95rem", fontFamily: "Syne, sans-serif", color: "#ddd" }}>{squad.title}</div>
                </div>
                <span style={{
                  fontSize: "0.65rem", padding: "0.2rem 0.5rem", borderRadius: "4px", fontFamily: "Syne, sans-serif", fontWeight: 700, whiteSpace: "nowrap",
                  background: squad.tag === "Competitive" ? "rgba(255,80,80,0.1)" : "rgba(102,255,238,0.08)",
                  color: squad.tag === "Competitive" ? "#ff5050" : "#66ffee",
                  border: `1px solid ${squad.tag === "Competitive" ? "rgba(255,80,80,0.2)" : "rgba(102,255,238,0.2)"}`,
                }}>{squad.tag.toUpperCase()}</span>
              </div>

              <p style={{ fontSize: "0.82rem", color: "#555", lineHeight: 1.6, marginBottom: "1rem" }}>{squad.desc}</p>

              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "1.2rem" }}>
                {[squad.rank, squad.region, squad.mode].map(badge => (
                  <span key={badge} style={{ fontSize: "0.68rem", padding: "0.2rem 0.5rem", borderRadius: "4px", background: "#0d0d0d", color: "#444", border: "1px solid #1a1a1a", fontFamily: "Syne, sans-serif" }}>{badge}</span>
                ))}
                <span style={{ fontSize: "0.68rem", padding: "0.2rem 0.5rem", borderRadius: "4px", background: `${squad.accent}10`, color: squad.accent, border: `1px solid ${squad.accent}20`, fontFamily: "Syne, sans-serif" }}>
                  {squad.slots} SLOT{squad.slots > 1 ? "S" : ""} OPEN
                </span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: "0.78rem", color: "#444", fontFamily: "Syne, sans-serif" }}>by <span style={{ color: "#888" }}>{squad.user}</span></div>
                <button style={{ padding: "0.4rem 1rem", borderRadius: "6px", border: `1px solid ${squad.accent}40`, background: `${squad.accent}10`, color: squad.accent, fontWeight: 700, fontSize: "0.75rem", cursor: "pointer", fontFamily: "Syne, sans-serif", letterSpacing: "0.05em" }}>
                  JOIN →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}