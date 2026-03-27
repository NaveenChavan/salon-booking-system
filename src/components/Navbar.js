// 👇 ESLint comment goes HERE - at the very top of the file
// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";

const Navbar = ({ activeLink, setActiveLink }) => {
  const scrollToSection = (sectionId) => {
    setActiveLink(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tight bg-gradient-to-r from-amber-800 to-stone-600 bg-clip-text text-transparent">
          GLEAM<span className="text-stone-700"> STUDIO</span>
        </div>
        <div className="hidden md:flex gap-8 font-medium text-gray-700">
          {["Home", "Services", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className={`hover:text-amber-700 transition px-1 py-1 ${activeLink === item.toLowerCase() ? "text-amber-800 border-b-2 border-amber-600" : ""}`}
            >
              {item}
            </button>
          ))}
        </div>
        <button
          onClick={() => scrollToSection("booking")}
          className="bg-stone-800 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md hover:bg-amber-800 transition-all duration-300 transform hover:scale-105"
        >
          Book Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
