import Timer from "./Timer";
import "./BreakTimer.css";

interface Props {
  onTimeExpired: () => void;
  isBreakTimerRunning: boolean;
  handleSetTotalTime: (newTotalTime: number) => void;
  totalTime: number;
}

function BreakTimer({
  onTimeExpired,
  isBreakTimerRunning,
  handleSetTotalTime,
  totalTime,
}: Props) {
  return (
    <div>
      <h2 className="break-timer-heading">BREAK</h2>
      <Timer
        onTimeExpired={onTimeExpired}
        isTimerRunning={isBreakTimerRunning}
        handleSetTotalTime={handleSetTotalTime}
        totalTime={totalTime}
      />
    </div>
  );
}

export default BreakTimer;
