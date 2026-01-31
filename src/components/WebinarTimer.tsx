import React, { useEffect, useState } from "react";

const WebinarTimer = () => {
  // Set your next webinar date/time here (e.g., next day at 7pm)
  const nextWebinar = React.useMemo(() => {
    const now = new Date();
    const next = new Date(now);
    next.setHours(19, 0, 0, 0); // 7:00pm today
    if (now > next) {
      next.setDate(next.getDate() + 1); // if past 7pm, set to tomorrow
    }
    return next;
  }, []);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const diff = Math.max(0, nextWebinar.getTime() - now.getTime());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, mins, secs });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [nextWebinar]);

  return (
    <div className="webinar__timer bg-white/80 rounded-lg p-4 flex flex-col gap-2 w-fit mt-2" style={{fontFamily: 'Inter, Helvetica, Arial, sans-serif'}}>
      <h3 className="text-base font-semibold mb-2">Next webinar starts in</h3>
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold">{String(timeLeft.days).padStart(2, '0')}</span>
          <span className="text-xs">DAYS</span>
        </div>
        <span className="text-2xl font-bold">:</span>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="text-xs">HR</span>
        </div>
        <span className="text-2xl font-bold">:</span>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold">{String(timeLeft.mins).padStart(2, '0')}</span>
          <span className="text-xs">MINS</span>
        </div>
        <span className="text-2xl font-bold">:</span>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold">{String(timeLeft.secs).padStart(2, '0')}</span>
          <span className="text-xs">SEC</span>
        </div>
      </div>
    </div>
  );
};

export default WebinarTimer;