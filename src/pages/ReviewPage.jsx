import { useState } from "react"

export default function ReviewPage({ recorder, onSubmit, evalError }) {
  const [useManual, setUseManual] = useState(!recorder.finalText)
  const [manualText, setManualText] = useState("")

  const handleSubmit = () => {
    const text = useManual ? manualText.trim() : recorder.finalText.trim()
    onSubmit(text)
  }

  return (
    <div className="animate-fade-up">
      <h2
        className="font-display font-bold mb-1.5"
        style={{ fontSize: 22, color: "#f1f5f9" }}
      >
        Review Your Response
      </h2>
      <p className="mb-6" style={{ fontSize: 14, color: "#64748b" }}>
        Listen to your recording, check the transcript, then submit for Claude
        AI evaluation.
      </p>

      {/* Audio playback */}
      {recorder.audioUrl && (
        <div
          className="card-base p-4 mb-4"
        >
          <div
            className="uppercase tracking-widest mb-3"
            style={{ fontSize: 10, color: "#64748b" }}
          >
            Your Recording
          </div>
          <audio controls src={recorder.audioUrl} />
        </div>
      )}

      {/* Transcript */}
      <div className="card-base p-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div
            className="uppercase tracking-widest"
            style={{ fontSize: 10, color: "#64748b" }}
          >
            Transcription
          </div>
          <button
            style={{
              fontSize: 12,
              color: "#06b6d4",
              background: "none",
              border: "none",
              cursor: "pointer",
              textDecoration: "underline",
            }}
            onClick={() => setUseManual(!useManual)}
          >
            {useManual ? "← Use auto transcript" : "Edit / type manually ✏️"}
          </button>
        </div>

        {useManual ? (
          <textarea
            value={manualText}
            onChange={(e) => setManualText(e.target.value)}
            placeholder="Type or paste your spoken response here for AI evaluation…"
            rows={6}
            style={{
              width: "100%",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 10,
              padding: "12px 14px",
              color: "#e2e8f0",
              fontSize: 14,
              lineHeight: 1.72,
              outline: "none",
            }}
          />
        ) : (
          <div style={{ minHeight: 70 }}>
            {recorder.finalText ? (
              <p style={{ fontSize: 14, lineHeight: 1.75, color: "#cbd5e1" }}>
                {recorder.finalText}
              </p>
            ) : (
              <p
                style={{
                  fontSize: 13,
                  color: "#475569",
                  fontStyle: "italic",
                }}
              >
                No automatic transcription captured. Click "Edit / type
                manually" to enter your answer, or re-record.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Error */}
      {evalError && (
        <div
          className="rounded-xl p-4 mb-4"
          style={{
            background: "rgba(239,68,68,0.07)",
            border: "1px solid rgba(239,68,68,0.18)",
            fontSize: 13,
            color: "#fca5a5",
            lineHeight: 1.55,
          }}
        >
          ⚠️ {evalError}
        </div>
      )}

      <button className="btn-primary" onClick={handleSubmit}>
        Submit for Claude AI Evaluation →
      </button>
    </div>
  )
}
