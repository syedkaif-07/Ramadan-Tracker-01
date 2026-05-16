import React, { useEffect } from 'react'
import { ChevronLeft, ChevronRight } from "lucide-react";
// import ThemeChange from '../pages/ThemeChange';

export default function DayTracker({ count, setCount, checked, percent }) {

 

  return (
    <div className='w-full flex justify-center mt-2 md:p-0 lg:p-0 p-2 '>
      {/* Main Container */}
      <div className='w-[800px] bg-white border-white shadow-md rounded-xl flex items-center justify-between px-4 py-3'>

        {/* Left Arrow */}
        <button onClick={() => setCount(count > 0 ? count - 1 : 0)} className="p-2 rounded-full hover:bg-gray-100">
          <ChevronLeft className='text-[#616A77]' size={27} />
        </button>

        {/* <ThemeChange /> */}

        {/* Center Area */}
        <div className='flex flex-col items-center w-full px-4'>

          <h2 className=' text-xl font-bold'>Day {count}</h2>

          {/* Progress bar */}
          <div className='w-full mt-2 flex gap-4 items-center justify-center '>
            <div className='bg-gray-200 h-2.5 rounded-full w-1/7'>
              <div className={`bg-green-400 h-2.5 rounded-full transition-color duration-400 `} style={{ width: `${percent}%  ` }
              }>

              </div>
            </div>
            <p className='text-center text-sm text-gray-500 '> {percent}% Done</p>
          </div>
        </div>

        {/* Right Arrow */}
        <button onClick={() => setCount(count === 30 ? 0 : count + 1)} className="p-2 rounded-full hover:bg-gray-100">
          <ChevronRight className='text-[#616A77]' size={27} />
        </button>

      </div>
    </div>
  )
}
