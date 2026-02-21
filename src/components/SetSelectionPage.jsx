import { QUESTION_SETS } from "../data/questionSets";

export default function SetSelectionPage({ onSelectSet }) {
  return (
    <div className="fade-up" style={{ maxWidth: 780, margin: "0 auto", padding: "40px 16px 72px" }}>
      {/* Hero */}
      <div className="text-center" style={{ marginBottom: 40 }}>
        <h1 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 32, color: "#0f172a", marginBottom: 8 }}>
          CELPIP Speaking Practice
        </h1>
        <p style={{ fontSize: 15, color: "#64748b", maxWidth: 460, margin: "0 auto", lineHeight: 1.7 }}>
          Choose a practice test below. Each test contains 8 speaking modules that mirror the real CELPIP exam format.
        </p>
      </div>

      {/* Set cards grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
        {QUESTION_SETS.map((set) => (
          <button
            key={set.id}
            onClick={() => onSelectSet(set.id)}
            className="text-left rounded-2xl p-6 transition-all"
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              cursor: "pointer",
              width: "100%",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.border = `1px solid ${set.color}66`;
              e.currentTarget.style.boxShadow = `0 4px 16px ${set.color}18`;
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.border = "1px solid #e2e8f0";
              e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className="flex items-center justify-center flex-shrink-0"
                style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: `${set.color}12`,
                  fontSize: 24,
                }}
              >
                {set.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 20, color: "#0f172a", marginBottom: 4 }}>
                  {set.title}
                </h2>
                <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6, marginBottom: 14 }}>
                  {set.description}
                </p>
                <div className="flex items-center gap-4">
                  <span style={{ fontSize: 12, color: "#94a3b8" }}>
                    <strong style={{ color: set.color, fontFamily: "'JetBrains Mono',monospace" }}>{set.modules.length}</strong> modules
                  </span>
                  <span style={{ fontSize: 12, color: "#94a3b8" }}>
                    <strong style={{ color: set.color, fontFamily: "'JetBrains Mono',monospace" }}>
                      {Math.round(set.modules.reduce((s, m) => s + m.prepTime + m.speakTime, 0) / 60)}
                    </strong> min total
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
