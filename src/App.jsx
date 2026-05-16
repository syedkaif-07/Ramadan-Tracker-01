import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Dashboard from './pages/Dashboard'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Profile from './pages/DailyTracker'
import Goals from './pages/Goals'
import Quran from './pages/Quran'
import Charity from './pages/Charity'
import Settings from './pages/Settings'
import { useState } from 'react'
import MainLayout from './layout/MainLayout'
import Duas from './pages/Duas'
import EidCounterPage from './pages/EidCounterPage'



function App() {

  // const timestamp = Date.now(); // ya API se mila hua
  // const date = new Date(timestamp);
  // console.log(date);



  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  }


  return (
    <>
      <div >
        {/* <Dashboard /> */}
        <BrowserRouter>
          <MainLayout menuOpen={menuOpen} toggleMenu={toggleMenu}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/Profile" element={<Profile />} />
              <Route path="/Goals" element={<Goals />} />
              <Route path="/Quran" element={<Quran />} />
              <Route path="/Charity" element={<Charity />} />
              <Route path="/Duas" element={<Duas />} />
              <Route path="/EidCounterPage" element={<EidCounterPage />} />
              <Route path="/Settings" element={<Settings />} />
            </Routes>
          </MainLayout>
        </BrowserRouter>
      </div>

    </>
  )
}

export default App;

