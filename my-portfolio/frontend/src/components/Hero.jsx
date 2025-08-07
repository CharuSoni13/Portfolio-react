import React from "react";
import { Link } from "react-scroll";
import "remixicon/fonts/remixicon.css";

const Hero = () => {
  return (
    <section
     id="hero"
      className="bg-[#1e1e1e] h-screen w-full flex items-center justify-center relative text-center"
    >
      <div className="max-w-2xl px-6">
        <h1 className="text-sm uppercase tracking-widest text-[#64ffda] font-semibold mb-3">
          Hello, I’m
        </h1>

        <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 font-[Playfair Display]">
          Charu <span className="text-[#64ffda]">Soni</span>
        </h2>

        <p className="text-lg md:text-xl text-gray-300 mb-4 font-[Poppins]">
          A passionate <span className="text-[#64ffda] font-semibold">Full-Stack Developer</span> and <span className="text-[#64ffda] font-semibold">UI/UX Designer</span> creating visually stunning and user-friendly websites.
        </p>

        <p className="text-md md:text-lg text-gray-400 mb-6 font-[Poppins]">
          I love combining aesthetic design with functional code to build delightful web experiences.
        </p>

        <Link
          to="projects"
          smooth={true}
          duration={800}
          className="inline-block bg-[#64ffda] text-black font-semibold py-2 px-6 rounded-full shadow hover:bg-[#00bfa6] transition"
        >
          Explore My Work
        </Link>
      </div>
    </section>
  );
};

export default Hero;
