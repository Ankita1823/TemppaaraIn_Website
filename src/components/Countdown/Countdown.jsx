import React, { useState, useEffect, useMemo } from 'react';
import './Countdown.css';

const Countdown = ({ targetDate }) => {
  const defaultTargetDate = useMemo(() => new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), []);
  const finalTargetDate = targetDate || defaultTargetDate;
  
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00'
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = finalTargetDate - new Date();
      
      if (difference > 0) {
        setTimeLeft({
          days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, '0'),
          hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
          minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(2, '0'),
          seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, '0')
        });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();

    return () => clearInterval(timer);
  }, [finalTargetDate]);

  return (
    <div className="countdown d-flex gap-3">
      <div className="text-center">
        <small className="text-muted">Days</small>
        <div className="display-4 fw-bold">{timeLeft.days}</div>
      </div>
      <span className="display-4 fw-bold text-primary">:</span>
      <div className="text-center">
        <small className="text-muted">Hours</small>
        <div className="display-4 fw-bold">{timeLeft.hours}</div>
      </div>
      <span className="display-4 fw-bold text-primary">:</span>
      <div className="text-center">
        <small className="text-muted">Minutes</small>
        <div className="display-4 fw-bold">{timeLeft.minutes}</div>
      </div>
      <span className="display-4 fw-bold text-primary">:</span>
      <div className="text-center">
        <small className="text-muted">Seconds</small>
        <div className="display-4 fw-bold">{timeLeft.seconds}</div>
      </div>
    </div>
  );
};

export default Countdown;
