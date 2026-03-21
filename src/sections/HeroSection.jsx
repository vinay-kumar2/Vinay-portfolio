import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaDownload } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import profileImg from '../assets/profile.jpg';
import resumePDF from '../assets/resume.pdf';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const socials = [
    { icon: <FaGithub />,    href: 'https://github.com/vinay-kumar2',        label: 'GitHub' },
    { icon: <FaLinkedin />,  href: 'https://linkedin.com/in/vinaykumarr1',   label: 'LinkedIn' },
    { icon: <FaInstagram />, href: 'https://instagram.com/vinaybariwal13',   label: 'Instagram' },
    { icon: <FaXTwitter />,  href: 'https://twitter.com/Vinaybariwal',       label: 'X (Twitter)' },
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative z-10 overflow-hidden">
      {/* Subtle Background Radial Glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(142,249,243,0.12) 0%, transparent 60%)' }}
      ></div>

      <motion.div
        className="max-w-3xl flex flex-col items-center space-y-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Profile Image */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
          className="relative group mt-10 md:mt-0"
        >
          <div className="absolute -inset-1.5 bg-teal-400 rounded-full blur-md opacity-25 group-hover:opacity-45 transition duration-500"></div>
          <img
            src={profileImg}
            alt="Vinay Kumar"
            className="relative w-36 h-36 md:w-44 md:h-44 object-cover rounded-full border border-teal-400/30 shadow-[0_0_40px_rgba(45,212,191,0.3)]"
          />
        </motion.div>

        {/* Text Content */}
        <div className="space-y-4">
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight"
          >
            Hi, I'm{' '}
            <span className="text-white hover:text-teal-300 transition-colors drop-shadow-[0_0_15px_rgba(45,212,191,0.4)] whitespace-nowrap">
              Vinay Kumar
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed"
          >
            Full Stack Web Developer (MERN) focused on building scalable, high-performance web applications and intuitive digital experiences.
          </motion.p>
        </div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center items-center"
        >
          {/* Primary – Download Resume */}
          <a
            href={resumePDF}
            download="Vinay_Kumar_Resume.pdf"
            className="group flex items-center gap-2.5 px-7 py-3.5 bg-teal-400 hover:bg-teal-300 text-neutral-950 font-bold rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(45,212,191,0.5)] hover:-translate-y-1 hover:scale-[1.03]"
          >
            <FaDownload className="text-sm group-hover:animate-bounce" />
            Download Resume
          </a>

          {/* Secondary – Get In Touch */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 text-gray-300 font-semibold hover:text-teal-300 hover:border-teal-400/50 hover:shadow-[0_0_20px_rgba(45,212,191,0.25)] hover:-translate-y-1 transition-all duration-300"
          >
            Get In Touch
          </a>

          {/* Tertiary – View Projects */}
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-7 py-3.5 rounded-full text-teal-400 font-semibold hover:text-teal-300 hover:underline underline-offset-4 hover:-translate-y-1 transition-all duration-300"
          >
            View Projects →
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="pt-2 flex gap-4 justify-center items-center flex-wrap"
        >
          {socials.map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-11 h-11 flex items-center justify-center rounded-full border border-white/20 text-gray-400 hover:text-teal-300 hover:border-teal-400/50 hover:shadow-[0_0_20px_rgba(45,212,191,0.3)] hover:-translate-y-1 hover:scale-110 transition-all duration-300 text-lg"
            >
              {icon}
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
