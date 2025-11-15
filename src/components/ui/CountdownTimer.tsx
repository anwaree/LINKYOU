import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

const CountdownTimer = () => {
  const [timer, setTimer] = useState(10);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top duration-500">
      <div className="bg-countdown text-countdown-foreground px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-sm">
        <Clock className="w-6 h-6 animate-pulse" />
        <div className="text-lg font-bold">
          الانتقال خلال: <span className="text-2xl tabular-nums">{timer}</span> ثانية
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;
