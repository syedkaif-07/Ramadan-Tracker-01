import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import AddSidebar from '../components/AddSidebar'
import Banner from '../components/Banner'
import Card from '../components/Card'
import { ArrowUpRight, Calendar, Heart, Moon, Target } from 'lucide-react'
import QSCard from '../components/QSCard'
import ActiveGoals from '../components/ActiveGoals'
import EidCounter from '../components/EidCounter'
import DayTracker from '../components/DayTracker'
import FastingCard from '../components/FastingCard'
import HydrationCard from '../components/HydrationCard'
import PrayerLog from '../components/PrayerLog'
import ReflectionCard from '../components/ReflectionCard'


export default function Profile() {
  const [checked, setChecked] = useState({})

  const handleClick = (id) => {
    console.log(id);

    setChecked((prev) => ({
      ...prev,
      [id]: !prev[id],

    }));

    console.log(checked);

  };

  // const done = Object.values(checked).filter(Boolean).length;
  // const percent = Math.round((done / salahData.length) * 100);




  const [count, setCount] = useState(0)
  const [para, setPara] = useState()

  const done = Object.values(checked).filter(Boolean).length;
  // console.log("Done", done);

  const prayerPercent = done * 15;
  // console.log("prayerPercent", prayerPercent);

  const paraBonus = para ? 10 : 0;
  // console.log(paraBonus, "paraBonus");

  // const setWidth = count && count + 1 ? percent : 0
  let percent = Math.min(prayerPercent + paraBonus, 100);


  useEffect(() => {
    setChecked({});
    setPara(false);
  }, [count]);

  // console.log("percent", percent);
  // console.log("widthcount", widthcount);
  // const percent = reset ? 0 : (count / 30) * 100;

  return (
    <>

      {/* Centered Content Area */}
      <div className="flex justify-center p-6">

        {/* Inner Container (centered) */}
        <div className="w-full max-w-3xl">

          <DayTracker para={para} percent={percent} count={count} setCount={setCount} checked={checked} />

          <div className="grid md:grid-cols-2 grid-cols-1 gap-10 pt-10">
            <div className='flex flex-col gap-10'>
              <FastingCard para={para} setPara={setPara} />
              <PrayerLog handleClick={handleClick} checked={checked} setChecked={setChecked} />
            </div>
            <div className='flex flex-col gap-10'>
              <HydrationCard />
              <ReflectionCard />
            </div>
          </div>

        </div>

      </div>





    </>
  )
}
