import { useState } from "react";
import TimerRing from "./TimerRing";
import MicWave from "./MicWave";
import ImageBlock from "./ImageBlock";

export default function SpeakingPage({ mod, speakTimer, recorder, onStopEarly, onTypeInstead }) {
  const { status, transcript, finalText, interimText, errorMsg, micLevel } = recorder;
  const [showQuestion, setShowQuestion] = useState(true);

  if (status === "requesting") {
    return (
      <div className="fade-up text-center py-16">
        <div
          className="spin mx-auto mb-5"
          style={{ width: 48, height: 48, border: "4px solid rgba(6,182,212,0.15)", borderTopColor: "#06b6d4", borderRadius: "50%" }}
        />
        <p style={{ color: "#64748b", fontSize: 15, marginBottom: 8 }}>Requesting microphone access…</p>
        <p style={{ color: "#94a3b8", fontSize: 13 }}>Please click "Allow" in the browser popup</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="fade-up">
        <div className="rounded-2xl p-6" style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.18)" }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#dc2626", marginBottom: 10 }}>⚠️ Microphone Access Required</div>
          <p style={{ fontSize: 14, color: "#b91c1c", lineHeight: 1.65, marginBottom: 16 }}>{errorMsg}</p>
          <p style={{ fontSize: 13, color: "#64748b", marginBottom: 18, lineHeight: 1.6 }}>
            <strong style={{ color: "#475569" }}>How to fix in Chrome:</strong> Click the 🔒 lock in the address bar
            → Site settings → Microphone → Allow → Refresh the page.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => window.location.reload()}
              style={{ flex: 1, padding: "12px 0", borderRadius: 12, border: "1px solid rgba(239,68,68,0.25)", background: "rgba(239,68,68,0.06)", color: "#dc2626", cursor: "pointer", fontWeight: 600, fontSize: 14 }}
            >
              Refresh Page
            </button>
            <button
              onClick={onTypeInstead}
              style={{ flex: 1, padding: "12px 0", borderRadius: 12, border: "1px solid rgba(6,182,212,0.25)", background: "rgba(6,182,212,0.06)", color: "#0891b2", cursor: "pointer", fontWeight: 600, fontSize: 14 }}
            >
              Type Answer Instead
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-up">
      {/* Question Card */}
      <div
        className="rounded-2xl mb-4"
        style={{ background: "rgba(6,182,212,0.04)", border: "1px solid rgba(6,182,212,0.15)", overflow: "hidden" }}
      >
        <button
          onClick={() => setShowQuestion(v => !v)}
          style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "14px 18px", background: "none", border: "none", cursor: "pointer",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#0891b2" }}>
              Module {mod.id} — {mod.title}
            </span>
          </div>
          <span style={{ color: "#0891b2", fontSize: 18, lineHeight: 1 }}>{showQuestion ? "▲" : "▼"}</span>
        </button>

        {showQuestion && (
          <div style={{ padding: "0 18px 16px" }}>
            <p style={{ fontSize: 15, lineHeight: 1.78, color: "#1e293b", whiteSpace: "pre-line" }}>{mod.question}</p>

            {mod.image && (
              <div className="mt-3">
                <ImageBlock src={mod.image} alt={`${mod.title} reference`} compact />
              </div>
            )}

            {mod.options && mod.options.length > 0 && (
              <div className="mt-3" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {mod.options.map((opt, i) => (
                  <div
                    key={i}
                    className="rounded-lg p-3"
                    style={{
                      background: opt._chosen ? "rgba(6,182,212,0.04)" : "#f8fafc",
                      border: opt._chosen ? "1px solid rgba(6,182,212,0.3)" : "1px solid #e2e8f0",
                    }}
                  >
                    <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: opt._chosen ? "#0891b2" : "#7c3aed" }}>{opt.title}</span>
                      {opt._chosen && (
                        <span style={{ fontSize: 9, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: "#0891b2", background: "rgba(6,182,212,0.1)", padding: "1px 6px", borderRadius: 4 }}>
                          Your Choice
                        </span>
                      )}
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 16 }}>
                      {opt.details.map((d, j) => (
                        <li key={j} style={{ fontSize: 12, color: "#475569", lineHeight: 1.55 }}>{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Timer + Recording Status */}
      <div className="flex items-center gap-5 mb-4" style={{ justifyContent: "center" }}>
        <div className="pulse" style={{ display: "inline-block", borderRadius: "50%", padding: 6, border: "2px solid rgba(6,182,212,0.12)" }}>
          <TimerRing timeLeft={speakTimer.timeLeft} total={mod.speakTime} phase="speak" />
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="pulse" style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444", display: "inline-block", flexShrink: 0 }} />
            <span style={{ fontSize: 14, color: "#dc2626", fontWeight: 600 }}>Recording</span>
          </div>
          <MicWave level={micLevel} />
        </div>
      </div>

      {/* Transcription notice */}
      {errorMsg && (
        <div
          className="rounded-xl p-3 mb-4"
          style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)", fontSize: 13, color: "#b45309", lineHeight: 1.55 }}
        >
          ℹ️ {errorMsg}
        </div>
      )}

      {/* Live transcript */}
      <div
        className="rounded-2xl p-4 mb-5"
        style={{ background: "#ffffff", border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.04)", minHeight: 80, maxHeight: 170, overflowY: "auto" }}
      >
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#94a3b8", marginBottom: 8 }}>
          Live Transcription
        </div>
        {transcript ? (
          <p style={{ fontSize: 14, lineHeight: 1.75, color: "#64748b" }}>
            <span style={{ color: "#1e293b" }}>{finalText}</span>
            <span style={{ color: "#94a3b8", fontStyle: "italic" }}>{interimText}</span>
            <span style={{ display: "inline-block", width: 2, height: 16, background: "#06b6d4", marginLeft: 3, verticalAlign: "middle", animation: "pulseGlow 0.8s ease-in-out infinite" }} />
          </p>
        ) : (
          <p style={{ fontSize: 13, color: "#94a3b8", fontStyle: "italic" }}>
            Listening… speak clearly into your microphone
          </p>
        )}
      </div>

      {/* Stop button */}
      <button
        onClick={onStopEarly}
        className="w-full py-4 rounded-2xl font-bold uppercase tracking-wide transition-opacity hover:opacity-90"
        style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)", color: "#dc2626", fontSize: 14, cursor: "pointer", letterSpacing: "0.06em" }}
      >
        ■ Stop Recording & Submit
      </button>
    </div>
  );
}
