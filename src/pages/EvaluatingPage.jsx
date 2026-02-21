export default function EvaluatingPage() {
  return (
    <div
      className="animate-fade-up text-center"
      style={{ paddingTop: 60, paddingBottom: 60 }}
    >
      <div
        className="animate-spin-slow rounded-full mx-auto mb-6"
        style={{
          width: 60,
          height: 60,
          border: "5px solid rgba(6,182,212,0.12)",
          borderTopColor: "#06b6d4",
        }}
      />
      <h2
        className="font-display font-bold mb-2.5"
        style={{ fontSize: 26, color: "#f1f5f9" }}
      >
        Claude AI is Evaluating
      </h2>
      <p
        className="mx-auto mb-8"
        style={{
          fontSize: 14,
          color: "#64748b",
          maxWidth: 360,
          lineHeight: 1.65,
        }}
      >
        Analyzing your response against official CELPIP criteria: content,
        vocabulary, grammar, fluency, and coherence.
      </p>

      {["Scoring your band level…", "Identifying grammar patterns…", "Generating model answers…"].map(
        (text, i) => (
          <div key={i} className="mx-auto mb-2" style={{ maxWidth: 320 }}>
            <div
              className="shimmer-bg rounded-full mx-auto"
              style={{
                height: 12,
                width: `${65 + i * 12}%`,
                marginBottom: 4,
              }}
            />
            <p style={{ fontSize: 12, color: "#475569" }}>{text}</p>
          </div>
        )
      )}
    </div>
  )
}
