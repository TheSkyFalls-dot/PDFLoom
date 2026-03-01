"use client";

interface FileItemProps {
  file: File;
  index: number;
  onRemove: (index: number) => void;
  onDragStart: (index: number) => void;
  onDragOver: (index: number) => void;
  onDragEnd: () => void;
  isDragging: boolean;
  isOver: boolean;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FileItem({
  file,
  index,
  onRemove,
  onDragStart,
  onDragOver,
  onDragEnd,
  isDragging,
  isOver,
}: FileItemProps) {
  return (
    <div
      draggable
      onDragStart={() => onDragStart(index)}
      onDragOver={(e) => { e.preventDefault(); onDragOver(index); }}
      onDragEnd={onDragEnd}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 14px",
        borderRadius: 10,
        background: isOver ? "rgba(124,58,237,0.1)" : "var(--surface-hover)",
        border: `1px solid ${isOver ? "rgba(124,58,237,0.35)" : "var(--border)"}`,
        cursor: "grab",
        transition: "all 0.15s ease",
        opacity: isDragging ? 0.4 : 1,
        userSelect: "none",
      }}
    >
      {/* Drag handle */}
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        {[2, 6, 10].map((y) => (
          [2, 8].map((x) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" fill="var(--text-muted)"/>
          ))
        ))}
      </svg>

      {/* PDF icon */}
      <div style={{
        width: 28, height: 32,
        background: "var(--purple-soft)",
        border: "1px solid rgba(124,58,237,0.2)",
        borderRadius: 5,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
            stroke="var(--purple-light)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14 2v6h6" stroke="var(--purple-light)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      {/* File info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontSize: 13,
          fontWeight: 500,
          color: "var(--text)",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}>
          {file.name}
        </p>
        <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1 }}>
          {formatSize(file.size)}
        </p>
      </div>

      {/* Order badge */}
      <span style={{
        fontSize: 10,
        fontWeight: 600,
        color: "var(--text-muted)",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 100,
        padding: "2px 7px",
        flexShrink: 0,
      }}>
        {index + 1}
      </span>

      {/* Remove */}
      <button
        onClick={() => onRemove(index)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 4,
          borderRadius: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--text-muted)",
          transition: "color 0.15s, background 0.15s",
          flexShrink: 0,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "#f87171";
          (e.currentTarget as HTMLButtonElement).style.background = "rgba(248,113,113,0.1)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)";
          (e.currentTarget as HTMLButtonElement).style.background = "none";
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
}
