import TimerRing from "./TimerRing";
import ImageBlock from "./ImageBlock";
import Chip from "./Chip";

export default function PrepPage({ mod, modIdx, totalMods, prepTimer, onSkipToSpeak }) {
  return (
    <div className="fade-up">
      {/* Module header + timer */}
      <div className="flex items-start justify-between mb-5">
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "#0891b2", marginBottom: 4 }}>
            Module {modIdx + 1} of {totalMods}
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 22, color: "#0f172a", marginBottom: 4 }}>
            {mod.title}
          </h1>
          <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>{mod.description}</p>
        </div>
        <div style={{ flexShrink: 0, marginLeft: 16 }}>
          <TimerRing timeLeft={prepTimer.timeLeft} total={mod.prepTime} phase="prep" />
        </div>
      </div>

      {/* Question card */}
      <div
        className="rounded-2xl p-5 mb-4"
        style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)" }}
      >
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#d97706", marginBottom: 8 }}>
          Question
        </div>
        <p style={{ lineHeight: 1.78, color: "#1e293b", fontSize: 15, whiteSpace: "pre-line", margin: 0 }}>{mod.question}</p>
      </div>

      {/* Image for scene/prediction tasks */}
      {mod.image && (
        <div className="mb-4">
          <ImageBlock src={mod.image} alt={`${mod.title} reference`} />
        </div>
      )}

      {/* Options for comparison tasks */}
      {mod.options && mod.options.length > 0 && (
        <div className="mb-4" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {mod.options.map((opt, i) => (
            <div
              key={i}
              className="rounded-xl p-4 text-left"
              style={{
                background: opt._chosen ? "rgba(6,182,212,0.04)" : "#ffffff",
                border: opt._chosen ? "1px solid rgba(6,182,212,0.3)" : "1px solid #e2e8f0",
              }}
            >
              <div className="flex items-center gap-2" style={{ marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: opt._chosen ? "#0891b2" : "#7c3aed" }}>
                  {opt.title}
                </span>
                {opt._chosen && (
                  <span style={{ fontSize: 9, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: "#0891b2", background: "rgba(6,182,212,0.1)", padding: "1px 6px", borderRadius: 4 }}>
                    Your Choice
                  </span>
                )}
                {!opt._chosen && mod.options.some(o => o._chosen) && (
                  <span style={{ fontSize: 9, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: "#7c3aed", background: "rgba(139,92,246,0.08)", padding: "1px 6px", borderRadius: 4 }}>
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
          ))}
        </div>
      )}

      {/* Tips */}
      {mod.tips && mod.tips.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-5">
          {mod.tips.map((tip, i) => (
            <Chip key={i} color="#7c3aed">💡 {tip}</Chip>
          ))}
        </div>
      )}

      {/* Skip to speak button */}
      <button
        onClick={onSkipToSpeak}
        className="w-full py-4 rounded-2xl font-bold uppercase tracking-wide transition-opacity hover:opacity-90"
        style={{
          background: "rgba(6,182,212,0.08)",
          border: "1px solid rgba(6,182,212,0.25)",
          color: "#0891b2",
          fontSize: 14,
          cursor: "pointer",
          letterSpacing: "0.06em",
        }}
      >
        I'm Ready — Start Speaking Now
      </button>
    </div>
  );
}
