export default function Header({ modIdx, modules, allResults, avgScore, isRecording, phase, onSkipToNext, onGoToPrev, activeSet, onToggleSidebar }) {
  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between px-5 py-3"
      style={{
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(18px)",
        borderBottom: "1px solid #e2e8f0",
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      {/* Left: hamburger + logo */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          style={{
            background: "none", border: "none", cursor: "pointer",
            color: "#64748b", fontSize: 20, padding: "2px 4px",
            display: "flex", alignItems: "center",
          }}
          aria-label="Toggle sidebar"
        >
          ☰
        </button>

        <div className="flex items-center gap-2.5">
          <div
            className="flex items-center justify-center text-base"
            style={{ width: 32, height: 32, borderRadius: 9, background: "linear-gradient(135deg,#06b6d4,#8b5cf6)" }}
          >
            🎙
          </div>
          <div>
            <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 18, color: "#0f172a" }}>
              CELPIP Speaking
            </span>
            {activeSet && (
              <div style={{ fontSize: 11, color: "#94a3b8", marginTop: -2 }}>
                {activeSet.title}
              </div>
            )}
          </div>
          {isRecording && (
            <span
              className="pulse"
              style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444", display: "inline-block", marginLeft: 2 }}
            />
          )}
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {phase !== "complete" && (
          <div className="flex items-center gap-2">
            {onGoToPrev && (
              <button
                onClick={onGoToPrev}
                className="flex items-center gap-1 px-3 py-2 rounded-xl font-medium text-sm transition-opacity hover:opacity-90 active:scale-95"
                style={{
                  background: "#f1f5f9",
                  border: "1px solid #e2e8f0",
                  color: "#64748b",
                  cursor: "pointer",
                }}
              >
                ← Prev
              </button>
            )}
            {onSkipToNext && (
              <button
                onClick={onSkipToNext}
                className="flex items-center gap-1 px-3 py-2 rounded-xl font-medium text-sm transition-opacity hover:opacity-90 active:scale-95"
                style={{
                  background: "rgba(139,92,246,0.08)",
                  border: "1px solid rgba(139,92,246,0.25)",
                  color: "#7c3aed",
                  cursor: "pointer",
                }}
              >
                Next →
              </button>
            )}
          </div>
        )}

        {avgScore && (
          <span style={{ fontSize: 13, color: "#64748b" }}>
            Avg:{" "}
            <strong style={{ color: "#0891b2", fontFamily: "'JetBrains Mono',monospace" }}>{avgScore}</strong>
          </span>
        )}

        <div className="flex gap-1.5 items-center">
          {modules.map((_, i) => (
            <div
              key={i}
              style={{
                height: 6,
                borderRadius: 9999,
                width: i === modIdx ? 22 : 7,
                background: allResults[i]
                  ? "#22c55e"
                  : i === modIdx
                  ? "#06b6d4"
                  : "#cbd5e1",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </div>
    </header>
  );
}
