import React, { useEffect, useState } from 'react'
import AddSidebar from '../components/AddSidebar';
import Header from '../components/Header';
import CharityCard from '../components/CharityCard';
import DonationCard from '../components/DonationCard';
import { Link, Heart, Utensils, Activity, Coins } from "lucide-react";
import AddDonation from '../components/AddDonation';
import RecentHistory from '../components/Recent History';
export default function Charity() {

    const [menuOpen, setMenuOpen] = useState(false)
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    }




    const [formData, setFormData] = useState({
        amount: "",
        donation: "",
        text: "",
        id: Date.now()

    });

    const [value, setValue] = useState([]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const updatedStorage = [...value, formData];
        setValue(updatedStorage);
        localStorage.setItem("data", JSON.stringify(updatedStorage));
        setFormData({ amount: "", donation: "", text: "" });
        alert("Submitted");
    };
    console.log("fromData", formData);
    console.log("value", value);


    useEffect(() => {
        const storedData = JSON.parse(localStorage.getItem("data")) || [];
        setValue(storedData);
    }, []);

    const totalAmount = value.reduce((acc, item) => {
        return acc + Number(item.amount);
    }, 0);


    const zakatTotal = value
        .filter((item) => item.donation === "Zakat").reduce((acc, item) => acc + Number(item.amount), 0);

    const sadaqahTotal = value
        .filter((item) => item.donation === "sadqah").reduce((acc, item) => acc + Number(item.amount), 0);

    const iftarTotal = value
        .filter((item) => item.donation === "Iftar").reduce((acc, item) => acc + Number(item.amount), 0);

    const otherTotal = value
        .filter((item) => item.donation === "other").reduce((acc, item) => acc + Number(item.amount), 0);

    const deleteFunction = (id) => {
        const getData = JSON.parse(localStorage.getItem("data"));
        console.log(getData);
        const dataFilter = getData.filter((item) => item.id !== id)
        localStorage.setItem("data", JSON.stringify(dataFilter));
         setValue(dataFilter);
    }

    return (
        <>
            <div className=' grid grid-cols-6 gap-6  p-5 pt-5'>

                <div className='lg:col-span-2  col-span-6'>
                    <CharityCard totalAmount={totalAmount} />
                </div>

                <div className='lg:col-span-1  col-span-3'>
                    <DonationCard Zakatamount={zakatTotal} Coins={<Coins className='text-purple-400 bg-purple-100 rounded-full p-1.5' size={30} />} title={"Zakat"} Money={"$0"} />
                </div>

                <div className='lg:col-span-1  col-span-3'>
                    <DonationCard Zakatamount={sadaqahTotal} Coins={<Heart className='text-red-400 bg-red-100 rounded-full p-1.5' size={30} />} title={"SADAQAH"} Money={"$0"} />
                </div>

                <div className='lg:col-span-1  col-span-3'>
                    <DonationCard Zakatamount={iftarTotal} Coins={<Utensils className='text-orange-400 bg-orange-100 rounded-full p-1.5' size={30} />} title={"IFTAR"} Money={"$0"} />
                </div>

                <div className='lg:col-span-1  col-span-3'>
                    <DonationCard Zakatamount={otherTotal} Coins={<Activity className='text-blue-400 bg-blue-100 rounded-full p-1.5' size={30} />} title={"OTHER"} Money={"$0"} />
                </div>

                {/* AddDonation */}

                <div className='lg:col-span-2 col-span-6 '>
                    <AddDonation
                        formData={formData}
                        value={value}
                        setFormData={setFormData}
                        setValue={setValue}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                    />
                </div>

                <div className='lg:col-span-4 col-span-6 '>
                    <RecentHistory data={value} deleteFunction={deleteFunction} />
                </div>
            </div>





        </>
    )
}
