"use client";

import { useState } from "react";

const upcomingTools = [
  { icon: "◈", label: "Compress PDF",  desc: "Reduce file size without losing quality" },
  { icon: "↻", label: "Rotate PDF",    desc: "Rotate pages to any orientation" },
  { icon: "◇", label: "Watermark",     desc: "Add text or image watermarks" },
  { icon: "⊙", label: "Protect PDF",   desc: "Password protect your documents" },
  { icon: "◎", label: "Unlock PDF",    desc: "Remove password from PDFs" },
  { icon: "⊞", label: "PDF to Word",   desc: "Convert PDF into editable Word docs" },
];

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleNotify = () => {
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section style={{ width: "100%", maxWidth: 560, display: "flex", flexDirection: "column", gap: 20 }}>

      {/* Header */}
      <div style={{ textAlign: "center" }}>
        <span style={{
          fontSize: 11, fontWeight: 500, letterSpacing: "1.5px",
          textTransform: "uppercase" as const, color: "var(--purple-light)",
        }}>
          What&apos;s next
        </span>
        <h2 style={{
          fontSize: 22, fontWeight: 300, letterSpacing: "-0.8px",
          color: "var(--text)", marginTop: 6,
        }}>
          More tools <strong style={{ fontWeight: 600 }}>coming soon.</strong>
        </h2>
      </div>

      {/* Tool cards grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {upcomingTools.map(({ icon, label, desc }) => (
          <div key={label} style={{
            position: "relative",
            padding: "14px 16px",
            borderRadius: 14,
            background: "var(--surface)",
            border: "1px solid var(--border)",
            display: "flex", alignItems: "flex-start", gap: 12,
            overflow: "hidden",
          }}>
            {/* Blurred content */}
            <div style={{ filter: "blur(1.5px)", opacity: 0.45, display: "flex", alignItems: "flex-start", gap: 12, flex: 1 }}>
              <span style={{ fontSize: 18, color: "var(--purple-light)", flexShrink: 0, marginTop: 1 }}>
                {icon}
              </span>
              <div>
                <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{label}</p>
                <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3, lineHeight: 1.4 }}>{desc}</p>
              </div>
            </div>

            {/* Lock badge */}
            <div style={{
              position: "absolute", top: 10, right: 10,
              background: "rgba(124,58,237,0.15)",
              border: "1px solid rgba(124,58,237,0.2)",
              borderRadius: 100, padding: "2px 8px",
              display: "flex", alignItems: "center", gap: 4,
            }}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="11" width="18" height="11" rx="2" stroke="var(--purple-light)" strokeWidth="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="var(--purple-light)" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span style={{ fontSize: 9, fontWeight: 500, color: "var(--purple-light)", letterSpacing: "0.3px" }}>
                SOON
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Notify input */}
      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 16, padding: "18px 20px",
        display: "flex", flexDirection: "column", gap: 12,
      }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>Get notified when they launch</p>
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>No spam. Just one email when new tools go live.</p>
        </div>

        {submitted ? (
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            fontSize: 13, color: "#86efac",
            background: "rgba(34,197,94,0.08)",
            border: "1px solid rgba(34,197,94,0.15)",
            borderRadius: 10, padding: "10px 14px",
          }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M20 6L9 17l-5-5" stroke="#86efac" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            You&apos;re on the list!
          </div>
        ) : (
          <div style={{ display: "flex", gap: 8 }}>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleNotify()}
              style={{
                flex: 1, padding: "10px 14px",
                borderRadius: 10,
                border: "1px solid var(--border-light)",
                background: "rgba(255,255,255,0.03)",
                color: "var(--text)", fontSize: 13,
                fontFamily: "inherit", outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(124,58,237,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border-light)")}
            />
            <button
              onClick={handleNotify}
              style={{
                padding: "10px 18px", borderRadius: 10,
                border: "none", cursor: "pointer",
                background: "var(--purple)", color: "white",
                fontSize: 13, fontWeight: 500, fontFamily: "inherit",
                transition: "background 0.2s",
                boxShadow: "0 0 16px rgba(124,58,237,0.3)",
                whiteSpace: "nowrap" as const,
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#6d28d9")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "var(--purple)")}
            >
              Notify me
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
