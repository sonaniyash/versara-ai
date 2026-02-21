import { useState } from "react";
import ScoreBar from "./ScoreBar";
import Chip from "./Chip";

function ToggleSection({ title, color = "#64748b", defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl mb-4" style={{ background: "#ffffff", border: "1px solid #e2e8f0", overflow: "hidden", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
      <button
        onClick={() => setOpen(v => !v)}
        style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 18px", background: "none", border: "none", cursor: "pointer" }}
      >
        <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color }}>{title}</span>
        <span style={{ color: "#94a3b8", fontSize: 14 }}>{open ? "▲ Hide" : "▼ Show"}</span>
      </button>
      {open && <div style={{ padding: "0 18px 16px" }}>{children}</div>}
    </div>
  );
}

export default function ResultsPage({ evaluation, mod, modIdx, modules, prevScore, onNext }) {
  const isLast = modIdx === modules.length - 1;

  return (
    <div className="fade-up">

      {/* Question Reminder */}
      <div
        className="rounded-2xl p-5 mb-5"
        style={{ background: "rgba(6,182,212,0.04)", border: "1px solid rgba(6,182,212,0.15)" }}
      >
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#0891b2", marginBottom: 8 }}>
          Module {modIdx + 1} — {mod.title}
        </div>
        <p style={{ fontSize: 15, lineHeight: 1.78, color: "#1e293b" }}>{mod.question}</p>
      </div>

      {/* Score Hero */}
      <div
        className="rounded-2xl p-7 mb-4 text-center"
        style={{ background: "linear-gradient(135deg,rgba(6,182,212,0.06),rgba(139,92,246,0.05))", border: "1px solid rgba(6,182,212,0.15)" }}
      >
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 88, fontWeight: 700, color: "#0891b2", lineHeight: 1, marginBottom: 4 }}>
          {evaluation.score}
        </div>
        <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 14 }}>CELPIP Band Score / 12</div>
        {prevScore !== null && evaluation.score > prevScore && (
          <div style={{ display: "inline-block", padding: "8px 20px", borderRadius: 9999, background: "rgba(34,197,94,0.08)", color: "#16a34a", border: "1px solid rgba(34,197,94,0.2)", fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
            🎉 Up from Band {prevScore} — great improvement!
          </div>
        )}
        <div style={{ fontSize: 13, color: "#64748b" }}>
          AI Confidence: <strong style={{ color: "#d97706", fontFamily: "'JetBrains Mono',monospace" }}>{evaluation.confidence}%</strong>
        </div>
      </div>

      {/* Your Answer */}
      {evaluation.transcript && (
        <ToggleSection title="Your Answer (tap to view)" color="#64748b">
          <p style={{ fontSize: 14, lineHeight: 1.75, color: "#64748b" }}>{evaluation.transcript}</p>
        </ToggleSection>
      )}

      {/* Score Breakdown */}
      <div className="rounded-2xl p-5 mb-4" style={{ background: "#ffffff", border: "1px solid #e2e8f0", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#94a3b8", marginBottom: 16 }}>Score Breakdown</div>
        {Object.entries(evaluation.breakdown).map(([k, v]) => (
          <ScoreBar key={k} label={k.charAt(0).toUpperCase() + k.slice(1)} value={v} />
        ))}
      </div>

      {/* Strengths + Improve */}
      {(evaluation.strengths?.length > 0 || evaluation.areasToImprove?.length > 0) && (
        <div className="grid grid-cols-2 gap-3 mb-4">
          {evaluation.strengths?.length > 0 && (
            <div className="rounded-2xl p-4" style={{ background: "rgba(34,197,94,0.04)", border: "1px solid rgba(34,197,94,0.15)" }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#16a34a", marginBottom: 12 }}>✅ Strengths</div>
              {evaluation.strengths.map((s, i) => <p key={i} style={{ fontSize: 13, color: "#15803d", marginBottom: 7, lineHeight: 1.55 }}>• {s}</p>)}
            </div>
          )}
          {evaluation.areasToImprove?.length > 0 && (
            <div className="rounded-2xl p-4" style={{ background: "rgba(245,158,11,0.04)", border: "1px solid rgba(245,158,11,0.15)" }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#d97706", marginBottom: 12 }}>📈 Improve</div>
              {evaluation.areasToImprove.map((a, i) => <p key={i} style={{ fontSize: 13, color: "#b45309", marginBottom: 7, lineHeight: 1.55 }}>• {a}</p>)}
            </div>
          )}
        </div>
      )}

      {/* Filler Words */}
      {evaluation.fillerWords?.length > 0 && (
        <div className="rounded-2xl p-4 mb-4" style={{ background: "rgba(245,158,11,0.04)", border: "1px solid rgba(245,158,11,0.15)" }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#d97706", marginBottom: 12 }}>⚠️ Filler Words</div>
          <div className="flex flex-wrap gap-2 mb-2">
            {evaluation.fillerWords.map((w, i) => <Chip key={i} color="#d97706">"{w}"</Chip>)}
          </div>
          <p style={{ fontSize: 12, color: "#94a3b8" }}>Reducing filler words significantly improves your Fluency score.</p>
        </div>
      )}

      {/* Grammar Corrections */}
      {evaluation.corrections?.length > 0 && (
        <div className="rounded-2xl p-5 mb-4" style={{ background: "#ffffff", border: "1px solid #e2e8f0", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#94a3b8", marginBottom: 14 }}>🔴 Errors → 🟢 Corrections</div>
          {evaluation.corrections.map((c, i) => (
            <div key={i} className="rounded-xl p-3 mb-3" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span style={{ padding: "3px 10px", borderRadius: 8, fontSize: 13, background: "rgba(239,68,68,0.08)", color: "#dc2626", textDecoration: "line-through" }}>{c.original}</span>
                <span style={{ color: "#94a3b8" }}>→</span>
                <span style={{ padding: "3px 10px", borderRadius: 8, fontSize: 13, fontWeight: 600, background: "rgba(34,197,94,0.08)", color: "#16a34a" }}>{c.corrected}</span>
              </div>
              {c.reason && <p style={{ fontSize: 12, color: "#94a3b8" }}>{c.reason}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Vocabulary */}
      {evaluation.vocabularySuggestions?.length > 0 && (
        <div className="rounded-2xl p-4 mb-4" style={{ background: "rgba(139,92,246,0.04)", border: "1px solid rgba(139,92,246,0.15)" }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#7c3aed", marginBottom: 12 }}>📚 Vocabulary Upgrades</div>
          <div className="flex flex-wrap gap-2">
            {evaluation.vocabularySuggestions.map((s, i) => <Chip key={i} color="#7c3aed">{s}</Chip>)}
          </div>
        </div>
      )}

      {/* Feedback */}
      <div className="rounded-2xl p-4 mb-4" style={{ background: "rgba(6,182,212,0.04)", border: "1px solid rgba(6,182,212,0.15)" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#0891b2", marginBottom: 10 }}>🤖 Claude's Feedback</div>
        <p style={{ fontSize: 14, lineHeight: 1.78, color: "#0e7490" }}>{evaluation.feedback}</p>
      </div>

      {/* Improved */}
      <div className="rounded-2xl p-4 mb-4" style={{ background: "rgba(34,197,94,0.04)", border: "1px solid rgba(34,197,94,0.15)" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#16a34a", marginBottom: 10 }}>✅ Improved Version (Band 7–8)</div>
        <p style={{ fontSize: 14, lineHeight: 1.78, color: "#15803d" }}>{evaluation.improvedVersion}</p>
      </div>

      {/* Band 10+ */}
      <div className="rounded-2xl p-4 mb-7" style={{ background: "rgba(245,158,11,0.04)", border: "1px solid rgba(245,158,11,0.15)" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#d97706", marginBottom: 10 }}>🏆 Band 10+ Model Answer</div>
        <p style={{ fontSize: 14, lineHeight: 1.78, color: "#b45309" }}>{evaluation.bandTenVersion}</p>
      </div>

      {/* Next */}
      <button
        onClick={onNext}
        className="w-full py-5 rounded-2xl font-bold text-white uppercase tracking-wider transition-opacity hover:opacity-90 active:scale-95"
        style={{ background: "linear-gradient(135deg,#06b6d4,#8b5cf6)", fontSize: 15, border: "none", cursor: "pointer", letterSpacing: "0.07em", boxShadow: "0 4px 14px rgba(6,182,212,0.25)" }}
      >
        {isLast ? "See Final Results 🏆" : `Next: Module ${modIdx + 2} — ${modules[modIdx + 1].title} →`}
      </button>
    </div>
  );
}
