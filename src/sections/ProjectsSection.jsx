import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import {
  SiReact, SiTailwindcss, SiNodedotjs, SiMongodb,
  SiNextdotjs, SiExpress, SiFramer, SiGooglegemini
} from 'react-icons/si';
import { MdEmail, MdOutlineUploadFile } from 'react-icons/md';

const projects = [
  {
    title: "NextGenSphere",
    subtitle: "Digital Services Platform",
    description: "A comprehensive digital services platform offering cutting-edge web solutions. Features email integration via Nodemailer, file uploads with Multer, smooth UI animations using Framer Motion — built on a fully scalable MERN architecture with Next.js.",
    techStack: [
      { name: "MongoDB",      icon: <SiMongodb /> },
      { name: "Express.js",   icon: <SiExpress /> },
      { name: "React.js",     icon: <SiReact /> },
      { name: "Node.js",      icon: <SiNodedotjs /> },
      { name: "Next.js",      icon: <SiNextdotjs /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Framer Motion",icon: <SiFramer /> },
      { name: "Nodemailer",   icon: <MdEmail /> },
      { name: "Multer",       icon: <MdOutlineUploadFile /> },
    ],
    github: "https://github.com/vinay-kumar2/NextGenSphere",
    live: "#"
  },
  {
    title: "Tech Tutorial Assistant",
    subtitle: "AI-Powered Chatbot",
    description: "An intelligent AI chatbot designed to assist developers with technical tutorials and programming guidance. Powered by Google's Gemini API with a custom prompt engineering pipeline for accurate, context-aware technical responses.",
    techStack: [
      { name: "React.js",     icon: <SiReact /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Node.js",      icon: <SiNodedotjs /> },
      { name: "Express.js",   icon: <SiExpress /> },
      { name: "Gemini API",   icon: <SiGooglegemini /> },
    ],
    github: "https://github.com/vinay-kumar2/TechTutorialAssistant",
    live: "#"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const ProjectsSection = () => {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 py-24 z-10" id="projects">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Featured Projects
        </h2>
        <div className="w-24 h-1 bg-teal-400 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)]"></div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-10"
      >
        {projects.map((project, idx) => (
          <motion.div 
            variants={cardVariants}
            key={idx} 
            className="group relative bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_60px_-15px_rgba(45,212,191,0.2)] hover:border-teal-400/50"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Inner Glow Header */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-emerald-400 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

            <div className="p-8 h-full flex flex-col justify-between">
              <div>
                <div className="mb-2">
                  <span className="text-teal-300 text-sm font-semibold tracking-wider uppercase">
                    {project.subtitle}
                  </span>
                  <h3 className="text-3xl font-bold mt-2 text-white group-hover:drop-shadow-[0_0_10px_rgba(45,212,191,0.5)] transition-all">
                    {project.title}
                  </h3>
                </div>
                
                <p className="text-gray-400 mt-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2.5 mt-8">
                  {project.techStack.map((tech, techIdx) => (
                    <div 
                      key={techIdx} 
                      className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-lg border border-white/5 text-sm font-medium text-teal-300 transition-colors group-hover:border-teal-400/30 hover:bg-teal-900/40"
                    >
                      <span className="text-emerald-300 text-base">{tech.icon}</span>
                      <span className="text-white">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6 mt-10">
                {project.github !== "#" ? (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group/link"
                  >
                    <FaGithub className="text-2xl group-hover/link:scale-110 group-hover/link:text-teal-300 transition-all" />
                    <span className="font-semibold group-hover/link:text-teal-300 transition-colors">Source</span>
                  </a>
                ) : (
                  <span className="flex items-center gap-2 text-gray-600 cursor-not-allowed select-none">
                    <FaGithub className="text-2xl" />
                    <span className="font-semibold">Private</span>
                  </span>
                )}
                {project.live !== "#" && (
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-teal-300 transition-colors group/link"
                  >
                    <FaExternalLinkAlt className="text-xl group-hover/link:scale-110 group-hover/link:-translate-y-1 group-hover/link:translate-x-1 transition-transform" />
                    <span className="font-semibold">Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
