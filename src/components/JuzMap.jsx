import React from 'react';
import { Check } from "lucide-react";

export default function JuzMap({ pages }) { // Parent se pages lye

    return (
        <div className='bg-white border border-gray-200 shadow-sm rounded-lg'>

            {/* Header */}
            <div className='border-b border-gray-100 p-4 flex items-center justify-between'>
                <h2 className='text-xl font-semibold'>Juz Map</h2>
                <button className='bg-gray-100 px-3 py-1 rounded-lg text-gray-500 text-xs'>
                    Scroll to view
                </button>
            </div>

            {/* Cards Container */}
            <div className='p-3 h-[350px] overflow-y-auto space-y-3'>

                {[...Array(30)].map((_, index) => {

                    // Logic for calculation
                    const juzNumber = index + 1;
                    //   console.log(juzNumber);

                    const startPage = (index * 20) + 1;
                    //   console.log("StartPages", startPage);

                    const endPage = juzNumber * 20;
                    // console.log("EndPage" ,endPage);

                    // Automatic Width Calculation based on "pages" prop
                    let calculatedWidth = 0;
                    if (pages >= endPage) {
                        calculatedWidth = 100;
                    } else if (pages >= startPage) {
                        const pagesReadInThisJuz = pages - startPage + 1;
                        console.log("pages", pages);
                        console.log("start", startPage);
                        console.log("pagesReadInThisJuz", pagesReadInThisJuz);
                        calculatedWidth = (pagesReadInThisJuz / 20) * 100;
                    }

                    const isCompleted = calculatedWidth === 100;

                    return (

                        <div
                            key={index}
                            className={`p-3 border-gray-200 group transition-all border rounded-xl shadow-sm 
                             ${isCompleted ? 'bg-green-50/30 border-green-100' : 'bg-white'}`}
                        >

                            {/* TOP ROW */}
                            <div className='flex justify-between items-center'>
                                <div className='flex items-center gap-3 font-semibold'>
                                    <div className={`rounded-full w-8 h-8 flex justify-center items-center transition-colors
                                  ${isCompleted ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                                        <span className='text-sm'>{juzNumber}</span>
                                    </div>
                                    <div>
                                    
                                        <h2 className='text-md'>Juz {juzNumber}</h2>
                                    </div>
                                </div>

                                {/* Right side: Check icon or Page Range */}
                                <div className='flex items-center'>
                                    {isCompleted ? (
                                        <Check size={18} className='text-green-500' />
                                    ) : (
                                        <span className='text-xs text-gray-400'>Pages {startPage}-{endPage}</span>
                                    )}
                                </div>
                            </div>

                            {/* PROGRESS BAR */}
                            <div className='w-full mt-4 '>
                                <div className='bg-gray-100 h-1.5 rounded-full w-full overflow-hidden'>
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 ease-out 
                                     ${isCompleted ? 'bg-green-500' : 'bg-green-400'}`}
                                        style={{ width: `${calculatedWidth}%` }}
                                    ></div>
                                </div>

                                {/* Text Indicator */}
                                {!isCompleted && calculatedWidth > 0 && (
                                    <p className='text-[10px] text-green-600 mt-1 font-medium'>
                                        {Math.round(calculatedWidth)}% Progress
                                    </p>
                                )}
                            </div>

                        </div>
                    );
                })}

            </div>
        </div>
    )
}