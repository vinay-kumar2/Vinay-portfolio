import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub, FaPaperPlane, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { personalInfo, socialLinks } from '../data/portfolioData';

const socialIcons = {
  GitHub:    <FaGithub />,
  LinkedIn:  <FaLinkedin />,
  Instagram: <FaInstagram />,
  Twitter:   <FaXTwitter />,
};

const ContactSection = () => {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 py-24 z-10" id="contact">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-16 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Let's Build Something Great Together
        </h2>
        <div className="w-24 h-1 bg-teal-400 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)] mb-6"></div>
        <p className="text-xl text-gray-400 max-w-2xl">
          I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <p className="mt-4 text-sm text-teal-400/90 font-medium tracking-wide border border-teal-400/25 bg-teal-400/5 px-6 py-3 rounded-full backdrop-blur-sm">
          ✦ Actively seeking Full-Stack (MERN) Internships &bull; Freelance &bull; Collaborations &nbsp;|&nbsp; <span className="text-emerald-300">Available from April 2026</span>
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]">
        
        {/* Left Panel: Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-2 p-8 md:p-10 bg-gradient-to-br from-teal-900/20 to-neutral-900/40 relative overflow-hidden flex flex-col justify-between"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.15),transparent_50%)]"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-bold text-white mb-8">Get In Touch</h3>
            
            <div className="space-y-8">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-teal-300 group-hover:bg-teal-400 group-hover:text-neutral-900 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(45,212,191,0.4)]">
                  <FaEnvelope className="text-xl" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Email</p>
                  <p className="text-gray-200 font-medium group-hover:text-teal-300 transition-colors break-all">{personalInfo.email}</p>
                </div>
              </a>

              <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-emerald-300 group-hover:bg-emerald-400 group-hover:text-neutral-900 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.4)]">
                  <FaPhoneAlt className="text-xl" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-gray-200 font-medium group-hover:text-emerald-300 transition-colors">{personalInfo.phone}</p>
                </div>
              </a>
            </div>
          </div>

          <div className="relative z-10 mt-12 pt-8 border-t border-white/10">
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-4">Socials</p>
            <div className="flex gap-3 flex-wrap">
              {[
                { href: 'https://github.com/vinay-kumar2', icon: <FaGithub />, label: 'GitHub' },
                { href: 'https://linkedin.com/in/vinaykumarr1', icon: <FaLinkedin />, label: 'LinkedIn' },
                { href: 'https://instagram.com/vinaybariwal13', icon: <FaInstagram />, label: 'Instagram' },
                { href: 'https://twitter.com/Vinaybariwal', icon: <FaXTwitter />, label: 'X' },
              ].map(({ href, icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-300 hover:text-teal-300 hover:border-teal-400/50 hover:shadow-[0_0_15px_rgba(45,212,191,0.3)] transition-all duration-300 hover:scale-110 hover:-translate-y-1 text-lg">
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Panel: Fake Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="md:col-span-3 p-8 md:p-10"
        >
          <form className="space-y-6 flex flex-col h-full" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 ml-1">Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all duration-300 focus:shadow-[0_0_15px_rgba(45,212,191,0.1)]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 ml-1">Your Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all duration-300 focus:shadow-[0_0_15px_rgba(45,212,191,0.1)]"
                />
              </div>
            </div>

            <div className="space-y-2 flex-grow">
              <label className="text-sm font-medium text-gray-300 ml-1">Message</label>
              <textarea 
                placeholder="Hello Vinay, I'd like to talk about..." 
                rows="5"
                className="w-full h-full min-h-[150px] bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all duration-300 focus:shadow-[0_0_15px_rgba(45,212,191,0.1)] resize-none"
              ></textarea>
            </div>

            <button 
              className="w-full py-4 bg-teal-400 hover:bg-teal-300 text-neutral-950 font-bold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-[0_0_30px_rgba(45,212,191,0.4)] hover:-translate-y-1"
            >
              <span>Send Message</span>
              <FaPaperPlane className="text-sm" />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default ContactSection;
