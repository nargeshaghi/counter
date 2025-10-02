import React, { useState, useEffect } from "react";
import { FaPlay, FaPause, FaRedo } from "react-icons/fa";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    } else if (!isActive && interval !== null) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="timer-container">
      <h1 className="timer-title">
        Track Your <br /> Focus Time
      </h1>

      <div className="timer-circle">
        <span className="timer-time">{seconds}s</span>
      </div>

      <div className="timer-buttons">
        <button onClick={() => setIsActive(true)}>
          <FaPlay />
        </button>
        <button onClick={() => setIsActive(false)}>
          <FaPause />
        </button>
        <button
          onClick={() => {
            setSeconds(0);
            setIsActive(false);
          }}
        >
          <FaRedo />
        </button>
      </div>
    </div>
  );
}
