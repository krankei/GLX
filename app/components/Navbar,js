"use client";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: "/listings", label: "Browse" },
    { href: "/sell", label: "Sell" },
    { href: "/squad", label: "Find Squad" },
  ];

  return (
    <nav style={{
      borderBottom: "1px solid var(--border)",
      padding: "0 2rem",
      height: "64px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      backgroundColor: "rgba(8,8,8,0.85)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      zIndex: 100,
    }}>
      {/* Logo */}
      <a href="/" style={{ textDecoration: "none", color: "var(--text)" }}>
        <span style={{
          fontSize: "1.5rem",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          fontFamily: "Syne, sans-serif",
        }}>
          GL<span style={{
            color: "var(--accent)",
            textShadow: "0 0 20px rgba(185,255,102,0.4)",
          }}>X</span>
        </span>
      </a>

      {/* Links */}
      <div style={{ display: "flex", gap: "0.25rem" }}>
        {links.map(link => {
          const active = pathname === link.href;
          return (
            <a key={link.href} href={link.href} style={{
              padding: "0.45rem 1rem",
              borderRadius: "8px",
              fontSize: "0.88rem",
              fontWeight: active ? 600 : 400,
              color: active ? "var(--accent)" : "var(--text2)",
              backgroundColor: active ? "var(--accent-dim)" : "transparent",
              textDecoration: "none",
              transition: "all 0.15s",
              fontFamily: "Syne, sans-serif",
              border: active ? "1px solid var(--accent-border)" : "1px solid transparent",
            }}
              onMouseEnter={e => {
                if (!active) {
                  e.currentTarget.style.color = "var(--text)";
                  e.currentTarget.style.backgroundColor = "var(--card)";
                }
              }}
              onMouseLeave={e => {
                if (!active) {
                  e.currentTarget.style.color = "var(--text2)";
                  e.currentTarget.style.backgroundColor = "transparent";
                }
              }}
            >{link.label}</a>
          );
        })}
      </div>

      {/* Auth Buttons */}
      <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
        <button
          onClick={() => router.push("/login")}
          style={{
            padding: "0.5rem 1.1rem",
            borderRadius: "8px",
            border: "1px solid var(--border-hover)",
            background: "transparent",
            color: "var(--text2)",
            cursor: "pointer",
            fontFamily: "Syne, sans-serif",
            fontSize: "0.85rem",
            fontWeight: 600,
            transition: "all 0.15s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = "var(--accent-border)";
            e.currentTarget.style.color = "var(--text)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = "var(--border-hover)";
            e.currentTarget.style.color = "var(--text2)";
          }}
        >Login</button>
        <button
          onClick={() => router.push("/login")}
          style={{
            padding: "0.5rem 1.1rem",
            borderRadius: "8px",
            border: "none",
            background: "var(--accent)",
            color: "#0d0d0d",
            cursor: "pointer",
            fontWeight: 700,
            fontFamily: "Syne, sans-serif",
            fontSize: "0.85rem",
            boxShadow: "0 0 16px rgba(185,255,102,0.2)",
            transition: "box-shadow 0.15s",
          }}
          onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 24px rgba(185,255,102,0.4)"}
          onMouseLeave={e => e.currentTarget.style.boxShadow = "0 0 16px rgba(185,255,102,0.2)"}
        >Sign Up</button>
      </div>
    </nav>
  );
}