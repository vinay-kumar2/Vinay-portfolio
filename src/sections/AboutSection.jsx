import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaRocket, FaGraduationCap } from 'react-icons/fa';

const highlights = [
  { icon: <FaCode className="text-teal-300" />, text: "MERN Stack Developer" },
  { icon: <FaRocket className="text-emerald-300" />, text: "Performance Focused" },
  { icon: <FaGraduationCap className="text-teal-400" />, text: "Lifelong Learner" },
];

const AboutSection = () => {
  return (
    <section className="relative w-full max-w-5xl mx-auto px-6 py-24 z-10" id="about">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-14"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          About Me
        </h2>
        <div className="w-24 h-1 bg-teal-400 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)]"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-center">

        {/* Left — Short Bio */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-3 space-y-5"
        >
          <p className="text-gray-300 text-lg leading-loose">
            I am a <span className="text-teal-300 font-semibold">MERN stack developer</span> focused on building scalable and user-friendly web applications. I enjoy solving real-world problems and continuously improving my full-stack development skills.
          </p>
          <p className="text-gray-400 leading-loose">
            With a passion for clean code and intuitive design, I bridge the gap between technical performance and great user experience. I believe every project is an opportunity to learn, grow, and deliver something genuinely useful.
          </p>
          <p className="text-gray-400 leading-loose">
            Currently pursuing my B.Tech in CSE at <span className="text-emerald-300 font-medium">Lovely Professional University</span>, I am actively looking for internships and freelance opportunities where I can contribute and grow.
          </p>
        </motion.div>

        {/* Right — Highlight chips */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-2 flex flex-col gap-4"
        >
          {highlights.map(({ icon, text }, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-5 py-4 hover:border-teal-400/30 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-xl shrink-0">{icon}</span>
              <span className="text-white font-medium">{text}</span>
            </div>
          ))}

          {/* Open to opportunities badge */}
          <div className="mt-2 flex items-center gap-3 px-5 py-3 rounded-xl bg-teal-400/10 border border-teal-400/20">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400"></span>
            </span>
            <span className="text-sm text-teal-300 font-medium">Available for new opportunities</span>
          </div>
        </motion.div>

      </div>


    </section>
  );
};

export default AboutSection;

