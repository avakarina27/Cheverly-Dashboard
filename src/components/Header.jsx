import React, { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl  flex justify-between items-center p-4">
        {/* Logo + Dashboard Name */}
        <div className="flex items-start space-x-3">
          <img
            src="/logo.png"  // Change this to your actual logo path
            alt="Logo"
            className="w-10 h-10"
          />
          <span className="text-2xl font-bold cursor-pointer">
            Air Quality Sensors Data Dashboard
          </span>
        </div>

        {/* Navigation Menu (Desktop) */}
        <nav className="hidden md:flex space-x-6 text-lg  ">
          <a href="/" className="hover:text-gray-300 transition">Home</a>
          <a href="/about" className="hover:text-gray-300 transition">About Us</a>
          <a href="/map" className="hover:text-gray-300 transition">Map</a>
          <a href="/datadownload" className="hover:text-gray-300 transition">Data Download</a>
          <a href="/contact" className="hover:text-gray-300 transition">Contact Us</a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded focus:outline-none focus:ring-2 focus:ring-gray-300"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu (Shown when `menuOpen` is true) */}
      <div
        className={`md:hidden bg-blue-700 transition-transform duration-300 ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="p-4 space-y-3 flex flex-col">
          <a href="/" className="hover:text-gray-300 transition" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="/about" className="hover:text-gray-300 transition" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="/map" className="hover:text-gray-300 transition" onClick={() => setMenuOpen(false)}>Map</a>
          <a href="/datadownload" className="hover:text-gray-300 transition" onClick={() => setMenuOpen(false)}>Data Download</a>
          <a href="/contact" className="hover:text-gray-300 transition" onClick={() => setMenuOpen(false)}>Contact Us</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
