import { useEffect, useState } from "react";

export const useTimer = (callback: () => void, ms: number) => {
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      callback();
    }, ms);

    return () => clearInterval(interval);
  }, [isRunning, callback, ms]);

  const toggle = () => setIsRunning(!isRunning);

  return { isRunning, toggle };
};

export default useTimer;
