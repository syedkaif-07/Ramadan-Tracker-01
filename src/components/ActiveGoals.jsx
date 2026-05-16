import React from 'react'
import { ArrowRight, Goal, Target } from "lucide-react";
// import { Link } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ActiveGoals() {
  return (
    <>
      <div className='  bg-white rounded-3xl shadow-sm border border-white p-5'>
        <div className='flex justify-between  '>
          <h2 className='text-xl font-semibold'>Active Goals</h2>
          <Link to="Goals" ><span className='flex text-md gap-1 items-center text-green-600'>View All <ArrowRight size={15} color='green' /></span></Link>
        </div>
        <div className='flex flex-col justify-center items-center h-40'>
          <Target size={30} className="stroke-[#B5B8BF]" />
          <p className='font-semibold text-md text-[#6B7280]'>No goals set yet.</p>
        </div>
      </div>
    </>
  )
}
