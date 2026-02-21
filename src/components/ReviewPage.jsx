export default function ReviewPage({ recorder, onSubmit, evalError }) {
  const { audioUrl, finalText } = recorder;
  const [useManual, setUseManual] = window.__reviewState || [false, () => {}];

  return (
    <div className="fade-up">
      <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 22, color: "#f1f5f9", marginBottom: 6 }}>
        Review Your Response
      </h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 20 }}>
        Listen back, check the transcript, then submit for Claude AI evaluation.
      </p>

      {audioUrl && (
        <div
          className="rounded-2xl p-4 mb-4"
          style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#64748b", marginBottom: 10 }}>
            Your Recording
          </div>
          <audio controls src={audioUrl} />
        </div>
      )}

      <div
        className="rounded-2xl p-5 mb-4"
        style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#64748b", marginBottom: 8 }}>
          Transcription
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.75, color: finalText ? "#cbd5e1" : "#475569", fontStyle: finalText ? "normal" : "italic" }}>
          {finalText || "No auto-transcription. Use a proxy or type your answer manually above."}
        </p>
      </div>

      {evalError && (
        <div
          className="rounded-xl p-4 mb-4"
          style={{ background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.18)", fontSize: 13, color: "#fca5a5", lineHeight: 1.55 }}
        >
          ⚠️ {evalError}
        </div>
      )}

      <button
        onClick={onSubmit}
        className="w-full py-5 rounded-2xl font-bold text-white uppercase tracking-wider transition-opacity hover:opacity-90 active:scale-95"
        style={{ background: "linear-gradient(135deg,#06b6d4,#8b5cf6)", fontSize: 15, border: "none", cursor: "pointer", letterSpacing: "0.07em" }}
      >
        Submit for Claude AI Evaluation →
      </button>
    </div>
  );
}
