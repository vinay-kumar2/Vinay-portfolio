import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiJavascript, SiPython, SiCplusplus,
  SiReact, SiTailwindcss, SiHtml5, SiNextdotjs,
  SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiFirebase,
  SiGit, SiGithub, SiPostman, SiFigma
} from 'react-icons/si';
import { FaBrain, FaCode, FaUsers, FaComments, FaJava, FaCss3Alt } from 'react-icons/fa';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C++", icon: <SiCplusplus className="text-blue-500" /> },
      { name: "Java", icon: <FaJava className="text-orange-500" /> },
      { name: "Python", icon: <SiPython className="text-yellow-400" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-300" /> },
    ]
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "React", icon: <SiReact className="text-cyan-400" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-300" /> },
      { name: "HTML5", icon: <SiHtml5 className="text-orange-500" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
    ]
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
      { name: "Express", icon: <SiExpress className="text-gray-300" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-400" /> },
      { name: "Firebase", icon: <SiFirebase className="text-yellow-500" /> },
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", icon: <SiGit className="text-orange-600" /> },
      { name: "GitHub", icon: <SiGithub className="text-white" /> },
      { name: "VS Code", icon: <FaCode className="text-blue-500" /> },
      { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
      { name: "Figma", icon: <SiFigma className="text-pink-400" /> },
    ]
  },
  {
    title: "Core CS & Soft Skills",
    skills: [
      { name: "Data Structures & Algorithms", icon: <FaCode className="text-purple-400" /> },
      { name: "Problem Solving", icon: <FaBrain className="text-yellow-400" /> },
      { name: "Teamwork", icon: <FaUsers className="text-blue-300" /> },
      { name: "Communication", icon: <FaComments className="text-green-300" /> },
      { name: "Adaptability", icon: <FaBrain className="text-pink-400" /> },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const SkillsSection = () => {
  return (
    <section className="relative z-10 w-full max-w-6xl mx-auto px-6 py-24" id="skills">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Technical Skills
        </h2>
        <div className="w-24 h-1 bg-teal-400 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)]"></div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {skillCategories.map((category, idx) => (
          <motion.div 
            variants={cardVariants}
            key={idx} 
            className="group p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-300 hover:scale-[1.02] hover:bg-white/10 hover:shadow-[0_10px_40px_rgba(45,212,191,0.15)] hover:border-teal-400/30"
          >
            <h3 className="text-xl font-semibold mb-6 text-white border-b border-white/10 pb-4 group-hover:text-teal-300 group-hover:border-teal-400/30 transition-colors">
              {category.title}
            </h3>
            <div className="grid grid-cols-2 gap-5">
              {category.skills.map((skill, skillIdx) => (
                <div 
                  key={skillIdx} 
                  className="flex items-center gap-3 text-gray-400 group-hover:text-gray-300 transition-colors"
                >
                  <span className="text-2xl drop-shadow-md">{skill.icon}</span>
                  <span className="text-sm font-medium tracking-wide">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default SkillsSection;
