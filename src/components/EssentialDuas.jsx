import React, { useState } from 'react'
import { Check, CheckCircle, Circle, Search } from 'lucide-react'
import { Copy } from "lucide-react";

export default function EssentialDuas() {

    const [filter, setFilter] = useState("All")

    const btnData = [
        { title: "All" , },
        { title: "Fasting" },
        { title: "Ashra 1 (Mercy)" },
        { title: "Ashra 2 (Forgiveness)" },
        { title: "Ashra 3 (Protection)" },
        { title: "Laylatul Qadar" },
    ];

    const cardData = [
        {
            title: 'Fasting',
            // icon: <Copy className='text-gray-400' size={18} />,
            Heading: "Intention for Fasting (Suhoor)",
            Dua: 'وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ',
            Hadees: 'Abu Dawud',
            id: 1
        },
        {
            title: 'Fasting',
            // icon: <Copy className='text-gray-400' size={18} />,
            Heading: "Breaking Fast (Iftar)",
            Dua: 'اللَّهُمَّ إِنِّي لَكَ صُمْتُ...',
            Hadees: 'Abu Dawud',
             id: 2
        },
        {
            title: 'Ashra 1 (Mercy)',
            // icon: <Copy className='text-gray-400' size={18} />,
            Heading: "First 10 Days of Ramadan",
            Dua: 'رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ',
            Hadees: 'Quran 23:118',
             id: 3
        },
        {
            title: 'Ashra 2 (Forgiveness)',
            // icon: <Copy className='text-gray-400' size={18} />,
            Heading: "Second 10 Days of Ramadan",
            Dua: 'أَسْتَغْفِرُ اللَّهَ...',
            Hadees: 'Istighfar',
             id: 4
        },
        {
            title: 'Ashra 3 (Protection)',
            // icon: <Copy className='text-gray-400' size={18} />,
            Heading: "Third 10 Days (Protection)",
            Dua: 'اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ',
            Hadees: 'Tirmidhi',
             id: 5
        },
        {
            title: 'Laylatul Qadar',
            // icon: <Copy className='text-gray-400' size={18} />,
            Heading: "Laylatul Qadr Dua",
            Dua: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ...',
            Hadees: 'Tirmidhi',
             id: 6
        },
    ];
    // Copy Function...
    // const handleCopy = (text, id) => {
    //     navigator.clipboard.writeText(text)
    //     setCopied(text)
    // }
    const [copied, setCopied] = useState({});
    const handleCopy = (id, text) => {
        navigator.clipboard.writeText(text);
        console.log("setValue",id);
        
        setCopied((prev) => ({
            ...prev,
            [id]: true,
        }));

        setTimeout(() => {
            setCopied((prev) => ({
                ...prev,
                [id]: false,
            }));
        }, 2000);
    };


    const [search, setSearch] = useState('')

    // 🔥 FILTER LOGIC
    const filteredCards = cardData
        .filter(item =>
            filter === "All" || item.title === filter
        )
        .filter(item =>
            item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.Heading.toLowerCase().includes(search.toLowerCase())
        )

    return (
        <div className='flex pt-8 flex-col items-center justify-center'>

            {/* Heading */}
            <h2 className='font-semibold text-3xl'>Essential Duas</h2>

            <p className='pt-3 text-gray-600 text-center'>
                A collection of authentic supplications for Ramadan, fasting, prayers and daily life.
            </p>

            {/* Search */}
            <div className='w-full flex justify-center items-center mt-5'>
                <div className='relative lg:w-2/3 w-full'>
                    <Search
                        className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'
                        size={20}
                    />

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        type="text"
                        className='w-full p-3 pl-10 rounded-xl border border-gray-300 focus:outline-green-700'
                        placeholder='Search duas...'
                    />
                </div>
            </div>

            {/* BUTTONS */}
            <div className='lg:w-2/3 w-full mx-auto mt-4 flex gap-2 p-2 overflow-x-auto no-scrollbar whitespace-nowrap'>
                {
                    btnData.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => setFilter(item.title)}
                            className={`px-6 py-2 cursor-pointer text-sm border rounded-full  font-medium transition all duration-200
                                  ${filter === item.title
                                    ? "bg-[#22C55E] text-white border-green-300"
                                    : "bg-white border-gray-200 hover:bg-gray-50"
                                }
                            `}
                        >
                            {item.title}
                        </button>
                    ))
                }
            </div>

            {/* CARDS */}
            <div className='w-full flex flex-col items-center'>

                {
                    filteredCards.map((item, index) => (
                        <div key={index} className='lg:w-2/3 w-full mt-5 border-gray-100 shadow-lg rounded-xl bg-white p-4'>

                            {/* top */}
                            <div className='flex justify-between'>
                                <button className='bg-green-200 text-sm text-green-700 p-0.5 rounded'>
                                    {item.title}
                                </button>
                                <button onClick={() => handleCopy(item.id, item.Dua)}>
                                    {copied[item.id] ? (
                                        <Check size={20} className="text-gray-500 cursor-pointer" />
                                    ) : (
                                        <Copy size={20} className="text-gray-500 cursor-pointer" />
                                    )}
                                    {
                                        console.log(item.id)
                                        
                                    }
                                </button>

                            </div>

                            {/* heading */}
                            <div className='pt-5'>
                                <h2 className='text-xl font-semibold'>
                                    {item.Heading}
                                </h2>
                            </div>

                            {/* dua */}
                            <div className='flex justify-end items-center bg-gray-100 rounded-lg mt-5 p-3'>
                                <h2 className='text-xl'>{item.Dua}</h2>
                            </div>

                            {/* hadees */}
                            <p className='text-gray-400 text-md text-end pt-3'>
                                {item.Hadees}
                            </p>

                        </div>
                    ))
                }

            </div>

        </div>
    )
}