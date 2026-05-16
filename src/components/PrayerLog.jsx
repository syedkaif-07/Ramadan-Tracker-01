import React, { useState } from 'react'
import { CheckCircle, Circle } from "lucide-react";

const salahData = [
  { id: 1, title: "Fajr" },
  { id: 2, title: "Zohar" },
  { id: 3, title: "Asar" },
  { id: 4, title: "Magrib" },
  { id: 5, title: "Isha" },
  { id: 6, title: "Taraweeh" },

];

export default function PrayerLog({ checked, handleClick }) { 


  return (
    <div className='p-2 gap-2 bg-white rounded-lg shadow-sm'>

      <div className='flex gap-2'>
        <div className='h-6 w-1 bg-blue-500 rounded-2xl' />
        <h2 className='font-semibold text-lg '>Prayer Log</h2>

      </div>

      <div className='pt-5 p-1.5  transition-all duration-200 mt-3.5 flex flex-col gap-4'>

        {salahData.map((item, index) => (
          <div

            onClick={() => handleClick(item.id)}
            key={item.id}
            className={`flex gap-3 items-center p-3 rounded-xl shadow-sm cursor-pointer border transition-all duration-200 
              ${checked[item.id]
                ? "border-[#4F66EC] bg-[#EEF2FF]" : "border-gray-100 hover:border-[#4F66EC]"
              }
              
              `}
          >

            {checked[item.id] ? (

              <CheckCircle className="text-[#4F66EC]" />
            ) : (
              <Circle className="text-gray-400" />
            )}


            <h3 className="font-medium">{item.title}</h3>
            {checked[item.id] &&
              <div className='ml-auto   cursor-pointer rounded-lg border-gray- px-2 bg-gray-100'>
                <button className='text-sm font-semibold text-purple-600'>Done</button>
              </div>
            }
          </div>

        ))}

      </div>

    </div>
  )
}