import ScoreBar from "../components/ScoreBar"
import Chip from "../components/Chip"

export default function ResultsPage({ evaluation, mod, modIdx, totalModules, prevScore, nextLabel, onNext }) {
  const { score, breakdown, confidence, feedback, corrections, improvedVersion, bandTenVersion, fillerWords, vocabularySuggestions, strengths, areasToImprove } = evaluation

  return (
    <div className="animate-fade-up">

      {/* Score Hero */}
      <div className="card-cyan p-7 mb-4 text-center">
        <div
          className="uppercase tracking-widest mb-2"
          style={{ fontSize: 11, color: "#94a3b8" }}
        >
          Module {modIdx + 1} · {mod.title}
        </div>
        <div
          className="font-mono-brand font-bold leading-none mb-1"
          style={{ fontSize: 88, color: "#06b6d4" }}
        >
          {score}
        </div>
        <div className="mb-3" style={{ fontSize: 13, color: "#64748b" }}>
          CELPIP Band Score / 12
        </div>
        {prevScore !== null && prevScore !== undefined && score > prevScore && (
          <div
            className="inline-block mb-2 font-semibold"
            style={{
              padding: "8px 20px",
              borderRadius: 9999,
              background: "rgba(34,197,94,0.1)",
              color: "#86efac",
              border: "1px solid rgba(34,197,94,0.2)",
              fontSize: 13,
            }}
          >
            🎉 Up from Band {prevScore} — great improvement!
          </div>
        )}
        <div style={{ fontSize: 13, color: "#94a3b8" }}>
          AI Confidence:{" "}
          <strong className="font-mono-brand" style={{ color: "#f59e0b" }}>
            {confidence}%
          </strong>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="card-base p-5 mb-4">
        <div
          className="uppercase tracking-widest mb-4"
          style={{ fontSize: 10, color: "#64748b" }}
        >
          Score Breakdown
        </div>
        {Object.entries(breakdown).map(([k, v]) => (
          <ScoreBar
            key={k}
            label={k.charAt(0).toUpperCase() + k.slice(1)}
            value={v}
          />
        ))}
      </div>

      {/* Strengths + Areas to Improve */}
      {((strengths && strengths.length > 0) || (areasToImprove && areasToImprove.length > 0)) && (
        <div className="grid grid-cols-2 gap-3 mb-4">
          {strengths && strengths.length > 0 && (
            <div
              className="rounded-2xl p-4"
              style={{
                background: "rgba(34,197,94,0.045)",
                border: "1px solid rgba(34,197,94,0.12)",
              }}
            >
              <div
                className="uppercase tracking-widest mb-3"
                style={{ fontSize: 10, color: "#22c55e" }}
              >
                ✅ Strengths
              </div>
              {strengths.map((s, i) => (
                <p key={i} style={{ fontSize: 13, color: "#86efac", marginBottom: 8, lineHeight: 1.55 }}>
                  • {s}
                </p>
              ))}
            </div>
          )}
          {areasToImprove && areasToImprove.length > 0 && (
            <div
              className="rounded-2xl p-4"
              style={{
                background: "rgba(245,158,11,0.045)",
                border: "1px solid rgba(245,158,11,0.12)",
              }}
            >
              <div
                className="uppercase tracking-widest mb-3"
                style={{ fontSize: 10, color: "#f59e0b" }}
              >
                📈 Improve
              </div>
              {areasToImprove.map((a, i) => (
                <p key={i} style={{ fontSize: 13, color: "#fcd34d", marginBottom: 8, lineHeight: 1.55 }}>
                  • {a}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Filler Words */}
      {fillerWords && fillerWords.length > 0 && (
        <div
          className="rounded-2xl p-4 mb-4"
          style={{
            background: "rgba(245,158,11,0.045)",
            border: "1px solid rgba(245,158,11,0.12)",
          }}
        >
          <div
            className="uppercase tracking-widest mb-3"
            style={{ fontSize: 10, color: "#f59e0b" }}
          >
            ⚠️ Filler Words Detected
          </div>
          <div className="flex flex-wrap gap-2 mb-2.5">
            {fillerWords.map((w, i) => (
              <Chip key={i} color="#f59e0b">
                "{w}"
              </Chip>
            ))}
          </div>
          <p style={{ fontSize: 12, color: "#64748b" }}>
            Reducing filler words will significantly improve your Fluency score.
          </p>
        </div>
      )}

      {/* Grammar Corrections */}
      {corrections && corrections.length > 0 && (
        <div className="card-base p-5 mb-4">
          <div
            className="uppercase tracking-widest mb-4"
            style={{ fontSize: 10, color: "#64748b" }}
          >
            🔴 Grammar Errors → 🟢 Corrections
          </div>
          {corrections.map((c, i) => (
            <div
              key={i}
              className="rounded-xl p-3.5 mb-2.5"
              style={{
                background: "rgba(0,0,0,0.3)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span
                  className="rounded-lg px-2.5 py-0.5"
                  style={{
                    fontSize: 13,
                    background: "rgba(239,68,68,0.12)",
                    color: "#fca5a5",
                    textDecoration: "line-through",
                  }}
                >
                  {c.original}
                </span>
                <span style={{ color: "#475569" }}>→</span>
                <span
                  className="rounded-lg px-2.5 py-0.5 font-semibold"
                  style={{
                    fontSize: 13,
                    background: "rgba(34,197,94,0.12)",
                    color: "#86efac",
                  }}
                >
                  {c.corrected}
                </span>
              </div>
              {c.reason && (
                <p style={{ fontSize: 12, color: "#64748b" }}>{c.reason}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Vocabulary Suggestions */}
      {vocabularySuggestions && vocabularySuggestions.length > 0 && (
        <div
          className="rounded-2xl p-4 mb-4"
          style={{
            background: "rgba(139,92,246,0.05)",
            border: "1px solid rgba(139,92,246,0.13)",
          }}
        >
          <div
            className="uppercase tracking-widest mb-3"
            style={{ fontSize: 10, color: "#8b5cf6" }}
          >
            📚 Vocabulary Upgrades
          </div>
          <div className="flex flex-wrap gap-2">
            {vocabularySuggestions.map((s, i) => (
              <Chip key={i} color="#8b5cf6">
                {s}
              </Chip>
            ))}
          </div>
        </div>
      )}

      {/* AI Feedback */}
      <div
        className="rounded-2xl p-4 mb-4"
        style={{
          background: "rgba(6,182,212,0.045)",
          border: "1px solid rgba(6,182,212,0.12)",
        }}
      >
        <div
          className="uppercase tracking-widest mb-2.5"
          style={{ fontSize: 10, color: "#06b6d4" }}
        >
          🤖 Claude's Feedback
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.78, color: "#67e8f9" }}>
          {feedback}
        </p>
      </div>

      {/* Improved Version */}
      <div
        className="rounded-2xl p-4 mb-4"
        style={{
          background: "rgba(34,197,94,0.045)",
          border: "1px solid rgba(34,197,94,0.12)",
        }}
      >
        <div
          className="uppercase tracking-widest mb-2.5"
          style={{ fontSize: 10, color: "#22c55e" }}
        >
          ✅ Your Answer — Improved to Band 7–8
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.78, color: "#86efac" }}>
          {improvedVersion}
        </p>
      </div>

      {/* Band 10+ Model Answer */}
      <div
        className="rounded-2xl p-4 mb-6"
        style={{
          background: "rgba(245,158,11,0.045)",
          border: "1px solid rgba(245,158,11,0.12)",
        }}
      >
        <div
          className="uppercase tracking-widest mb-2.5"
          style={{ fontSize: 10, color: "#f59e0b" }}
        >
          🏆 Band 10+ Model Answer
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.78, color: "#fcd34d" }}>
          {bandTenVersion}
        </p>
      </div>

      <button className="btn-primary" onClick={onNext}>
        {nextLabel}
      </button>
    </div>
  )
}
