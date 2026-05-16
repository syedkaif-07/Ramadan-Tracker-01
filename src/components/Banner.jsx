import { Menu, X, Sun, Moon, Timer, CheckSquare, Scroll, BookOpen, Target, Settings, LayoutDashboard, HeartHandshake, Book, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
export default function Banner() {

    return (
        <div className=" flex items-center justify-center ">
            <div className=" relative bg-[#089574] text-white p-8 rounded-4xl w-full ">
                <Moon className="bg-[#09957900]  absolute top-4 right-4 text-cyan-200 z-0" size={170} />
               <h2 className="text-5xl px-4 font-semibold">Salaam, Guest</h2>
                <p className="text-[#c7efe3]  mx-4 my-4 text-lg ">"The month of Ramadan is that in which was revealed the Quran, a <br /> guidance for the people and clear proofs of guidance and <br /> criterion."</p>
                <div className="flex gap-5 mx-4 mt-5 w-full">
                    <Link to="/Profile"><button className=" transition-all hover:bg-lime-50 text-md cursor-pointer font-semibold flex gap-1 items-center bg-white px-5 py-2.5 text-[#06956F] rounded-2xl"><Calendar className="text-[#099578]" />
                    Log Today</button>
                    </Link>

                    <Link to="/Quran"> 
                    <button className=" transition-all hover:bg-[#08a67c4f] bg-[#058060] cursor-pointer flex gap-1 items-center   px-5 py-2.5 text-white rounded-2xl "><BookOpen /> Read Quran</button>
                    </Link>
                </div>
            </div>
        </div>

    )
}