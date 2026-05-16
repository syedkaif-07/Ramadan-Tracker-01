import React, { useState } from 'react'
import AddSidebar from '../components/AddSidebar'
import Header from '../components/Header'
import SettingPage from '../components/SettingPage'


export default function Settings() {
 const [darkMode, setDarkMode] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  }
 
  return (

        <div className='flex justify-center pt-10  '>
          {/* <div > */}
            <SettingPage />
        </div>
   
  )
}
