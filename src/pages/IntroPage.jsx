import Chip from "../components/Chip"

export default function IntroPage({ mod, modIdx, totalModules, onStart }) {
  return (
    <div className="animate-fade-up">
      {/* Module card */}
      <div className="card-cyan p-6 mb-5">
        <div
          className="uppercase tracking-widest mb-1.5"
          style={{ fontSize: 11, color: "#06b6d4" }}
        >
          Module {modIdx + 1} of {totalModules}
        </div>
        <h1
          className="font-display font-bold mb-1.5"
          style={{ fontSize: 26, color: "#f1f5f9" }}
        >
          {mod.title}
        </h1>
        <p className="mb-5" style={{ fontSize: 14, color: "#94a3b8" }}>
          {mod.description}
        </p>

        {/* Question */}
        <div
          className="rounded-xl p-5 mb-5"
          style={{
            background: "rgba(0,0,0,0.3)",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <p style={{ lineHeight: 1.78, color: "#e2e8f0", fontSize: 15 }}>
            {mod.question}
          </p>
        </div>

        {/* Tips */}
        <div className="flex flex-wrap gap-2">
          {mod.tips.map((tip, i) => (
            <Chip key={i} color="#8b5cf6">
              💡 {tip}
            </Chip>
          ))}
        </div>
      </div>

      {/* Timing info */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          ["Prep Time", `${mod.prepTime}s`, "#f59e0b"],
          ["Speaking", `${mod.speakTime}s`, "#06b6d4"],
          ["Scale", "1–12", "#8b5cf6"],
        ].map(([label, value, color]) => (
          <div
            key={label}
            className="card-base p-4 text-center"
          >
            <div
              className="font-mono-brand font-bold mb-1"
              style={{ fontSize: 22, color }}
            >
              {value}
            </div>
            <div
              className="uppercase tracking-widest"
              style={{ fontSize: 10, color: "#64748b" }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      <button className="btn-primary" onClick={onStart}>
        Start Preparation →
      </button>
    </div>
  )
}
