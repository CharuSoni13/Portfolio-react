import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#0f1115] text-[#aaaaaa] py-6 px-6 md:px-20 ">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm">
          © {new Date().getFullYear()} Charu Soni. All rights reserved.
        </p>
        <div className="flex gap-4 text-xl">
          <a
            href="https://github.com/CharuSoni13"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d4af37]"
          >
            <i className="ri-github-fill"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/charu-soni-7a8a12325"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d4af37]"
          >
            <i className="ri-linkedin-box-fill"></i>
          </a>
          <a
            href="mailto:sonicharu2004@gmail.com"
            className="hover:text-[#d4af37]"
          >
            <i className="ri-mail-fill"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

