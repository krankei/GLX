"use client";
import Navbar from "./components/Navbar";
import { useState } from "react";

const games = ["All", "Valorant", "BGMI", "Free Fire", "CS2", "FIFA 25", "GTA Online", "Minecraft", "Apex Legends"];

const squads = [
  { id: 1, game: "Valorant", title: "Looking for Radiant duo", user: "xkratos99", rank: "Diamond 2", region: "Delhi NCR", mode: "Ranked", slots: 1, desc: "Main Jett/Reyna, looking for a serious duo for ranked grind. 18+ only, must have mic.", tag: "Competitive" },
  { id: 2, game: "BGMI", title: "Squad for Conqueror push", user: "bgmi_beast", rank: "Ace", region: "Mumbai", mode: "Squad", slots: 2, desc: "Daily player, 5+ KD. Looking for 2 more for conqueror push this season.", tag: "Competitive" },
  { id: 3, game: "Minecraft", title: "SMP server members needed", user: "craftking", rank: "N/A", region: "Online", mode: "Survival", slots: 4, desc: "Starting a new vanilla SMP. Chill vibes only, no griefing. All ages welcome.", tag: "Casual" },
  { id: 4, game: "CS2", title: "5-stack for Premier", user: "headshot_hs", rank: "13,400 ELO", region: "Bangalore", mode: "Premier", slots: 3, desc: "High ELO player looking for 3 more to build a consistent 5-stack. Voice comms required.", tag: "Competitive" },
  { id: 5, game: "Apex Legends", title: "Chill ranked sessions", user: "apex_chill", rank: "Platinum", region: "Hyderabad", mode: "Ranked", slots: 2, desc: "Looking for chill teammates for ranked. No toxicity, just vibes and wins.", tag: "Casual" },
  { id: 6, game: "FIFA 25", title: "FUT Champions squad", user: "fut_god", rank: "Elite", region: "Online", mode: "FUT", slots: 1, desc: "Elite rank player, need 1 more for weekend league games. Must know meta.", tag: "Competitive" },
  { id: 7, game: "GTA Online", title: "Heist crew wanted", user: "gta_heist", rank: "N/A", region: "Online", mode: "Heist", slots: 3, desc: "Running all heists from start. New players welcome, just be active and communicative.", tag: "Casual" },
  { id: 8, game: "Free Fire", title: "BR Rank push to Heroic", user: "ff_sniper", rank: "Diamond", region: "Chennai", mode: "BR Ranked", slots: 2, desc: "Consistent player aiming for Heroic this season. Need 2 reliable squadmates.", tag: "Competitive" },
];

const modes = ["All", "Competitive", "Casual"];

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

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "var(--bg)", color: "var(--text)" }}>

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <div style={{ borderBottom: "1px solid var(--border)", padding: "3rem 2rem", textAlign: "center" }}>
        <div style={{
          display: "inline-block", padding: "0.3rem 1rem", borderRadius: "999px",
          border: "1px solid var(--border)", fontSize: "0.8rem",
          color: "var(--accent)", marginBottom: "1rem", letterSpacing: "0.05em",
        }}>🎮 FIND YOUR SQUAD</div>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>
          Find Gamers. Build Squads.
        </h1>
        <p style={{ color: "var(--muted)", maxWidth: "500px", margin: "0 auto 1.5rem", lineHeight: 1.6 }}>
          Connect with players in your city or online. Find your ranked duo, chill squad, or heist crew.
        </p>
        <button onClick={() => setShowForm(!showForm)} style={{
          padding: "0.85rem 2rem", borderRadius: "10px", border: "none",
          background: "var(--accent)", color: "#0d0d0d", fontWeight: 700,
          fontSize: "0.95rem", cursor: "pointer", fontFamily: "var(--font-syne)",
        }}>
          {showForm ? "Cancel" : "+ Post Your LFG"}
        </button>
      </div>

      {/* Post LFG Form */}
      {showForm && (
        <div style={{ maxWidth: "680px", margin: "2rem auto", padding: "0 2rem" }}>
          {posted ? (
            <div style={{
              background: "rgba(185,255,102,0.1)", border: "1px solid rgba(185,255,102,0.3)",
              borderRadius: "14px", padding: "2rem", textAlign: "center",
            }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🎮</div>
              <div style={{ fontWeight: 700, color: "var(--accent)", fontSize: "1.1rem" }}>LFG Post Live!</div>
              <div style={{ color: "var(--muted)", marginTop: "0.4rem", fontSize: "0.9rem" }}>Players can now find and join your squad.</div>
            </div>
          ) : (
            <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "14px", padding: "1.5rem" }}>
              <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>Post LFG</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <input placeholder="Title (e.g. Looking for Valorant duo)" value={form.title}
                  onChange={e => update("title", e.target.value)}
                  style={{ padding: "0.75rem 1rem", borderRadius: "10px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontFamily: "var(--font-dm)", outline: "none" }} />
                <div style={{ display: "flex", gap: "1rem" }}>
                  <input placeholder="Game" value={form.game} onChange={e => update("game", e.target.value)}
                    style={{ flex: 1, padding: "0.75rem 1rem", borderRadius: "10px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontFamily: "var(--font-dm)", outline: "none" }} />
                  <input placeholder="Your Rank" value={form.rank} onChange={e => update("rank", e.target.value)}
                    style={{ flex: 1, padding: "0.75rem 1rem", borderRadius: "10px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontFamily: "var(--font-dm)", outline: "none" }} />
                </div>
                <div style={{ display: "flex", gap: "1rem" }}>
                  <input placeholder="Mode (Ranked, Casual...)" value={form.mode} onChange={e => update("mode", e.target.value)}
                    style={{ flex: 1, padding: "0.75rem 1rem", borderRadius: "10px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontFamily: "var(--font-dm)", outline: "none" }} />
                  <input placeholder="Region / City" value={form.region} onChange={e => update("region", e.target.value)}
                    style={{ flex: 1, padding: "0.75rem 1rem", borderRadius: "10px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontFamily: "var(--font-dm)", outline: "none" }} />
                </div>
                <textarea placeholder="Describe what you're looking for..." value={form.desc}
                  onChange={e => update("desc", e.target.value)} rows={3}
                  style={{ padding: "0.75rem 1rem", borderRadius: "10px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontFamily: "var(--font-dm)", outline: "none", resize: "vertical" }} />
                <button onClick={() => { if (form.title && form.game) setPosted(true); }} style={{
                  padding: "0.85rem", borderRadius: "10px", border: "none",
                  background: "var(--accent)", color: "#0d0d0d", fontWeight: 700,
                  cursor: "pointer", fontFamily: "var(--font-syne)",
                }}>Post LFG</button>
              </div>
            </div>
          )}
        </div>
      )}

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem" }}>

        {/* Filters */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {games.map(g => (
              <button key={g} onClick={() => setActiveGame(g)} style={{
                padding: "0.4rem 0.9rem", borderRadius: "999px",
                border: "1px solid",
                borderColor: activeGame === g ? "var(--accent)" : "var(--border)",
                background: activeGame === g ? "rgba(185,255,102,0.1)" : "transparent",
                color: activeGame === g ? "var(--accent)" : "var(--muted)",
                cursor: "pointer", fontSize: "0.85rem", fontFamily: "var(--font-dm)",
              }}>{g}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: "0.5rem", marginLeft: "auto" }}>
            {modes.map(m => (
              <button key={m} onClick={() => setActiveMode(m)} style={{
                padding: "0.4rem 0.9rem", borderRadius: "999px",
                border: "1px solid",
                borderColor: activeMode === m ? "var(--accent)" : "var(--border)",
                background: activeMode === m ? "rgba(185,255,102,0.1)" : "transparent",
                color: activeMode === m ? "var(--accent)" : "var(--muted)",
                cursor: "pointer", fontSize: "0.85rem", fontFamily: "var(--font-dm)",
              }}>{m}</button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1rem" }}>
          {filtered.map(squad => (
            <div key={squad.id} style={{
              background: "var(--card)", border: "1px solid var(--border)",
              borderRadius: "14px", padding: "1.4rem", cursor: "pointer", transition: "border-color 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "var(--accent)", fontWeight: 600, marginBottom: "0.3rem", letterSpacing: "0.05em" }}>
                    {squad.game.toUpperCase()}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "1rem" }}>{squad.title}</div>
                </div>
                <span style={{
                  fontSize: "0.7rem", padding: "0.25rem 0.6rem", borderRadius: "999px",
                  background: squad.tag === "Competitive" ? "rgba(255,100,100,0.1)" : "rgba(100,200,255,0.1)",
                  color: squad.tag === "Competitive" ? "#ff6464" : "#64c8ff",
                  border: `1px solid ${squad.tag === "Competitive" ? "rgba(255,100,100,0.3)" : "rgba(100,200,255,0.3)"}`,
                  whiteSpace: "nowrap",
                }}>{squad.tag}</span>
              </div>

              <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.6, marginBottom: "1rem" }}>{squad.desc}</p>

              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
                {[squad.rank, squad.region, squad.mode].map(badge => (
                  <span key={badge} style={{
                    fontSize: "0.75rem", padding: "0.2rem 0.6rem", borderRadius: "6px",
                    background: "#1e1e1e", color: "var(--muted)", border: "1px solid var(--border)",
                  }}>{badge}</span>
                ))}
                <span style={{
                  fontSize: "0.75rem", padding: "0.2rem 0.6rem", borderRadius: "6px",
                  background: "rgba(185,255,102,0.1)", color: "var(--accent)", border: "1px solid rgba(185,255,102,0.2)",
                }}>
                  {squad.slots} slot{squad.slots > 1 ? "s" : ""} open
                </span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: "0.82rem", color: "var(--muted)" }}>by <span style={{ color: "var(--text)" }}>{squad.user}</span></div>
                <button style={{
                  padding: "0.45rem 1rem", borderRadius: "8px", border: "none",
                  background: "var(--accent)", color: "#0d0d0d",
                  fontWeight: 700, fontSize: "0.8rem", cursor: "pointer",
                  fontFamily: "var(--font-syne)",
                }}>Join Squad</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}