import { useState } from "react";
import ScoreBar from "./ScoreBar";
import Chip from "./Chip";

function DetailPanel({ result, modIdx, modules }) {
  if (!result) return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: "#94a3b8", fontSize: 14 }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
      <p>No result recorded for this module.</p>
    </div>
  );

  const mod = modules[modIdx];

  return (
    <div style={{ padding: "0 2px" }}>

      {/* Question */}
      <div className="rounded-2xl p-4 mb-4" style={{ background: "rgba(6,182,212,0.04)", border: "1px solid rgba(6,182,212,0.15)" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#0891b2", marginBottom: 6 }}>
          Module {modIdx + 1} Question
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.75, color: "#1e293b" }}>{mod.question}</p>
      </div>

      {/* Score hero */}
      <div
        className="rounded-2xl p-5 mb-4 text-center"
        style={{ background: "linear-gradient(135deg,rgba(6,182,212,0.06),rgba(139,92,246,0.05))", border: "1px solid rgba(6,182,212,0.15)" }}
      >
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 72, fontWeight: 700, color: "#0891b2", lineHeight: 1, marginBottom: 4 }}>
          {result.score}
        </div>
        <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 8 }}>CELPIP Band Score / 12</div>
        <div style={{ fontSize: 13, color: "#64748b" }}>
          AI Confidence: <strong style={{ color: "#d97706", fontFamily: "'JetBrains Mono'" }}>{result.confidence}%</strong>
        </div>
      </div>

      {/* Your answer */}
      {result.transcript && (
        <ToggleSection title="Your Answer" color="#64748b">
          <p style={{ fontSize: 14, lineHeight: 1.75, color: "#64748b" }}>{result.transcript}</p>
        </ToggleSection>
      )}

      {/* Score breakdown */}
      <div className="rounded-2xl p-5 mb-4" style={{ background: "#ffffff", border: "1px solid #e2e8f0", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#94a3b8", marginBottom: 14 }}>Score Breakdown</div>
        {Object.entries(result.breakdown).map(([k, v]) => (
          <ScoreBar key={k} label={k.charAt(0).toUpperCase() + k.slice(1)} value={v} />
        ))}
      </div>

      {/* Strengths + Improve */}
      {(result.strengths?.length > 0 || result.areasToImprove?.length > 0) && (
        <div className="grid grid-cols-2 gap-3 mb-4">
          {result.strengths?.length > 0 && (
            <div className="rounded-2xl p-4" style={{ background: "rgba(34,197,94,0.04)", border: "1px solid rgba(34,197,94,0.15)" }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#16a34a", marginBottom: 10 }}>✅ Strengths</div>
              {result.strengths.map((s, i) => <p key={i} style={{ fontSize: 13, color: "#15803d", marginBottom: 6, lineHeight: 1.55 }}>• {s}</p>)}
            </div>
          )}
          {result.areasToImprove?.length > 0 && (
            <div className="rounded-2xl p-4" style={{ background: "rgba(245,158,11,0.04)", border: "1px solid rgba(245,158,11,0.15)" }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#d97706", marginBottom: 10 }}>📈 Improve</div>
              {result.areasToImprove.map((a, i) => <p key={i} style={{ fontSize: 13, color: "#b45309", marginBottom: 6, lineHeight: 1.55 }}>• {a}</p>)}
            </div>
          )}
        </div>
      )}

      {/* Filler words */}
      {result.fillerWords?.length > 0 && (
        <div className="rounded-2xl p-4 mb-4" style={{ background: "rgba(245,158,11,0.04)", border: "1px solid rgba(245,158,11,0.15)" }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#d97706", marginBottom: 10 }}>⚠️ Filler Words</div>
          <div className="flex flex-wrap gap-2">
            {result.fillerWords.map((w, i) => <Chip key={i} color="#d97706">"{w}"</Chip>)}
          </div>
        </div>
      )}

      {/* Grammar corrections */}
      {result.corrections?.length > 0 && (
        <div className="rounded-2xl p-5 mb-4" style={{ background: "#ffffff", border: "1px solid #e2e8f0", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#94a3b8", marginBottom: 12 }}>🔴 Errors → 🟢 Corrections</div>
          {result.corrections.map((c, i) => (
            <div key={i} className="rounded-xl p-3 mb-3" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span style={{ padding: "3px 10px", borderRadius: 8, fontSize: 13, background: "rgba(239,68,68,0.08)", color: "#dc2626", textDecoration: "line-through" }}>{c.original}</span>
                <span style={{ color: "#94a3b8" }}>→</span>
                <span style={{ padding: "3px 10px", borderRadius: 8, fontSize: 13, fontWeight: 600, background: "rgba(34,197,94,0.08)", color: "#16a34a" }}>{c.corrected}</span>
              </div>
              {c.reason && <p style={{ fontSize: 12, color: "#94a3b8" }}>{c.reason}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Vocab suggestions */}
      {result.vocabularySuggestions?.length > 0 && (
        <div className="rounded-2xl p-4 mb-4" style={{ background: "rgba(139,92,246,0.04)", border: "1px solid rgba(139,92,246,0.15)" }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#7c3aed", marginBottom: 10 }}>📚 Vocabulary Upgrades</div>
          <div className="flex flex-wrap gap-2">
            {result.vocabularySuggestions.map((s, i) => <Chip key={i} color="#7c3aed">{s}</Chip>)}
          </div>
        </div>
      )}

      {/* AI Feedback */}
      <div className="rounded-2xl p-4 mb-4" style={{ background: "rgba(6,182,212,0.04)", border: "1px solid rgba(6,182,212,0.15)" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#0891b2", marginBottom: 8 }}>🤖 Claude's Feedback</div>
        <p style={{ fontSize: 14, lineHeight: 1.78, color: "#0e7490" }}>{result.feedback}</p>
      </div>

      {/* Improved */}
      <div className="rounded-2xl p-4 mb-4" style={{ background: "rgba(34,197,94,0.04)", border: "1px solid rgba(34,197,94,0.15)" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#16a34a", marginBottom: 8 }}>✅ Improved Version (Band 7–8)</div>
        <p style={{ fontSize: 14, lineHeight: 1.78, color: "#15803d" }}>{result.improvedVersion}</p>
      </div>

      {/* Band 10+ */}
      <div className="rounded-2xl p-4 mb-2" style={{ background: "rgba(245,158,11,0.04)", border: "1px solid rgba(245,158,11,0.15)" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#d97706", marginBottom: 8 }}>🏆 Band 10+ Model Answer</div>
        <p style={{ fontSize: 14, lineHeight: 1.78, color: "#b45309" }}>{result.bandTenVersion}</p>
      </div>
    </div>
  );
}

function ToggleSection({ title, color = "#64748b", children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl mb-4" style={{ background: "#ffffff", border: "1px solid #e2e8f0", overflow: "hidden", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
      <button
        onClick={() => setOpen(v => !v)}
        style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: "none", border: "none", cursor: "pointer" }}
      >
        <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color }}>{title}</span>
        <span style={{ color: "#94a3b8", fontSize: 14 }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && <div style={{ padding: "0 16px 14px" }}>{children}</div>}
    </div>
  );
}

function scoreColor(s) {
  if (!s) return "#94a3b8";
  return s >= 9 ? "#16a34a" : s >= 6 ? "#d97706" : "#dc2626";
}

export default function CompletePage({ allResults, avgScore, modules, onRestart, onGoHome }) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  return (
    <div className="fade-up">
      {/* Top summary banner */}
      <div
        className="rounded-2xl p-6 mb-6 text-center"
        style={{ background: "linear-gradient(135deg,rgba(6,182,212,0.06),rgba(139,92,246,0.04))", border: "1px solid rgba(6,182,212,0.15)" }}
      >
        <div style={{ fontSize: 40, marginBottom: 8 }}>🏆</div>
        <h1 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 26, color: "#0f172a", marginBottom: 6 }}>
          All {modules.length} Modules Complete!
        </h1>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 8, marginBottom: 4 }}>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 56, fontWeight: 700, color: "#0891b2", lineHeight: 1 }}>{avgScore ?? "—"}</span>
          <span style={{ fontSize: 16, color: "#94a3b8" }}>avg band</span>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
          {modules.map((_, i) => (
            <button
              key={i}
              onClick={() => setSelectedIdx(i)}
              style={{
                width: 36, height: 36, borderRadius: 10, border: selectedIdx === i ? "2px solid #0891b2" : "1px solid #e2e8f0",
                background: selectedIdx === i ? "rgba(6,182,212,0.08)" : "#ffffff",
                color: allResults[i] ? scoreColor(allResults[i].score) : "#94a3b8",
                fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, fontSize: 13, cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {allResults[i]?.score ?? "—"}
            </button>
          ))}
        </div>
      </div>

      {/* Two-pane layout */}
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>

        {/* LEFT SIDEBAR */}
        <div style={{ width: 200, flexShrink: 0 }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#94a3b8", marginBottom: 10, paddingLeft: 4 }}>
            Modules
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {modules.map((m, i) => {
              const r = allResults[i];
              const sc = r?.score;
              const active = selectedIdx === i;
              return (
                <button
                  key={i}
                  onClick={() => setSelectedIdx(i)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "10px 12px", borderRadius: 12, border: "none", cursor: "pointer", textAlign: "left",
                    background: active ? "rgba(6,182,212,0.06)" : "#ffffff",
                    outline: active ? "1px solid rgba(6,182,212,0.3)" : "1px solid #e2e8f0",
                    transition: "all 0.2s",
                    boxShadow: active ? "0 2px 8px rgba(6,182,212,0.08)" : "0 1px 2px rgba(0,0,0,0.03)",
                  }}
                >
                  <div
                    style={{
                      width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                      background: active ? "rgba(6,182,212,0.1)" : "#f8fafc",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, fontSize: 13,
                      color: r ? scoreColor(sc) : "#94a3b8",
                    }}
                  >
                    {sc ?? "—"}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: active ? "#0891b2" : "#94a3b8", marginBottom: 2 }}>
                      Module {i + 1}
                    </div>
                    <div style={{ fontSize: 12, color: active ? "#0f172a" : "#64748b", lineHeight: 1.3, fontWeight: active ? 600 : 400 }}>
                      {m.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            onClick={onRestart}
            className="w-full py-3 rounded-xl font-bold text-white uppercase tracking-wider transition-opacity hover:opacity-90 mt-6"
            style={{ background: "linear-gradient(135deg,#06b6d4,#8b5cf6)", fontSize: 12, border: "none", cursor: "pointer", letterSpacing: "0.07em", boxShadow: "0 4px 14px rgba(6,182,212,0.25)" }}
          >
            Practice Again
          </button>

          {onGoHome && (
            <button
              onClick={onGoHome}
              className="w-full py-3 rounded-xl font-medium uppercase tracking-wider transition-opacity hover:opacity-90 mt-3"
              style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", color: "#64748b", fontSize: 12, cursor: "pointer", letterSpacing: "0.07em" }}
            >
              ← All Practice Tests
            </button>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div style={{ flex: 1, minWidth: 0, overflowY: "auto", maxHeight: "calc(100vh - 200px)" }}>
          <DetailPanel result={allResults[selectedIdx]} modIdx={selectedIdx} modules={modules} />
        </div>
      </div>
    </div>
  );
}
