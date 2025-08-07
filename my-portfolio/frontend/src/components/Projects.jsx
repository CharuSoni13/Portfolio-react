import React from "react";
import greenRootsImg from "../assets/greenroots-img.png";
import flutterCloneImg from "../assets/flutter.jpeg";
import elysianImg from "../assets/elysian-img.png";
import imgslider from "../assets/imgslider.png";
import amazonclone from "../assets/amazon-clone.png";

const projects = [
  {
    title: "Green Roots",
    description:
      "Eco-themed e-commerce platform to buy and sell plants. Built with React, Tailwind CSS, Express, and MongoDB.",
    image: greenRootsImg,
    github: "https://github.com/CharuSoni13/Plant-Web",
  },

  {
    title: "Flutter Clone",
    description:
      "Recreated the Flutter website for learning modern layouts, responsiveness, and branding styles using HTML & CSS.",
    image: flutterCloneImg,
    github: "https://github.com/CharuSoni13/Flutter_clone",
  },

  {
    title: "The Elysian",
    description:
      "A beautiful multipage resort website built using only HTML and CSS.It features a homepage, about, accommodation, highlights, offers, and contact pages.",
      image: elysianImg,
    github: "https://github.com/CharuSoni13/Landing_page",
  },
  
  {
    title: "Amazon Clone",
    description:
      "A beginner-friendly clone of the Amazon website using pure HTML and CSS for layout and UI design practice.",
    image: amazonclone,
      github: "https://github.com/CharuSoni13/amazon-clone",
  },
  {
    title: "Image Slider",
    description:
      "Wildlife photo slider using HTML, CSS, JavaScript, and Bootstrap. Smooth transitions and fully responsive.",
    image: imgslider,
      github: "https://github.com/CharuSoni13/Imageslider",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-[#1e1e1e] text-[#e0e0e0] py-16 px-6 md:px-20">
      <h2 className="text-4xl font-bold text-center text-[#00bfa6] mb-12">
        My Projects
      </h2>
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-[#2c2c2c] rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition duration-300"
          >
            {project.image && (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-t-xl"
              />
            )}
            <div className="p-5">
              <h3 className="text-2xl font-semibold text-[#00bfa6] mb-2">
                {project.title}
              </h3>
              <p className="text-[#c0c0c0] mb-4">{project.description}</p>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#00bfa6] text-[#1e1e1e] px-4 py-2 rounded hover:bg-[#00a58f] transition font-medium"
              >
                See More
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;


