import React, { useState } from 'react'
// import DonationType from './DonationType'
import { Link, Heart, Utensils, Activity, Coins, ArrowRight, ArrowUpRight } from "lucide-react";



  export default function AddDonation({
    formData,
    value,
    setFormData,
    setValue,
    handleChange,
    handleSubmit
  }) {

    // const [value, setValue] = useState([]);

    // const handleSubmit = (e) => {
    //   e.preventDefault()
    //   const updatedStorage = [...value, formData];
    //   // console.log(updatedGoals);
    //   setValue(updatedStorage);
    //   localStorage.setItem("data", JSON.stringify(updatedStorage));
    //   alert('Submitted Form');

    // }

    // const handleChange = (e) => {
    //   setFormData({ ...formData, [e.target.name]: e.target.value })

    // }
    // console.log(formData);






    return (
      <form onSubmit={handleSubmit}  >
        <div className=' border border-gray-200 bg-white rounded-lg shadow-lg p-3 '>
          {/* Header */}
          <div className='flex items-center gap-2.5'>
            <button className='bg-green-200 text-lg rounded-sm'>
              +
            </button>
            <h2 className='text-lg font-semibold'>Add Donation</h2>
          </div>
          {/* Input */}
          <div className='pt-5'>
            <h2 className='text-gray-500 text-sm'>Amount</h2>
            <input value={formData.amount} onChange={handleChange} type="number" name="amount" className='border border-gray-300 rounded-lg w-full mt-2 p-2 focus-within:outline-green-700' placeholder='$.000' />
          </div>

          {/* RadioButtons  */}

          <div className="grid grid-cols-2 gap-4 pt-3">

            {/* Sadqah */}
            <label className={`flex items-center gap-2 border p-3 rounded-lg cursor-pointer 
          ${formData.donation === "sadqah" ? "border-green-500 bg-green-50" : "border-gray-300"}`}>

              <input
                required
                type="radio"
                name="donation"
                value="sadqah" onChange={handleChange}
                className="sr-only"
              />
              <Heart className="text-red-500" />
              <span>Sadqah</span>
            </label>

            {/* Fitra */}
            <label className={`flex items-center gap-2 border p-3 rounded-lg cursor-pointer 
          ${formData.donation === "Zakat" ? "border-green-500 bg-green-50" : "border-gray-300"}`}>

              <input
                required
                type="radio"
                name="donation"
                value="Zakat"
                onChange={handleChange}
                className="sr-only"
              />
              <Coins className="text-yellow-500" />
              <span>Zakat</span>
            </label>

            {/* Dua */}
            <label className={`flex items-center gap-2 border p-3 rounded-lg cursor-pointer 
          ${formData.donation === "Iftar" ? "border-green-500 bg-green-50" : "border-gray-300"}`}>

              <input
                required
                type="radio"
                name="donation"
                value="Iftar" onChange={handleChange}
                className="sr-only"
              />
              <Activity className="text-blue-500" />
              <span>Iftar</span>
            </label>

            {/* Other */}
            <label className={`flex items-center gap-2 border p-3 rounded-lg cursor-pointer 
          ${formData.donation === "other" ? "border-green-500 bg-green-50" : "border-gray-300"}`}>

              <input
                required
                type="radio"
                name="donation"
                value="other" onChange={handleChange}
                className="sr-only"
              />
              <Link className="text-purple-500" />
              <span>Other</span>
            </label>

          </div>

          {/* Option ARea */}
          <div className='pt-3 p-2'>
            <p className='text-sm text-gray-500'>Note (Optional)</p>
            {/* Input */}
            <input onChange={handleChange} type="text" value={formData.text} name="text" id="" className='border border-gray-400 mt-3 w-full p-2 rounded-md focus-within:outline-green-800' placeholder='e.g Local Mosque Fund' />
            {/* button */}
              <div className='flex justify-center'>
                <button type='submit' className='text-white w-3/2 font-semibold bg-[#059669] border border-[#059669] rounded-2xl mt-5 p-3'>Local Contribute</button>
                <ArrowUpRight className="text-white" size={20} />
            </div>
          </div>


        </div>
      </form>
    )
  }
