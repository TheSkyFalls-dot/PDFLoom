"use client";

import { useState, useRef, ChangeEvent, DragEvent } from "react";

type Mode = "every" | "ranges";
type SplitStatus = "idle" | "splitting" | "done" | "error";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export default function SplitCard() {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<Mode>("every");
  const [ranges, setRanges] = useState<string>("");
  const [status, setStatus] = useState<SplitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  /* ── File handling ── */
  const setValidFile = (f: File) => {
    if (!f.name.toLowerCase().endsWith(".pdf")) {
      setErrorMsg("Only PDF files are accepted.");
      setStatus("error");
      return;
    }
    setFile(f);
    setStatus("idle");
    setErrorMsg("");
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) setValidFile(dropped);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    if (picked) setValidFile(picked);
    e.target.value = "";
  };

  /* ── Split ── */
  const handleSplit = async () => {
    if (!file) return;

    if (mode === "ranges" && !ranges.trim()) {
      setErrorMsg("Please enter page ranges, e.g. 1-3, 5, 7-9");
      setStatus("error");
      return;
    }

    setStatus("splitting");
    setErrorMsg("");

    try {
      const form = new FormData();
      form.append("file", file);
      form.append("mode", mode);
      if (mode === "ranges") form.append("ranges", ranges);

      const res = await fetch(`${API_URL}/split`, { method: "POST", body: form });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { detail?: string }).detail ?? "Split failed.");
      }

      const blob = await res.blob();
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement("a");
      a.href     = url;
      a.download = file.name.replace(".pdf", "_split.zip");
      a.click();
      URL.revokeObjectURL(url);

      setStatus("done");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const reset = () => {
    setFile(null);
    setRanges("");
    setStatus("idle");
    setErrorMsg("");
  };

  const canSplit = !!file && status !== "splitting";

  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: 24,
      padding: 28,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 24px 48px rgba(0,0,0,0.4)",
    }}>

      {/* ── Drop zone ── */}
      <div
        onClick={() => !file && inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        style={{
          border: `1.5px dashed ${isDragOver ? "var(--purple)" : file ? "rgba(124,58,237,0.3)" : "var(--border-light)"}`,
          borderRadius: 14,
          padding: "28px 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          cursor: file ? "default" : "pointer",
          background: isDragOver ? "rgba(124,58,237,0.07)" : file ? "rgba(124,58,237,0.04)" : "transparent",
          transition: "all 0.2s ease",
        }}
      >
        {file ? (
          /* File preview */
          <div style={{ display: "flex", alignItems: "center", gap: 12, width: "100%" }}>
            <div style={{
              width: 40, height: 46,
              background: "var(--purple-soft)",
              border: "1px solid rgba(124,58,237,0.25)",
              borderRadius: 7,
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                  stroke="var(--purple-light)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 2v6h6" stroke="var(--purple-light)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {file.name}
              </p>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); reset(); }}
              style={{
                background: "none", border: "none", cursor: "pointer",
                padding: 6, borderRadius: 6, color: "var(--text-muted)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#f87171"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)"; }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        ) : (
          /* Empty state */
          <>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--border)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                  stroke="var(--text-muted)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="17 8 12 3 7 8"
                  stroke="var(--text-muted)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="3" x2="12" y2="15"
                  stroke="var(--text-muted)" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </div>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>
                Drop a PDF here or <span style={{ color: "var(--purple-light)" }}>browse</span>
              </p>
              <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>
                Single PDF file only
              </p>
            </div>
          </>
        )}
        <input ref={inputRef} type="file" accept=".pdf,application/pdf" onChange={handleInputChange} style={{ display: "none" }}/>
      </div>

      {/* ── Mode toggle ── */}
      <div>
        <p style={{ fontSize: 11, fontWeight: 500, color: "var(--text-muted)", letterSpacing: "0.5px", marginBottom: 8 }}>
          SPLIT MODE
        </p>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8,
        }}>
          {([
            { value: "every", label: "Every Page", desc: "One PDF per page" },
            { value: "ranges", label: "Custom Ranges", desc: "e.g. 1-3, 5, 7-9" },
          ] as { value: Mode; label: string; desc: string }[]).map(({ value, label, desc }) => (
            <button
              key={value}
              onClick={() => setMode(value)}
              style={{
                padding: "12px 14px",
                borderRadius: 10,
                border: `1px solid ${mode === value ? "rgba(124,58,237,0.4)" : "var(--border)"}`,
                background: mode === value ? "rgba(124,58,237,0.1)" : "var(--surface)",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.18s ease",
              }}
            >
              <p style={{ fontSize: 13, fontWeight: 500, color: mode === value ? "var(--purple-light)" : "var(--text)" }}>
                {label}
              </p>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ── Ranges input ── */}
      {mode === "ranges" && (
        <div>
          <p style={{ fontSize: 11, fontWeight: 500, color: "var(--text-muted)", letterSpacing: "0.5px", marginBottom: 8 }}>
            PAGE RANGES
          </p>
          <input
            type="text"
            value={ranges}
            onChange={(e) => setRanges(e.target.value)}
            placeholder="e.g. 1-3, 5, 7-9"
            style={{
              width: "100%",
              padding: "11px 14px",
              borderRadius: 10,
              border: "1px solid var(--border-light)",
              background: "rgba(255,255,255,0.03)",
              color: "var(--text)",
              fontSize: 13,
              fontFamily: "inherit",
              outline: "none",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(124,58,237,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border-light)")}
          />
          <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 6 }}>
            Separate ranges with commas. Each range becomes its own PDF in the ZIP.
          </p>
        </div>
      )}

      {/* ── Error ── */}
      {status === "error" && errorMsg && (
        <div style={{
          fontSize: 12, color: "#fca5a5",
          background: "rgba(239,68,68,0.08)",
          border: "1px solid rgba(239,68,68,0.15)",
          borderRadius: 8, padding: "9px 12px",
        }}>
          {errorMsg}
        </div>
      )}

      {/* ── Success ── */}
      {status === "done" && (
        <div style={{
          fontSize: 12, color: "#86efac",
          background: "rgba(34,197,94,0.08)",
          border: "1px solid rgba(34,197,94,0.15)",
          borderRadius: 8, padding: "9px 12px",
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="#86efac" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Download started — your ZIP is ready.
        </div>
      )}

      {/* ── Split button ── */}
      <button
        onClick={status === "done" ? reset : handleSplit}
        disabled={!canSplit}
        style={{
          width: "100%",
          padding: "13px 0",
          borderRadius: 12,
          border: "none",
          cursor: canSplit ? "pointer" : "not-allowed",
          fontFamily: "inherit",
          fontSize: 14,
          fontWeight: 500,
          letterSpacing: "-0.1px",
          color: "white",
          background: status === "splitting"
            ? "rgba(124,58,237,0.5)"
            : status === "done"
            ? "rgba(34,197,94,0.6)"
            : !file
            ? "rgba(124,58,237,0.25)"
            : "var(--purple)",
          transition: "background 0.2s",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          boxShadow: canSplit && status === "idle" ? "0 0 20px rgba(124,58,237,0.35)" : "none",
        }}
        onMouseEnter={(e) => {
          if (canSplit && status === "idle")
            (e.currentTarget as HTMLButtonElement).style.background = "#6d28d9";
        }}
        onMouseLeave={(e) => {
          if (canSplit && status === "idle")
            (e.currentTarget as HTMLButtonElement).style.background = "var(--purple)";
        }}
      >
        {status === "splitting" && <span className="spinner"/>}
        {status === "idle" && (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M16 3h5v5M8 21H3v-5M21 3l-7 7M3 21l7-7"
              stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
        {status === "idle"      && (!file ? "Upload a PDF first" : "Split PDF")}
        {status === "splitting" && "Splitting…"}
        {status === "done"      && "Split another"}
        {status === "error"     && "Try again"}
      </button>
    </div>
  );
}
