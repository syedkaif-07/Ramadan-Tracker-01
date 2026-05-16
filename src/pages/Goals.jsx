import React, { useEffect, useState } from 'react'
import AddSidebar from '../components/AddSidebar'
import Header from '../components/Header'
// import RamadanGoals from '../components/RamadanGoals'
import { CheckCircle, Circle, Filter, Trash, Trophy } from 'lucide-react'

export default function Goals() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  }


  const [isChecked, setIsChecked] = useState({});

    const toggleCheck = (id) => {
      setIsChecked((prev) => ({
        ...prev,
        [id]: !prev[id],
      }));
    };

  const [goal, setGoal] = useState("");
  const [goalsData, setGoalsData] = useState([]);

  const addGoal = () => {
    if (!goal.trim()) return;

    const newGoal = {
      title: goal,
      id: Date.now(),
    };


    const updatedGoals = [...goalsData, newGoal];
    // console.log(updatedGoals);
    setGoalsData(updatedGoals);

    localStorage.setItem("goals", JSON.stringify(updatedGoals));
    setGoal(""); // input clear
  };




  const deleteFunction = (id) => {
    const getData = JSON.parse(localStorage.getItem("goals"));
    console.log(getData);
    const dataFilter = getData.filter((item) => (
      item.id !== id
    ))
    const savedData = localStorage.setItem("goals", JSON.stringify(dataFilter));
    setGoalsData(dataFilter);
    console.log(savedData);
  }

  // Jitne goals isChecked object mein 'true' hain unhein count karein
  const completedCount = Object.values(isChecked).filter(value => value === true).length;
  console.log("completedCount", completedCount);

  const totalCount = goalsData.length;
  console.log("totalCount", totalCount);

  // Percentage nikalne ke liye
  const rawPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  // console.log(rawPercentage,"rawPercentage");

  const percentage = Math.min(Math.round(rawPercentage), 100);
  console.log("percentage", percentage);



  useEffect(() => {
    const goal = localStorage.getItem("goals");
    const savedChecked = localStorage.getItem("checkedStatus");
    if (goal) setGoalsData(JSON.parse(goal));
    if (savedChecked) setIsChecked(JSON.parse(savedChecked));
  }
    , []);
  console.log(goalsData);

  return (
    <>

      {/* Goals Content */}
      <div className='grid grid-cols-12  ' >
        <div className='col-span-12 '>


          <div className=' flex justify-center items-center flex-col pt-10'>
            <h2 className='text-4xl font-semibold '>Ramadan Goals</h2>
            <p className='text-gray-500 pt-2'>Set intentions and strive to achieve them.</p>
            {
              goalsData?.length ? (
                <div className="lg:w-2/4 w-3/4  mt-4 mb-3 border bg-white border-gray-100 rounded-2xl p-3 ">

                  {/* Header */}
                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-yellow-100 text-yellow-600 text-xl">
                        🏆
                      </div>

                      <h2 className="text-sm font-semibold text-gray-700">
                        Goal Completion
                      </h2>

                    </div>

                    <span className="text-green-500 font-semibold text-sm">
                      {percentage}%
                    </span>

                  </div>

                  {/* Progress Percentage Text */}
                  <span className="text-green-500 font-semibold text-sm">
                    {percentage}%
                  </span>

                  {/* ... inside Progress Bar div ... */}
                  <div
                    style={{
                      width: `${percentage}%`,
                      transition: "width 0.4s cubic-bezier(0.4, 0, 0.2, 1)" // Smooth effect ke liye
                    }}
                    className="bg-green-400 h-2.5 rounded-full"
                  ></div>

                  {/* Footer Text Update */}
                  <p className="text-xs text-gray-400">
                    {completedCount} of {totalCount} goals achieved
                  </p>


                </div>
              ) : (
                ""
              )
            }
            {/* Input */}
            <label className="bg-white border focus-within:border-2 focus-within:border-green-700 border-gray-400 lg:w-2/4 p-2 w-3/4 rounded-lg flex items-center gap-2 mt-5">

              {/* Left + button */}
              <button className="text-gray-400 text-2xl font-bold px-2">
                +
              </button>

              {/* Input */}

              <input
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                type="text"
                placeholder="Add a New goal (e.g, Read Taraweeh at mosque)"
                className="flex-1 outline-none"
              />

              {/* Right button */}
              <button onClick={addGoal} className={` ${goal ? "bg-green-400 text-gray-100 " : "bg-gray-400 text-gray-100 "}  w-10 h-10 rounded-lg flex items-center justify-center text-3xl  `}>
                +
              </button>
            </label>

            {/* Add a Goals */}
            {
              !goalsData?.length ? (
                <div className="mt-10 bg-white shadow-lg h-50 lg:w-2/4 w-3/4 border border-dashed border-gray-400 flex flex-col justify-center items-center">

                  <div className="mb-5 h-10 w-10 flex flex-col items-center rounded-full justify-center p-2 bg-gray-100">
                    <Trophy className="text-gray-400" size={50} />
                  </div>

                  <h2 className="text-sm font-bold text-gray-400 pb-3">
                    No goals yet. Start by adding one above!
                  </h2>

                </div>
              ) : (

                goalsData.map((item, index) => (

                  <div key={index} className=' pt-5  mt-5 lg:w-2/4 w-3/4 '>
                    <div className='border border-gray-200 flex items-center gap-2 p-4 bg-white shadow-sm rounded-lg'>
                      <div onClick={() => toggleCheck(item.id)} className="cursor-pointer">
                        {isChecked[item.id] ? (
                          <CheckCircle className="text-green-500" size={20} />
                        ) : (
                          <Circle className="text-gray-400" size={20} />
                        )}
                      </div>
                      <p className={isChecked[item.id] ? "line-through" : ""} key={item.id}>{item.title}</p>
                      <div className='ml-auto'>
                        <Trash onClick={() => deleteFunction(item.id)} className='text-gray-400 transition-all cursor-pointer hover:text-red-400' />
                      </div>
                    </div>
                  </div>
                ))
              )
            }


          </div>



          {/* {
              showData ? (
                <div className=' mt-10 bg-white shadow-lg h-50 lg:w-2/4 w-3/4 border border-dashed border-gray-400 flex flex-col  justify-center items-center '>

                  <div className=' mb-5  h-10 w-10 flex flex-col items-center rounded-full justify-center p-2 bg-gray-100'>
                    <Trophy className="text-gray-400" size={50} />
                  </div>
                  <h2 className='text-sm font-bold text-gray-400 pb-3'>No goals yet. Start by adding one above!</h2>

                </div>
              ) : (
                <div className="text-gray-500">
                  Please click button to load data
                </div>
              )
            } */}
        </div>
      </div>

    </>



  )
}
