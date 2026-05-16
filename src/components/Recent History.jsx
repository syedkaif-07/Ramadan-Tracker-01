import React from 'react'
import { HandHeart, Heart, Trash } from "lucide-react";
export default function RecentHistory({ data, deleteFunction }) {

    return (
        <>
            {
                data?.length == 0 ? (
                    <div className=' h-full '>
                        <div className='flex justify-between p-2 '>
                            <h2 className='text-lg font-semibold'>Recent History</h2>
                            <button className=' text-gray-400 border border-gray-300 rounded-3xl bg-gray-100 p-1 text-sm'> 0 Entries</button>
                        </div>

                        {/* Donation Yet */}
                        <div className=' lg:h-3/4 h-90 mt-5 bg-white shadow-lg h-9/14 border border-dashed border-gray-400 flex flex-col  justify-center items-center '>

                            <div className='  h-10 w-10 flex flex-col items-center rounded-full justify-center p-2 bg-gray-100'>
                                <HandHeart className="text-gray-400" size={50} />
                            </div>
                            <h2 className='text-sm font-semibold pb-3'>No donations yet</h2>
                            <p className='text-gray-400 text-sm text-center'>Start tracking your blessings by adding a <br /> donation record.</p>
                        </div>

                    </div>
                ) :
                    (
                        <div>
                            {
                                data.map((item,index) => (
                                    <div key={index}>

                                        <div className="flex items-center p-5 mt-3 bg-white rounded-2xl shadow-sm border border-gray-50  ">
                                            {/* Icon Container */}
                                            <div className="flex items-center justify-center w-12 h-12 bg-pink-50 rounded-xl mr-4">
                                                <Heart size={20} className="text-rose-500 fill-current" />
                                            </div>

                                            {/* Text Content */}
                                            <div className="flex flex-col">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xl font-bold text-slate-900">{item.amount}</span>
                                                    <span className="px-3 py-0.5 text-xs font-medium text-slate-500 bg-slate-100 rounded-full">
                                                        {item.donation}
                                                    </span>
                                                </div>

                                                <div className="flex items-center text-sm text-slate-400 mt-0.5">
                                                    <span> {new Date().toLocaleDateString("en-US", { weekday: "long" })}</span>
                                                    <span className="mx-2 text-slate-200">•</span>
                                                    <span className="italic">{item.text}</span>
                                                    {/* RIGHT SIDE */}

                                                </div>

                                            </div>

                                            {/* RIGHT SIDE (TRASH ICON) */}
                                            <button
                                                onClick={() => deleteFunction(item.id)}
                                                className="ml-auto"
                                            >
                                                <Trash className="text-red-100 hover:text-red-600" size={20} />
                                            </button>
                                        </div>


                                    </div>

                                ))
                            }
                        </div>
                    )
            }


        </>
    )
}
