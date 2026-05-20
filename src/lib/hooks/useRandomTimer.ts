import { useEffect, useRef, useState } from "react";

const randomDelay = (minMs: number, maxMs: number) =>
  Math.random() * (maxMs - minMs) + minMs;

export const useRandomTimer = (
  callback: () => void,
  minMs: number,
  maxMs: number,
) => {
  const [isRunning, setIsRunning] = useState(false);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!isRunning) return;

    const run = () => {
      timeoutRef.current = setTimeout(
        () => {
          callbackRef.current();
          run();
        },
        randomDelay(minMs, maxMs),
      );
    };

    run();

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isRunning, minMs, maxMs]);

  const toggle = () => setIsRunning((prev) => !prev);

  return { isRunning, toggle };
};

export default useRandomTimer;
