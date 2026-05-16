import { Calendar } from 'lucide-react';
import React, { useState, useEffect } from 'react'

const formatted = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  day: "2-digit",
  month: "short",
  year: "numeric"
});


function getTimeDetails(targetDate) {
  const now = new Date();
  // console.log("Now Date", now);

  const end = new Date(targetDate);
  // console.log("End Date", end);

  const diff = end - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

export default function EidDate() {
  const [time, setTime] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      const data = getTimeDetails("2026-05-27T00:00:00");
      setTime(data);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className='  pt-30 pb-5 w-[1000px] lg:h-[500px]  rounded-lg shadow-sm border border-green-600 bg-[#032A23]'>
      <div className='flex flex-col items-center justify-center '>
        <div className='flex items-center gap-2'>
          <Calendar className='text-green-300' />
          <button className='text-green-200 font-semibold text-lg'>{formatted}</button>
        </div>
        {/* Header */}
        <div className='pt-5'>
          <h2 className='text-5xl text-white font-semibold'>Eid Al-Adha</h2>
          <h2 className=' text-gray-200 font-semibold text-center pt-2'>CountDown to Celebarte</h2>
        </div>
      </div>

      <div className='flex lg:flex-row justify-center flex-col items-center gap-5 pt-6 '>
        <div>
          <h2 className='text-green-300    font-semibold text-4xl  border rounded-lg h-20 w-20 flex justify-center items-center p-4 border-[#dbf3ee38] bg-[#dbf3ee38]'>  {time.days} </h2>
          <h3 className='flex justify-center items-center text-green-200 font-semibold'>Days</h3>
        </div>
        <div>
          <h2 className='text-green-300   font-semibold text-4xl   border rounded-lg h-20 w-20 flex justify-center items-center p-4 border-[#dbf3ee38] bg-[#dbf3ee38]' > {time.hours} </h2>
          <h3 className='flex justify-center items-center text-green-200 font-semibold'>Hours</h3>
        </div>
        <div>
          <h2 className='text-green-300  font-semibold text-4xl    border rounded-lg h-20 w-20 flex justify-center items-center p-4 border-[#dbf3ee38] bg-[#dbf3ee38]'> {time.minutes} </h2>
          <h3 className='flex justify-center items-center text-green-200  font-semibold'>Minutes</h3>
        </div>
        <div>
          <h2 className='text-green-300   font-semibold text-4xl   border rounded-lg h-20 w-20 flex justify-center items-center p-4 border-[#dbf3ee38] bg-[#dbf3ee38]'> {time.seconds} </h2>
          <h3 className='flex justify-center items-center text-green-200 font-semibold'>Seconds</h3>
        </div>
      </div>



    </div>
  );
}