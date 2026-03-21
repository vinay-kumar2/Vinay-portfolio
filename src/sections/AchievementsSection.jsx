import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaFire, FaCode, FaAward, FaExternalLinkAlt } from 'react-icons/fa';
import { achievements, personalInfo } from '../data/portfolioData';

const iconMap = {
  'Problems Solved': <FaCode className="text-4xl text-teal-300 mb-4" />,
  'Day Streak':      <FaFire className="text-4xl text-emerald-300 mb-4" />,
  'Badges Earned':   <FaAward className="text-4xl text-teal-400 mb-4" />,
};

const colorMap = {
  'Problems Solved': { gradient: 'from-teal-400/20 to-emerald-400/20',  border: 'hover:border-teal-400/50' },
  'Day Streak':      { gradient: 'from-emerald-400/20 to-teal-400/20',  border: 'hover:border-emerald-400/50' },
  'Badges Earned':   { gradient: 'from-teal-500/20 to-emerald-500/20',  border: 'hover:border-teal-500/50' },
};

// Extract numeric target from strings like "300+", "150+", "5+"
const parseTarget = (str) => parseInt(str.replace(/\D/g, ''), 10);
const getSuffix  = (str) => str.replace(/\d/g, '');

// Lightweight count-up hook using requestAnimationFrame
function useCountUp(target, duration = 1800, shouldStart = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!shouldStart) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, shouldStart]);
  return count;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

// Individual card with its own count-up trigger
const AchievementCard = ({ ach, delay }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const target = parseTarget(ach.number);
  const suffix = getSuffix(ach.number);
  const count = useCountUp(target, 1600, inView);
  const colors = colorMap[ach.title] || colorMap['Problems Solved'];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      className={`group relative overflow-hidden bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 text-center transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(45,212,191,0.2)] ${colors.border}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-b ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className="relative z-10 flex flex-col items-center">
        <div className="transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
          {iconMap[ach.title]}
        </div>
        <h3 className="text-5xl font-black text-white mt-2 mb-1 tracking-tight drop-shadow-md tabular-nums">
          {inView ? count : 0}{suffix}
        </h3>
        <p className="text-xl font-bold text-gray-200 mt-2">{ach.title}</p>
        <span className="text-sm text-gray-400 mt-2 font-medium tracking-wide uppercase">{ach.platform}</span>
      </div>
    </motion.div>
  );
};

const AchievementsSection = () => (
  <section className="relative w-full max-w-5xl mx-auto px-6 py-24 z-10" id="achievements">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center mb-16"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4 text-center">
        Problem Solving & Achievements
      </h2>
      <div className="w-24 h-1 bg-teal-400 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)]" />
    </motion.div>

    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className="grid grid-cols-1 md:grid-cols-3 gap-8"
    >
      {achievements.map((ach, idx) => (
        <AchievementCard key={idx} ach={ach} delay={idx * 0.2} />
      ))}
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="mt-16 flex justify-center"
    >
      <a
        href={personalInfo.leetcode}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View LeetCode profile"
        className="group relative px-8 py-4 bg-teal-400/10 backdrop-blur-md border border-teal-400/30 rounded-full flex items-center gap-3 overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:border-teal-400/80 hover:shadow-[0_0_40px_rgba(45,212,191,0.4)]"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-teal-400/30 to-emerald-400/30 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
        <span className="relative z-10 font-bold text-lg text-white drop-shadow-sm">View LeetCode Profile</span>
        <FaExternalLinkAlt className="relative z-10 text-teal-300 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
      </a>
    </motion.div>
  </section>
);

export default AchievementsSection;
