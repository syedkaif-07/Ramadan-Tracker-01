import React, { useState, useEffect } from "react";

function getTimeDetails(targetDate) {
  const now = new Date();
  const end = new Date(targetDate);
  const diff = end - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  // console.log("Days",days);
  // console.log("hours",hours);
  // console.log("minutes",minutes);
  // console.log("seconds",seconds);

  return { days, hours, minutes, seconds };
  
}

export default function Timer() {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const data = getTimeDetails("2026-05-27T00:00:00");
      setTime(data);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="   h-15 w-15 flex justify-center items-center rounded-full">
     <h2 className="text-white font-bold text-6xl ">{time.days} </h2>
    </div>
  );
}