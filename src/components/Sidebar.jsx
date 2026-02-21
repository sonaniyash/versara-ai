import { QUESTION_SETS } from "../data/questionSets";

export default function Sidebar({ activeSetId, onSelectSet, onGoHome, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: "fixed", inset: 0, zIndex: 40,
            background: "rgba(0,0,0,0.2)",
            backdropFilter: "blur(4px)",
          }}
          className="lg:hidden"
        />
      )}

      <aside
        style={{
          position: "fixed", top: 57, left: 0, bottom: 0, zIndex: 45,
          width: 260,
          background: "#ffffff",
          borderRight: "1px solid #e2e8f0",
          boxShadow: isOpen ? "4px 0 24px rgba(0,0,0,0.06)" : "none",
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.25s ease",
          overflowY: "auto",
          display: "flex", flexDirection: "column",
        }}
      >
        <button
          onClick={onGoHome}
          style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "16px 20px",
            background: "none", border: "none", borderBottom: "1px solid #e2e8f0",
            cursor: "pointer", width: "100%", textAlign: "left",
          }}
        >
          <span style={{ fontSize: 16 }}>🏠</span>
          <span style={{ fontSize: 13, color: "#64748b", fontWeight: 500 }}>All Practice Tests</span>
        </button>

        <div style={{ padding: "12px 12px 20px", flex: 1 }}>
          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "#94a3b8", marginBottom: 10, paddingLeft: 8 }}>
            Question Sets
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {QUESTION_SETS.map((set) => {
              const active = set.id === activeSetId;
              return (
                <button
                  key={set.id}
                  onClick={() => { onSelectSet(set.id); onClose(); }}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer",
                    textAlign: "left", width: "100%",
                    background: active ? `${set.color}10` : "transparent",
                    outline: active ? `1px solid ${set.color}40` : "none",
                    transition: "all 0.15s",
                  }}
                >
                  <div
                    style={{
                      width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                      background: active ? `${set.color}18` : "#f1f5f9",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 16,
                    }}
                  >
                    {set.icon}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                      fontSize: 13, fontWeight: active ? 600 : 400,
                      color: active ? "#0f172a" : "#64748b",
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                    }}>
                      {set.title}
                    </div>
                    <div style={{ fontSize: 11, color: "#94a3b8" }}>
                      {set.modules.length} modules
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
