import { Droplets } from 'lucide-react'
import React, { useState } from 'react'

export default function HydrationCard() {
    const [activeIndex, setActiveIndex] = useState([]);

    const hyd = [
        {
            Color: 'text-gray-400',
            id: 1
        },
        {
            Color: 'text-gray-400',
            id: 2
        },
        {
            Color: 'text-gray-400',
            id: 3
        },
        {
            Color: 'text-gray-400',
            id: 4
        },
        {
            Color: 'text-gray-400',
            id: 5
        },
        {
            Color: 'text-gray-400',
            id: 6
        },
        {
            Color: 'text-gray-400',
            id: 7
        },
        {
            Color: 'text-gray-400',
            id: 8
        },

    ];


    return (

        <div className=' bg-white shadow-sm rounded-2xl  border-white p-4 '>
            <div className='flex gap-1 '>
                <div className='h-7 w-1  bg-[#06B6D4] rounded-2xl  ' />
                <div className='flex justify-between w-full items-center'>
                    <h2 className='font-semibold text-lg '>Hydration</h2>
                    {/* <p className='text-gray-500'>{activeIndex}/8 cups</p> */}
                </div>

            </div>
            {/* Droplets Grid */}

            <div className='grid grid-cols-4  gap-4 justify-items-center p-7'>
                {
                    hyd.map((item, index) => (
                        <Droplets size={25} key={index} onClick={() => {
                            setActiveIndex(prev => prev.includes(item.id) ? prev.filter(id => id !== item.id)
                                : [...prev, item.id]
                            )
                        }}

                                 className={`
                                        transition-transform duration-400
                                       hover:text-blue-400 hover:scale-120
        
                                        ${activeIndex.includes(item.id)
                                    ? "fill-sky-500 text-blue-400"
                                    : "text-gray-400"
                                }
                                    `}

                        />
                    ))
                }


            </div>
            <p className=' text-gray-400 text-sm text-center '>Track water between Iftar and Suhoor</p>
        </div>

    )
}
