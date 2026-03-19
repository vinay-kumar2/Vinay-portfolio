import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaSchool } from 'react-icons/fa';
import { educationList } from '../data/portfolioData';

const iconMap = {
  "Bachelor of Technology (CSE)": <FaGraduationCap />,
  "Class 12 (Intermediate)":      <FaSchool />,
  "Class 10":                     <FaSchool />,
};

const EducationSection = () => {
  return (
    <section className="relative w-full max-w-4xl mx-auto px-6 py-24 z-10" id="education">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Education
        </h2>
        <div className="w-24 h-1 bg-teal-400 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)]"></div>
      </motion.div>

      <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 space-y-12">
        {educationList.map((edu, idx) => (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            key={idx}
            className="group relative pl-8 md:pl-10 transition-all duration-300"
          >
            {/* Timeline dot */}
            <div className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4 border-neutral-900 transition-all duration-300 shadow-[0_0_15px_rgba(45,212,191,0.6)] ${edu.current ? 'bg-teal-400 scale-125' : 'bg-gray-500 group-hover:bg-teal-400 group-hover:scale-125'}`}></div>

            <div className={`bg-white/5 backdrop-blur-md border rounded-2xl p-6 md:p-8 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(45,212,191,0.15)] transition-all duration-300 ${edu.current ? 'border-teal-400/30 bg-teal-400/5' : 'border-white/10 hover:border-teal-400/30'}`}>
              <div className="flex flex-col gap-1 mb-4 text-gray-300">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${edu.current ? 'bg-teal-400/20 text-teal-300' : 'bg-white/10 text-gray-400 group-hover:bg-teal-400/20 group-hover:text-teal-300'} transition-colors`}>
                    {iconMap[edu.degree]}
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-teal-300 transition-colors">
                    {edu.degree}
                  </h3>
                </div>
                <div className="mt-3 text-lg font-medium text-emerald-300">
                  {edu.institution}
                </div>
              </div>

              <div className="inline-block mt-2 px-3 py-1.5 rounded-full bg-black/30 text-xs font-semibold tracking-wide uppercase border border-white/5">
                <span className={edu.current ? 'text-teal-300' : 'text-gray-400'}>
                  {edu.status}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
