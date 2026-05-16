import { useState } from "react";
import { Menu, X, Timer, CheckSquare, Scroll, BookOpen, Target, Settings, LayoutDashboard, HeartHandshake, Sidebar, Heart, ArrowUpRight, Calendar, Moon } from "lucide-react";
import AddSidebar from "../components/AddSidebar";
// import DashboardContent from "../components/DashboardContent";
import Header from "../components/Header";
import EidCounter from "../components/EidCounter";
import ActiveGoals from "../components/ActiveGoals";
import QSCard from "../components/QSCard";
import Card from "../components/Card";
import Banner from "../components/Banner";
import { Droplets } from 'lucide-react';

function Dashboard() {

  // Array of Obj... 
  // MainCards

  const cardsData = [
    {
      title: 'FASTING',
      showProgress: true,
      completedDays: 0,
      Slash: "/",
      totalDays: 30,
      para: "Days Completed",
      DropletsIcon: <Droplets size={23} className="text-blue-600 fill-green-400/10" />

    },

    {
      title: 'Quran',
      showProgress: true,
      completedDays: 0,
      per: "%",
      para: "0 of 604 Pages",
      DropletsIcon: <BookOpen size={23} className="text-green-600" />
    },

    {
      title: 'Charity',
      showProgress: false,
      completedDays: "$0",
      para: " Total Donated",
      Arrow: <ArrowUpRight size={18} />,
      Icon: 'Keep it up!',
      DropletsIcon: <Heart size={23} className="text-red-400" />
    },

    {
      title: 'Prayers',
      showProgress: true,
      completedDays: 0,
      para: "Prayers Logged",
      DropletsIcon: <Timer size={23} className="text-purple-600" />
    },
  ];

  // QsCard
  const qsCardData = [
    {
      color :"bg-blue-100",
      Icon : < Calendar className=" stroke-blue-500" />,
      title :  "Daily Log",
      url : '/Profile'
    },

    {
      color:"bg-pink-100" ,
      Icon:<Moon className=" stroke-purple-500" /> ,
      title:"Duas", 
         url : '/Duas'
    },

     {
      color:"bg-pink-100" ,
      Icon:<Target className=" stroke-orange-500"  /> ,
      title:"My Goals",
         url : '/Goals'
    },

     {
      color:"bg-pink-100" ,
      Icon:<Heart className=" stroke-red-500" /> ,
      title:"Donate",
         url : '/Charity'
    },


  ]

  const [menuOpen, setMenuOpen] = useState(false)
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  }


  return (
    <>
     
          <div className='flex flex-col justify-center lg:pl-22 lg:w-6xl w-full h-full '>
            <Banner />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-2.5 ">
              {/* Map Function */}
              {cardsData.map((item, index) => (
                <Card key={index} {...item} />
              ))}
            </div>


            {/*End Section*/}

            <div className='grid grid-cols-12 gap-10 w-full mt-2.5 '>
              <div className=' col-span-12 lg:col-span-8 '>
                <div className=' border border-white bg-white rounded-2xl p-2 shadow-sm mt-2.5 '>
                  <h2 className='font-semibold text-xl'>Quick Shortcuts</h2>
                  <div className="grid lg:grid-cols-4 mt-5 md:grid-cols-4 grid-cols-2">
                    {
                      qsCardData.map((item,index)=>(
                        <QSCard  key={index} {...item} /> 
                      ))}

                  </div>
                </div>

                {/* Active Goals */}
                <div className=' mt-2.5'>
                  <ActiveGoals />
                </div>
              </div>
              <div className=' col-span-12 lg:col-span-4 mt-2.5 shadow-sm'>
                <EidCounter />
              </div>
            </div>



            {/* Example grid Boxes */}

            {/* <div className="grid grid-cols-12 border border-red-700">
  <div className="col-span-8 border border-amber-800">
    Big box
  </div>

  <div className="col-span-4 border border-amber-800">
    Small box
  </div>
</div> */}


          </div>
     
    </>

  );
}
export default Dashboard;