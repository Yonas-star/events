'use client';

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  targetDate: Date;
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +targetDate - +new Date();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="text-center">
      <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
        <span className="text-2xl font-bold text-white">{value.toString().padStart(2, '0')}</span>
      </div>
      <span className="text-xs text-white/80 mt-1">{label}</span>
    </div>
  );

  return (
    <div className="bg-gradient-to-r from-blue-600/90 to-purple-600/90 rounded-xl p-6 shadow-xl">
      <div className="flex items-center justify-center mb-4">
        <Clock className="w-6 h-6 text-white mr-2" />
        <h3 className="text-xl font-bold text-white">Live Event Starts In</h3>
      </div>
      
      <div className="flex justify-center space-x-4">
        <TimeUnit value={timeLeft.days} label="Days" />
        <div className="text-white text-2xl font-bold">:</div>
        <TimeUnit value={timeLeft.hours} label="Hours" />
        <div className="text-white text-2xl font-bold">:</div>
        <TimeUnit value={timeLeft.minutes} label="Minutes" />
        <div className="text-white text-2xl font-bold">:</div>
        <TimeUnit value={timeLeft.seconds} label="Seconds" />
      </div>
    </div>
  );
}