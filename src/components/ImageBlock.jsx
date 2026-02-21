import { useState } from "react";

export default function ImageBlock({ src, alt, compact = false }) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  if (errored || !src) return null;

  return (
    <>
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between"
          style={{
            padding: compact ? "10px 14px" : "12px 18px",
            borderBottom: "1px solid #f1f5f9",
          }}
        >
          <div className="flex items-center gap-2">
            <div
              style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#06b6d4",
              }}
            />
            <span style={{
              fontSize: 11, fontWeight: 600, textTransform: "uppercase",
              letterSpacing: "0.1em", color: "#0891b2",
            }}>
              Reference Image
            </span>
          </div>
          <button
            onClick={() => setZoomed(true)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: 12, color: "#94a3b8", display: "flex", alignItems: "center", gap: 4,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /><line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" />
            </svg>
            Zoom
          </button>
        </div>

        {/* Image area */}
        <div
          style={{
            position: "relative",
            minHeight: compact ? 80 : 100,
            background: "#f8fafc",
            cursor: "pointer",
          }}
          onClick={() => setZoomed(true)}
        >
          {!loaded && !errored && (
            <div
              style={{
                position: "absolute", inset: 0,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                gap: 8,
              }}
            >
              <div
                className="spin"
                style={{
                  width: 28, height: 28, borderRadius: "50%",
                  border: "3px solid #e2e8f0", borderTopColor: "#06b6d4",
                }}
              />
              <span style={{ fontSize: 12, color: "#94a3b8" }}>Loading image…</span>
            </div>
          )}
          <img
            src={src}
            alt={alt || "Reference image"}
            style={{
              width: "50%",
              margin: "0 auto",
              display: loaded ? "block" : "none",
              objectFit: "contain",
              maxHeight: compact ? 140 : 210,
            }}
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
          />
        </div>

        {/* Footer hint */}
        <div
          style={{
            padding: "8px 18px",
            borderTop: "1px solid #f1f5f9",
            textAlign: "center",
          }}
        >
          <span style={{ fontSize: 11, color: "#94a3b8" }}>
            Click image to enlarge
          </span>
        </div>
      </div>

      {/* Lightbox overlay */}
      {zoomed && (
        <div
          onClick={() => setZoomed(false)}
          style={{
            position: "fixed", inset: 0, zIndex: 999,
            background: "rgba(0,0,0,0.75)",
            backdropFilter: "blur(8px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: 24,
            cursor: "zoom-out",
          }}
        >
          <div style={{ position: "relative", maxWidth: "90vw", maxHeight: "90vh" }}>
            <img
              src={src}
              alt={alt || "Reference image"}
              style={{
                maxWidth: "90vw",
                maxHeight: "85vh",
                borderRadius: 12,
                boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
                objectFit: "contain",
              }}
            />
            <button
              onClick={() => setZoomed(false)}
              style={{
                position: "absolute", top: -14, right: -14,
                width: 36, height: 36, borderRadius: "50%",
                background: "#ffffff", border: "none", cursor: "pointer",
                boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, color: "#64748b", fontWeight: 700,
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
