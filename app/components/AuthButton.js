"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function AuthButton() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (loading) return <div style={{ width: "120px" }} />;

  if (user) return (
    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
      <div style={{ padding: "0.4rem 0.9rem", borderRadius: "6px", border: "1px solid rgba(185,255,102,0.2)", background: "rgba(185,255,102,0.05)", fontSize: "0.78rem", color: "#b9ff66", fontFamily: "Syne, sans-serif", fontWeight: 700, letterSpacing: "0.05em" }}>
        {user.user_metadata?.username || user.email?.split("@")[0] || "GAMER"}
      </div>
      <button onClick={handleLogout} style={{ padding: "0.4rem 0.9rem", borderRadius: "6px", border: "1px solid #2a2a2a", background: "transparent", color: "#555", cursor: "pointer", fontFamily: "Syne, sans-serif", fontSize: "0.78rem", fontWeight: 600 }}>LOGOUT</button>
    </div>
  );

  return (
    <div style={{ display: "flex", gap: "0.6rem" }}>
      <button onClick={() => router.push("/login")} style={{ padding: "0.5rem 1.1rem", borderRadius: "6px", border: "1px solid #2a2a2a", background: "transparent", color: "#888", cursor: "pointer", fontFamily: "Syne, sans-serif", fontSize: "0.82rem", fontWeight: 600 }}>Login</button>
      <button onClick={() => router.push("/login")} style={{ padding: "0.5rem 1.1rem", borderRadius: "6px", border: "1px solid rgba(185,255,102,0.4)", background: "rgba(185,255,102,0.08)", color: "#b9ff66", cursor: "pointer", fontWeight: 700, fontFamily: "Syne, sans-serif", fontSize: "0.82rem" }}>Sign Up</button>
    </div>
  );
}