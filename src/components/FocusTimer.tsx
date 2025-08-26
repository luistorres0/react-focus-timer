import Timer from "./Timer";
import "./FocusTimer.css";

interface Props {
  onTimeExpired: () => void;
  isFocusTimerRunning: boolean;
  handleSetTotalTime: (newTotalTime: number) => void;
  totalTime: number
}

function FocusTimer({
  onTimeExpired,
  isFocusTimerRunning,
  handleSetTotalTime,
  totalTime
}: Props) {
  return (
    <div>
      <h2 className="focus-timer-heading">FOCUS</h2>
      <Timer
        onTimeExpired={onTimeExpired}
        isTimerRunning={isFocusTimerRunning}
        handleSetTotalTime={handleSetTotalTime}
        totalTime={totalTime}
      />
    </div>
  );
}

export default FocusTimer;
