import React from 'react';
import { motion } from 'framer-motion';
import { FaPen, FaArrowRight } from 'react-icons/fa';

const articles = [
  {
    tag: 'MERN Development',
    title: 'How I Built a Full-Stack Platform with MERN + Next.js',
    summary:
      'A walkthrough of my NextGenSphere project — from architecting the backend API with Express and MongoDB, to deploying a polished Next.js frontend with email and file-upload features.',
    readTime: '5 min read',
    date: 'Mar 2026',
  },
  {
    tag: 'AI & Chatbots',
    title: 'Building an AI Tech Assistant with Google Gemini API',
    summary:
      'How I designed a context-aware developer assistant chatbot — covering prompt engineering, the Gemini API integration, and lessons learned from building with generative AI.',
    readTime: '4 min read',
    date: 'Feb 2026',
  },
  {
    tag: 'Problem Solving',
    title: 'Lessons from Solving 300+ Problems on LeetCode',
    summary:
      'Key patterns I discovered after 300+ problems — from two-pointer to dynamic programming. My approach to building a 150-day streak and staying consistent.',
    readTime: '3 min read',
    date: 'Jan 2026',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const InsightsSection = () => {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 py-24 z-10" id="insights">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Insights
        </h2>
        <div className="w-24 h-1 bg-teal-400 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)] mb-4"></div>
        <p className="text-gray-400 text-center max-w-xl">
          Thoughts, lessons, and write-ups from my journey as a developer.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {articles.map((article, idx) => (
          <motion.article
            variants={cardVariants}
            key={idx}
            className="group flex flex-col bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-7 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(45,212,191,0.15)] hover:border-teal-400/30 transition-all duration-400 cursor-default"
          >
            {/* Tag + date */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold tracking-widest uppercase text-teal-400 bg-teal-400/10 px-3 py-1 rounded-full border border-teal-400/20">
                {article.tag}
              </span>
              <span className="text-xs text-gray-500">{article.date}</span>
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-white leading-snug mb-3 group-hover:text-teal-300 transition-colors">
              {article.title}
            </h3>

            {/* Summary */}
            <p className="text-gray-400 text-sm leading-relaxed flex-1">
              {article.summary}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-gray-500 text-xs">
                <FaPen className="text-xs" />
                <span>{article.readTime}</span>
              </div>
              <button className="flex items-center gap-1.5 text-sm text-teal-400 font-semibold hover:gap-2.5 transition-all duration-300 group/btn">
                Read more
                <FaArrowRight className="text-xs group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};

export default InsightsSection;
