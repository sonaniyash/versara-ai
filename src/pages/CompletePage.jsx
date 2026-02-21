import { MODULES } from "../utils/modules"

export default function CompletePage({ allResults, onRestart }) {
  const completed = allResults.filter(Boolean)
  const avgScore =
    completed.length > 0
      ? (completed.reduce((s, r) => s + (r?.score || 0), 0) / completed.length).toFixed(1)
      : "—"

  const getBandLabel = (score) => {
    if (score >= 10) return "Expert"
    if (score >= 8) return "Proficient"
    if (score >= 6) return "Developing"
    return "Beginner"
  }

  return (
    <div className="animate-fade-up text-center" style={{ paddingTop: 32 }}>
      <div style={{ fontSize: 68, marginBottom: 14 }}>🏆</div>
      <h1
        className="font-display font-bold mb-2.5"
        style={{ fontSize: 32, color: "#f1f5f9" }}
      >
        All 8 Modules Complete!
      </h1>
      <p className="mb-8" style={{ fontSize: 15, color: "#94a3b8" }}>
        Here's your CELPIP Speaking performance summary:
      </p>

      {/* Average score */}
      <div className="card-cyan p-7 mb-6">
        <div
          className="font-mono-brand font-bold leading-none mb-1.5"
          style={{ fontSize: 80, color: "#06b6d4" }}
        >
          {avgScore}
        </div>
        <div
          className="uppercase tracking-widest mb-2"
          style={{ fontSize: 11, color: "#64748b" }}
        >
          Average Band Score
        </div>
        {avgScore !== "—" && (
          <div
            className="inline-block px-4 py-1.5 rounded-full font-semibold"
            style={{
              fontSize: 13,
              background: "rgba(6,182,212,0.15)",
              color: "#06b6d4",
              border: "1px solid rgba(6,182,212,0.25)",
            }}
          >
            {getBandLabel(parseFloat(avgScore))} Level
          </div>
        )}
      </div>

      {/* Per-module breakdown */}
      <div className="grid grid-cols-4 gap-2.5 mb-8">
        {MODULES.map((m, i) => {
          const r = allResults[i]
          const scoreColor = !r
            ? "#475569"
            : r.score >= 9
            ? "#22c55e"
            : r.score >= 6
            ? "#f59e0b"
            : "#ef4444"
          return (
            <div key={i} className="card-base p-3.5 text-center">
              <div
                className="uppercase tracking-widest mb-1"
                style={{ fontSize: 10, color: "#64748b" }}
              >
                M{i + 1}
              </div>
              <div
                className="font-mono-brand font-bold"
                style={{ fontSize: 22, color: scoreColor }}
              >
                {r?.score ?? "—"}
              </div>
              <div
                className="mt-1 leading-tight"
                style={{ fontSize: 10, color: "#475569" }}
              >
                {m.title.split(" ").slice(0, 2).join(" ")}
              </div>
            </div>
          )
        })}
      </div>

      <button className="btn-primary" onClick={onRestart}>
        Practice Again
      </button>
    </div>
  )
}
