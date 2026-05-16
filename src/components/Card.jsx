import React from 'react';
// import { useNavigate } from 'react-router-dom';


const Card = ({ title, completedDays, url, totalDays, para, Slash, per, Icon, showProgress, Arrow, DropletsIcon }) => {


  return (

    <div  className="p-6 bg-white rounded-3xl shadow-sm font-sans border border-white">
      {/* Header Section */}
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-blue-50  rounded-2xl">
          {DropletsIcon}
        </div>
        <span className="text-gray-400 font-bold text-xs tracking-widest uppercase mt-2">
          {title}
        </span>
      </div>

      {/* Stats Section */}
      <div className="mb-4">
        <div className="flex items-baseline gap-1">
          <h2 className="text-4xl font-bold text-gray-900">{completedDays}</h2>
          <span className="text-xl text-gray-400">  {Slash} {totalDays}</span>
          <span className="text-3xl text-gray-900 font-bold "> {per} </span>
        </div>
        <p className="text-gray-500 font-medium mt-1 text-sm ">{para}</p>

        <div className='flex justify-start mt-4 gap-1 items-center'>
          <span className='text-red-300  '>{Arrow}</span >
          <p className=' text-gray-500 font-medium  text-sm'>{Icon}</p>
        </div>
      </div>

      {/* Progress Bar */}

      {/* Conditional Progress Bar */}
      {showProgress && (
        <div className=" w-full rounded-full h-2.5 ">
          <div
            className="bg-gray-200  h-1.5 rounded-full"
          ></div>
        </div>
      )}

    </div>

  );
};

export default Card;