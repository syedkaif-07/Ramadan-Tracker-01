import React, { useState } from 'react'
import AddSidebar from '../components/AddSidebar';
import Header from '../components/Header';
import Card from '../components/Card';
import Banner from '../components/Banner';
import { ArrowUpRight, BookOpen, Goal, Target } from 'lucide-react';
import QuranComplete from '../components/QuranComplete';
import DailyTarget from '../components/DailyTarget';
import JuzCard from '../components/JuzCard';
import JuzMap from '../components/JuzMap';

export default function Quran() {

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const [pages, setPages] = useState(0)

  const totalPages = 604;
  const percentage = Math.round((pages / totalPages) * 100, 100); // percentage
  const remaining = Math.max(totalPages - pages, 0);
  // const perDayPages = 21;
  const totalDays = 30;
  // const RequiredPages = Math.ceil(totalPages / perDayPages);
  const dailyPace = Math.ceil(remaining / totalDays);
  const currentJuz = pages === 0 ? 1 : Math.round(pages / 20);


  
  // console.log(pages);


  return (
    <>

      {/* <h2 className='border'>{perDayPages}</h2> */}
      {/* <h2 className='border'>Required Pages {RequiredPages}</h2> */}

      <div className="w-full max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex lg:flex-row flex-col justify-between  pt-10 gap-3">
          <div className='flex items-center gap-1.5'>
            <BookOpen size={18} className='text-green-400' />
            <h2>Quran Progress</h2>
          </div>

          <div className='flex  items-center gap-1.5 p-1.5 bg-green-100 rounded-xl'>
            <Target size={18} className='text-green-500' />
            <h2 className='text-green-500'>Goal: Finish by Eid</h2>
          </div>
        </div>

        <p className='text-gray-500'>
          Track your recitation journey to Khatam.
        </p>


        {/* GRID */}
        <div className="flex lg:flex-row flex-col gap-8 pt-10 pb-10">

          {/* LEFT SIDE */}
          <div className="flex w-3/3 lg:w-1/3 flex-col gap-6">
            <QuranComplete pages={pages} setPages={setPages} percentage={percentage} />
            <JuzCard percentage={percentage} currentJuz={currentJuz} />
          </div>

          {/* RIGHT SIDE */}
          <div className=" flex-1/4 flex flex-col gap-6">
            <DailyTarget remaining={remaining} dailyPace={dailyPace} totalDays={totalDays} />
            <JuzMap  pages={pages}  />
          </div>

        </div>

      </div>


    </>
  );
}