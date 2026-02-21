import { useState, useEffect } from "react";

export default function ScoreBar({ label, value }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth((value / 12) * 100), 350);
    return () => clearTimeout(t);
  }, [value]);

  const color = value >= 9 ? "#16a34a" : value >= 6 ? "#d97706" : "#dc2626";

  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span style={{ fontSize: 14, color: "#64748b" }}>{label}</span>
        <span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, fontSize: 14, color }}>{value}/12</span>
      </div>
      <div style={{ height: 6, borderRadius: 9999, background: "#e2e8f0", overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: color,
            borderRadius: 9999,
            transition: "width 1.3s cubic-bezier(0.4,0,0.2,1)",
          }}
        />
      </div>
    </div>
  );
}
