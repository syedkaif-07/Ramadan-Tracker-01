import { Star } from 'lucide-react'
import React, { useState } from 'react'
export default function FastingCard({ para, setPara }) {

  return (
    <div onClick={() => setPara(prev => !prev)} className={` border border-transparent hover:border-green-400  p-4 rounded-2xl  shadow-sm   ${para ? 'bg-[#1BB252] text-white ' : 'bg-white'}`}>

      <div className='cursor-pointer flex items-center justify-between transition-all duration-100' >
        <div>
          <p className='font-semibold text-lg'>Fasting Status</p>
          <p className={para ? "text-white text-sm font-semibold" : "text-gray-500 text-sm"}>
            {para ? "Alhamdulillah, fast completed!" : "Tap to mark as Completed"}
          </p>
        </div>
        <Star className='rounded-2xl p-1' size={28} />
      </div>
    </div>
  )

}
