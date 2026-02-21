import { useState, useRef, useCallback } from "react";

/**
 * useSpeechRecorder
 *
 * Handles:
 *  - Microphone permission request
 *  - MediaRecorder for audio capture + playback
 *  - Web Speech API for live transcription
 *  - AudioContext analyser for mic level visualization
 *
 * Status values: "idle" | "requesting" | "recording" | "stopped" | "error"
 */
export function useSpeechRecorder() {
  const [status, setStatus] = useState("idle");
  const [finalText, setFinalText] = useState("");
  const [interimText, setInterimText] = useState("");
  const [audioUrl, setAudioUrl] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [micLevel, setMicLevel] = useState(0);

  const mrRef = useRef(null);       // MediaRecorder
  const recRef = useRef(null);      // SpeechRecognition
  const chunksRef = useRef([]);     // audio chunks
  const finalRef = useRef("");      // accumulates final transcript
  const animRef = useRef(null);     // requestAnimationFrame id
  const streamRef = useRef(null);   // MediaStream
  const audioCtxRef = useRef(null); // AudioContext

  // ── Stop mic visualiser ───────────────────────────────────────────────────
  const stopMicViz = useCallback(() => {
    cancelAnimationFrame(animRef.current);
    setMicLevel(0);
    try { audioCtxRef.current?.close(); } catch (_) {}
  }, []);

  // ── Start mic level visualiser via AudioContext analyser ──────────────────
  const startMicViz = useCallback((stream) => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = ctx;
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      src.connect(analyser);
      const buf = new Uint8Array(analyser.frequencyBinCount);

      const tick = () => {
        analyser.getByteFrequencyData(buf);
        const avg = buf.reduce((a, b) => a + b, 0) / buf.length;
        setMicLevel(Math.min(100, avg * 2.4));
        animRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch (_) {}
  }, []);

  // ── Start recording ───────────────────────────────────────────────────────
  const start = useCallback(async () => {
    setStatus("requesting");
    setErrorMsg("");
    setFinalText("");
    setInterimText("");
    setAudioUrl(null);
    finalRef.current = "";
    chunksRef.current = [];

    // 1. Request microphone
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
    } catch (err) {
      setStatus("error");
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setErrorMsg(
          "Microphone access denied. Click the 🔒 lock icon in your browser's address bar → Site settings → Microphone → Allow, then refresh."
        );
      } else if (err.name === "NotFoundError") {
        setErrorMsg("No microphone found. Please connect a microphone and try again.");
      } else {
        setErrorMsg(`Microphone error: ${err.message}`);
      }
      return;
    }

    // 2. Start mic visualizer
    startMicViz(stream);

    // 3. Set up MediaRecorder for audio playback after recording
    const mimeType =
      ["audio/webm;codecs=opus", "audio/webm", "audio/ogg"].find(
        (m) => MediaRecorder.isTypeSupported(m)
      ) || "";

    const mr = new MediaRecorder(stream, mimeType ? { mimeType } : {});
    mrRef.current = mr;

    mr.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    mr.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: mimeType || "audio/webm" });
      setAudioUrl(URL.createObjectURL(blob));
      stream.getTracks().forEach((t) => t.stop());
      stopMicViz();
    };

    mr.start(100); // collect data every 100ms

    // 4. Web Speech API for live transcription
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setStatus("recording");
      setErrorMsg(
        "Live transcription is not supported in this browser. Try Chrome or Edge. Your audio is still recording — you can type your answer manually."
      );
      return;
    }

    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-US";
    recRef.current = rec;

    rec.onstart = () => setStatus("recording");

    rec.onresult = (e) => {
      let interim = "";
      let final = finalRef.current;
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) {
          final += e.results[i][0].transcript + " ";
        } else {
          interim += e.results[i][0].transcript;
        }
      }
      finalRef.current = final;
      setFinalText(final);
      setInterimText(interim);
    };

    rec.onerror = (e) => {
      // "no-speech" and "aborted" are non-critical
      if (e.error !== "no-speech" && e.error !== "aborted") {
        setErrorMsg(`Transcription note: ${e.error}. Audio is still being recorded.`);
      }
    };

    // Auto-restart recognition when it ends (it stops after ~60s of silence)
    rec.onend = () => {
      setInterimText("");
      if (mrRef.current?.state === "recording") {
        try { rec.start(); } catch (_) {}
      }
    };

    try {
      rec.start();
    } catch (_) {
      setStatus("recording");
    }
  }, [startMicViz, stopMicViz]);

  // ── Stop recording ────────────────────────────────────────────────────────
  const stop = useCallback(() => {
    try { recRef.current?.stop(); } catch (_) {}
    if (mrRef.current?.state === "recording") mrRef.current.stop();
    setStatus("stopped");
    setInterimText("");
    stopMicViz();
  }, [stopMicViz]);

  // ── Reset everything ──────────────────────────────────────────────────────
  const reset = useCallback(() => {
    try { recRef.current?.stop(); } catch (_) {}
    if (mrRef.current?.state === "recording") mrRef.current.stop();
    streamRef.current?.getTracks().forEach((t) => t.stop());
    stopMicViz();
    setStatus("idle");
    setFinalText("");
    setInterimText("");
    setAudioUrl(null);
    setErrorMsg("");
    finalRef.current = "";
  }, [stopMicViz]);

  return {
    status,
    finalText,
    interimText,
    transcript: finalText + interimText, // combined for display
    audioUrl,
    errorMsg,
    micLevel,
    start,
    stop,
    reset,
  };
}
