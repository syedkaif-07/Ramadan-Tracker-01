import { ArrowUpRight } from 'lucide-react'
import React from 'react'

export default function DailyTarget({ remaining, dailyPace, totalDays }) {
    return (
        <div className=' shadow-xl rounded-2xl bg-white  p-4 border border-white ' >
            <div className='flex p-2 gap-2 items-center'>
                <div className="bg-orange-100 p-2 rounded-md w-fit">
                    <ArrowUpRight className="text-orange-600" size={18} />
                </div>
                <h2 className='text-xl'>Daily Targets</h2>
            </div>

            {/* FirstDiv */}
            <div className='grid grid-cols-12 gap-6'>
                <div className='bg-[#e6eeee] pt-4 pb-5 ps-3 p  col-span-6 rounded-lg'>
                    <p className='text-gray-500'>Pages Remaining</p>
                    <p className='text-2xl font-semibold'>{remaining}</p>
                </div>
                {/* SecondBox */}
                <div className='bg-[#ECFDF5] p-2  col-span-6 rounded-lg'>
                    <h2 className='text-[#2AAB96] text-sm'>Required Daily Pace</h2>
                  <div className='flex gap-0.5 items-end pb-1'>
                      <h2 className='text-[#0c7462] font-semibold text-3xl'>{dailyPace}</h2>
                    <p  className='text-[#2AAB96]' > pages / day</p>
                  </div>
                    <p className='text-[#2AAB96]  text-sm'>To finish in {totalDays} days</p>
                </div>
            </div>
        </div>
    )
}
