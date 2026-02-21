import { useState, useCallback, useRef } from "react";
import { QUESTION_SETS, getSetById } from "./data/questionSets";
import { evaluateAnswer } from "./services/geminiService";
import { useCountdownTimer } from "./hooks/useCountdownTimer";
import { useSpeechRecorder } from "./hooks/useSpeechRecorder";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import SetSelectionPage from "./components/SetSelectionPage";
import OptionSelectPage from "./components/OptionSelectPage";
import PrepPage from "./components/PrepPage";
import SpeakingPage from "./components/SpeakingPage";
import ResultsPage from "./components/ResultsPage";
import CompletePage from "./components/CompletePage";

const LABEL = { fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "#94a3b8" };

export default function App() {
  const [activeSetId, setActiveSetId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [modIdx, setModIdx] = useState(0);
  const [phase, setPhase] = useState("prep");
  const [evaluation, setEval] = useState(null);
  const [evalError, setError] = useState("");
  const [allResults, setAll] = useState([]);
  const [manualText, setManual] = useState("");
  const [useManual, setUseMan] = useState(false);
  const [showTranscript, setShowTx] = useState(false);
  const [chosenOptionIdx, setChosenOptionIdx] = useState(null);
  const [hiddenOptionIdx, setHiddenOptionIdx] = useState(null);

  const activeSet = activeSetId ? getSetById(activeSetId) : null;
  const modules = activeSet?.modules ?? [];
  const mod = modules[modIdx];
  const recorder = useSpeechRecorder();

  const handleSpeakEnd = useCallback(() => {
    recorder.stop();
    setPhase("auto-submitting");
  }, [recorder]);

  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const handlePrepEnd = useCallback(() => {
    if (phaseRef.current === "choose-option") return;
    recorder.start().then(() => {
      setPhase("speaking");
      speakTimer.start();
    });
  }, [recorder]);

  const prepTimer = useCountdownTimer(mod?.prepTime ?? 30, handlePrepEnd);
  const speakTimer = useCountdownTimer(mod?.speakTime ?? 60, handleSpeakEnd);

  const runEvaluation = useCallback(async (textOverride) => {
    const text = textOverride ?? (useManual ? manualText.trim() : recorder.finalText.trim());
    if (!text || text.length < 5) {
      setError("No transcription was captured. Please type your answer and submit.");
      setPhase("review");
      setUseMan(true);
      return;
    }
    setError("");
    setPhase("evaluating");
    try {
      const result = await evaluateAnswer(text, mod.title, mod.question);
      const withMeta = { ...result, transcript: text, question: mod.question, moduleTitle: mod.title, modIdx };
      setAll(prev => { const a = [...prev]; a[modIdx] = withMeta; return a; });
      setEval(withMeta);
      setPhase("results");
    } catch (err) {
      console.error("Evaluation error:", err);
      setError(`Evaluation failed: ${err.message}`);
      setPhase("review");
    }
  }, [useManual, manualText, recorder.finalText, mod, modIdx]);

  const autoSubmitCalledRef = useState(false);
  if (phase === "auto-submitting" && !autoSubmitCalledRef[0]) {
    autoSubmitCalledRef[1](true);
    setTimeout(() => runEvaluation(recorder.finalText.trim() || undefined), 0);
  }
  if (phase !== "auto-submitting" && autoSubmitCalledRef[0]) {
    autoSubmitCalledRef[1](false);
  }

  const resetModuleState = () => {
    prepTimer.stop(); speakTimer.stop();
    recorder.reset(); prepTimer.reset(); speakTimer.reset();
    setEval(null); setError(""); setManual(""); setUseMan(false); setShowTx(false);
    setChosenOptionIdx(null); setHiddenOptionIdx(null);
  };

  const startModule = useCallback((m) => {
    const target = m || mod;
    if (target?.options && target.options.length >= 3) {
      setPhase("choose-option");
    } else {
      setPhase("prep");
    }
    prepTimer.reset();
    setTimeout(() => prepTimer.start(), 0);
  }, [mod, prepTimer]);

  const handleOptionSelected = useCallback((selectedIdx, hiddenIdx) => {
    prepTimer.stop();
    setChosenOptionIdx(selectedIdx);
    setHiddenOptionIdx(hiddenIdx);
    setPhase("prep");
    prepTimer.reset();
    setTimeout(() => prepTimer.start(), 0);
  }, [prepTimer]);

  const skipToSpeak = () => {
    prepTimer.stop();
    setPhase("speaking");
    recorder.start();
    speakTimer.start();
  };

  const stopEarly = () => {
    speakTimer.stop();
    recorder.stop();
    setPhase("review");
    setShowTx(false);
  };

  const typeInstead = () => { setUseMan(true); setPhase("review"); };
  const submitManually = () => runEvaluation();

  const nextModule = () => {
    if (modIdx < modules.length - 1) {
      const nextIdx = modIdx + 1;
      resetModuleState();
      setModIdx(nextIdx);
      startModule(modules[nextIdx]);
    } else {
      setPhase("complete");
    }
  };

  const goToPrevQuestion = () => {
    if (modIdx <= 0) return;
    const prevIdx = modIdx - 1;
    resetModuleState();
    setModIdx(prevIdx);
    startModule(modules[prevIdx]);
  };

  const skipToNextQuestion = () => {
    resetModuleState();
    if (modIdx < modules.length - 1) {
      const nextIdx = modIdx + 1;
      setModIdx(nextIdx);
      startModule(modules[nextIdx]);
    } else {
      setPhase("complete");
    }
  };

  const restart = () => {
    setModIdx(0); setEval(null); setError("");
    setAll([]); setManual(""); setUseMan(false); setShowTx(false);
    setChosenOptionIdx(null); setHiddenOptionIdx(null);
    recorder.reset();
    prepTimer.reset();
    speakTimer.reset();
    startModule(modules[0]);
  };

  const selectSet = (setId) => {
    const set = getSetById(setId);
    setActiveSetId(setId);
    setModIdx(0);
    setEval(null); setError(""); setManual(""); setUseMan(false); setShowTx(false);
    setChosenOptionIdx(null); setHiddenOptionIdx(null);
    setAll([]);
    recorder.reset();
    setSidebarOpen(false);
    prepTimer.reset();
    speakTimer.reset();
    if (set?.modules?.[0]?.options?.length >= 3) {
      setPhase("choose-option");
    } else {
      setPhase("prep");
    }
    setTimeout(() => prepTimer.start(), 0);
  };

  const goHome = () => {
    resetModuleState();
    setActiveSetId(null);
    setModIdx(0);
    setPhase("prep");
    setAll([]);
    setSidebarOpen(false);
  };

  const done = allResults.filter(Boolean).length;
  const avgScore = done > 0
    ? (allResults.filter(Boolean).reduce((s, r) => s + (r?.score || 0), 0) / done).toFixed(1)
    : null;
  const prevScore = modIdx > 0 ? (allResults[modIdx - 1]?.score ?? null) : null;

  const displayMod = (mod && chosenOptionIdx !== null && hiddenOptionIdx !== null && mod.options)
    ? { ...mod, options: [
        { ...mod.options[chosenOptionIdx], _chosen: true },
        { ...mod.options[hiddenOptionIdx] },
      ]}
    : mod;

  // ── HOME SCREEN ─────────────────────────────────────────────────────────────
  if (!activeSetId) {
    return (
      <div style={{ minHeight: "100vh", background: "#f1f5f9" }}>
        <header
          className="sticky top-0 z-50 flex items-center justify-center px-5 py-3"
          style={{
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(18px)",
            borderBottom: "1px solid #e2e8f0",
            boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="flex items-center justify-center text-base"
              style={{ width: 32, height: 32, borderRadius: 9, background: "linear-gradient(135deg,#06b6d4,#8b5cf6)" }}
            >
              🎙
            </div>
            <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 18, color: "#0f172a" }}>
              CELPIP
            </span>
          </div>
        </header>
        <SetSelectionPage onSelectSet={selectSet} />
      </div>
    );
  }

  // ── EXAM SCREEN ─────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9" }}>
      <Header
        modIdx={modIdx}
        modules={modules}
        allResults={allResults}
        avgScore={avgScore}
        isRecording={recorder.status === "recording"}
        phase={phase}
        onSkipToNext={skipToNextQuestion}
        onGoToPrev={modIdx > 0 ? goToPrevQuestion : null}
        activeSet={activeSet}
        onToggleSidebar={() => setSidebarOpen(v => !v)}
      />

      <Sidebar
        activeSetId={activeSetId}
        onSelectSet={selectSet}
        onGoHome={goHome}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main style={{ maxWidth: 680, margin: "0 auto", padding: "28px 16px 72px" }}>

        {phase === "choose-option" && mod && (
          <OptionSelectPage mod={mod} timer={prepTimer} onSelected={handleOptionSelected} />
        )}

        {phase === "prep" && mod && (
          <PrepPage mod={displayMod} modIdx={modIdx} totalMods={modules.length} prepTimer={prepTimer} onSkipToSpeak={skipToSpeak} />
        )}

        {(phase === "speaking" || phase === "auto-submitting") && mod && (
          <SpeakingPage
            mod={displayMod}
            speakTimer={speakTimer}
            recorder={recorder}
            onStopEarly={stopEarly}
            onTypeInstead={typeInstead}
          />
        )}

        {/* REVIEW */}
        {phase === "review" && mod && (
          <div className="fade-up">
            <div
              className="rounded-2xl p-5 mb-5"
              style={{ background: "rgba(6,182,212,0.04)", border: "1px solid rgba(6,182,212,0.15)" }}
            >
              <div style={{ ...LABEL, color: "#0891b2", marginBottom: 8 }}>
                Module {mod.id} — {mod.title}
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.78, color: "#1e293b" }}>{mod.question}</p>
            </div>

            <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 22, color: "#0f172a", marginBottom: 6 }}>
              Review & Submit
            </h2>
            <p style={{ fontSize: 14, color: "#64748b", marginBottom: 20 }}>
              Listen back, confirm your answer, then click Submit for AI evaluation.
            </p>

            {recorder.audioUrl && (
              <div className="rounded-2xl p-4 mb-4" style={{ background: "#ffffff", border: "1px solid #e2e8f0", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
                <div style={{ ...LABEL, marginBottom: 10 }}>Your Recording</div>
                <audio controls src={recorder.audioUrl} />
              </div>
            )}

            <div className="rounded-2xl mb-4" style={{ background: "#ffffff", border: "1px solid #e2e8f0", overflow: "hidden", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
              <button
                onClick={() => setShowTx(v => !v)}
                style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", background: "none", border: "none", cursor: "pointer" }}
              >
                <span style={{ ...LABEL }}>Transcription {recorder.finalText ? "✓" : "(none)"}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    onClick={(e) => { e.stopPropagation(); setUseMan(v => !v); setShowTx(true); }}
                    style={{ fontSize: 12, color: "#0891b2", textDecoration: "underline", cursor: "pointer" }}
                  >
                    {useManual ? "← Auto" : "Edit ✏️"}
                  </span>
                  <span style={{ color: "#94a3b8", fontSize: 16 }}>{showTranscript ? "▲" : "▼"}</span>
                </div>
              </button>

              {showTranscript && (
                <div style={{ padding: "0 18px 16px" }}>
                  {useManual ? (
                    <textarea
                      value={manualText}
                      onChange={e => setManual(e.target.value)}
                      placeholder="Type your spoken response here…"
                      rows={5}
                      style={{ width: "100%", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: "12px 14px", color: "#1e293b", fontSize: 14, lineHeight: 1.72, outline: "none" }}
                    />
                  ) : (
                    <p style={{ fontSize: 14, lineHeight: 1.75, color: recorder.finalText ? "#475569" : "#94a3b8", fontStyle: recorder.finalText ? "normal" : "italic" }}>
                      {recorder.finalText || "No auto-transcription. Click Edit to type your answer."}
                    </p>
                  )}
                </div>
              )}
            </div>

            {evalError && (
              <div className="rounded-xl p-4 mb-4" style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.18)", fontSize: 13, color: "#dc2626", lineHeight: 1.55 }}>
                ⚠️ {evalError}
              </div>
            )}

            <button
              onClick={submitManually}
              className="w-full py-5 rounded-2xl font-bold text-white uppercase tracking-wider transition-opacity hover:opacity-90 active:scale-95"
              style={{ background: "linear-gradient(135deg,#06b6d4,#8b5cf6)", fontSize: 15, border: "none", cursor: "pointer", letterSpacing: "0.07em", boxShadow: "0 4px 14px rgba(6,182,212,0.25)" }}
            >
              Submit for Claude AI Evaluation →
            </button>
          </div>
        )}

        {/* EVALUATING */}
        {(phase === "evaluating" || phase === "auto-submitting") && (
          <div className="fade-up text-center" style={{ paddingTop: 60, paddingBottom: 60 }}>
            <div className="spin mx-auto mb-5" style={{ width: 60, height: 60, border: "5px solid #e2e8f0", borderTopColor: "#06b6d4", borderRadius: "50%" }} />
            <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 26, color: "#0f172a", marginBottom: 10 }}>
              Claude AI is Evaluating
            </h2>
            <p style={{ fontSize: 14, color: "#64748b", maxWidth: 360, margin: "0 auto 32px", lineHeight: 1.65 }}>
              Analyzing your response against CELPIP criteria: content, vocabulary, grammar, fluency, and coherence.
            </p>
            {["Scoring your band level…", "Identifying grammar patterns…", "Generating model answers…"].map((label, i) => (
              <div key={i} style={{ maxWidth: 320, margin: "10px auto" }}>
                <div className="shimmer-box" style={{ height: 13, borderRadius: 7, width: `${65 + i * 12}%`, margin: "0 auto" }} />
                <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 5 }}>{label}</p>
              </div>
            ))}
          </div>
        )}

        {phase === "results" && evaluation && (
          <ResultsPage
            evaluation={evaluation}
            mod={mod}
            modIdx={modIdx}
            modules={modules}
            prevScore={prevScore}
            onNext={nextModule}
          />
        )}

        {phase === "complete" && (
          <CompletePage
            allResults={allResults}
            avgScore={avgScore}
            modules={modules}
            onRestart={restart}
            onGoHome={goHome}
          />
        )}

      </main>
    </div>
  );
}
