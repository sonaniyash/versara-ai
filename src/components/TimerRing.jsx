export default function TimerRing({ timeLeft, total, phase }) {
  const warning = timeLeft <= 10 && timeLeft > 0;
  const r = 52;
  const circ = 2 * Math.PI * r;
  const dash = total > 0 ? circ * (timeLeft / total) : 0;
  const color = warning ? "#ef4444" : phase === "prep" ? "#d97706" : "#0891b2";

  return (
    <div className="relative flex items-center justify-center" style={{ width: 136, height: 136 }}>
      <svg width="136" height="136" className="absolute" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="68" cy="68" r={r} fill="none" stroke="#e2e8f0" strokeWidth="7" />
        <circle
          cx="68" cy="68" r={r} fill="none"
          stroke={color} strokeWidth="7" strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{ transition: "stroke-dasharray 0.95s linear, stroke 0.3s ease" }}
        />
      </svg>
      <div className="text-center z-10">
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 28, fontWeight: 700, color: warning ? "#ef4444" : "#0f172a", lineHeight: 1 }}>
          {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:{String(timeLeft % 60).padStart(2, "0")}
        </div>
        <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "#94a3b8", marginTop: 4 }}>
          {phase === "prep" ? "Prepare" : "Speaking"}
        </div>
      </div>
    </div>
  );
}
