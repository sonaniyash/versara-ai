import { useState, useEffect, useMemo } from "react";
import TimerRing from "./TimerRing";

function shuffleAndPick2(options) {
  const indices = options.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return {
    shown: [indices[0], indices[1]],
    hidden: indices[2],
  };
}

export default function OptionSelectPage({ mod, timer, onSelected }) {
  const { shown, hidden } = useMemo(() => shuffleAndPick2(mod.options), [mod]);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);

  // When timer runs out, auto-select if user hasn't picked
  useEffect(() => {
    if (timer.timeLeft <= 0 && !timer.active && selected === null && !revealed) {
      const autoIdx = shown[Math.floor(Math.random() * 2)];
      setSelected(autoIdx);
      setRevealed(true);
    }
  }, [timer.timeLeft, timer.active, selected, revealed, shown]);

  const handleSelect = (optIdx) => {
    if (selected !== null) return;
    setSelected(optIdx);
    setRevealed(true);
  };

  // After reveal, brief pause then move to prep
  useEffect(() => {
    if (!revealed || selected === null) return;
    const t = setTimeout(() => {
      onSelected(selected, hidden);
    }, 1500);
    return () => clearTimeout(t);
  }, [revealed, selected, hidden, onSelected]);

  const finalOptions = revealed
    ? [mod.options[selected], mod.options[hidden]]
    : shown.map((i) => mod.options[i]);

  return (
    <div className="fade-up">
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 8 }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "#d97706", marginBottom: 6 }}>
          {revealed ? "Option Selected" : "Choose Your Option"}
        </div>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 22, color: "#0f172a", marginBottom: 6 }}>
          {revealed ? "Here are your two options to compare" : "Select one of the two options below"}
        </h2>
        {!revealed && (
          <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 20 }}>
            If you don't select within the time limit, one will be chosen for you.
          </p>
        )}
      </div>

      {/* Timer (hide after reveal) */}
      {!revealed && (
        <div className="flex justify-center mb-6">
          <TimerRing timeLeft={timer.timeLeft} total={mod.prepTime} phase="prep" />
        </div>
      )}

      {/* Question reminder */}
      <div
        className="rounded-2xl p-4 mb-5 text-left"
        style={{ background: "rgba(6,182,212,0.04)", border: "1px solid rgba(6,182,212,0.15)" }}
      >
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#0891b2", marginBottom: 6 }}>
          Module {mod.id} — {mod.title}
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.7, color: "#1e293b", whiteSpace: "pre-line" }}>{mod.question}</p>
      </div>

      {/* Revealed banner */}
      {revealed && (
        <div
          className="rounded-xl p-3 mb-4 text-center"
          style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.2)" }}
        >
          <span style={{ fontSize: 13, color: "#16a34a", fontWeight: 600 }}>
            ✓ You selected "{mod.options[selected].title}" — now compare with "{mod.options[hidden].title}"
          </span>
          <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>
            Moving to preparation…
          </div>
        </div>
      )}

      {/* Option cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {finalOptions.map((opt, i) => {
          const isSelected = revealed && i === 0;
          const isRevealed = revealed && i === 1;

          return (
            <button
              key={opt.title}
              onClick={() => !revealed && handleSelect(shown[i])}
              disabled={revealed}
              className="rounded-2xl p-5 text-left transition-all"
              style={{
                background: isSelected
                  ? "rgba(6,182,212,0.06)"
                  : isRevealed
                  ? "rgba(139,92,246,0.04)"
                  : "#ffffff",
                border: isSelected
                  ? "2px solid #0891b2"
                  : isRevealed
                  ? "2px solid #8b5cf6"
                  : "1px solid #e2e8f0",
                boxShadow: isSelected
                  ? "0 4px 14px rgba(6,182,212,0.12)"
                  : isRevealed
                  ? "0 4px 14px rgba(139,92,246,0.08)"
                  : "0 1px 3px rgba(0,0,0,0.04)",
                cursor: revealed ? "default" : "pointer",
                width: "100%",
                transform: !revealed ? "scale(1)" : undefined,
              }}
              onMouseEnter={(e) => { if (!revealed) e.currentTarget.style.borderColor = "#0891b2"; }}
              onMouseLeave={(e) => { if (!revealed) e.currentTarget.style.borderColor = "#e2e8f0"; }}
            >
              <div className="flex items-start gap-3">
                {/* Selection indicator */}
                <div
                  style={{
                    width: 24, height: 24, borderRadius: "50%", flexShrink: 0, marginTop: 2,
                    border: isSelected ? "2px solid #0891b2" : isRevealed ? "2px solid #8b5cf6" : "2px solid #cbd5e1",
                    background: isSelected ? "#0891b2" : isRevealed ? "#8b5cf6" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  {(isSelected || isRevealed) && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>

                <div style={{ flex: 1 }}>
                  <div className="flex items-center gap-2 mb-2">
                    <span style={{
                      fontSize: 15, fontWeight: 700,
                      color: isSelected ? "#0891b2" : isRevealed ? "#7c3aed" : "#0f172a",
                    }}>
                      {opt.title}
                    </span>
                    {isSelected && (
                      <span style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0891b2", background: "rgba(6,182,212,0.1)", padding: "2px 8px", borderRadius: 6 }}>
                        Your Choice
                      </span>
                    )}
                    {isRevealed && (
                      <span style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#7c3aed", background: "rgba(139,92,246,0.08)", padding: "2px 8px", borderRadius: 6 }}>
                        Compare With
                      </span>
                    )}
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18 }}>
                    {opt.details.map((d, j) => (
                      <li key={j} style={{ fontSize: 14, color: "#475569", lineHeight: 1.7, marginBottom: 3 }}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
