import { useState, useEffect, useRef, useCallback } from "react";

export function useCountdownTimer(seconds, onComplete) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [active, setActive] = useState(false);
  const intervalRef = useRef(null);
  const cbRef = useRef(onComplete);
  cbRef.current = onComplete;

  const start = useCallback(() => {
    setTimeLeft(seconds);
    setActive(true);
  }, [seconds]);

  const stop = useCallback(() => {
    setActive(false);
    clearInterval(intervalRef.current);
  }, []);

  const reset = useCallback(() => {
    setActive(false);
    clearInterval(intervalRef.current);
    setTimeLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (!active) return;
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(intervalRef.current);
          setActive(false);
          cbRef.current?.();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [active]);

  const formatted = `${String(Math.floor(timeLeft / 60)).padStart(2, "0")}:${String(
    timeLeft % 60
  ).padStart(2, "0")}`;

  return { timeLeft, active, formatted, start, stop, reset };
}
