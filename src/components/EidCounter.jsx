import React from 'react'
import Timer from './Timer'
import { Link } from 'react-router-dom'


export default function EidCounter() {

  return (
    <>
      <div className=' border-t-4 border-t-green-600  w-full   rounded-2xl  ' >
        <div className='bg-[#121A2D]  w-full  h-full  rounded-lg '>
          <div className='flex h-100  gap-6 justify-center items-center  flex-col'>
            <h2 className='text-lg font-bold text-green-300'>Countdown to Eid</h2>
            {/* time */}
            <Timer />
            <h2 className='text-gray-300 text-lg'>Days Remaining</h2>
            {/* Full COuntDown */}
            <Link to="/EidCounterPage" >
              <button className=' cursor-pointer hover:bg-[#47505e6c] p-2 rounded-lg text-white bg-[#47505e4f] '>Full CountDown  </button>
            </Link>
          </div>
        </div>

      </div>
    </>
  )
}

