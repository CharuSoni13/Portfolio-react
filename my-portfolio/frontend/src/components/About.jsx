import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaFigma,
  FaDatabase,
  FaGitAlt,
  FaJsSquare,
  FaPaintBrush,
  FaLaptopCode,
  FaUsers,
  FaClock,
  FaLightbulb,
} from "react-icons/fa";
import {
  SiMongodb,
  SiRedux,
  SiHtml5,
  SiCss3,
  SiBootstrap,
} from "react-icons/si";

const skills = [
  { name: "React.js", icon: <FaReact size={40} color="#61DBFB" /> },
  { name: "Node.js", icon: <FaNodeJs size={40} color="#68A063" /> },
  { name: "MongoDB", icon: <SiMongodb size={40} color="#4DB33D" /> },
  { name: "Redux", icon: <SiRedux size={40} color="#764ABC" /> },
  { name: "Figma", icon: <FaFigma size={40} color="#F24E1E" /> },
  { name: "Git & GitHub", icon: <FaGitAlt size={40} color="#F1502F" /> },
  { name: "HTML5", icon: <SiHtml5 size={40} color="#E44D26" /> },
  { name: "CSS3", icon: <SiCss3 size={40} color="#1572B6" /> },
  { name: "JavaScript", icon: <FaJsSquare size={40} color="#F7DF1E" /> },
  { name: "Bootstrap", icon: <SiBootstrap size={40} color="#7952B3" /> },
];


const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen px-6 py-20 md:px-20 bg-[#0B0C10] text-[#C5C6C7]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-[#66FCF1] mb-10 text-center">
          About Me
        </h2>

        {/* Intro Paragraph */}
        <p className="text-lg text-[#C5C6C7] mb-8 text-center leading-relaxed">
          I'm{" "}
          <span className="text-[#66FCF1] font-semibold">Charu Soni</span>, a passionate{" "}
          <span className="text-[#66FCF1] font-semibold">Full Stack Web Developer</span> and{" "}
          <span className="text-[#66FCF1] font-semibold">UI/UX Designer</span>. I love building
          intuitive, aesthetic digital experiences and functional applications. With a solid grasp
          of both frontend and backend technologies, I craft end-to-end web solutions that are as
          elegant as they are effective.
        </p>

        {/* Skills Section */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold text-[#66FCF1] mb-6 text-center">
            Technical Skills
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-8 justify-items-center">
            {skills.map((skill, index) => (
              <div key={index} className="flex flex-col items-center">
                {skill.icon}
                <p className="mt-2 text-sm text-[#C5C6C7]">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What I Do & Hobbies */}
        <div className="grid md:grid-cols-2 gap-10 mt-16">
          {/* What I Do */}
          <div className="bg-[#1F2833] border border-[#66FCF1] rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-all duration-300">
            <h4 className="text-xl text-[#66FCF1] font-semibold mb-4 flex items-center gap-2">
              <FaLaptopCode /> What I Do
            </h4>
            <ul className="list-disc list-inside space-y-2 text-[#C5C6C7] leading-relaxed">
              <li>Build full-stack React applications</li>
              <li>Design sleek UI/UX prototypes in Figma</li>
              <li>Develop REST APIs using Node.js & Express</li>
              <li>Integrate databases using MongoDB</li>
              <li>Write clean, modular, and scalable code</li>
              <li>Lead the Social Media Department in my college society</li>
            </ul>
          </div>

          {/* Hobbies */}
          <div className="bg-[#1F2833] border border-[#66FCF1] rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-all duration-300">
            <h4 className="text-xl text-[#66FCF1] font-semibold mb-4 flex items-center gap-2">
              <FaPaintBrush /> Hobbies
            </h4>
            <ul className="list-disc list-inside space-y-2 text-[#C5C6C7] leading-relaxed">
              <li>Painting and digital art</li>
              <li>Exploring creative UI/UX designs</li>
              <li>Learning new web technologies</li>
              <li>Solving algorithmic problems (DSA)</li>
              <li>Keeping up with web trends</li>
            </ul>
          </div>
        </div>

        {/* Soft Skills */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-[#66FCF1] mb-6">Soft Skills</h3>
          <div className="flex flex-wrap justify-center gap-6 text-[#C5C6C7] text-base">
            <div className="flex items-center gap-2">
              <FaUsers /> Team Collaboration
            </div>
            <div className="flex items-center gap-2">
              <FaClock /> Time Management
            </div>
            <div className="flex items-center gap-2">
              <FaLightbulb /> Creativity & Initiative
            </div>
            <div className="flex items-center gap-2">
              <FaLaptopCode /> Problem Solving
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
