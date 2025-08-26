import { useCallback, useState } from "react";
import FocusTimer from "./FocusTimer";
import BreakTimer from "./BreakTimer";

function Home() {
  const DEFAULT_TOTAL_TIME = 5; // seconds
  const [isFocusInterval, setIsFocusInterval] = useState(true);
  const [isFocusTimerRunning, setIsFocusTimerRunning] = useState(false);
  const [isBreakTimerRunning, setIsBreakTimerRunning] = useState(false);
  const [focusTotalTime, setFocusTotalTime] = useState(DEFAULT_TOTAL_TIME);
  const [breakTotalTime, setBreakTotalTime] = useState(DEFAULT_TOTAL_TIME);

  const handleTimeExpired = useCallback(() => {
    if (isFocusInterval) {
      setIsFocusTimerRunning(false);
      setIsBreakTimerRunning(true);
    } else {
      setIsFocusTimerRunning(true);
      setIsBreakTimerRunning(false);
    }
    setIsFocusInterval((prev) => !prev);
  }, [isFocusInterval]);

  const handleSetTotalTime = (newTotalTime: number) => {
    if (isFocusInterval) {
      setFocusTotalTime(newTotalTime);
    } else {
      setBreakTotalTime(newTotalTime);
    }
  };

  const handleFocusNavButtonClicked = () => {
    setIsFocusInterval(true);
    setIsFocusTimerRunning(false);
  };

  const handleBreakNavButtonClicked = () => {
    setIsFocusInterval(false);
    setIsBreakTimerRunning(false);
  };

  return (
    <div className="d-flex vh-100 flex-column justify-content-center">
      <div className="text-center">
        <button
          className={isFocusInterval ? "btn btn-dark" : "btn btn-light"}
          onClick={handleFocusNavButtonClicked}
        >
          FOCUS
        </button>
        <button
          className={!isFocusInterval ? "btn btn-dark" : "btn btn-light"}
          onClick={handleBreakNavButtonClicked}
        >
          BREAK
        </button>
      </div>
      {isFocusInterval ? (
        <FocusTimer
          onTimeExpired={handleTimeExpired}
          isFocusTimerRunning={isFocusTimerRunning}
          handleSetTotalTime={handleSetTotalTime}
          totalTime={focusTotalTime}
        />
      ) : (
        <BreakTimer
          onTimeExpired={handleTimeExpired}
          isBreakTimerRunning={isBreakTimerRunning}
          handleSetTotalTime={handleSetTotalTime}
          totalTime={breakTotalTime}
        />
      )}
    </div>
  );
}

export default Home;
