"use client";

import { useState, useRef, useCallback, DragEvent, ChangeEvent } from "react";
import FileItem from "./FileItem";

type MergeStatus = "idle" | "merging" | "done" | "error";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export default function MergeCard() {
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<MergeStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [isDragOver, setIsDragOver] = useState<boolean>(false);

  // For drag-to-reorder
  const dragIndex = useRef<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  /* ── File helpers ── */
  const addFiles = useCallback((incoming: File[]) => {
    const pdfs = incoming.filter((f) => f.type === "application/pdf" || f.name.endsWith(".pdf"));
    if (pdfs.length !== incoming.length) {
      setErrorMsg("Only PDF files are accepted.");
      setStatus("error");
    }
    setFiles((prev) => {
      const names = new Set(prev.map((f) => f.name));
      return [...prev, ...pdfs.filter((f) => !names.has(f.name))];
    });
  }, []);

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setStatus("idle");
  }, []);

  /* ── Drop zone ── */
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    addFiles(Array.from(e.dataTransfer.files));
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) addFiles(Array.from(e.target.files));
    e.target.value = "";
  };

  /* ── Reorder by drag ── */
  const handleItemDragStart = (index: number) => {
    dragIndex.current = index;
  };

  const handleItemDragOver = (index: number) => {
    setOverIndex(index);
  };

  const handleItemDragEnd = () => {
    if (dragIndex.current !== null && overIndex !== null && dragIndex.current !== overIndex) {
      setFiles((prev) => {
        const next = [...prev];
        const [moved] = next.splice(dragIndex.current!, 1);
        next.splice(overIndex, 0, moved);
        return next;
      });
    }
    dragIndex.current = null;
    setOverIndex(null);
  };

  /* ── Merge ── */
  const handleMerge = async () => {
    if (files.length < 2) {
      setErrorMsg("Add at least 2 PDF files to merge.");
      setStatus("error");
      return;
    }

    setStatus("merging");
    setErrorMsg("");

    try {
      const form = new FormData();
      files.forEach((f) => form.append("files", f));

      const res = await fetch(`${API_URL}/merge`, { method: "POST", body: form });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { detail?: string }).detail ?? "Merge failed.");
      }

      const blob = await res.blob();
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement("a");
      a.href     = url;
      a.download = "merged.pdf";
      a.click();
      URL.revokeObjectURL(url);

      setStatus("done");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const reset = () => {
    setFiles([]);
    setStatus("idle");
    setErrorMsg("");
  };

  /* ── Render ── */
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
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        style={{
          border: `1.5px dashed ${isDragOver ? "var(--purple)" : "var(--border-light)"}`,
          borderRadius: 14,
          padding: "32px 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          cursor: "pointer",
          background: isDragOver ? "rgba(124,58,237,0.07)" : "transparent",
          transition: "all 0.2s ease",
        }}
      >
        {/* Upload icon */}
        <div style={{
          width: 44, height: 44,
          borderRadius: 12,
          background: isDragOver ? "var(--purple-soft)" : "rgba(255,255,255,0.04)",
          border: `1px solid ${isDragOver ? "rgba(124,58,237,0.3)" : "var(--border)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s ease",
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
              stroke={isDragOver ? "var(--purple-light)" : "var(--text-muted)"}
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="17 8 12 3 7 8"
              stroke={isDragOver ? "var(--purple-light)" : "var(--text-muted)"}
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="12" y1="3" x2="12" y2="15"
              stroke={isDragOver ? "var(--purple-light)" : "var(--text-muted)"}
              strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </div>

        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>
            Drop PDFs here or{" "}
            <span style={{ color: "var(--purple-light)" }}>browse</span>
          </p>
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>
            Add multiple files · drag to reorder
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          multiple
          onChange={handleInputChange}
          style={{ display: "none" }}
        />
      </div>

      {/* ── File list ── */}
      {files.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 500, letterSpacing: "0.5px" }}>
              {files.length} FILE{files.length > 1 ? "S" : ""}
            </span>
            <button
              onClick={reset}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontSize: 11, color: "var(--text-muted)", padding: "2px 6px",
                borderRadius: 6, transition: "color 0.15s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#f87171")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)")}
            >
              Clear all
            </button>
          </div>

          {files.map((file, i) => (
            <FileItem
              key={`${file.name}-${i}`}
              file={file}
              index={i}
              onRemove={removeFile}
              onDragStart={handleItemDragStart}
              onDragOver={handleItemDragOver}
              onDragEnd={handleItemDragEnd}
              isDragging={dragIndex.current === i}
              isOver={overIndex === i}
            />
          ))}
        </div>
      )}

      {/* ── Error ── */}
      {status === "error" && errorMsg && (
        <div style={{
          fontSize: 12,
          color: "#fca5a5",
          background: "rgba(239,68,68,0.08)",
          border: "1px solid rgba(239,68,68,0.15)",
          borderRadius: 8,
          padding: "9px 12px",
        }}>
          {errorMsg}
        </div>
      )}

      {/* ── Success ── */}
      {status === "done" && (
        <div style={{
          fontSize: 12,
          color: "#86efac",
          background: "rgba(34,197,94,0.08)",
          border: "1px solid rgba(34,197,94,0.15)",
          borderRadius: 8,
          padding: "9px 12px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="#86efac" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Download started — your merged PDF is ready.
        </div>
      )}

      {/* ── Merge button ── */}
      <button
        onClick={status === "done" ? reset : handleMerge}
        disabled={status === "merging" || files.length < 2}
        style={{
          width: "100%",
          padding: "13px 0",
          borderRadius: 12,
          border: "none",
          cursor: files.length < 2 || status === "merging" ? "not-allowed" : "pointer",
          fontFamily: "inherit",
          fontSize: 14,
          fontWeight: 500,
          letterSpacing: "-0.1px",
          color: "white",
          background: status === "merging"
            ? "rgba(124,58,237,0.5)"
            : status === "done"
            ? "rgba(34,197,94,0.6)"
            : files.length < 2
            ? "rgba(124,58,237,0.25)"
            : "var(--purple)",
          transition: "background 0.2s, transform 0.15s",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          boxShadow: files.length >= 2 && status === "idle"
            ? "0 0 20px rgba(124,58,237,0.35)"
            : "none",
        }}
        onMouseEnter={(e) => {
          if (files.length >= 2 && status === "idle") {
            (e.currentTarget as HTMLButtonElement).style.background = "#6d28d9";
          }
        }}
        onMouseLeave={(e) => {
          if (files.length >= 2 && status === "idle") {
            (e.currentTarget as HTMLButtonElement).style.background = "var(--purple)";
          }
        }}
      >
        {status === "merging" && <span className="spinner"/>}
        {status === "idle" && (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3M12 8v8M9 14l3 3 3-3"
              stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
        {status === "idle"    && (files.length < 2 ? "Add at least 2 PDFs" : `Merge ${files.length} PDFs`)}
        {status === "merging" && "Merging…"}
        {status === "done"    && "Merge again"}
        {status === "error"   && "Try again"}
      </button>
    </div>
  );
}
