import React from "react";
import { Link } from "react-scroll";
import "remixicon/fonts/remixicon.css";

const Navbar = () => {
  return (
    <nav className="bg-[#121212] fixed top-0 w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <i className="ri-sparkling-line text-[#64ffda] text-3xl"></i>
          <span
            className="text-transparent bg-clip-text bg-gradient-to-r from-[#64ffda] to-white text-2xl md:text-3xl tracking-wide"
            style={{ fontFamily: '"Great Vibes", cursive' }}
          >
            CS
          </span>
        </div>

        {/* Menu Items */}
        <div className="space-x-6 text-gray-300 text-base font-medium hidden md:flex items-center">
          <Link
            to="hero"
            smooth={true}
            duration={500}
            className="cursor-pointer hover:text-[#64ffda] transition"
          >
            Home
          </Link>
          <Link
            to="about"
            smooth={true}
            duration={500}
            className="cursor-pointer hover:text-[#64ffda] transition"
          >
            About
          </Link>
          <Link
            to="projects"
            smooth={true}
            duration={500}
            className="cursor-pointer hover:text-[#64ffda] transition"
          >
            Projects
          </Link>
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="cursor-pointer hover:text-[#64ffda] transition"
          >
            Contact
          </Link>

          {/* Download CV Button */}
          <a
            href="/Charu Soni-Resume.pdf"
            download
            className="px-4 py-1 border border-[#64ffda] text-[#64ffda] rounded hover:bg-[#64ffda] hover:text-black transition duration-300 text-sm"
          >
            Download CV
          </a>
        </div>

        {/* Mobile Icon */}
        <div className="md:hidden text-white text-2xl">
          <i className="ri-menu-line"></i>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
