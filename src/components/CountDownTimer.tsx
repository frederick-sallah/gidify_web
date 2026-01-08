import { useState, useEffect, useRef, useCallback } from "react";

const CountdownTimer = (initialSeconds: number) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isExpired, setIsExpired] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = useCallback(
    (duration = initialSeconds) => {
      // Clear any existing timer first
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      setSecondsLeft(duration);
      setIsExpired(false);

      intervalRef.current = setInterval(() => {
        setSecondsLeft((prevSeconds) => {
          if (prevSeconds <= 1) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setIsExpired(true);
            return 0;
          }
          return prevSeconds - 1;
        });
      }, 1000);
    },
    [initialSeconds]
  );

  useEffect(() => {
    startTimer(); // Start timer on mount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current); // Cleanup on unmount
      }
    };
  }, [startTimer]);

  // Format time as MM:SS (adjust as needed)
  const formattedTime = `${Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, "0")}:${(secondsLeft % 60).toString().padStart(2, "0")}`;

  return { secondsLeft, isExpired, formattedTime, startTimer };
};

export default CountdownTimer;
