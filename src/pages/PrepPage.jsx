import TimerRing from "../components/TimerRing"

export default function PrepPage({ mod, prepTimer, onSkip }) {
  return (
    <div className="animate-fade-up text-center">
      <div
        className="uppercase tracking-widest mb-1.5"
        style={{ fontSize: 11, color: "#f59e0b" }}
      >
        Preparation Time
      </div>
      <h2
        className="font-display font-bold mb-7"
        style={{ fontSize: 22, color: "#f1f5f9" }}
      >
        Read the question and plan your answer
      </h2>

      <div className="flex justify-center mb-7">
        <TimerRing
          timeLeft={prepTimer.timeLeft}
          total={mod.prepTime}
          phase="prep"
        />
      </div>

      {/* Question reminder */}
      <div
        className="rounded-xl p-5 mb-6 text-left"
        style={{
          background: "rgba(245,158,11,0.06)",
          border: "1px solid rgba(245,158,11,0.14)",
        }}
      >
        <p style={{ lineHeight: 1.78, color: "#e2e8f0", fontSize: 15 }}>
          {mod.question}
        </p>
      </div>

      <button className="btn-outline-cyan w-full" onClick={onSkip}>
        I'm Ready — Start Speaking Now
      </button>
    </div>
  )
}
