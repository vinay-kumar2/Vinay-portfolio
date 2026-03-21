import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import {
  SiReact, SiTailwindcss, SiNodedotjs, SiMongodb,
  SiNextdotjs, SiExpress, SiFramer, SiGooglegemini
} from 'react-icons/si';
import { MdEmail, MdOutlineUploadFile } from 'react-icons/md';
import { projects as allProjects } from '../data/portfolioData';

// Map icon names to JSX (portfolioData stores strings for tech, so we enrich here)
const techIcons = {
  'MongoDB':      <SiMongodb />,
  'Express.js':   <SiExpress />,
  'React.js':     <SiReact />,
  'Node.js':      <SiNodedotjs />,
  'Next.js':      <SiNextdotjs />,
  'Tailwind CSS': <SiTailwindcss />,
  'Framer Motion':<SiFramer />,
  'Nodemailer':   <MdEmail />,
  'Multer':       <MdOutlineUploadFile />,
  'Gemini API':   <SiGooglegemini />,
};

// Enrich projects with categories + icon objects
const projects = [
  {
    ...allProjects[0],
    categories: ['All', 'MERN'],
    techStack: allProjects[0].techStack.map(name => ({ name, icon: techIcons[name] ?? null })),
    live: null,
  },
  {
    ...allProjects[1],
    categories: ['All', 'AI'],
    techStack: allProjects[1].techStack.map(name => ({ name, icon: techIcons[name] ?? null })),
    live: null,
  },
];

const filters = ['All', 'MERN', 'AI'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = projects.filter(p => p.categories.includes(activeFilter));

  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 py-24 z-10" id="projects">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Featured Projects
        </h2>
        <div className="w-24 h-1 bg-teal-400 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)]" />
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex justify-center mb-12">
        <div className="flex gap-2 p-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-teal-400 text-neutral-950 shadow-[0_0_20px_rgba(45,212,191,0.4)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-10"
      >
        <AnimatePresence mode="wait">
          {filtered.map((project, idx) => (
            <motion.div
              variants={cardVariants}
              key={project.title}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              className="group relative bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_60px_-15px_rgba(45,212,191,0.2)] hover:border-teal-400/50"
            >
              {/* Top teal line on hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-emerald-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

              <div className="p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="mb-2">
                    {/* Category badge */}
                    <span className="text-xs font-bold tracking-widest uppercase text-teal-400 bg-teal-400/10 px-3 py-1 rounded-full border border-teal-400/20">
                      {project.subtitle}
                    </span>
                    <h3 className="text-3xl font-bold mt-3 text-white group-hover:drop-shadow-[0_0_10px_rgba(45,212,191,0.5)] transition-all">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-gray-400 mt-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Impact line */}
                  {project.impact && (
                    <div className="flex items-start gap-2 mt-4 text-sm text-teal-300 bg-teal-400/5 border border-teal-400/15 rounded-xl px-4 py-3">
                      <span className="shrink-0 mt-0.5">⚡</span>
                      <span>{project.impact}</span>
                    </div>
                  )}

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2.5 mt-6">
                    {project.techStack.map((tech, techIdx) => (
                      <div
                        key={techIdx}
                        className="flex items-center gap-2 bg-black/40 border border-white/5 px-3 py-1.5 rounded-lg text-sm font-medium hover:border-teal-400/30 hover:bg-teal-900/40 transition-all duration-300"
                      >
                        {tech.icon && <span className="text-emerald-300 text-base">{tech.icon}</span>}
                        <span className="text-white">{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex items-center gap-6 mt-8 pt-6 border-t border-white/10">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub source`}
                      className="flex items-center gap-2 text-gray-400 hover:text-teal-300 transition-colors group/link"
                    >
                      <FaGithub className="text-2xl group-hover/link:scale-110 transition-transform" />
                      <span className="font-semibold">Source</span>
                    </a>
                  ) : (
                    <span className="flex items-center gap-2 text-gray-600 cursor-not-allowed select-none">
                      <FaGithub className="text-2xl" />
                      <span className="font-semibold">Private</span>
                    </span>
                  )}

                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="flex items-center gap-2 text-gray-400 hover:text-teal-300 transition-colors group/link"
                    >
                      <FaExternalLinkAlt className="text-xl group-hover/link:scale-110 group-hover/link:-translate-y-1 group-hover/link:translate-x-1 transition-transform" />
                      <span className="font-semibold">Live Demo</span>
                    </a>
                  ) : (
                    <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo`}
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
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
