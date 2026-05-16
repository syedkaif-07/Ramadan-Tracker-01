import { Delete, Moon, Sun, Trash } from 'lucide-react'
import React, { useState } from 'react'
import { Save } from "lucide-react";
import ThemeToggle from './ThemeToggle';
export default function SettingPage() {

    const [darkMode, setDarkMode] = useState(false)
    return (
        <div className='  w-full flex p-4  justify-center  flex-col items-center'>
            <h2 className='text-4xl font-semibold'>Settings </h2>
            {/* Form */}
            <div className='  shadow-lg mt-10 lg:w-xl w-3xl border rounded-lg border-gray-200 p-4 bg-white '>
                <form action="#">
                    <div className='flex flex-col'>
                        <label className='text-sm text-gray-400 mb-2'>Your Name</label>
                        <input type="text" name="text" className=' focus-within:outline-green-600 rounded-lg p-1.5 border border-gray-300' />
                    </div>

                    <div className="lg:flex lg:flex-row flex-col  pt-3 gap-4">

                        <div className='flex flex-col lg:w-1/2'>
                            <label className='text-gray-400'>Total Quran Pages</label>
                            <input
                                type="text"
                                className='focus:outline-green-600 rounded-lg p-1.5 border border-gray-300'
                            />
                        </div>

                        <div className='flex flex-col lg:w-1/2'>
                            <label className='text-gray-400'>Total Quran Pages</label>
                            <input
                                type="date"
                                className=' focus:outline-green-600 rounded-lg p-1.5 border border-gray-300 text-gray-400'
                            />
                        </div>
                    </div>

                    <div className='flex justify-between pt-5'>
                        <p className='text-gray-400'>Theme</p>
                      <ThemeToggle />
                    </div>
                    {/* Btn2 */}
                    <div className='flex justify-end pt-1.5'>
                        <div className='bg-[#059669] text-white font-semibold rounded-lg p-2 mt-4 gap-2 cursor-pointer flex justify-center items-center'>
                            <Save size={18} className='text-white' />
                            <button type="button">Save Changes</button>
                        </div>
                    </div>
                </form>

                
            </div>
                
                {/* Div Reset */}
            <div className='pt-10 '>
                    <div className='lg:w-xl w-3xl border-red-300 bg-red-200 p-3 rounded-lg'>
                        <h2 className='text-red-500 font-semibold'>Danger</h2>
                        <p className='text-red-400'>Resetting will delete all your logs, prayers, and goals permanently.</p>
                       <div className='w-1/2 flex items-center  bg-white rounded-lg p-2 mt-3'>
                        <Trash size={20} className='text-red-400' />
                         <button className='text-red-400 font-mono'>Reset All Data</button>
                       </div>
                    </div>
                </div>
        </div>
    )
}

