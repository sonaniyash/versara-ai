import Chip from "./Chip";
import ImageBlock from "./ImageBlock";

export default function IntroPage({ mod, modIdx, totalMods, onStart }) {
  return (
    <div className="fade-up">
      {/* Module card */}
      <div
        className="rounded-2xl p-6 mb-5"
        style={{
          background: "linear-gradient(135deg,rgba(6,182,212,0.06),rgba(139,92,246,0.04))",
          border: "1px solid rgba(6,182,212,0.15)",
        }}
      >
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "#0891b2", marginBottom: 6 }}>
          Module {modIdx + 1} of {totalMods}
        </div>
        <h1 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 26, color: "#0f172a", marginBottom: 6 }}>
          {mod.title}
        </h1>
        <p style={{ fontSize: 14, color: "#64748b", marginBottom: 20 }}>{mod.description}</p>

        {/* Question text */}
        <div
          className="rounded-xl p-4 mb-5"
          style={{ background: "#ffffff", border: "1px solid #e2e8f0", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}
        >
          <p style={{ lineHeight: 1.78, color: "#1e293b", fontSize: 15, whiteSpace: "pre-line" }}>{mod.question}</p>
        </div>

        {/* Image (for scene/prediction/situation tasks) */}
        {mod.image && (
          <div className="mb-5">
            <ImageBlock src={mod.image} alt={`${mod.title} reference`} />
          </div>
        )}

        {/* Options (for comparing tasks) */}
        {mod.options && mod.options.length > 0 && (
          mod.options.length >= 3 ? (
            <div
              className="rounded-xl p-4 mb-5"
              style={{ background: "rgba(217,119,6,0.04)", border: "1px solid rgba(217,119,6,0.15)" }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span style={{ fontSize: 18 }}>🎯</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#b45309" }}>Option Selection Round</span>
              </div>
              <p style={{ fontSize: 13, color: "#78716c", lineHeight: 1.6, margin: 0 }}>
                There are {mod.options.length} options available. You will be shown 2 random options and
                have <strong style={{ color: "#b45309" }}>{mod.prepTime} seconds</strong> to choose one.
                The remaining option will then be revealed for comparison during your speaking time.
              </p>
            </div>
          ) : (
            <div className="mb-5" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {mod.options.map((opt, i) => (
                <div
                  key={i}
                  className="rounded-xl p-4"
                  style={{ background: "#ffffff", border: "1px solid #e2e8f0", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}
                >
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#0891b2", marginBottom: 8 }}>
                    Option {i + 1}: {opt.title}
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18 }}>
                    {opt.details.map((d, j) => (
                      <li key={j} style={{ fontSize: 14, color: "#475569", lineHeight: 1.7, marginBottom: 3 }}>{d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )
        )}

        <div className="flex flex-wrap gap-2">
          {mod.tips.map((tip, i) => (
            <Chip key={i} color="#7c3aed">💡 {tip}</Chip>
          ))}
        </div>
      </div>

      {/* Timing info */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Prep Time", value: `${mod.prepTime}s`, color: "#d97706" },
          { label: "Speaking Time", value: `${mod.speakTime}s`, color: "#0891b2" },
          { label: "CELPIP Scale", value: "1–12", color: "#7c3aed" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl p-4 text-center"
            style={{ background: "#ffffff", border: "1px solid #e2e8f0", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}
          >
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 22, fontWeight: 700, color: item.color, marginBottom: 4 }}>
              {item.value}
            </div>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#94a3b8" }}>
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={onStart}
        className="w-full py-5 rounded-2xl font-bold text-white uppercase tracking-wider transition-opacity hover:opacity-90 active:scale-95"
        style={{ background: "linear-gradient(135deg,#06b6d4,#8b5cf6)", fontSize: 15, border: "none", cursor: "pointer", letterSpacing: "0.07em", boxShadow: "0 4px 14px rgba(6,182,212,0.25)" }}
      >
        {mod.options && mod.options.length >= 3 ? "Choose Your Option →" : "Start Preparation →"}
      </button>
    </div>
  );
}
