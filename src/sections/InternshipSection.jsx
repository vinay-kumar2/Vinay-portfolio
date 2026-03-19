import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa';
import { SiReact, SiNodedotjs, SiMongodb, SiExpress, SiWordpress } from 'react-icons/si';
import { experiences } from '../data/portfolioData';

// Map tech names to icons
const techIcons = {
  React:     <SiReact className="text-cyan-400" />,
  'Node.js': <SiNodedotjs className="text-green-500" />,
  MongoDB:   <SiMongodb className="text-green-400" />,
  Express:   <SiExpress className="text-gray-300" />,
  WordPress: <SiWordpress className="text-blue-400" />,
};

const InternshipSection = () => {
  return (
    <section className="relative w-full max-w-4xl mx-auto px-6 py-24 z-10" id="experience">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Experience
        </h2>
        <div className="w-24 h-1 bg-teal-400 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)]"></div>
      </motion.div>

      <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 space-y-12">
        {experiences.map((exp, idx) => (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            key={idx}
            className="group relative pl-8 md:pl-10 transition-all duration-300"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-white border-4 border-neutral-900 group-hover:bg-teal-400 group-hover:scale-150 transition-all duration-300 shadow-[0_0_15px_rgba(45,212,191,0.6)]"></div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(45,212,191,0.15)] hover:border-teal-400/30 transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-t-2xl transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>

              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-teal-300 transition-colors duration-300">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-lg font-semibold text-teal-300">
                    <FaBriefcase className="text-sm shrink-0 text-emerald-400" />
                    <span>{exp.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400 bg-black/30 border border-white/5 px-4 py-2 rounded-full w-fit shrink-0">
                  <FaCalendarAlt />
                  <span>{exp.duration}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {exp.highlights.map((point, pointIdx) => (
                  <li key={pointIdx} className="flex items-start gap-3 text-gray-400 group-hover:text-gray-300 transition-colors">
                    <span className="text-teal-400 mt-1.5 text-xs shrink-0">▹</span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                {exp.techStack.map((tech, techIdx) => (
                  <div
                    key={techIdx}
                    className="flex items-center gap-2 bg-black/40 border border-white/5 px-4 py-2 rounded-lg text-sm font-medium hover:border-teal-400/30 hover:bg-teal-900/40 transition-all duration-300"
                  >
                    <span className="text-emerald-300">{techIcons[tech]}</span>
                    <span className="text-white">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default InternshipSection;
