import React, { useEffect, useRef, useState } from "react";
import "./Timer.css";

interface Props {
  onTimeExpired: () => void;
  isTimerRunning: boolean;
  handleSetTotalTime: (newTotalTime: number) => void;
  totalTime: number;
}

function Timer({
  onTimeExpired,
  isTimerRunning,
  handleSetTotalTime,
  totalTime,
}: Props) {
  const DEFAULT_COUNTDOWN_SECONDS = 5;
  const SECONDS_PER_MINUTE = 60;
  const SECONDS_PER_HOUR = 3600;

  const [timeLeft, setTimeLeft] = useState(DEFAULT_COUNTDOWN_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const [errors, setErrors] = useState({
    hours: "",
    minutes: "",
    seconds: "",
  });

  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    setTimeLeft(totalTime);
    setIsRunning(isTimerRunning);
  }, [isTimerRunning, totalTime]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => (prev > 1 ? prev - 1 : 0));
      }, 1000);
    }

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  // "time expired" effect
  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      onTimeExpired();
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    }
  }, [timeLeft, isRunning, onTimeExpired]);

  const handleToggleRunning = () => {
    setIsRunning((prev) => !prev);
  };

  const handleSetTime = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (errors.hours || errors.minutes) return;

    const formData = new FormData(event.currentTarget);
    const hours = parseInt((formData.get("hours") as string) || "0", 10);
    const minutes = parseInt((formData.get("minutes") as string) || "0", 10);
    const seconds = parseInt((formData.get("seconds") as string) || "0", 10);
    handleSetTotalTime(
      hours * SECONDS_PER_HOUR + minutes * SECONDS_PER_MINUTE + seconds
    );
    setTimeLeft(
      hours * SECONDS_PER_HOUR + minutes * SECONDS_PER_MINUTE + seconds
    );
    //
  };

  const validation = (event: React.ChangeEvent<HTMLInputElement>) => {
    const name = event.currentTarget.name;
    const value = parseInt(event.currentTarget.value);

    const newErrors = { ...errors };

    switch (name) {
      case "hours":
        if (value < 0 || value > 5) {
          newErrors.hours = "Enter a value between 0 and 5";
        } else {
          newErrors.hours = "";
        }
        break;
      case "minutes":
        if (value < 0 || value > 59) {
          newErrors.minutes = "Enter a value between 0 and 59";
        } else {
          newErrors.minutes = "";
        }
        break;
      case "seconds":
        if (value < 0 || value > 59) {
          newErrors.seconds = "Enter a value between 0 and 59";
        } else {
          newErrors.seconds = "";
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
  };

  const timerHours = Math.trunc(timeLeft / SECONDS_PER_HOUR);
  const remainder = timeLeft % SECONDS_PER_HOUR;
  const timerMinutes = Math.trunc(remainder / SECONDS_PER_MINUTE);
  const timerSeconds = remainder % SECONDS_PER_MINUTE;

  const timeString = [
    String(timerHours), // hours → 2 digits
    String(timerMinutes).padStart(2, "0"), // minutes → 2 digits (e.g. 04)
    String(timerSeconds).padStart(2, "0"), // timeLeft → 2 digits
  ].join(":");

  return (
    <div className="d-flex justify-content-center align-items-center flex-column">
      <div id="time-display" className="display-5 mb-2">
        {timeString}
      </div>
      <button className="btn btn-primary" onClick={handleToggleRunning}>
        {isRunning ? "Pause" : "Start"}
      </button>

      <form className="d-flex flex-column mb-5 mt-5" onSubmit={handleSetTime}>
        <label htmlFor="hours">Enter hours (0 - 5)</label>
        <input
          id="hours"
          type="text"
          name="hours"
          onChange={validation}
          className="form-control border-3"
        />
        {errors.hours && <span className="text-danger">{errors.hours}</span>}
        <label htmlFor="minutes">Enter minutes (0 - 59)</label>
        <input
          id="minutes"
          type="text"
          name="minutes"
          onChange={validation}
          className="form-control border-3"
        />
        {errors.minutes && (
          <span className="text-danger">{errors.minutes}</span>
        )}
        <label htmlFor="seconds">Enter seconds (0 - 59)</label>
        <input
          id="seconds"
          type="text"
          name="seconds"
          onChange={validation}
          className="form-control border-3"
        />
        {errors.seconds && (
          <span className="text-danger">{errors.seconds}</span>
        )}
        <button className="btn btn-dark mt-2" type="submit">
          Set Time
        </button>
      </form>
    </div>
  );
}

export default Timer;
