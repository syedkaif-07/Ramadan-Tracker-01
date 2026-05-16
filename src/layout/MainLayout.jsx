import React from "react";
import AddSidebar from "../components/AddSidebar";
import Header from "../components/Header";

export default function MainLayout({ children, menuOpen, toggleMenu }) {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <div className="lg:flex-1/4 ">
        <AddSidebar menuOpen={menuOpen} />
      </div>

      {/* Right Side */}
      <div className="flex-3/3 flex flex-col">

        {/* Header */}
        <Header toggleMenu={toggleMenu} menuOpen={menuOpen} />

        {/* Page Content */}
        <div className="p-4 ">
          {children}
        </div>

      </div>

    </div>
  );
}