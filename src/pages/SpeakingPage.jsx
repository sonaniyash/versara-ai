import TimerRing from "../components/TimerRing"
import MicWave from "../components/MicWave"

export default function SpeakingPage({ mod, speakTimer, recorder, onStop, onTypeInstead, onBack }) {
  const { status, transcript, finalText, interimText, errorMsg, micLevel } = recorder

  return (
    <div className="animate-fade-up text-center">

      {/* Requesting permission */}
      {status === "requesting" && (
        <div className="py-16">
          <div
            className="animate-spin-slow rounded-full mx-auto mb-5"
            style={{
              width: 52,
              height: 52,
              border: "4px solid rgba(6,182,212,0.15)",
              borderTopColor: "#06b6d4",
            }}
          />
          <p style={{ fontSize: 15, color: "#94a3b8" }}>
            Requesting microphone access…
          </p>
          <p className="mt-2" style={{ fontSize: 13, color: "#64748b" }}>
            Please click <strong style={{ color: "#f1f5f9" }}>Allow</strong> in
            the browser permission popup
          </p>
        </div>
      )}

      {/* Mic error */}
      {status === "error" && (
        <div
          className="rounded-2xl p-6 text-left"
          style={{
            background: "rgba(239,68,68,0.07)",
            border: "1px solid rgba(239,68,68,0.2)",
          }}
        >
          <div
            className="font-semibold mb-2.5"
            style={{ fontSize: 16, color: "#fca5a5" }}
          >
            ⚠️ Microphone Access Required
          </div>
          <p
            className="mb-4"
            style={{ fontSize: 14, color: "#f87171", lineHeight: 1.65 }}
          >
            {errorMsg}
          </p>
          <div className="flex gap-3">
            <button
              className="flex-1 py-3 rounded-xl font-semibold"
              style={{
                border: "1px solid rgba(239,68,68,0.28)",
                background: "rgba(239,68,68,0.1)",
                color: "#fca5a5",
                cursor: "pointer",
                fontSize: 14,
              }}
              onClick={onBack}
            >
              ← Go Back
            </button>
            <button
              className="flex-1 py-3 rounded-xl font-semibold"
              style={{
                border: "1px solid rgba(6,182,212,0.28)",
                background: "rgba(6,182,212,0.09)",
                color: "#06b6d4",
                cursor: "pointer",
                fontSize: 14,
              }}
              onClick={onTypeInstead}
            >
              Type Answer Instead ✏️
            </button>
          </div>
        </div>
      )}

      {/* Recording */}
      {status === "recording" && (
        <>
          {/* Timer with pulse ring */}
          <div className="flex justify-center mb-5">
            <div
              className="animate-pulse-glow"
              style={{
                padding: 10,
                borderRadius: "50%",
                border: "2px solid rgba(6,182,212,0.15)",
                display: "inline-block",
              }}
            >
              <TimerRing
                timeLeft={speakTimer.timeLeft}
                total={mod.speakTime}
                phase="speak"
              />
            </div>
          </div>

          {/* Recording indicator */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <span
              className="inline-block rounded-full animate-pulse-glow"
              style={{ width: 10, height: 10, background: "#ef4444" }}
            />
            <span style={{ fontSize: 14, color: "#fca5a5", fontWeight: 600 }}>
              Recording in progress — speak clearly
            </span>
          </div>

          {/* Mic level visualizer */}
          <div className="flex justify-center mb-5">
            <MicWave level={micLevel} active={true} />
          </div>

          {/* Notice (non-critical errors like no SR support) */}
          {errorMsg && (
            <div
              className="rounded-xl p-4 mb-4 text-left"
              style={{
                background: "rgba(245,158,11,0.06)",
                border: "1px solid rgba(245,158,11,0.15)",
                fontSize: 13,
                color: "#fcd34d",
                lineHeight: 1.55,
              }}
            >
              ℹ️ {errorMsg}
            </div>
          )}

          {/* Live transcript */}
          <div
            className="rounded-xl p-5 mb-5 text-left overflow-y-auto"
            style={{
              background: "rgba(0,0,0,0.42)",
              border: "1px solid rgba(255,255,255,0.06)",
              minHeight: 90,
              maxHeight: 190,
            }}
          >
            <div
              className="uppercase tracking-widest mb-2"
              style={{ fontSize: 10, color: "#475569" }}
            >
              Live Transcription
            </div>
            {transcript ? (
              <p style={{ fontSize: 14, lineHeight: 1.75, color: "#94a3b8" }}>
                <span style={{ color: "#cbd5e1" }}>{finalText}</span>
                <span style={{ color: "#64748b", fontStyle: "italic" }}>
                  {interimText}
                </span>
                <span
                  style={{
                    display: "inline-block",
                    width: 2,
                    height: 16,
                    background: "#06b6d4",
                    marginLeft: 3,
                    verticalAlign: "middle",
                    animation: "pulseGlow 0.8s ease-in-out infinite",
                  }}
                />
              </p>
            ) : (
              <p style={{ fontSize: 13, color: "#475569", fontStyle: "italic" }}>
                Listening… speak clearly into your microphone
              </p>
            )}
          </div>

          <button className="btn-outline-red w-full" onClick={onStop}>
            ■ Stop Recording & Review
          </button>
        </>
      )}
    </div>
  )
}
