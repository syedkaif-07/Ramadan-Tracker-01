import React from 'react'

export default function ReflectionCard() {
  return (
  <div className='p-2 gap-2 bg-white border rounded-2xl border-white  shadow-sm  '>
        <div className='flex gap-2'>
            <div className='h-7 w-1  bg-green-500 rounded-2xl '/>
        <h2 className='font-semibold text-lg'>Reflections</h2> 
        </div>
        {/* Content */}
            <div className='border-2 rounded-lg border-green-700 mt-4 h-100 p-2 relative'>
                <p className='text-gray-400 text-md'>Record Your though, dua list, <br /> or spiritual milestones...</p>
            <p className='absolute bottom-4 right-1.5 text-sm font-semibold '>Saved</p>
            </div>
            </div>
  )
}
