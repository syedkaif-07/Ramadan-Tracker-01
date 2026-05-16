import React from 'react'

export default function CharityCard({totalAmount}) {
  return (
    
    <div className='bg-[#0FAA84] rounded-xl p-4'>
      
      <div className='px-2'>
        <h2 className='text-gray-100'>Total Contributions</h2>
        <p className='text-white px-0.5 font-bold text-4xl'>${totalAmount}</p>
        <div className='pt-4'>
         <p className='text-gray-100 text-sm'>"Charity does not decrease wealth."</p>
        <p className='text-gray-100 text-sm'>— Prophet Muhammad (ﷺ)</p>
   </div>
   </div>
    </div>
  )
}
