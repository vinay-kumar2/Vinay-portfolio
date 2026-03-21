import React from 'react';
import { FaGithub, FaHeart } from 'react-icons/fa';
import { SiReact, SiTailwindcss, SiFramer } from 'react-icons/si';

const FooterSection = () => {
  return (
    <footer className="relative z-10 w-full border-t border-white/10 bg-neutral-950/50 backdrop-blur-sm mt-8">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left — Branding */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="text-xl font-extrabold text-white tracking-tight">
            VK<span className="text-teal-400">.</span>
          </span>
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Vinay Kumar. All rights reserved.
          </p>
        </div>

        {/* Center — Built with */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Built with</span>
          <span className="flex items-center gap-1.5 text-base">
            <SiReact className="text-cyan-400" title="React" />
            <SiTailwindcss className="text-teal-400" title="Tailwind CSS" />
            <SiFramer className="text-white" title="Framer Motion" />
          </span>
          <span>&</span>
          <FaHeart className="text-teal-400 text-sm" />
        </div>

        {/* Right — Source */}
        <a
          href="https://github.com/vinay-kumar2"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-teal-300 transition-colors duration-300 group"
        >
          <FaGithub className="text-lg group-hover:scale-110 transition-transform" />
          <span>View Source</span>
        </a>

      </div>
    </footer>
  );
};

export default FooterSection;
