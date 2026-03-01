"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import LogoSVG from "./LogoSVG";

const tabs = [
  { label: "Merge", href: "/" },
  { label: "Split", href: "/split" },
  { label: "Compress", href: "/#" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [convertOpen, setConvertOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  return (
    <nav
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
        padding: "14px 36px",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        background: "rgba(10,10,15,0.7)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* ── Left: Logo ── */}
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", flexShrink: 0 }}>
        <LogoSVG size={30} />
        <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.3px", color: "var(--text)" }}>
          PDFLoom
        </span>
        <span style={{
          fontSize: 10, fontWeight: 500,
          color: "var(--purple-light)",
          background: "var(--purple-soft)",
          border: "1px solid rgba(168,85,247,0.2)",
          padding: "2px 7px", borderRadius: 100, letterSpacing: "0.3px",
          whiteSpace: "nowrap",
        }}>
          BETA
        </span>
      </Link>

      {/* ── Center: tabs + dropdowns ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>

        {/* Tab switcher */}
        <div style={{
          display: "flex", alignItems: "center",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 10, padding: 3, gap: 2,
        }}>
          {tabs.map(({ label, href }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} style={{
                fontSize: 13, fontWeight: 500,
                padding: "5px 14px", borderRadius: 7,
                textDecoration: "none", transition: "all 0.18s ease",
                color: active ? "var(--text)" : "var(--text-muted)",
                background: active ? "rgba(124,58,237,0.2)" : "transparent",
                border: active ? "1px solid rgba(124,58,237,0.25)" : "1px solid transparent",
                whiteSpace: "nowrap",
              }}>
                {label}
              </Link>
            );
          })}
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 18, background: "var(--border)", margin: "0 6px" }} />

        {/* Convert PDF dropdown */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => { setConvertOpen(o => !o); setToolsOpen(false); }}
            style={{
              display: "flex", alignItems: "center", gap: 5,
              background: "none", border: "none", cursor: "pointer",
              fontSize: 13, fontWeight: 400, fontFamily: "inherit",
              color: convertOpen ? "var(--text)" : "var(--text-muted)",
              transition: "color 0.2s", padding: "0 2px", whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
            onMouseLeave={(e) => { if (!convertOpen) (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
          >
            Convert PDF
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
              style={{ transition: "transform 0.2s", transform: convertOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {convertOpen && (
            <div onMouseLeave={() => setConvertOpen(false)} style={{
              position: "absolute", top: "calc(100% + 10px)", left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(18,18,26,0.95)",
              border: "1px solid var(--border-light)",
              borderRadius: 12, padding: 6,
              backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
              boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
              minWidth: 180, zIndex: 200,
            }}>
              {["PDF to Word", "PDF to Excel", "PDF to JPG", "PDF to PNG", "Word to PDF", "JPG to PDF"].map((item) => (
                <a key={item} href="#" style={{
                  display: "block", padding: "8px 12px", borderRadius: 8,
                  fontSize: 13, color: "var(--text-muted)", textDecoration: "none",
                  transition: "all 0.15s", whiteSpace: "nowrap",
                }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--text)";
                    (e.currentTarget as HTMLElement).style.background = "var(--surface-hover)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* All PDF Tools dropdown */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => { setToolsOpen(o => !o); setConvertOpen(false); }}
            style={{
              display: "flex", alignItems: "center", gap: 5,
              background: "none", border: "none", cursor: "pointer",
              fontSize: 13, fontWeight: 400, fontFamily: "inherit",
              color: toolsOpen ? "var(--text)" : "var(--text-muted)",
              transition: "color 0.2s", padding: "0 2px", whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
            onMouseLeave={(e) => { if (!toolsOpen) (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
          >
            All PDF Tools
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
              style={{ transition: "transform 0.2s", transform: toolsOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {toolsOpen && (
            <div onMouseLeave={() => setToolsOpen(false)} style={{
              position: "absolute", top: "calc(100% + 10px)", left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(18,18,26,0.95)",
              border: "1px solid var(--border-light)",
              borderRadius: 12, padding: 6,
              backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
              boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
              minWidth: 200, zIndex: 200,
            }}>
              {[
                { label: "Merge PDF",    icon: "⊕" },
                { label: "Split PDF",    icon: "✂" },
                { label: "Compress PDF", icon: "◈" },
                { label: "Rotate PDF",   icon: "↻" },
                { label: "Watermark",    icon: "◇" },
                { label: "Protect PDF",  icon: "⊙" },
                { label: "Unlock PDF",   icon: "◎" },
              ].map(({ label, icon }) => (
                <a key={label} href="#" style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "8px 12px", borderRadius: 8,
                  fontSize: 13, color: "var(--text-muted)", textDecoration: "none",
                  transition: "all 0.15s",
                }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--text)";
                    (e.currentTarget as HTMLElement).style.background = "var(--surface-hover)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  <span style={{ fontSize: 14, color: "var(--purple-light)" }}>{icon}</span>
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Right: GitHub + Docs ── */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 24 }}>
        {["GitHub", "Docs"].map((label) => (
          <a key={label} href="#" style={{
            fontSize: 13, fontWeight: 400,
            color: "var(--text-muted)", textDecoration: "none", transition: "color 0.2s",
          }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text)")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}